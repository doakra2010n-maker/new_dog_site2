// Canine Triage engine (JavaScript port of engine.py).
// Naive Bayes with softened likelihoods (lik^w), information-gain question choice,
// screening questions first, and red-flag rules that sit outside the probabilities.
// You normally do not need to edit this file: diseases and questions live in data/*.json.

function makeEngine(M){
  const ids=M.diseases.map(d=>d.id);
  const norm=w=>{const t=Object.values(w).reduce((a,b)=>a+b,0);const o={};for(const k in w)o[k]=t>0?w[k]/t:1/ids.length;return o};
  const initial=()=>{const w={};for(const d of M.diseases)w[d.id]=d.prior;return norm(w)};
  function observe(post,fid,out){const logs={};for(const d in post){logs[d]=post[d]<=0?-Infinity:Math.log(post[d])+Math.log(M.lik_eff[d][fid][out])}
    const top=Math.max(...Object.values(logs));const e={};for(const k in logs)e[k]=isFinite(logs[k])?Math.exp(logs[k]-top):0;return norm(e)}
  function replay(ans){let p=initial();for(const fid in ans){const o=ans[fid];if(o==='skip'||!M.features[fid])continue;const f=M.features[fid];
    if(f.parent&&ans[f.parent]!=='yes')continue;p=observe(p,fid,o)}return p}
  function eligible(fid,ans){const f=M.features[fid];if(f.mode==='auto'||fid in ans)return false;if(f.mode==='clinical')return false;
    if(f.parent&&ans[f.parent]!=='yes')return false;for(const k in f.ask_if){if(!f.ask_if[k].includes(ans[k]))return false}return true}
  const H=v=>-v.reduce((s,p)=>p>0?s+p*Math.log(p):s,0);
  function gain(post,fid){const h0=H(Object.values(post));let ex=0;for(const o of M.outcomes[fid]){let po=0;for(const d in post)po+=post[d]*M.lik[d][fid][o];
    if(po<=0)continue;const raw=Object.keys(post).map(d=>post[d]*M.lik_eff[d][fid][o]);const t=raw.reduce((a,b)=>a+b,0);ex+=po*H(raw.map(x=>x/t))}return Math.max(0,h0-ex)}
  // ---- danger signs that are still open ----
  // state of one condition ("question" or "question=answer") of a red-flag rule: yes, no, skip ("don't know") or open (not asked yet)
  const LEVEL={emergency:2,urgent:1};
  function state(ans,t){const [q,o]=t.split('='),f=M.features[q];if(q in ans)return ans[q]==='skip'?{s:'skip',q}:{s:ans[q]===(o||'yes')?'yes':'no',q};
    if(f.mode==='auto'||f.mode==='clinical')return {s:'no',q};
    for(const [k,ok] of [...(f.parent?[[f.parent,['yes']]]:[]),...Object.entries(f.ask_if)]){if(!(k in ans))return {s:'open',q:k};if(ans[k]==='skip')return {s:'skip',q:k};if(!ok.includes(ans[k]))return {s:'no',q}}
    return {s:'open',q}}
  // urgent and emergency rules that could still raise the urgency
  function live(ans){const now=Math.max(0,...flags(ans).map(r=>LEVEL[r.level]||0)),out=[];
    for(const r of M.red_flags){const lv=LEVEL[r.level]||0;if(lv<=now)continue;const all=(r.all||[]).map(t=>state(ans,t)),any=(r.any||[]).map(t=>state(ans,t));
      if(all.some(x=>x.s==='no')||(any.length&&any.every(x=>x.s==='no')))continue;out.push([lv,[...all,...(any.some(x=>x.s==='yes')?[]:any)]])}
    return out.sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
  function dangerQ(ans){for(const r of live(ans)){const x=r.find(c=>c.s==='open');if(x)return x.q}return null}
  // questions about danger signs answered "don't know" that leave an urgent rule undecided
  const unchecked=ans=>[...new Set(live(ans).flatMap(r=>r.filter(c=>c.s==='skip').map(c=>c.q)))];
  function nextQ(post,ans){for(const f of M.screening)if(eligible(f,ans))return {id:f,reason:'screening'};
    const dq=dangerQ(ans);if(dq)return {id:dq,reason:'danger'};
    const c=Object.keys(M.features).filter(f=>eligible(f,ans));if(!c.length)return {id:null,reason:'no_questions'};
    const sc=c.map(f=>[gain(post,f),f]).sort((a,b)=>b[0]-a[0]||(a[1]<b[1]?1:a[1]>b[1]?-1:0));
    if(sc[0][0]<M.min_gain)return {id:null,reason:'low_gain'};return {id:sc[0][1],reason:'information_gain'}}
  const holds=(ans,t)=>{const [f,o]=t.split('=');return ans[f]===(o||'yes')};
  function flags(ans){return M.red_flags.filter(r=>(r.all||[]).every(t=>holds(ans,t))&&((r.any||[]).length?r.any.some(t=>holds(ans,t)):true))
    .sort((a,b)=>(a.level==='emergency'?0:1)-(b.level==='emergency'?0:1))}
  function clusterRanking(post){const mem={};for(const c in M.clusters)for(const m of M.clusters[c].members)mem[m]=c;const b={};
    for(const d in post){const c=mem[d]||d;(b[c]=b[c]||[]).push([d,post[d]])}
    const name=c=>M.clusters[c]?M.clusters[c].name:M.diseases.find(x=>x.id===c).name;
    return Object.entries(b).map(([c,it])=>[c,name(c),it.reduce((s,x)=>s+x[1],0)]).sort((a,b)=>b[2]-a[2])}
  function urgency(ans,level){const fl=new Set(flags(ans).map(r=>r.level));let u;
    if(level==='emergency'||fl.has('emergency'))u='emergency';else if(fl.has('urgent'))u='urgent';else if(level==='possible'||level==='unclear')u='check';else u='watch';
    const heads=Object.assign({},M.heads,(M.assess&&M.assess.headlines)||{});return {urgency:u,headline:heads[u]}}
  function assess(ans,post){const c=M.assess;const msgs=Object.assign({},M.msgs,c.messages);const pn=post[c.null_class]||0;
    if(flags(ans).some(r=>r.level==='emergency'))return Object.assign({level:'emergency',message:msgs.emergency,show_ranking:false},urgency(ans,'emergency'));
    const markers=c.core_markers.some(f=>ans[f]==='yes');const gneg=c.gate_questions.every(f=>ans[f]==='no');let level;
    if(gneg&&!markers)level='no_core_signs';else{const others=clusterRanking(post).filter(t=>t[0]!==c.null_class).map(t=>t[2]);const top=others.length?Math.max(...others):0;
      level=pn>=c.low_concern_p?'low_concern':top<c.unclear_top_p?'unclear':'possible'}
    const show=level==='emergency'||level==='possible'||(level==='low_concern'&&markers);
    return Object.assign({level,message:msgs[level],show_ranking:show},urgency(ans,level))}
  return {replay,nextQ,flags,unchecked,assess,clusterRanking,M};
}

function expandModel(c){const M=Object.assign({},c);M.lik={};M.lik_eff={};M.outcomes={};
 for(const f in c.features){const F=c.features[f];F.options=F.options||{};F.ask_if=F.ask_if||{};F.parent=F.parent||null;M.outcomes[f]=F.kind==='binary'?['yes','no']:Object.keys(F.options)}
 for(const d in c.L){M.lik[d]={};M.lik_eff[d]={};for(const f in c.L[d]){const v=c.L[d][f];const t=typeof v==='number'?{yes:v,no:1-v}:v;M.lik[d][f]=t;
  const e={};for(const o in t)e[o]=Math.pow(t[o],c.w);M.lik_eff[d][f]=e}}return M}

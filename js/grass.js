// Draws the grass and puts the dog in it. Colours come from css/theme.css (--grass-1, -2, -3).
// The grass starts at the element marked data-horizon (Home), or just above the footer on the other pages.
(() => {
const back = document.getElementById('g-back'), front = document.getElementById('g-front'), dog = document.getElementById('peek');
let seed, drawn = '';
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const rgb = h => [1, 3, 5].map(i => parseInt(h.trim().substr(i, 2), 16));
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t))})`;

function size(c, top, w, h) { const k = Math.min(2, devicePixelRatio || 1) * Math.min(1, 3600 / h); c.style.top = top + 'px'; c.style.width = w + 'px'; c.style.height = h + 'px'; c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); x.lineCap = 'round'; return x; }
// Rows of round-tipped blades from y0 to y1; far rows are light, near rows are dark.
function rows(x, w, y0, y1, step, gap, h0, h1, col, off) {
  for (let y = y0; y < y1; y += step) for (let i = -20; i < w + 20; i += gap) {
    const X = i + rnd() * gap, Y = y + rnd() * step + Math.sin(i / 150) * 8, h = h0 + rnd() * (h1 - h0), l = (rnd() - .5) * h * .7;
    x.strokeStyle = col(Y + off); x.lineWidth = 9 + rnd() * 5; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + l * .15, Y - h * .6, X + l, Y - h); x.stroke();
  }
}
window.drawGrass = force => {
  const W = document.documentElement.clientWidth, H = document.body.offsetHeight, mark = document.querySelector('[data-horizon]'), home = !!mark;
  const top = Math.round((mark || document.getElementById('foot')).getBoundingClientRect().top + scrollY - (home ? 0 : 44));
  const key = [W, H, top, home].join(); if (!force && key === drawn) return; drawn = key;
  const css = getComputedStyle(document.documentElement), [a, b, c] = [1, 2, 3].map(i => rgb(css.getPropertyValue('--grass-' + i)));
  const depth = Math.max(420, home ? H - top : 500), col = y => { const k = Math.min(1, Math.max(0, y / depth + (rnd() - .5) * .45)); return k < .45 ? mix(a, b, k / .45) : mix(b, c, (k - .45) / .55); };
  seed = 5; const P = 100, h = H - top;
  const x = size(back, top - P, W, h + P); x.fillStyle = css.getPropertyValue('--grass-2'); x.fillRect(0, P + 14, W, h);
  rows(x, W, P - 4, P + 22, 12, 13, 40, 85, col, -P);
  const y = size(front, top - 40, W, h + 40); rows(y, W, 78, 92, 7, 9, 34, 66, col, -40); rows(y, W, 92, h + 70, 17, 14, 38, 72, col, -40);
  // the dog: its lower edge is hidden by the front grass
  const phone = W <= 820, wide = Math.min(W, 1360), side = (W - wide) / 2;
  const dw = home ? (phone ? Math.min(W * .58, 330) : wide * .37) : phone ? 158 : Math.min(290, W * .22), dh = dw * dog.naturalHeight / (dog.naturalWidth || 1);
  dog.style.width = dw + 'px'; dog.style.left = (home ? (phone ? 14 : side + wide * .415) : W - dw - (phone ? 12 : 28)) + 'px'; dog.style.top = top + 46 - dh + 'px'; dog.style.visibility = 'visible';
};
let wait; const later = () => { cancelAnimationFrame(wait); wait = requestAnimationFrame(() => drawGrass()); };
const ro = new ResizeObserver(later); ro.observe(document.body); ro.observe(document.documentElement);
dog.addEventListener('load', () => drawGrass(true)); addEventListener('load', later);
})();

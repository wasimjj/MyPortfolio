// Draws the delay demo. On the project page the sliders change it; on the home page it is a preview.
import { sample, truth } from './netcode.js';

export function start(canvas) {
  const c = canvas.getContext('2d'), box = canvas.closest('.net'), input = (id) => box.querySelector(id);
  const at = (o) => (o ? o.valueAsNumber : 0);
  let time = 8;
  return (dt) => {
    time += dt;
    const latency = input('#net-latency') ? at(input('#net-latency')) : 220, rate = at(input('#net-rate')) || 8, smooth = input('#net-smooth')?.checked ?? true;
    const css = getComputedStyle(canvas), d = Math.min(devicePixelRatio || 1, 2), W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) { canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    const color = (n) => css.getPropertyValue(n).trim(), p = ({ x, y }) => [x * W, y * H];
    c.strokeStyle = color('--grid'); c.lineWidth = 1; c.beginPath();
    for (let x = 24.5; x < W; x += 24) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = 24.5; y < H; y += 24) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
    c.strokeStyle = color('--mute'); c.globalAlpha = 0.45; c.setLineDash([3, 5]); c.beginPath();
    for (let i = 0; i <= 60; i++) c.lineTo(...p(truth(time - 1.6 + i * 1.6 / 60))); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
    // Positions that have arrived: one mark for each update.
    const step = 1 / rate, last = Math.floor((time - latency / 1000) / step);
    c.fillStyle = color('--accent2');
    for (let i = 0; i < Math.min(rate * 1.5, 30); i++) { const [x, y] = p(truth((last - i) * step)); c.globalAlpha = Math.max(0, 1 - i / (rate * 1.5)); c.fillRect(x - 2.5, y - 2.5, 5, 5); }
    c.globalAlpha = 1;
    const { server, client } = sample(time, { latency, rate, smooth }), [sx, sy] = p(server), [cx, cy] = p(client);
    c.strokeStyle = color('--accent'); c.globalAlpha = 0.5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(sx, sy); c.stroke(); c.globalAlpha = 1;
    c.strokeStyle = color('--text'); c.lineWidth = 2; c.beginPath(); c.arc(sx, sy, 10, 0, 7); c.stroke();
    c.fillStyle = color('--accent'); c.beginPath(); c.arc(cx, cy, 8, 0, 7); c.fill();
  };
}

// On its own page this file also runs the demo.
const alone = document.querySelector('.net.full canvas') ?? (document.querySelector('.hero') ? null : document.querySelector('[data-net]'));
if (alone) import('./loop.js').then(({ add, bindRanges }) => { bindRanges(alone.closest('.net')); add(alone, start(alone)); });

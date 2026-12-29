// What a player sees of a remote player: the server sends positions a few times a second, and they arrive late.
export const truth = (t) => ({ x: 0.5 + 0.38 * Math.sin(t * 1.3), y: 0.5 + 0.3 * Math.sin(t * 2.6 + 0.6) });

// t in seconds, latency in milliseconds, rate in updates per second.
export function sample(t, { latency, rate, smooth }) {
  const step = 1 / rate, arrived = t - latency / 1000;
  const n = Math.floor(arrived / step), last = truth(n * step);
  if (!smooth) return { server: truth(t), client: last, last };
  // Interpolation shows the past, one update behind, so there are always two known positions to move between.
  const from = truth((n - 1) * step), k = arrived / step - n;
  return { server: truth(t), client: { x: from.x + (last.x - from.x) * k, y: from.y + (last.y - from.y) * k }, last };
}

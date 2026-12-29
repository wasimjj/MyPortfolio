// Spatial Engine hero: a small 3D viewport. Three objects stand for the three kinds of work.
import { program, fit } from './gl.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };

// --- Shapes: each returns triangles as [a, b, c] with points [x, y, z] ---
function ball(level) {
  const g = (1 + Math.sqrt(5)) / 2, v = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(unit);
  let t = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map((f) => f.map((i) => v[i]));
  const mid = (a, b) => unit([a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
  while (level--) t = t.flatMap(([a, b, c]) => { const x = mid(a, b), y = mid(b, c), z = mid(c, a); return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]]; });
  return t;
}
function tube(curve, radius, along, around) {
  const ring = Array.from({ length: along }, (_, i) => {
    const s = i / along * Math.PI * 2, p = curve(s), f = unit(sub(curve(s + 0.01), p)), side = unit(cross(f, unit(p))), up = cross(side, f);
    return Array.from({ length: around }, (_, j) => { const a = j / around * Math.PI * 2, c = Math.cos(a) * radius, d = Math.sin(a) * radius; return p.map((x, k) => x + side[k] * c + up[k] * d); });
  });
  return ring.flatMap((r, i) => r.flatMap((a, j) => { const n = ring[(i + 1) % along], k = (j + 1) % around; return [[a, n[j], n[k]], [a, n[k], r[k]]]; }));
}
function box([x, y, z], [w, h, d]) {
  const c = (i) => [x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2];
  return [[1, 3, 7, 5], [0, 4, 6, 2], [2, 6, 7, 3], [0, 1, 5, 4], [4, 5, 7, 6], [0, 2, 3, 1]].flatMap(([a, b, e, f]) => [[c(a), c(b), c(e)], [c(a), c(e), c(f)]]);
}
const knot = (s) => { const r = 0.52 + 0.2 * Math.cos(3 * s); return [r * Math.cos(2 * s) * 1.25, r * Math.sin(2 * s) * 1.25, 0.26 * Math.sin(3 * s)]; };

export const OBJECTS = {
  ai: { at: [0, 1.12, 0.3], tint: [0.96, 0.62, 0.04], spin: 0.25, text: 'An agent with limits: it suggests, checks test it, a person approves.', link: 'solutions/ai-teams.html', mesh: () => [...ball(2).map((t) => t.map((p) => p.map((x) => x * 0.72))), ...tube((s) => [1.08 * Math.cos(s), 0.28 * Math.sin(s), 1.08 * Math.sin(s)], 0.022, 72, 6), ...ball(1).map((t) => t.map((p) => [p[0] * 0.1 + 1.08, p[1] * 0.1, p[2] * 0.1]))] },
  game: { at: [2.3, 1.05, -0.9], tint: [0.45, 0.47, 1], spin: 0.4, text: 'Real-time worlds: the server decides, every player sees smooth movement.', link: 'work/multiplayer.html', mesh: () => tube(knot, 0.15, 120, 10) },
  web: { at: [-2.35, 1.0, -0.7], tint: [0.72, 0.76, 0.86], spin: -0.2, text: 'Web systems in layers: interface, API, rules and data.', link: 'work/back-office.html', mesh: () => [0, 1, 2, 3].flatMap((i) => [...box([0, -0.66 + i * 0.42, 0], [1.25 - i * 0.12, 0.14, 1.25 - i * 0.12]), ...(i < 3 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([a, b]) => box([a * 0.4, -0.45 + i * 0.42, b * 0.4], [0.04, 0.28, 0.04])) : [])]) },
};

const VERTEX = `in vec3 pos, nor; uniform mat4 view; uniform vec3 at; uniform float turn; out vec3 n, w;
void main() { float c = cos(turn), s = sin(turn); mat3 r = mat3(c, 0., -s, 0., 1., 0., s, 0., c); n = r * nor; w = r * pos + at; gl_Position = view * vec4(w, 1.); }`;
const FRAGMENT = `in vec3 n, w; uniform vec3 eye, tint; uniform float line, picked; out vec4 color;
void main() {
  if (line > 0.) { color = vec4(tint * line, line); return; }
  vec3 N = normalize(n), V = normalize(eye - w);
  vec3 L1 = normalize(vec3(3.5, 4.5, 3.) - w), L2 = normalize(vec3(-4., 2., 1.5) - w);
  float a = max(dot(N, L1), 0.), b = max(dot(N, L2), 0.), rim = pow(1. - max(dot(N, V), 0.), 3.);
  float s1 = pow(max(dot(N, normalize(L1 + V)), 0.), 60.), s2 = pow(max(dot(N, normalize(L2 + V)), 0.), 30.);
  vec3 base = mix(vec3(.2, .21, .25), tint, .42 + .25 * picked);
  vec3 c = base * (.13 + a * vec3(1.05, .86, .62) + b * vec3(.3, .32, .85)) + s1 * vec3(1., .85, .6) + s2 * vec3(.35, .37, .8) + rim * mix(vec3(.39, .4, .95), tint, picked) * .55;
  color = vec4(c, 1.);
}`;
const FLOOR_V = `uniform mat4 view; out vec2 g; void main() { vec2 v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; g = v * 14.; gl_Position = view * vec4(g.x, 0., g.y, 1.); }`;
const FLOOR_F = `in vec2 g; uniform vec3 spots[3]; uniform vec3 tints[3]; uniform int picked; uniform float wire; out vec4 color;
float grid(vec2 p) { vec2 w = fwidth(p), a = abs(fract(p - .5) - .5) / w; return (1. - min(min(a.x, a.y), 1.)) * (1. - smoothstep(.25, .8, max(w.x, w.y))); }
void main() {
  float fade = 1. - smoothstep(3., 12., length(g)); vec4 c = vec4(vec3(.55, .58, .75), 1.) * (grid(g) * .22 + grid(g * 4.) * .06) * fade;
  c += vec4(.96, .4, .3, 1.) * (1. - smoothstep(0., fwidth(g.y) * 1.5, abs(g.y))) * .4 * fade + vec4(.4, .5, 1., 1.) * (1. - smoothstep(0., fwidth(g.x) * 1.5, abs(g.x))) * .4 * fade;
  for (int i = 0; i < 3; i++) {
    float d = length(g - spots[i].xz);
    if (wire < .5) { float s = .62 * exp(-d * d * 2.4); c = c * (1. - s) + vec4(0., 0., 0., s); c.rgb += tints[i] * .09 * exp(-d * d * .5); }
    if (i == picked) c += vec4(tints[i], 1.) * (1. - smoothstep(0., fwidth(d) * 1.6, abs(d - 1.12))) * .8;
  }
  color = c;
}`;

const CAMERAS = { persp: [0.2, 0.3, 5.7], front: [0, 0.08, 5.6], top: [0, 1.45, 6.4] };

export function start(canvas, ui) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const solid = program(gl, VERTEX, FRAGMENT), floor = program(gl, FLOOR_V, FLOOR_F), empty = gl.createVertexArray();
  let triangles = 0;
  const attach = (data) => {
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    for (const [name, offset] of [['pos', 0], ['nor', 12]]) { const l = gl.getAttribLocation(solid.p, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, offset); }
    return { vao, count: data.length / 6 };
  };
  const items = Object.entries(OBJECTS).map(([key, o]) => {
    const mesh = o.mesh(), faces = [], lines = []; triangles += mesh.length;
    for (const t of mesh) {
      const n = unit(cross(sub(t[1], t[0]), sub(t[2], t[0])));
      t.forEach((p, i) => { faces.push(...p, ...n); lines.push(...p, ...n, ...t[(i + 1) % 3], ...n); });
    }
    return { key, ...o, faces: attach(faces), lines: attach(lines) };
  });
  ui.tris(triangles);

  const cam = [...CAMERAS.persp], goal = [...CAMERAS.persp], look = [0, 0.95, -0.4], lookTo = [...look];
  let time = 0, shift = 0;
  const pick = () => { const o = OBJECTS[ui.object()]; o.at.forEach((v, i) => { lookTo[i] = i === 1 ? 0.95 : v * 0.45 - (i === 2 ? 0.3 : 0); }); };
  pick();
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId); let x = e.clientX, y = e.clientY;
    const move = (m) => { goal[0] -= (m.clientX - x) * 0.008; goal[1] = Math.min(1.45, Math.max(0.04, goal[1] + (m.clientY - y) * 0.006)); x = m.clientX; y = m.clientY; ui.free(); };
    const end = () => { canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', end); canvas.removeEventListener('pointercancel', end); };
    canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  });

  const draw = (dt, scale) => {
    time += dt;
    const k = 1 - Math.exp(-dt * 6);
    for (let i = 0; i < 3; i++) { cam[i] += (goal[i] - cam[i]) * k; look[i] += (lookTo[i] - look[i]) * k; }
    const aspect = fit(gl, canvas, scale), wide = canvas.clientWidth > 900;
    shift = wide ? 0.36 : 0;
    const dist = cam[2] * Math.min(1.9, Math.max(1, 1.35 / aspect)), cy = Math.cos(cam[1]);
    const eye = [look[0] + Math.sin(cam[0]) * cy * dist, look[1] + Math.sin(cam[1]) * dist, look[2] + Math.cos(cam[0]) * cy * dist];
    const z = unit(sub(eye, look)), x = unit(cross([0, 1, 0], z)), y = cross(z, x), f = 1.75, near = 0.1, far = 40;
    const view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
    const m = mul([f / aspect, 0, 0, 0, 0, f, 0, 0, -shift, wide ? -0.2 : -0.12, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0], view);
    const wire = ui.wire(), picked = ui.object();
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.useProgram(floor.p); gl.bindVertexArray(empty);
    gl.uniformMatrix4fv(floor.at.view, false, m); gl.uniform3fv(floor.at.spots, items.flatMap((i) => i.at)); gl.uniform3fv(floor.at.tints, items.flatMap((i) => i.tint));
    gl.uniform1i(floor.at.picked, items.findIndex((i) => i.key === picked)); gl.uniform1f(floor.at.wire, wire ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST); gl.useProgram(solid.p); gl.uniformMatrix4fv(solid.at.view, false, m); gl.uniform3fv(solid.at.eye, eye);
    for (const o of items) {
      const on = o.key === picked;
      gl.uniform3f(solid.at.at, o.at[0], o.at[1] + Math.sin(time * 0.9 + o.at[0]) * 0.05, o.at[2]); gl.uniform1f(solid.at.turn, time * o.spin); gl.uniform3fv(solid.at.tint, o.tint); gl.uniform1f(solid.at.picked, on ? 1 : 0);
      const part = wire ? o.lines : o.faces;
      gl.uniform1f(solid.at.line, wire ? (on ? 0.85 : 0.4) : 0);
      gl.bindVertexArray(part.vao); gl.drawArrays(wire ? gl.LINES : gl.TRIANGLES, 0, part.count);
    }
    ui.pose(cam);
  };
  draw.pick = pick;
  draw.camera = (name) => { goal.splice(0, 3, ...CAMERAS[name]); const full = Math.PI * 2; cam[0] = ((cam[0] % full) + full) % full; if (cam[0] > Math.PI) cam[0] -= full; };
  return draw;
}

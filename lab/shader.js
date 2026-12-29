// Shader Lab hero: a shape described only by a distance function, drawn as contour lines, as glass or as clay, depending on the theme.
import { program, fit, rgb } from './gl.js';

const LOOKS = ['shader', 'glass', 'clay'];
const FRAGMENT = `
uniform vec2 size; uniform float time, warp, bands; uniform vec2 aim; uniform vec3 bg, cyan, green, ink; uniform int look;
out vec4 color;
float bump(vec3 p) {
  vec3 q = p * 2.1 + vec3(time * .5, time * .37, -time * .29);
  float a = sin(q.x + 1.7 * sin(q.y * .9 + time * .3)) * sin(q.y + 1.3 * sin(q.z)) * sin(q.z + q.x * .5);
  return a + .35 * sin(q.x * 2.3 + q.z * 1.9) * sin(q.y * 2.1 - time * .6);
}
float field(vec3 p) {
  float near = exp(-2.2 * length(p - vec3(aim * 1.1, .85)));           // the surface rises towards the pointer
  return length(p) - 1.0 - bump(p) * warp * .34 - near * .34;
}
// Coloured light behind the glass, with thin lines that show the refraction.
vec3 behind(vec2 q) {
  vec3 c = bg; float s = time * .25;
  c = mix(c, vec3(.05, .55, .56), exp(-1.5 * dot(q - vec2(-.75 + .2 * sin(s), .45), q - vec2(-.75 + .2 * sin(s), .45))));
  c = mix(c, vec3(.78, .27, .46), .9 * exp(-1.7 * dot(q - vec2(.8, -.4 + .2 * cos(s)), q - vec2(.8, -.4 + .2 * cos(s)))));
  c = mix(c, vec3(.93, .6, .26), .75 * exp(-3.2 * dot(q - vec2(-.1 + .3 * cos(s * .8), -.85), q - vec2(-.1 + .3 * cos(s * .8), -.85))));
  float f = (q.x + q.y) * 5., w = fwidth(f);
  return c + .16 * (1. - smoothstep(w * .5, w * 1.6, abs(fract(f) - .5)));
}
vec3 normal(vec3 p) { vec2 e = vec2(.004, 0.); return normalize(vec3(field(p + e.xyy) - field(p - e.xyy), field(p + e.yxy) - field(p - e.yxy), field(p + e.yyx) - field(p - e.yyx))); }
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y);
  vec2 away = uv - aim; float pull = exp(-dot(away, away) * 2.5);
  vec2 g = (uv - away * pull * .22) * 13.; vec2 cell = fract(g) - .5;
  float r = .05 + .09 * pull, dot_ = 1. - smoothstep(r, r + fwidth(g.x) * 1.4, length(cell));
  vec3 col = bg + dot_ * mix(vec3(.09, .1, .13), cyan * .55, pull);
  if (look == 1) col = behind(uv);
  if (look == 2) { vec2 q = (uv - vec2(.12, -1.02)) * vec2(1., 2.6); col = mix(bg, bg * .74, exp(-1.6 * dot(q, q))); }
  vec3 ro = vec3(0., 0., 3.6), rd = normalize(vec3(uv * 1.08, -2.7));
  float t = 1.9, d = 0., close = 9., at = 0.; bool hit = false;
  for (int i = 0; i < 80; i++) { d = field(ro + rd * t); if (d < close) { close = d; at = t; } if (d < .002) { hit = true; break; } t += d * .5; if (t > 5.4) break; }
  // Rays that just miss still take part of the surface colour, which keeps the outline of solid materials smooth.
  vec3 back = col; float cover = hit ? 1. : look == 0 ? 0. : 1. - smoothstep(0., 3. / min(size.x, size.y), close);
  if (cover > 0.) {
    if (!hit) t = at;
    vec3 p = ro + rd * t, n = normal(p); float h = bump(p);
    vec3 l = normalize(vec3(aim * 1.6 + vec2(.3, .5), 1.3));
    float dif = max(dot(n, l), 0.), rim = pow(1. - max(dot(n, -rd), 0.), 3.), spec = pow(max(dot(reflect(-l, n), -rd), 0.), 48.);
    vec3 tint = mix(cyan, green, smoothstep(-.15, .75, h));
    float groove = 0.; if (bands > .5) { float f = h * bands * .5, w = fwidth(f); groove = (1. - smoothstep(w * .8, w * 2.6, abs(fract(f - .5) - .5))) * (1. - smoothstep(.35, .9, w)); }
    if (look == 1) {
      vec2 bend = n.xy * (.35 + .5 * (1. - n.z)) + groove * n.xy * .12;
      col = vec3(behind(uv - bend * .92).r, behind(uv - bend).g, behind(uv - bend * 1.09).b) * .92 + .05;
      col += rim * vec3(.75, .95, 1.) * .8 + spec * 1.1 + pow(max(dot(reflect(-normalize(vec3(-.7, .8, .6)), n), -rd), 0.), 22.) * .3 + groove * .1;
    } else if (look == 2) {
      float wrap = clamp(dot(n, normalize(vec3(-.45, .75, .8))) * .55 + .5, 0., 1.);
      tint = mix(cyan, green, smoothstep(.12, .3, h));
      col = tint * (.42 + .72 * wrap) + pow(max(dot(reflect(-normalize(vec3(-.5, .8, .9)), n), -rd), 0.), 9.) * .28;
      col *= 1. - groove * .16; col = mix(col, bg, rim * .18);
    } else {
    col = bg * .9 + tint * dif * .17 + tint * rim * .85 + ink * spec * .55;
    if (bands > .5) { float f = h * bands * .5, w = fwidth(f); float line = 1. - smoothstep(w * .6, w * 1.7, abs(fract(f - .5) - .5)); col += tint * line * (.16 + dif * .75) * (1. - smoothstep(.35, .9, w)); }
    }
    col = mix(back, col, cover);
  } else if (look == 0) { float px = 3.4 / min(size.x, size.y); col += cyan * .11 * exp(-close * 7.) + cyan * .5 * (1. - smoothstep(0., px, close)); }
  color = vec4(col, 1.);
}`;

export function start(canvas, form) {
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const { p, at } = program(gl, 'void main() { vec2 v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(v, 0., 1.); }', FRAGMENT);
  gl.bindVertexArray(gl.createVertexArray());
  const aim = [0.25, 0.2], to = [0.25, 0.2];
  let time = 4, over = false;
  const value = (id) => form.querySelector(id).valueAsNumber;
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const b = canvas.getBoundingClientRect(), m = Math.min(b.width, b.height);
    to[0] = ((e.clientX - b.x) * 2 - b.width) / m; to[1] = -((e.clientY - b.y) * 2 - b.height) / m; over = true;
  }, { passive: true });
  canvas.parentElement.addEventListener('pointerleave', () => { over = false; });
  return (dt, scale) => {
    time += dt * value('#sh-speed') / 100;
    if (!over) { to[0] = 0.55 * Math.cos(time * 0.4); to[1] = 0.35 * Math.sin(time * 0.6); }
    const k = 1 - Math.exp(-dt * 7); aim[0] += (to[0] - aim[0]) * k; aim[1] += (to[1] - aim[1]) * k;
    fit(gl, canvas, scale);
    gl.useProgram(p);
    gl.uniform1i(at.look, LOOKS.indexOf(document.documentElement.dataset.theme));
    gl.uniform2f(at.size, canvas.width, canvas.height); gl.uniform1f(at.time, time); gl.uniform2fv(at.aim, aim);
    gl.uniform1f(at.warp, value('#sh-warp') / 100); gl.uniform1f(at.bands, value('#sh-bands'));
    gl.uniform3fv(at.bg, rgb('--bg')); gl.uniform3fv(at.cyan, rgb('--accent')); gl.uniform3fv(at.green, rgb('--accent2')); gl.uniform3fv(at.ink, rgb('--text'));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

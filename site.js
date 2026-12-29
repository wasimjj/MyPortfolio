const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Navigation ---
const nav = $('.nav'), menu = $('.menu');
const onScroll = () => nav.classList.toggle('solid', scrollY > 12);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$('#links').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
// The open menu covers the page, so it closes when the keyboard moves on to something behind it.
nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget) && nav.classList.contains('open')) setMenu(false); });

// --- Sections appear once, when they are first reached ---
const seen = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach((el) => seen.observe(el));

// --- Hero: follow one request through the system ---
const signal = $('.signal');
if (signal) {
  const routes = JSON.parse($('#routes').textContent), keys = Object.keys(routes);
  let current = 0, timer;
  const show = (key) => {
    current = keys.indexOf(key);
    $$('[data-route]', signal).forEach((g) => g.classList.toggle('on', g.dataset.route === key));
    $$('[data-in]', signal).forEach((b) => b.setAttribute('aria-pressed', b.dataset.in === key));
    $$('[data-node]', signal).forEach((n) => n.classList.toggle('on', routes[key].nodes.includes(n.dataset.node)));
    $('.caption').textContent = routes[key].text;
  };
  show(keys[0]);
  const stop = () => { clearInterval(timer); timer = 0; };
  if (!still) new IntersectionObserver(([e]) => {
    signal.classList.toggle('run', e.isIntersecting);
    if (!e.isIntersecting) stop(); else if (!signal.dataset.used && !timer) timer = setInterval(() => show(keys[(current + 1) % keys.length]), 5000);
  }).observe(signal);
  // Once a visitor chooses an input, it stays on that input.
  signal.addEventListener('click', (e) => { const b = e.target.closest('[data-in]'); if (b) { signal.dataset.used = 1; stop(); show(b.dataset.in); } });
}

// --- Videos: recordings play only while visible; films load on click ---
if (!still && !navigator.connection?.saveData) {
  const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => { if (isIntersecting) target.play().catch(() => {}); else target.pause(); }), { threshold: 0.3 });
  $$('.loop').forEach((v) => watch.observe(v));
}
document.addEventListener('click', (e) => {
  const play = e.target.closest('.play');
  if (!play) return;
  $$('.films video').forEach((v) => v.pause());
  const { width, height } = $('img', play);
  const video = Object.assign(document.createElement('video'), { src: play.dataset.video, width, height, controls: true, autoplay: true, playsInline: true });
  play.replaceWith(video);
  video.focus();
});

// --- Contact form ---
const form = $('#contact');
if (form) {
  const opened = Date.now(), note = $('.note', form), button = $('button', form);
  const about = new URLSearchParams(location.search).get('about');
  if (about) {
    const option = [...form.Topic.options].find((o) => o.value === about);
    form.Topic.value = option ? about : 'Something else';
    if (!option) form.Description.value = `I am interested in something like: ${about.slice(0, 80)}\n`;
  }
  const check = (input) => {
    const message = input.validity.valueMissing || (input.required && !input.value.trim()) ? 'Please fill in this field.' : input.validity.typeMismatch ? 'Please enter a complete email address, such as name@company.com.' : '';
    const id = `${input.id}-error`; let p = document.getElementById(id);
    if (message && !p) { p = Object.assign(document.createElement('p'), { id, className: 'error' }); input.after(p); }
    if (p) p.textContent = message;
    input.setAttribute('aria-invalid', Boolean(message));
    if (message) input.setAttribute('aria-describedby', id); else input.removeAttribute('aria-describedby');
    return !message;
  };
  const inputs = $$('.field input, .field select, .field textarea', form);
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const wrong = inputs.filter((i) => !check(i));
    if (wrong.length) { wrong[0].focus(); return; }
    const data = Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim()));
    const { endpoint, email } = form.dataset;
    if (!endpoint) {
      const body = Object.entries(data).filter(([k]) => k !== '_gotcha').map(([k, v]) => `${k}: ${v}`).join('\r\n');
      location.href = `mailto:${email}?subject=${encodeURIComponent('Project enquiry: ' + data.Topic)}&body=${encodeURIComponent(body)}`;
      note.textContent = `Your email app should open now. Nothing is sent until you press Send there. If it did not open, write to ${email}.`;
      return;
    }
    // Filled hidden field, or faster than a person can type: most likely a robot.
    if (data._gotcha || Date.now() - opened < 3000) { note.className = 'note wide bad'; note.textContent = 'That was very fast. Please wait a moment and press Send again.'; return; }
    const label = button.textContent; button.disabled = true; button.textContent = 'Sending…'; note.className = 'note wide'; note.textContent = '';
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); note.className = 'note wide good'; note.textContent = 'Thank you. Your message was sent.';
    } catch {
      note.className = 'note wide bad'; note.textContent = `Your message was not sent. Please try again, or write to ${email}. Your text is still here.`;
    }
    button.disabled = false; button.textContent = label;
  });
}

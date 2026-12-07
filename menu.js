const radice = document.documentElement;
const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

const nav = document.querySelector('.menu');
const apri = nav.querySelector('.menu-apri');
const chiudi = fuoco => {
  nav.classList.remove('aperto');
  apri.setAttribute('aria-expanded', 'false');
  if (fuoco) apri.focus();
};
apri.addEventListener('click', () => apri.setAttribute('aria-expanded', nav.classList.toggle('aperto')));
nav.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('aperto')) chiudi(true); });
nav.querySelectorAll('.menu-voci a').forEach(a => a.addEventListener('click', () => chiudi()));
document.addEventListener('click', e => { if (!nav.contains(e.target)) chiudi(); });
matchMedia('(min-width: 761px)').addEventListener('change', () => chiudi());

const griglia = document.querySelector('[data-griglia]');
const mostraGriglia = si => {
  radice.classList.toggle('senza-griglia', !si);
  griglia.setAttribute('aria-pressed', si);
};
mostraGriglia(!radice.classList.contains('senza-griglia'));
griglia.addEventListener('click', () => {
  const si = radice.classList.contains('senza-griglia');
  mostraGriglia(si);
  try { localStorage.setItem('griglia', si ? 'si' : 'no'); } catch {}
});

const forma = document.querySelector('.macchia-forma');
let inVista = true, raf = null, inizio = null, px = 0, py = 0, x = 0, y = 0;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  px = e.clientX / innerWidth - .5;
  py = e.clientY / innerHeight - .5;
}, { passive: true });
const passo = t => {
  inizio ??= t;
  const k = Math.min(1, (t - inizio) / 4000), resto = (1 - k) ** 3;
  x += (px - x) * .05;
  y += (py - y) * .05;
  const dx = Math.sin(k * Math.PI * 1.5) * 60 * resto - 120 * resto + x * innerWidth * .22;
  const dy = Math.cos(k * Math.PI) * 40 * resto + y * innerHeight * .18;
  forma.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;
  raf = requestAnimationFrame(passo);
};
const muovi = () => {
  const va = inVista && !ridotto.matches;
  if (va && !raf) raf = requestAnimationFrame(passo);
  if (!va && raf) { cancelAnimationFrame(raf); raf = null; }
  if (ridotto.matches) { inizio = null; forma.style.transform = ''; }
};
new IntersectionObserver(([v]) => { inVista = v.isIntersecting; muovi(); }).observe(forma.closest('.apre'));
ridotto.addEventListener('change', muovi);

const voci = [...document.querySelectorAll('.menu-voci a')];
const sezioni = voci.map(a => document.querySelector(a.hash));
let atteso = false;
const segna = () => {
  atteso = false;
  let corrente = -1;
  sezioni.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .34) corrente = i; });
  if (innerHeight + scrollY >= radice.scrollHeight - 2) corrente = sezioni.length - 1;
  voci.forEach((a, i) => i === corrente ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
};
const chiedi = () => { if (!atteso) { atteso = true; requestAnimationFrame(segna); } };
addEventListener('scroll', chiedi, { passive: true });
addEventListener('resize', chiedi);
segna();

const ritratto = document.querySelector('.ritratto');
const foto = ritratto.querySelector('img');
const saluta = () => ritratto.classList.add('saluta');
const osserva = new IntersectionObserver(([v]) => {
  if (!v.isIntersecting) return;
  osserva.disconnect();
  foto.complete ? saluta() : foto.addEventListener('load', saluta, { once: true });
}, { threshold: .5 });
osserva.observe(ritratto);

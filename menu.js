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
if (forma) {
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
}

const voci = [...document.querySelectorAll('.menu-voci a')];
const sezioni = voci.map(a => document.querySelector(a.hash));
if (sezioni.every(Boolean)) {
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
}

const it = radice.lang === 'it';
const sorgente = document.currentScript?.src || 'menu.js';
let caricamento = null;
const carica = () => caricamento ??= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = new URL('gioco.js', sorgente);
  s.onload = ok;
  s.onerror = () => { s.remove(); caricamento = null; no(); };
  document.head.append(s);
});
// Conta le aperture del gioco su GoatCounter, in forma anonima.
const conta = (evento) => { try { window.goatcounter?.count?.({ path: evento, event: true }); } catch {} };
window.contaEvento = conta;
const gioca = (origine, da) => carica().then(() => { conta('easter-egg-aperto'); window.avventura.apri(da, origine); }, () => {});

// La tana: dentro la sfera gialla, sotto il sito del 2026, è ancora inizio Duemila.
// Solo su schermi larghi con il mouse: la si scopre passandoci sopra.
const conMouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 961px)');
const apre = document.querySelector('.apre');
// Le pagine senza la sfera, come l’informativa, non hanno la tana.
if (apre) {
  const tana = document.createElement('div');
  tana.className = 'tana';
  tana.setAttribute('aria-hidden', 'true');
  const tt = document.createElement('canvas');
  // A mezzi pixel, come il gioco: 80 × 80, con la grana del retino più fine.
  const LT = 80;
  tt.width = tt.height = LT;
  const invito = document.createElement('p');
  invito.className = 'tana-fumetto';
  invito.textContent = it ? '💊 🐇 Scopri quant’è profonda la tana del Bianconiglio.' : '💊 🐇 Find out how deep the rabbit hole goes.';
  tana.append(tt, invito);
  apre.append(tana);
  const tx = tt.getContext('2d');
  const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  let apertura = 0, verso = 0, rafTana = null, attesa = null, tieni = 0;
  const tinte = { a: [234, 169, 58], b: [243, 196, 109], c: [217, 150, 47], n: [27, 20, 32], r: [36, 27, 43] };
  const disegnaTana = t => {
    const e = apertura;
    const img = tx.createImageData(LT, LT), px = img.data;
    if (e > 0) for (let j = 0; j < LT; j++) for (let i = 0; i < LT; i++) {
      const d = Math.hypot(i - (LT - 1) / 2, j - (LT - 1) / 2) / (LT / 2);
      if (d >= e) continue;
      const v = 1 - d / e, b = (bayer[j & 3][i & 3] + .5) / 16;
      let c;
      if (v < .3) { if (v / .3 < b) continue; c = b < .4 ? tinte.a : b < .7 ? tinte.b : tinte.c; }
      else if (v < .46) c = (v - .3) / .16 > b ? tinte.n : tinte.c;
      else c = j % 2 ? tinte.r : tinte.n;
      const k = (j * LT + i) * 4;
      px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = 255;
    }
    tx.putImageData(img, 0, 0);
    if (e <= 0) return;
    if (apertura > .75) {
      // in fondo alla tana, il monitor beige di inizio Duemila con il prompt che lampeggia
      const p = (col, x, y, w = 1, h = 1) => { tx.fillStyle = col; tx.fillRect(x, y, w, h); };
      const luce = ridotto.matches || Math.floor(t / 120) % 9 ? '#5fb0b0' : '#8fd3d3';
      p('#c9bea4', 36, 42, 8, 2); p('#9e957d', 33, 44, 14, 2); p('#c9bea4', 34, 44, 12, 1);
      p('#d9cfb6', 30, 29, 20, 14); p('#f0e8d4', 30, 29, 20, 1); p('#e6dcc4', 30, 30, 1, 12); p('#9e957d', 49, 30, 1, 13); p('#9e957d', 30, 42, 20, 1);
      p('#b3a88c', 32, 31, 16, 10); p('#3a372f', 33, 32, 14, 8);
      p(luce, 34, 33, 12, 6); p('#4f9e9e', 34, 34, 12, 1); p('#4f9e9e', 34, 36, 12, 1); p('#bfe8e8', 34, 33, 3, 1);
      p('#1b4f4f', 35, 35, 5, 1);
      if (ridotto.matches || Math.floor(t / 500) % 2) p('#1b1420', 35, 37, 3, 1);
      p('#5be36b', 46, 41); p('#9e957d', 33, 41, 3, 1);
    }
  };
  const animaTana = t => {
    const passo = ridotto.matches ? 1 : .045;
    apertura += Math.max(-passo, Math.min(passo, verso - apertura));
    disegnaTana(t);
    tana.classList.toggle('aperta', apertura > .6);
    rafTana = apertura > 0 || verso ? requestAnimationFrame(animaTana) : null;
  };
  const muoviTana = v => {
    verso = v;
    if (v) carica().catch(() => {});
    if (!rafTana) rafTana = requestAnimationFrame(animaTana);
  };
  const posizionaTana = () => {
    tana.hidden = !conMouse.matches;
    if (tana.hidden) { clearTimeout(attesa); attesa = null; tieni = 0; apertura = verso = 0; return; }
    const a = apre.getBoundingClientRect();
    const s = apre.querySelector('.sotto').getBoundingClientRect(), h = apre.querySelector('h1').getBoundingClientRect();
    const lato = Math.min(200, (s.top - h.top) * .7);
    const x = s.left + s.width * .62, y = h.top + (s.top - h.top) * .42;
    Object.assign(tana.style, { left: x - a.left - lato / 2 + 'px', top: y - a.top - lato / 2 + 'px', width: lato + 'px', height: lato + 'px' });
    disegnaTana(0);
  };
  posizionaTana();
  addEventListener('resize', posizionaTana);
  conMouse.addEventListener('change', posizionaTana);
  document.fonts?.ready.then(posizionaTana);
  const centroTana = () => { const r = tana.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; };
  const vicino = e => { const c = centroTana(); return !tana.hidden && Math.hypot(e.clientX - c.x, e.clientY - c.y) < Math.max(160, c.r * 1.6); };
  apre.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (vicino(e)) { if (!attesa && !verso) attesa = setTimeout(() => muoviTana(1), 350); }
    else { clearTimeout(attesa); attesa = null; if (verso && performance.now() > tieni) muoviTana(0); }
  });
  apre.addEventListener('pointerleave', () => { clearTimeout(attesa); attesa = null; if (performance.now() > tieni) muoviTana(0); });
  tana.addEventListener('click', () => {
    if (apertura < .6) return;
    muoviTana(1);
    gioca(centroTana());
  });
  document.addEventListener('avventura-chiusa', () => { tieni = 0; muoviTana(0); });

  // Il coniglio e l'uovo nel piè di pagina riportano su e aprono la tana; da tastiera fanno anche entrare.
  document.querySelector('.coniglio')?.addEventListener('click', e => {
    e.preventDefault();
    const tastiera = e.detail === 0, link = e.currentTarget;
    scrollTo({ top: 0, behavior: ridotto.matches ? 'auto' : 'smooth' });
    setTimeout(() => {
      if (tana.hidden) return gioca({ x: innerWidth / 2, y: innerHeight / 3 }, link);
      tieni = performance.now() + 6000;
      muoviTana(1);
      if (tastiera) setTimeout(() => gioca(centroTana(), link), ridotto.matches ? 200 : 1100);
    }, ridotto.matches ? 50 : 750);
  });
}

// Il ritratto saluta quando entra in vista.
const ritratto = document.querySelector('.ritratto');
if (ritratto) {
  const foto = ritratto.querySelector('img');
  const saluta = () => ritratto.classList.add('saluta');
  const osserva = new IntersectionObserver(([v]) => {
    if (!v.isIntersecting) return;
    osserva.disconnect();
    foto.complete ? saluta() : foto.addEventListener('load', saluta, { once: true });
  }, { threshold: .5 });
  osserva.observe(ritratto);
}

console.log('%c' + (it
  ? 'Ciao, curioso del codice! 👋\nNiente framework: solo HTML, CSS e JavaScript.\nIl sorgente è su https://github.com/stefanocarotenuto/portfolio\nC’è un segreto: fermati un attimo al centro della sfera gialla.'
  : 'Hi, code-curious friend! 👋\nNo framework: just HTML, CSS and JavaScript.\nThe source is on https://github.com/stefanocarotenuto/portfolio\nThere’s a secret: rest your pointer in the middle of the yellow sphere.'),
  'font: 500 13px/1.6 system-ui, sans-serif; padding: 8px 12px; border-left: 4px solid #eaa93a');

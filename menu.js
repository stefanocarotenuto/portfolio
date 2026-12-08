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
const salvaGriglia = si => { try { localStorage.setItem('griglia', si ? 'si' : 'no'); } catch {} };
let clic = 0, ultimo = 0, statoIniziale = true;
griglia.addEventListener('click', () => {
  const prima = !radice.classList.contains('senza-griglia'), ora = performance.now();
  if (ora - ultimo > 700) { clic = 0; statoIniziale = prima; }
  ultimo = ora;
  if (++clic === 7) {
    clic = 0;
    mostraGriglia(statoIniziale);
    salvaGriglia(statoIniziale);
    return gioca(centro(griglia), griglia);
  }
  mostraGriglia(!prima);
  salvaGriglia(!prima);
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
const gioca = (origine, da) => carica().then(() => window.avventura.apri(da, origine), () => {});

// La tana: dentro la sfera gialla, sotto il sito del 2026, è ancora inizio Duemila.
const apre = document.querySelector('.apre');
const tana = document.createElement('div');
tana.className = 'tana';
tana.setAttribute('aria-hidden', 'true');
const tt = document.createElement('canvas');
tt.width = tt.height = 40;
const invito = document.createElement('p');
invito.className = 'tana-fumetto';
invito.textContent = it ? '💊 🐇 Scopri quant’è profonda la tana del Bianconiglio.' : '💊 🐇 Find out how deep the rabbit hole goes.';
tana.append(tt, invito);
apre.append(tana);
const tx = tt.getContext('2d');
const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const tocco = matchMedia('(hover: none)');
const schermino = ['ddddddddd', 'dsssssssd', 'dsssssssd', 'dsssssssd', 'dsssssssd', 'ddddddddd', '...ddd...', '.ddddddd.'];
let apertura = 0, verso = 0, rafTana = null, attesa = null, richiamo = 0, tieni = 0;
const tinte = { a: [234, 169, 58], b: [243, 196, 109], c: [217, 150, 47], n: [27, 20, 32], r: [36, 27, 43] };
const disegnaTana = t => {
  const e = Math.max(apertura, tocco.matches ? .22 : 0, richiamo);
  const img = tx.createImageData(40, 40), px = img.data;
  if (e > 0) for (let j = 0; j < 40; j++) for (let i = 0; i < 40; i++) {
    const d = Math.hypot(i - 19.5, j - 19.5) / 20;
    if (d >= e) continue;
    const v = 1 - d / e, b = (bayer[j & 3][i & 3] + .5) / 16;
    let c;
    if (v < .3) { if (v / .3 < b) continue; c = b < .4 ? tinte.a : b < .7 ? tinte.b : tinte.c; }
    else if (v < .46) c = (v - .3) / .16 > b ? tinte.n : tinte.c;
    else c = j % 2 ? tinte.r : tinte.n;
    const k = (j * 40 + i) * 4;
    px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = 255;
  }
  tx.putImageData(img, 0, 0);
  if (e <= 0) return;
  if (apertura > .75) {
    const luce = ridotto.matches || Math.floor(t / 120) % 9 ? '#5fb0b0' : '#8fd3d3';
    schermino.forEach((riga, j) => [...riga].forEach((ch, i) => {
      if (ch === '.') return;
      tx.fillStyle = ch === 'd' ? '#9e957d' : luce;
      tx.fillRect(15 + i, 15 + j, 1, 1);
    }));
    if (ridotto.matches || Math.floor(t / 500) % 2) { tx.fillStyle = '#1b1420'; tx.fillRect(17, 18, 3, 1); }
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
  const a = apre.getBoundingClientRect(), h1 = apre.querySelector('h1'), sotto = apre.querySelector('.sotto');
  let x, y, lato;
  if (innerWidth > 960) {
    const s = sotto.getBoundingClientRect(), h = h1.getBoundingClientRect();
    lato = Math.min(200, (s.top - h.top) * .7);
    x = s.left + s.width * .62;
    y = h.top + (s.top - h.top) * .42;
  } else {
    const r = document.createRange();
    r.selectNodeContents(h1);
    const righe = r.getClientRects(), u = righe[righe.length - 1];
    const spazio = apre.querySelector('.apre-testo').getBoundingClientRect().right - u.right;
    if (!u || spazio < 72) { tana.hidden = true; return; }
    lato = Math.min(150, spazio - 8, u.height * 1.5);
    x = u.right + spazio / 2;
    y = u.top + u.height / 2;
  }
  tana.hidden = false;
  Object.assign(tana.style, { left: x - a.left - lato / 2 + 'px', top: y - a.top - lato / 2 + 'px', width: lato + 'px', height: lato + 'px' });
  disegnaTana(0);
};
posizionaTana();
addEventListener('resize', posizionaTana);
document.fonts?.ready.then(posizionaTana);
const centroTana = () => { const r = tana.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; };
let tipo = 'mouse';
tana.addEventListener('pointerdown', e => { tipo = e.pointerType; });
const vicino = e => { const c = centroTana(); return !tana.hidden && Math.hypot(e.clientX - c.x, e.clientY - c.y) < Math.max(160, c.r * 1.6); };
apre.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  if (vicino(e)) { if (!attesa && !verso) attesa = setTimeout(() => muoviTana(1), 350); }
  else { clearTimeout(attesa); attesa = null; if (verso && performance.now() > tieni) muoviTana(0); }
});
apre.addEventListener('pointerleave', () => { clearTimeout(attesa); attesa = null; if (performance.now() > tieni) muoviTana(0); });
tana.addEventListener('click', () => {
  if (tipo === 'mouse' && apertura < .6) return;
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

// Il ritratto saluta e, se si resta un po', suggerisce dove guardare.
const ritratto = document.querySelector('.ritratto');
const foto = ritratto.querySelector('img');
const fumetto = ritratto.querySelector('.saluto');
let inVistaRitratto = false, timerIndizio = null, indizioDato = false;
const suggerisci = () => {
  timerIndizio = null;
  if (!inVistaRitratto || indizioDato) return;
  indizioDato = true;
  ritratto.classList.remove('saluta');
  setTimeout(() => {
    const su = '<a href="#contenuto" tabindex="-1">' + (it ? 'in alto' : 'up top') + '</a>';
    fumetto.innerHTML = '<span class="mano">🕳️</span> <span>' + (it ? 'Psst… sotto la sfera gialla, ' + su + ', è ancora inizio Duemila.' : 'Psst… under the yellow sphere ' + su + ', it’s still the early 2000s.') + '</span>';
    fumetto.querySelector('a').addEventListener('click', e => {
      e.preventDefault();
      scrollTo({ top: 0, behavior: ridotto.matches ? 'auto' : 'smooth' });
      setTimeout(luccica, ridotto.matches ? 0 : 700);
    });
    fumetto.classList.add('indizio');
    ritratto.classList.add('saluta');
  }, 320);
};
const luccica = () => {
  if (tana.hidden || verso) return;
  let n = ridotto.matches ? 5 : 0;
  const batti = () => {
    richiamo = n % 2 ? .12 : .42;
    disegnaTana(0);
    if (++n < 6) setTimeout(batti, 260);
    else setTimeout(() => { richiamo = 0; disegnaTana(0); }, 3500);
  };
  batti();
};
const saluta = () => ritratto.classList.add('saluta');
new IntersectionObserver(([v]) => {
  inVistaRitratto = v.isIntersecting;
  if (!inVistaRitratto) { clearTimeout(timerIndizio); timerIndizio = null; return; }
  if (!ritratto.classList.contains('saluta')) foto.complete ? saluta() : foto.addEventListener('load', saluta, { once: true });
  if (!indizioDato && !timerIndizio) timerIndizio = setTimeout(suggerisci, 3000);
}, { threshold: .5 }).observe(ritratto);

function centro(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

console.log('%c' + (it
  ? 'Ciao, curioso del codice! 👋\nNiente framework: solo HTML, CSS e JavaScript.\nIl sorgente è su https://github.com/stefanocarotenuto/portfolio\nC’è un segreto: fermati un attimo al centro della sfera gialla. Oppure clicca sette volte di fila su «Griglia».'
  : 'Hi, code-curious friend! 👋\nNo framework: just HTML, CSS and JavaScript.\nThe source is on https://github.com/stefanocarotenuto/portfolio\nThere’s a secret: rest your pointer in the middle of the yellow sphere. Or click «Grid» seven times in a row.'),
  'font: 500 13px/1.6 system-ui, sans-serif; padding: 8px 12px; border-left: 4px solid #eaa93a');

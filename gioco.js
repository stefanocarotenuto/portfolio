/* Un'avventura punta e clicca d'inizio Duemila: pixel art, musica e testi originali, senza immagini né librerie. */
(() => {
  const it = document.documentElement.lang === 'it';
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

  const T = it ? {
    titolo: 'Avventura punta e clicca d’inizio Duemila',
    aiuto: 'Scegli un verbo, poi qualcosa nella stanza.',
    musica: 'Musica', esci: 'Torna al 2026',
    scena: 'Una stanza d’inizio Duemila. A sinistra uno stereo, un cane che dorme su un tappeto e uno scaffale di libri. Al centro un poster «Under construction», un orologio da parete e una scrivania con un monitor a tubo catodico, un modem, una moka e una tazza; per terra un giornale. A destra una finestra sul Vesuvio al tramonto, con un pino marittimo e le luci dei paesi sul mare.',
    verbi: { guarda: 'Guarda', prendi: 'Prendi', usa: 'Usa', parla: 'Parla' },
    gruppi: { verbi: 'Verbi', stanza: 'Nella stanza', tasca: 'Inventario' },
    vuota: 'Niente in tasca.', vai: 'Vai verso', con: 'con',
    nomi: { finestra: 'finestra', poster: 'poster', libro: 'libro di Zeldman', monitor: 'monitor', moka: 'moka', tazza: 'tazza', tazzaPiena: 'tazza di caffè', tazzaVuota: 'tazza vuota', orologio: 'orologio', modem: 'modem', cane: 'cane', radio: 'stereo', giornale: 'giornale' },
    inizio: 'Inizio Duemila. Il mio primo sito non passa la validazione. Vediamo che si può fare.',
    base: {
      guarda: ['Niente di speciale.'],
      prendi: ['Meglio lasciarlo dov’è.', 'Non mi serve.'],
      usa: ['Non funziona così.', 'Non succede niente.'],
      parla: ['Non risponde.', 'Silenzio. Imbarazzante.'],
      con: 'Non credo che funzioni.', gia: 'Ce l’ho già.'
    },
    o: {
      finestra: {
        guarda: 'Il Vesuvio che al tramonto diventa rosa. Il miglior sfondo del desktop, e non devo nemmeno scaricarlo.',
        ufo: 'Un UFO dietro il Vesuvio? Domani lo leggo su «Strano ma Web».',
        prendi: 'Il panorama non entra nell’inventario. Ci ho provato.',
        usa: 'Se la apro entra il profumo di sfogliatelle e non lavoro più.',
        parla: 'Ciao, Vesuvio. Tu resti, i browser passano.',
        giornale: 'Coprire il Vesuvio con un giornale? Mai.'
      },
      poster: {
        guarda: 'Un poster «Under construction»: all’inizio del Duemila ogni sito era in costruzione. Il mio lo è ancora.',
        prendi: 'Resta lì: copre una crepa e dà il tono alla stanza.',
        usa: 'Lo raddrizzo. Era storto come il mio HTML.',
        parla: 'Gli chiedo quando finiscono i lavori. Come ogni cantiere, non risponde.'
      },
      libro: {
        guarda: 'Il libro di Jeffrey Zeldman sugli standard web. Dicono che dopo averlo letto le tabelle tornano al loro mestiere: i dati, non l’impaginazione.',
        tasca: 'HTML per la struttura, CSS per l’aspetto, tabelle solo per i dati. Le tavole, invece, per il pranzo della domenica.',
        prendi: 'Preso. Pesa quanto tre anni di impaginazione a tabelle.',
        sfoglia: 'Un mattone sugli standard web. Va letto, non sfogliato.',
        leggi: 'Lo leggo tutto d’un fiato. HTML per la struttura, CSS per l’aspetto, tabelle solo per i dati. Ora so cosa fare.',
        sonno: 'Leggo tre righe e mi si chiudono gli occhi. Prima un caffè.',
        letto: 'L’ho già letto. Ora tocca al monitor.',
        usa: 'Prima lo prendo.',
        parla: 'Con i libri parlo solo dopo mezzanotte.'
      },
      monitor: {
        guarda: 'Il mio primo sito: impaginato con tabelle dentro tabelle, un GIF che gira e un contatore di visite. Bellissimo, finché non lo apri in un altro browser.',
        valido: 'Valido. Lo guardo e lo riguardo.',
        usa: 'Lancio il validatore: 147 errori. Mi servono un caffè e un buon libro.',
        sveglio: 'Ora sono sveglio, ma la pagina sta ancora in piedi su un’impalcatura di tabelle. Mi serve un buon libro.',
        nonLetto: 'Lancio il validatore: 147 errori. Il libro ce l’ho, ma non l’ho ancora letto.',
        dopo: 'Lo ricarico solo per rivedere i bollini.',
        prendi: 'È un CRT da 17 pollici. Pesa più della scrivania.',
        parla: '«Per favore, funziona in tutti i browser.» Non mi ascolta.',
        caffeManca: 'Lancio il validatore: 147 errori. Il libro ce l’ho, ma senza caffè non arrivo a pagina due.',
        tazza: 'Una tazza vuota non valida niente. Prima la riempio.',
        vinci1: 'Riscrivo la pagina: le tabelle tornano ai dati, l’impaginazione passa al CSS. Rilancio il validatore…',
        vinci2: 'Valido! E guarda: un UFO se ne va dal Vesuvio. Domani finisco su «Strano ma Web».',
        giornale: 'Il validatore non accetta fonti di questo tipo.'
      },
      moka: {
        guarda: 'La moka, appena tolta dal fuoco. Senza caffè non valido niente.',
        prendi: 'Scotta! Il caffè si versa, non si prende in mano.',
        usa: 'Mi serve qualcosa in cui versarlo.',
        versa: 'Verso il caffè nella tazza. Già il profumo vale mezzo validatore.',
        gia: 'La tazza è già piena.',
        basta: 'Un caffè basta. Il secondo a sito validato.',
        vuota: 'La moka è vuota: il caffè ora è nella tazza.',
        prendiVuota: 'È ancora calda, e comunque è vuota.',
        parla: 'Borbotta. Vuol dire che è pronto.',
        zitta: 'Non borbotta più. Ha dato tutto.'
      },
      tazza: {
        guarda: 'La mia tazza dei Rolling Stones, con la linguaccia. Ci entra tanto caffè, ma finché il sito non è valido niente «Satisfaction».',
        prendi: 'Presa. C’è posto per il caffè e per il rock’n’roll.',
        piena: 'Caffè fumante. Manca solo berlo.',
        bevuta: 'Vuota. Ora il caffè lavora per me.',
        usa: 'Prima la prendo.',
        bevi: 'Un sorso e le specifiche del W3C diventano quasi leggibili.',
        finita: 'È finito. Come la banda del modem.',
        parla: 'Le chiedo un caffè. Mi fa la linguaccia.'
      },
      orologio: {
        guarda: 'È fermo alle tre da anni, ma due volte al giorno segna l’ora giusta.',
        giusto: 'Sono le tre in punto: oggi l’orologio ha ragione. Segno la data.',
        prendi: 'Lo lascio lì. Prima o poi tocca a lui avere ragione.',
        usa: 'Gli do un colpetto. Le lancette non si muovono, ma almeno ci ho provato.',
        parla: 'Gli chiedo che ore sono. Ha ragione solo due volte al giorno, e non è questo il momento.'
      },
      modem: {
        guarda: 'Un modem a 56k. Le lucine sono la cosa più veloce che ha.',
        prendi: 'Lo lascio: finché è collegato il telefono di casa è occupato. È una funzione, non un errore.',
        usa: 'Mi collego. Biiip, crrr, shhhh. Mentre negozia la connessione faccio in tempo a scrivere un altro sito.',
        parla: 'Gli parlo e mi risponde fischiando. Secondo il giornale sono gli alieni.'
      },
      cane: {
        guarda: 'Il cane. Dorme sul tappeto da quando ho iniziato il sito. Ogni tanto sogna e muove le zampe.',
        prendi: 'Pesa venti chili e ha deciso che il tappeto è suo.',
        usa: 'Gli lancio una pallina. Non si alza: è in risparmio energetico.',
        parla: 'Gli spiego la differenza tra div e table. Scodinzola: per lui va bene tutto.',
        giornale: 'Sa benissimo cosa si fa con un giornale. Meglio di no.',
        tazza: 'Annusa la tazza e torna a dormire. Il caffè non è roba da cani.'
      },
      radio: {
        guarda: 'Uno stereo con un CD masterizzato. Sopra, a pennarello: «musica per lavorare».',
        prendi: 'Troppo pesante. E poi chi suona?',
        accendi: 'Musica!',
        spegni: 'Silenzio. Ora si sente solo il modem.',
        parla: '«Metti qualcosa di allegro.» Lo fa sempre.'
      },
      giornale: {
        guarda: 'Il settimanale «Strano ma Web». In prima pagina: «GLI ALIENI IMPAGINANO CON LE TABELLE». Lo sapevo.',
        leggi: [
          '«Il fischio del modem è un messaggio dallo spazio, dicono gli esperti.» Gli esperti sono il cugino del direttore.',
          '«Trovato un sito identico in tutti i browser. La scienza non sa spiegarlo.»',
          '«Il GIF “in costruzione” è sempre lo stesso dal 1996: gli operai sono in sciopero.»',
          'Oroscopo: «Oggi il tuo codice passerà la validazione, se bevi qualcosa di caldo e leggi un classico».'
        ],
        prendi: 'Preso. Le notizie incredibili vanno conservate.',
        usa: 'Prima lo prendo.',
        parla: 'Leggo i titoli ad alta voce. Il cane alza un orecchio.'
      }
    },
    fine: {
      titolo: 'Fine',
      testo: 'Il sito è valido, il web d’inizio Duemila è salvo e gli alieni sono tornati a casa.',
      nota: 'Un omaggio alle avventure grafiche degli anni Ottanta e Novanta e al web dei primi anni Duemila.',
      ancora: 'Gioca ancora', torna: 'Torna al 2026'
    }
  } : {
    titolo: 'An early-2000s point-and-click adventure',
    aiuto: 'Pick a verb, then something in the room.',
    musica: 'Music', esci: 'Back to 2026',
    scena: 'A room in the early 2000s. On the left, a stereo, a dog asleep on a rug and a bookshelf. In the middle, an «Under construction» poster, a wall clock and a desk with a CRT monitor, a modem, a moka pot and a mug; a newspaper on the floor. On the right, a window on Vesuvius at sunset, with an umbrella pine and the lights of the towns by the sea.',
    verbi: { guarda: 'Look at', prendi: 'Pick up', usa: 'Use', parla: 'Talk to' },
    gruppi: { verbi: 'Verbs', stanza: 'In the room', tasca: 'Inventory' },
    vuota: 'Pockets empty.', vai: 'Walk to', con: 'on',
    nomi: { finestra: 'window', poster: 'poster', libro: 'Zeldman’s book', monitor: 'monitor', moka: 'moka pot', tazza: 'mug', tazzaPiena: 'mug of coffee', tazzaVuota: 'empty mug', orologio: 'clock', modem: 'modem', cane: 'dog', radio: 'stereo', giornale: 'newspaper' },
    inizio: 'The early 2000s. My first website fails validation. Let’s see what can be done.',
    base: {
      guarda: ['Nothing special.'],
      prendi: ['Better leave it where it is.', 'I don’t need that.'],
      usa: ['That doesn’t work.', 'Nothing happens.'],
      parla: ['No answer.', 'Silence. Awkward.'],
      con: 'I don’t think that will work.', gia: 'I already have it.'
    },
    o: {
      finestra: {
        guarda: 'Vesuvius turning pink at sunset. The best wallpaper ever, and I didn’t even have to download it.',
        ufo: 'A UFO behind Vesuvius? I’ll read about it in «Strange but Web» tomorrow.',
        prendi: 'The view won’t fit in my inventory. I tried.',
        usa: 'If I open it, the smell of sfogliatelle comes in and I stop working.',
        parla: 'Hello, Vesuvius. You stay, browsers come and go.',
        giornale: 'Cover up Vesuvius with a newspaper? Never.'
      },
      poster: {
        guarda: 'An «Under construction» poster. In the early 2000s every site was. Mine still is.',
        prendi: 'It stays: it covers a crack and sets the mood.',
        usa: 'I straighten it. It was as crooked as my HTML.',
        parla: 'I ask when the work will be finished. Like every building site, it doesn’t answer.'
      },
      libro: {
        guarda: 'Jeffrey Zeldman’s book on web standards. They say once you read it, tables go back to their real job: data, not layout.',
        tasca: 'HTML for structure, CSS for presentation, tables only for data. The other kind of table is for Sunday lunch.',
        prendi: 'Got it. It weighs as much as three years of table layouts.',
        sfoglia: 'A brick of a book on web standards. It needs reading, not skimming.',
        leggi: 'I read it in one go. HTML for structure, CSS for presentation, tables only for data. Now I know what to do.',
        sonno: 'I read three lines and my eyes close. Coffee first.',
        letto: 'I’ve already read it. Now it’s the monitor’s turn.',
        usa: 'First I’ll pick it up.',
        parla: 'I only talk to books after midnight.'
      },
      monitor: {
        guarda: 'My first website: laid out with tables inside tables, a spinning GIF and a visitor counter. Beautiful, until you open it in another browser.',
        valido: 'Valid. I keep looking at it.',
        usa: 'I run the validator: 147 errors. I need a coffee and a good book.',
        sveglio: 'I’m awake now, but the page still stands on scaffolding made of tables. I need a good book.',
        nonLetto: 'I run the validator: 147 errors. I’ve got the book, but I haven’t read it yet.',
        dopo: 'I reload it just to see the badges again.',
        prendi: 'It’s a 17-inch CRT. It weighs more than the desk.',
        parla: '«Please, work in every browser.» It isn’t listening.',
        caffeManca: 'I run the validator: 147 errors. I’ve got the book, but without coffee I won’t make it past page two.',
        tazza: 'An empty mug won’t validate anything. I’ll fill it first.',
        vinci1: 'I rewrite the page: tables go back to data, layout moves to CSS. Running the validator again…',
        vinci2: 'Valid! And look: a UFO is leaving Vesuvius. Tomorrow I’ll be in «Strange but Web».',
        giornale: 'The validator doesn’t accept sources like this.'
      },
      moka: {
        guarda: 'The moka pot, just off the stove. Without coffee I validate nothing.',
        prendi: 'Ouch! Coffee gets poured, not grabbed.',
        usa: 'I need something to pour it into.',
        versa: 'I pour the coffee into the mug. The smell alone is worth half a validator.',
        gia: 'The mug is already full.',
        basta: 'One coffee is enough. The second one when the site validates.',
        vuota: 'The moka pot is empty: the coffee is in the mug now.',
        prendiVuota: 'Still hot, and empty anyway.',
        parla: 'It’s gurgling. That means it’s ready.',
        zitta: 'No more gurgling. It gave its all.'
      },
      tazza: {
        guarda: 'My Rolling Stones mug, tongue and all. It holds plenty of coffee, but I can’t get no satisfaction until the site validates.',
        prendi: 'Got it. Room for coffee and rock’n’roll.',
        piena: 'Steaming coffee. I just need to drink it.',
        bevuta: 'Empty. The coffee is working for me now.',
        usa: 'First I’ll pick it up.',
        bevi: 'One sip and the W3C specs become almost readable.',
        finita: 'All gone. Like the modem’s bandwidth.',
        parla: 'I ask it for a coffee. It sticks its tongue out at me.'
      },
      orologio: {
        guarda: 'It stopped at three o’clock years ago, but it’s still right twice a day.',
        giusto: 'It’s three o’clock sharp: today the clock is right. I’ll mark the date.',
        prendi: 'I’ll leave it there. Sooner or later it’ll be right again.',
        usa: 'I give it a tap. The hands don’t move, but at least I tried.',
        parla: 'I ask it the time. It’s only right twice a day, and this isn’t one of those times.'
      },
      modem: {
        guarda: 'A 56k modem. The blinking lights are the fastest thing about it.',
        prendi: 'I’ll leave it: while it’s connected, the home phone is busy. It’s a feature, not a bug.',
        usa: 'Dialling up. Beeep, krrr, shhhh. While it negotiates, I could build another website.',
        parla: 'I talk to it and it whistles back. According to the newspaper, it’s aliens.'
      },
      cane: {
        guarda: 'The dog. It has been asleep on the rug since I started the site. Now and then it dreams and paddles its paws.',
        prendi: 'It weighs twenty kilos and has decided the rug is its own.',
        usa: 'I throw it a ball. It doesn’t get up: power-saving mode.',
        parla: 'I explain the difference between div and table. It wags its tail: anything is fine by the dog.',
        giornale: 'It knows exactly what a newspaper is for. Better not.',
        tazza: 'It sniffs the mug and goes back to sleep. Coffee isn’t for dogs.'
      },
      radio: {
        guarda: 'A stereo with a burned CD. On it, in marker: «music for working».',
        prendi: 'Too heavy. And who would play the music?',
        accendi: 'Music!',
        spegni: 'Silence. Now I can only hear the modem.',
        parla: '«Play something cheerful.» It always does.'
      },
      giornale: {
        guarda: 'The weekly «Strange but Web». Front page: «ALIENS USE TABLES FOR LAYOUT». I knew it.',
        leggi: [
          '«Modem whistle is a message from space, say experts.» The experts are the editor’s cousin.',
          '«Website found that looks the same in every browser. Science has no explanation.»',
          '«The “under construction” GIF hasn’t changed since 1996: the workers are on strike.»',
          'Horoscope: «Today your code will pass validation, if you drink something hot and read a classic».'
        ],
        prendi: 'Got it. Incredible news deserves to be kept.',
        usa: 'First I’ll pick it up.',
        parla: 'I read the headlines aloud. The dog lifts one ear.'
      }
    },
    fine: {
      titolo: 'The End',
      testo: 'The site is valid, the early-2000s web is saved and the aliens have gone home.',
      nota: 'A homage to the graphic adventures of the eighties and nineties and the web of the early 2000s.',
      ancora: 'Play again', torna: 'Back to 2026'
    }
  };

  /* ---------- stile ---------- */
  const stile = document.createElement('style');
  stile.textContent = `
.avv { position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: #1b1420; color: #f3e9d2; font: 700 15px/1.4 ui-monospace, "SF Mono", Menlo, Consolas, monospace; letter-spacing: 0; overflow: auto; }
.avv[open] { display: grid; grid-template-rows: auto minmax(150px, 1fr) auto auto; }
.avv::backdrop { background: #1b1420; }
.avv * { box-sizing: border-box; }
.avv p, .avv h2 { margin: 0; }
.avv button { padding: 6px 10px; border: 2px solid #4b3b55; border-radius: 0; background: #241b2b; color: #f3e9d2; font: inherit; text-align: left; cursor: pointer; }
.avv button:hover { border-color: #eaa93a; }
.avv button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.avv-testa { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding: 10px 16px; border-bottom: 2px solid #2f2438; }
.avv-testa h2 { color: #eaa93a; font: inherit; font-size: 16px; letter-spacing: .1em; text-transform: uppercase; }
.avv-aiuto { margin-right: auto; color: #b9a9c4; font-weight: 400; font-size: 13px; }
.avv-testa button[aria-pressed="false"] { color: #a395ad; text-decoration: line-through; }
.avv .avv-esci { display: inline-flex; align-items: center; gap: 10px; border-color: #eaa93a; background: #eaa93a; color: #1b1420; }
.avv .avv-esci:hover { border-color: #fff; }
.avv-esci kbd { padding: 1px 6px; border: 2px solid currentColor; font: inherit; font-size: 12px; }
.avv-scena { display: grid; place-items: center; min-height: 0; overflow: hidden; padding: 8px; }
.avv-quadro { position: relative; }
.avv canvas { display: block; width: 100%; height: 100%; image-rendering: pixelated; cursor: crosshair; touch-action: manipulation; }
.avv-battuta { position: absolute; bottom: 47%; max-width: 60%; color: #eaa93a; font-size: var(--testo, 16px); line-height: 1.3; text-align: center; text-shadow: 2px 0 #000, -2px 0 #000, 0 2px #000, 0 -2px #000, 2px 2px #000, -2px -2px #000, 2px -2px #000, -2px 2px #000; transform: translateX(-50%); pointer-events: none; text-wrap: balance; }
.avv-frase { min-height: 2.4em; padding: 6px 16px; color: #d6c4e0; text-align: center; }
.avv-comandi { display: grid; grid-template-columns: auto minmax(10em, 1fr) minmax(0, 2fr); gap: 12px 32px; padding: 4px 16px 16px; }
.avv-gruppo h3 { margin: 0 0 6px; color: #9f90b0; font-weight: 400; font-size: 12px; line-height: 1.4; letter-spacing: .1em; text-transform: uppercase; }
.avv-gruppo > div { display: flex; flex-wrap: wrap; gap: 6px; }
.avv-verbi > div { display: grid; grid-template-columns: repeat(2, minmax(8.5em, auto)); }
.avv-verbi button[aria-pressed="true"] { border-color: #eaa93a; background: #eaa93a; color: #1b1420; }
.avv-tasca button { border-color: #eaa93a; }
.avv-tasca p { color: #9f90b0; font-weight: 400; }
.avv-stanza button { padding: 4px 8px; font-size: 13px; }
.avv-fine { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 18px; padding: 24px; background: rgb(27 20 32 / .95); text-align: center; }
.avv-fine[hidden] { display: none; }
.avv-fine h2 { color: #eaa93a; font: inherit; font-size: clamp(32px, 7vw, 72px); letter-spacing: .12em; text-transform: uppercase; }
.avv-fine p { max-width: 36em; }
.avv-fine .avv-nota { color: #b9a9c4; font-weight: 400; font-size: 13px; }
.avv-fine div { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.avv-fine ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0; padding: 0; list-style: none; }
.avv-fine li { display: flex; width: 88px; height: 31px; border: 1px solid #000; font: 700 9px/1 Verdana, Geneva, sans-serif; text-transform: uppercase; }
.avv-fine li b { display: grid; place-items: center; padding: 0 4px; background: #fff; color: #2a579d; }
.avv-fine li i { display: grid; flex: 1; place-items: center; background: #2a579d; color: #fff; font-size: 8px; font-style: normal; }
.avv-fine li:nth-child(2) i { background: #c8501a; }
.avv-fine li:nth-child(3) i { background: #2f7d32; }
.avv-fine li:nth-child(4) i { background: #b01e1e; }
.avv-vh { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.avv-velo { position: fixed; inset: 0; z-index: 2147483000; width: 100vw; height: 100vh; pointer-events: none; }
.avv.entra { opacity: 0; }
.avv.entra::backdrop { background: transparent; }
@media (max-width: 1279px) {
  .avv-testa h2 { margin-right: auto; }
  .avv-aiuto { order: 3; flex-basis: 100%; margin-top: -4px; }
}
@media (max-width: 900px) {
  .avv-comandi { grid-template-columns: auto minmax(0, 1fr); }
  .avv-stanza { grid-column: 1 / -1; }
}
@media (max-width: 640px) {
  .avv-testa { padding: 8px 12px; }
  .avv-testa h2 { font-size: 13px; letter-spacing: .06em; }
  .avv-aiuto { order: 3; flex-basis: 100%; }
  .avv[open] { grid-template-rows: auto auto auto auto; align-content: start; }
  .avv-scena { padding: 8px 0 0; }
  .avv-comandi { grid-template-columns: minmax(0, 1fr); padding-inline: 12px; }
  .avv-verbi > div { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .avv-battuta { max-width: 84%; }
}`;
  document.head.append(stile);

  /* ---------- struttura ---------- */
  const crea = (tag, props = {}, ...figli) => { const el = Object.assign(document.createElement(tag), props); el.append(...figli); return el; };
  const finestra = crea('dialog', { className: 'avv' });
  finestra.setAttribute('aria-labelledby', 'avv-titolo');
  finestra.setAttribute('lang', it ? 'it' : 'en');
  const bMusica = crea('button', { type: 'button', textContent: T.musica });
  const bEsci = crea('button', { type: 'button', className: 'avv-esci' }, '↩ ' + T.esci, crea('kbd', { textContent: 'Esc' }));
  const tela = crea('canvas', { width: 320, height: 144 });
  tela.setAttribute('role', 'img');
  tela.setAttribute('aria-label', T.scena);
  const battuta = crea('p', { className: 'avv-battuta' });
  battuta.setAttribute('aria-hidden', 'true');
  const quadro = crea('div', { className: 'avv-quadro' }, tela, battuta);
  const scena = crea('div', { className: 'avv-scena' }, quadro);
  const frase = crea('p', { className: 'avv-frase' });
  frase.setAttribute('aria-hidden', 'true');
  const voce = crea('p', { className: 'avv-vh' });
  voce.setAttribute('aria-live', 'polite');
  const gruppo = (classe, titolo) => {
    const id = 'avv-' + classe, box = crea('div');
    const g = crea('section', { className: 'avv-gruppo avv-' + classe }, crea('h3', { id, textContent: titolo }), box);
    g.setAttribute('aria-labelledby', id);
    return [g, box];
  };
  const [gVerbi, boxVerbi] = gruppo('verbi', T.gruppi.verbi);
  const [gTasca, boxTasca] = gruppo('tasca', T.gruppi.tasca);
  const [gStanza, boxStanza] = gruppo('stanza', T.gruppi.stanza);
  const bottoniVerbi = Object.entries(T.verbi).map(([v, testo]) => {
    const b = crea('button', { type: 'button', textContent: testo });
    b.dataset.verbo = v;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => scegliVerbo(verbo === v ? null : v));
    boxVerbi.append(b);
    return b;
  });
  const fineTitolo = crea('h2', { id: 'avv-fine', textContent: T.fine.titolo, tabIndex: -1 });
  const bAncora = crea('button', { type: 'button', textContent: T.fine.ancora });
  const bTorna = crea('button', { type: 'button', className: 'avv-esci', textContent: '↩ ' + T.fine.torna });
  const bollini = crea('ul');
  bollini.innerHTML = '<li><b>web</b><i>standards</i></li><li><b>CSS</b><i>layout</i></li><li><b>tables</b><i>for data</i></li><li><b>any</b><i>browser</i></li>';
  const fine = crea('section', { className: 'avv-fine', hidden: true }, fineTitolo, crea('p', { textContent: T.fine.testo }), bollini, crea('p', { className: 'avv-nota', textContent: T.fine.nota }), crea('div', {}, bAncora, bTorna));
  fine.setAttribute('aria-labelledby', 'avv-fine');
  finestra.append(
    crea('div', { className: 'avv-testa' }, crea('h2', { id: 'avv-titolo', textContent: T.titolo }), crea('p', { className: 'avv-aiuto', textContent: T.aiuto }), bMusica, bEsci),
    scena, frase,
    crea('div', { className: 'avv-comandi' }, gVerbi, gTasca, gStanza),
    voce, fine
  );
  document.body.append(finestra);

  const adatta = () => {
    const w = scena.clientWidth - (innerWidth > 640 ? 16 : 0), h = scena.clientHeight - 8;
    let k = innerWidth <= 640 ? w / 320 : Math.max(.5, Math.min(w / 320, h / 144));
    if (k >= 2 && Math.floor(k) / k > .86) k = Math.floor(k);
    quadro.style.width = Math.floor(320 * k) + 'px';
    quadro.style.height = Math.floor(144 * k) + 'px';
    quadro.style.setProperty('--testo', Math.max(12, Math.min(24, k * 4.6)) + 'px');
  };
  new ResizeObserver(adatta).observe(scena);

  /* ---------- disegno ---------- */
  const W = 320, H = 144, PIEDI = 140;
  const g = tela.getContext('2d');
  const fondo = crea('canvas', { width: W, height: H });
  const f = fondo.getContext('2d');
  const r = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const dipingi = (c, righe, colori, x, y) => righe.forEach((riga, j) => [...riga].forEach((ch, i) => { if (colori[ch]) r(c, x + i, y + j, 1, 1, colori[ch]); }));
  // Ogni sprite si dipinge una volta sola su un canvas e poi si copia: così resta fluido anche sui telefoni.
  const cache = new Map(), conBordo = new WeakSet();
  // Un filo di luce calda dal lato della finestra e un'ombra dall'altro danno volume ai personaggi.
  const bordoLuce = img => {
    const c = img.getContext('2d'), d = c.getImageData(0, 0, img.width, img.height), p = d.data, w = img.width;
    const mescola = (i, [r0, g0, b0], k) => { p[i] += (r0 - p[i]) * k; p[i + 1] += (g0 - p[i + 1]) * k; p[i + 2] += (b0 - p[i + 2]) * k; };
    for (let y = 0; y < img.height; y++) {
      let a = -1, b = -1;
      for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3]) { if (a < 0) a = x; b = x; }
      if (a < 0) continue;
      mescola((y * w + b) * 4, [255, 196, 150], .32);
      if (b - a > 2) mescola((y * w + a) * 4, [24, 14, 30], .25);
    }
    c.putImageData(d, 0, 0);
  };
  const mappa = (c, righe, colori, x, y) => {
    if (c !== g) return dipingi(c, righe, colori, x, y);
    let perColori = cache.get(righe);
    if (!perColori) cache.set(righe, perColori = new Map());
    let img = perColori.get(colori);
    if (!img) {
      img = crea('canvas', { width: Math.max(...righe.map(riga => riga.length)), height: righe.length });
      dipingi(img.getContext('2d'), righe, colori, 0, 0);
      if (conBordo.has(righe)) bordoLuce(img);
      perColori.set(colori, img);
    }
    c.drawImage(img, Math.round(x), Math.round(y));
  };
  const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const soglia = (x, y) => (bayer[y & 3][x & 3] + .5) / 16;
  const sfuma = (c, x0, y0, x1, y1, colori) => {
    for (let y = y0; y < y1; y++) {
      const t = (y - y0) / (y1 - y0) * (colori.length - 1), i = Math.floor(t), q = t - i;
      for (let x = x0; x < x1; x++) r(c, x, y, 1, 1, q > soglia(x, y) ? colori[Math.min(i + 1, colori.length - 1)] : colori[i]);
    }
  };
  const profilo = (punti, x) => {
    for (let i = 1; i < punti.length; i++) {
      const [x0, y0] = punti[i - 1], [x1, y1] = punti[i];
      if (x >= x0 && x <= x1 && x1 > x0) return Math.round(y0 + (y1 - y0) * (x - x0) / (x1 - x0));
    }
    return null;
  };

  // Il Vesuvio visto da Napoli: a sinistra il Monte Somma, poi la sella e il Gran Cono con la cima tronca.
  // Scala: l'avatar è alto 60 pixel, circa 1,75 m, quindi un pixel vale circa 3 cm. Gli oggetti con cui si gioca
  // sono un po' più grandi del vero, come nelle avventure di allora, per vederli e cliccarli bene.
  const MARE = 62;
  const vesuvio = [[236, 62], [240, 60], [244, 57], [247, 54], [249, 52], [251, 51], [252, 52], [254, 50], [256, 51], [258, 49], [260, 51], [263, 53], [265, 52], [268, 48], [270, 46], [272, 45], [275, 46], [277, 45], [279, 46], [282, 49], [285, 52], [288, 55], [288, 62]];
  const SOMMA = 264;
  const luciPaesi = Array.from({ length: 30 }, (_, k) => [214 + (k * 37) % 74, MARE - 1 - (k * 7) % 2, k % 3 ? '#ffd98a' : '#ffb35c']).filter(([x]) => x < 218 || x > 222);
  const libriSopra = [[20, 2, 8, '#3f6e8f'], [22, 3, 7, '#a3463d'], [25, 2, 9, '#d8c27a'], [27, 2, 7, '#4f7c4c'], [29, 3, 8, '#7c5a96'], [42, 2, 8, '#2f4b68'], [44, 2, 6, '#9a3a5a'], [46, 3, 8, '#5d8a8a']];
  const libriSotto = [[20, 3, 9, '#5d8a8a'], [23, 2, 8, '#c9b48a'], [25, 2, 7, '#a3463d'], [27, 3, 9, '#355a7a'], [30, 2, 8, '#d8c27a'], [32, 2, 7, '#4f7c4c'], [34, 3, 8, '#7c5a96'], [37, 2, 9, '#2f4b68'], [52, 2, 8, '#c96f3a'], [54, 3, 7, '#3f6e8f'], [57, 2, 9, '#9a3a5a']];

  // Numeri pseudocasuali ma fissi, per dare a ogni tavola e a ogni venatura il suo carattere.
  const caso = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  // Ombra morbida: più è forte, più scurisce.
  const ombra = (c, x0, y0, w, h, forza = .5) => r(c, x0, y0, w, h, `rgba(18,8,22,${(forza * .5).toFixed(2)})`);

  const disegnaFondo = () => {
    // muro: carta da parati a righe con un motivo minuto, più scura verso il soffitto
    sfuma(f, 0, 0, W, 102, ['#4a3044', '#553a4d', '#5d3d53', '#5d3d53', '#603f56']);
    for (let x = 6; x < W; x += 12) r(f, x, 0, 1, 102, 'rgba(28,12,28,.22)');
    for (let x = 0; x < W; x += 12) for (let y = 3 + (x / 12 % 2) * 6; y < 100; y += 12) {
      r(f, x, y, 1, 1, 'rgba(255,214,228,.09)'); r(f, x - 1, y + 1, 3, 1, 'rgba(255,214,228,.06)'); r(f, x, y + 2, 1, 1, 'rgba(255,214,228,.09)');
    }
    // battiscopa
    r(f, 0, 102, W, 6, '#3c2636'); r(f, 0, 102, W, 1, '#6b4a60'); r(f, 0, 103, W, 1, '#4a3044'); r(f, 0, 107, W, 1, '#2a1a26');
    // pavimento in listoni: ogni tavola ha il suo tono e le sue venature
    const toni = ['#6e4a31', '#74503a', '#684530', '#79543a', '#6b4830'];
    for (let y = 108, k = 0; y < H; y += 7, k++) {
      for (let x0 = (k % 2) * 24 - 48; x0 < W; x0 += 48) {
        const a = Math.max(0, x0), b = Math.min(W, x0 + 48);
        if (b <= a) continue;
        r(f, a, y, b - a, 7, toni[Math.floor(caso(x0 + 99, k) * toni.length)]);
        r(f, a, y + 1, b - a, 1, 'rgba(255,214,160,.07)');
        for (let v = 0; v < 3; v++) {
          const vy = y + 2 + Math.floor(caso(x0 + v, k * 7) * 4), vx = x0 + Math.floor(caso(k, x0 + v * 3) * 34), l = 6 + Math.floor(caso(vx, vy) * 14);
          const da = Math.max(a, vx), fino = Math.min(b, vx + l);
          if (fino > da) r(f, da, vy, fino - da, 1, 'rgba(42,20,10,.2)');
        }
        if (x0 >= 0) r(f, x0, y, 1, 7, '#4f3423');
      }
      r(f, 0, y, W, 1, '#523726');
    }
    r(f, 0, 108, W, 1, '#2e1d16');
    // finestra, circa 2,4 × 1,3 m con il davanzale a 90 cm: cielo al tramonto alle spalle di chi guarda, Vesuvio acceso di rosa
    r(f, 210, 30, 82, 50, '#e3cfa6');
    r(f, 210, 30, 82, 1, '#f3e6c8'); r(f, 210, 30, 1, 50, '#f3e6c8');
    r(f, 288, 32, 4, 48, '#b49c76');
    r(f, 210, 76, 82, 4, '#b49c76');
    sfuma(f, 214, 34, 288, MARE, ['#352d5c', '#56407a', '#8a5482', '#c47284', '#e69a88', '#f3be98']);
    [[218, 36], [230, 38], [241, 35], [262, 37], [283, 36], [224, 41]].forEach(([x, y]) => r(f, x, y, 1, 1, '#f3e9d2'));
    for (let x = 214; x < 288; x++) {
      const yv = profilo(vesuvio, x);
      if (yv == null) continue;
      for (let y = yv; y < MARE; y++) {
        const q = (y - 44) / (MARE - 44), c = x < SOMMA ? ['#c07a86', '#9c5c78', '#7d4a6c', '#63405f', '#523758'] : ['#eba590', '#cc7680', '#a55c77', '#7c476a', '#5e3b60'];
        const t = Math.max(0, q) * (c.length - 1), i = Math.floor(t);
        r(f, x, y, 1, 1, t - i > soglia(x, y) ? c[Math.min(i + 1, c.length - 1)] : c[i]);
      }
      r(f, x, yv, 1, 1, x >= 270 && x <= 279 ? '#f8c8aa' : x < SOMMA ? '#d08c8e' : '#eca694');
    }
    [270, 273, 276, 280, 283].forEach((x, k) => { const y0 = profilo(vesuvio, x) + 2; for (let y = y0; y < y0 + 3 + k % 2 * 2; y++) if ((x + y) % 2) r(f, x, y, 1, 1, '#8e4f6c'); });
    // mare con il riflesso del cielo e della montagna
    r(f, 214, MARE, 74, 76 - MARE, '#3b4a7e');
    for (let y = MARE + 1; y < 76; y += 2) for (let x = 214 + (y * 5) % 7; x < 285; x += 7) r(f, x, y, 3, 1, y < 68 ? '#7c5a86' : '#4d5a8e');
    for (let x = 236; x < 288; x++) { const yv = profilo(vesuvio, x); if (yv == null) continue; const h = Math.round((MARE - yv) * .35); for (let y = MARE; y < MARE + h; y++) if ((x + y) % 2) r(f, x, y, 1, 1, '#6e4a72'); }
    r(f, 214, MARE - 1, 74, 1, '#3d2a4e');
    // pino marittimo in primo piano
    r(f, 219, 63, 2, 13, '#2a1e33'); r(f, 220, 56, 2, 7, '#2a1e33'); r(f, 221, 51, 1, 5, '#2a1e33');
    [[46, 217, 227], [47, 214, 230], [48, 213, 232], [49, 214, 231], [50, 216, 220], [50, 223, 229]].forEach(([y, a, b]) => r(f, a, y, b - a, 1, '#2a1e33'));
    r(f, 217, 45, 9, 1, '#3e2c48');
    // vetro: l'incasso fa ombra in alto e a sinistra, e due riflessi in diagonale per anta
    const riflesso = (xa, larg, x1, x2) => { for (let y = 34; y < 76; y++) { const x = Math.round(xa - (y - 34) * .5); for (let i = 0; i < larg; i++) if (x + i >= x1 && x + i < x2) r(f, x + i, y, 1, 1, 'rgba(255,240,230,.09)'); } };
    riflesso(240, 4, 214, 250); riflesso(247, 1, 214, 250); riflesso(281, 4, 253, 288); riflesso(288, 1, 253, 288);
    r(f, 214, 34, 74, 1, 'rgba(20,10,30,.35)'); r(f, 214, 35, 1, 41, 'rgba(20,10,30,.25)');
    r(f, 250, 34, 2, 42, '#e3cfa6');
    r(f, 252, 34, 1, 42, '#b49c76');
    r(f, 206, 78, 90, 4, '#e8d6b0'); r(f, 206, 78, 90, 1, '#f6e9cc');
    r(f, 206, 82, 90, 2, '#3c2636');
    ombra(f, 206, 84, 90, 3, .45);
    // tende ai lati, con le pieghe
    r(f, 198, 25, 106, 2, '#3a2a20'); r(f, 197, 24, 2, 4, '#c9a25a'); r(f, 303, 24, 2, 4, '#c9a25a');
    for (const x0 of [199, 293]) for (let x = x0; x < x0 + 10; x++) {
      const v = Math.cos((x - x0) * 1.25 + (x0 > 250 ? 1 : 0)), fondoTenda = 90 + Math.round(caso(x, 5) * 2);
      const c = v > .45 ? '#5f7d79' : v < -.45 ? '#2f4442' : '#45605d';
      r(f, x, 27, 1, fondoTenda - 27, c);
      for (let y = 27; y < 31; y++) if ((x + y) % 2) r(f, x, y, 1, 1, '#2f4442');
    }
    ombra(f, 197, 30, 2, 60, .35); ombra(f, 303, 30, 2, 60, .35);
    // orologio da parete, con la sua ombra
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (Math.hypot(x, y) <= 4.2) r(f, 163 + x, 43 + y, 1, 1, 'rgba(18,8,22,.3)');
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x, y); if (d <= 4.2) r(f, 164 + x, 42 + y, 1, 1, d > 3.2 ? '#1d1a1d' : y < -1 && x < 0 ? '#fbf4e4' : '#ece2ca'); }
    r(f, 164, 39, 1, 3, '#1d1a1d'); r(f, 164, 42, 2, 1, '#1d1a1d');
    // due mensole di libri, larghe circa 1,4 m, con l'ombra sul muro
    [48, 66].forEach(y => {
      ombra(f, 17, y + 3, 50, 2, .5); ombra(f, 17, y + 5, 50, 1, .25);
      r(f, 18, y, 48, 2, '#a8703f'); r(f, 18, y, 48, 1, '#c58a52'); r(f, 18, y + 2, 48, 1, '#4a2f20');
      [22, 60].forEach(x => { r(f, x, y + 2, 2, 3, '#6e4429'); r(f, x, y + 2, 1, 3, '#8a5634'); });
    });
    const libro = base => ([x, w, h, c]) => {
      r(f, x - 1, base - h + 1, 1, h - 1, 'rgba(18,8,22,.25)');
      r(f, x, base - h, w, h, c); r(f, x, base - h + 1, w, 1, 'rgba(255,255,255,.28)');
      if (w > 2) { r(f, x + w - 1, base - h, 1, h, 'rgba(0,0,0,.25)'); r(f, x, base - h + 3, w - 1, 1, 'rgba(255,240,200,.18)'); }
    };
    libriSopra.forEach(libro(48));
    libriSotto.forEach(libro(66));
    r(f, 33, 46, 8, 2, '#c96f3a'); r(f, 34, 44, 6, 2, '#355a7a'); r(f, 34, 42, 7, 2, '#e3d7b5');
    r(f, 33, 47, 8, 1, 'rgba(0,0,0,.2)'); r(f, 34, 42, 7, 1, '#f3ead0');
    r(f, 58, 44, 5, 4, '#b65a3a'); r(f, 58, 44, 5, 1, '#d27a52'); r(f, 62, 45, 1, 3, '#8a3f28');
    dipingi(f, ['.g.g.', 'ggGgg', '.ggg.'], { g: '#5f9a55', G: '#3f6e3c' }, 58, 41);
    // poster «Under construction», come la GIF che stava su ogni sito: circa 1,5 × 1 m, fermato con lo scotch
    const px0 = 76, py0 = 26, nero = '#1d1a1d';
    ombra(f, px0 - 1, py0 + 2, 1, 34, .6); ombra(f, px0 - 1, py0 + 34, 51, 1, .6);
    r(f, px0, py0, 52, 34, nero);
    r(f, px0 + 1, py0 + 1, 50, 32, '#efe6cf');
    for (const sy of [py0 + 1, py0 + 30]) for (let x = px0 + 1; x < px0 + 51; x++) for (let y = sy; y < sy + 3; y++) r(f, x, y, 1, 1, ((x + y) >> 1) % 2 ? nero : '#eaa93a');
    const cx = px0 + 13, cy = py0 + 14;
    dipingi(f, ['.....o.....', '....ooO....', '....ooO....', '...wwwwW...', '...wwwwW...', '...oooOO...', '..ooooOOO..', '..wwwwwwW..', '..wwwwwwW..', '.ooooooOOO.', '.ooooooOOO.', 'kkkkkkkkkkk', '.kkkkkkkkk.'],
      { o: '#ec6a2a', O: '#b8461c', w: '#f6f1e4', W: '#cfc6b4', k: nero }, cx - 5, cy - 7);
    const lettere = { U: ['x.x', 'x.x', 'x.x', 'x.x', 'xxx'], N: ['x..x', 'xx.x', 'x.xx', 'x..x', 'x..x'], D: ['xx.', 'x.x', 'x.x', 'x.x', 'xx.'], E: ['xxx', 'x..', 'xx.', 'x..', 'xxx'], R: ['xx.', 'x.x', 'xx.', 'x.x', 'x.x'], C: ['.xx', 'x..', 'x..', 'x..', '.xx'], O: ['.x.', 'x.x', 'x.x', 'x.x', '.x.'], S: ['.xx', 'x..', '.x.', '..x', 'xx.'], T: ['xxx', '.x.', '.x.', '.x.', '.x.'], I: ['x', 'x', 'x', 'x', 'x'] };
    const scrivi = (parola, x, y) => [...parola].forEach(ch => { dipingi(f, lettere[ch], { x: nero }, x, y); x += lettere[ch][0].length + 1; });
    scrivi('UNDER', px0 + 26, py0 + 11);
    scrivi('CONSTRUCTION', px0 + 3, py0 + 24);
    for (let x = px0 + 1; x < px0 + 51; x++) if (caso(x, 3) > .6) r(f, x, py0 + 4 + Math.floor(caso(x, 4) * 26), 1, 1, 'rgba(120,100,70,.12)');
    [[px0 - 1, py0 - 1], [px0 + 49, py0 - 1], [px0 - 1, py0 + 32], [px0 + 49, py0 + 32]].forEach(([x, y]) => r(f, x + 1, y, 3, 2, 'rgba(240,226,180,.45)'));
    // stereo portatile, con la maniglia cromata
    ombra(f, 8, 108, 28, 2, .55);
    r(f, 12, 94, 20, 1, '#1d1b21'); r(f, 12, 94, 1, 3, '#1d1b21'); r(f, 31, 94, 1, 3, '#1d1b21'); r(f, 13, 94, 18, 1, '#6e6a78');
    r(f, 10, 97, 24, 11, '#2d2b33'); r(f, 10, 97, 24, 1, '#5a5664'); r(f, 10, 98, 1, 10, '#3a3742'); r(f, 33, 98, 1, 10, '#1d1b21'); r(f, 10, 107, 24, 1, '#1d1b21');
    r(f, 21, 104, 2, 3, '#1d1b21'); r(f, 20, 102, 4, 1, '#55525c');
    // tappeto con la cornice, i rombi e le frange
    r(f, 26, 114, 66, 18, '#a85b4a');
    r(f, 28, 116, 62, 14, '#7a3940');
    r(f, 27, 115, 64, 1, '#c9874f'); r(f, 27, 130, 64, 1, '#c9874f'); r(f, 27, 115, 1, 16, '#c9874f'); r(f, 90, 115, 1, 16, '#c9874f');
    for (let x = 29; x < 89; x += 3) { r(f, x, 114, 1, 1, '#7a3940'); r(f, x, 131, 1, 1, '#7a3940'); }
    for (let cx = 34; cx < 90; cx += 11) { for (let d = -3; d <= 3; d++) { const m = 3 - Math.abs(d); r(f, cx - m, 123 + d, 1, 1, '#d9a05a'); r(f, cx + m, 123 + d, 1, 1, '#d9a05a'); } r(f, cx, 123, 1, 1, '#2f3a55'); }
    for (let y = 115; y < 131; y++) { if (y % 2) { r(f, 24, y, 2, 1, '#e3cfa6'); r(f, 92, y, 2, 1, '#e3cfa6'); } }
    ombra(f, 26, 132, 66, 1, .4);
    // scrivania, circa 1,6 m: il piano arriva all'altezza della vita
    ombra(f, 127, 106, 31, 15, .55);
    ombra(f, 116, 121, 68, 3, .6); ombra(f, 114, 124, 70, 1, .3);
    r(f, 123, 106, 4, 16, '#6e4429'); r(f, 123, 106, 1, 16, '#8a5634'); r(f, 126, 106, 1, 16, '#4f321f');
    r(f, 158, 106, 22, 16, '#8a5634');
    [106, 114].forEach(y => {
      r(f, 159, y + 1, 20, 1, '#a06a40'); r(f, 159, y + 1, 1, 7, '#a06a40'); r(f, 178, y + 1, 1, 7, '#6e4429'); r(f, 159, y + 7, 20, 1, '#6e4429');
      r(f, 162, y + 3, 6, 1, 'rgba(42,20,10,.2)'); r(f, 170, y + 5, 7, 1, 'rgba(42,20,10,.2)');
      r(f, 167, y + 3, 5, 1, '#e6c483'); r(f, 167, y + 4, 5, 1, '#4f321f');
    });
    r(f, 158, 106, 1, 16, '#6e4429'); r(f, 179, 106, 1, 16, '#5a3a24');
    r(f, 120, 98, 62, 3, '#b07644'); r(f, 120, 98, 62, 1, '#cf9a62');
    r(f, 120, 101, 62, 5, '#8a5634'); r(f, 124, 102, 14, 1, 'rgba(42,20,10,.2)'); r(f, 146, 103, 18, 1, 'rgba(42,20,10,.2)'); r(f, 168, 102, 10, 1, 'rgba(42,20,10,.2)');
    r(f, 120, 105, 62, 1, '#5a3a24');
    // monitor a tubo catodico, con il guscio smussato e lo schermo incassato
    ombra(f, 130, 78, 2, 20, .5);
    r(f, 132, 76, 24, 20, '#d9cfb6'); r(f, 132, 76, 24, 1, '#f0e8d4'); r(f, 132, 77, 1, 18, '#e6dcc4');
    r(f, 154, 77, 1, 19, '#b3a88c'); r(f, 155, 76, 1, 20, '#9a8f74'); r(f, 132, 95, 24, 1, '#9a8f74');
    r(f, 134, 77, 20, 15, '#c9bea4'); r(f, 134, 77, 20, 1, '#a89d82'); r(f, 134, 77, 1, 15, '#b3a88c'); r(f, 134, 91, 20, 1, '#ece4d0');
    r(f, 135, 78, 18, 13, '#3a372f');
    r(f, 136, 93, 4, 1, '#9a8f74'); r(f, 145, 93, 5, 1, '#c4b99f');
    r(f, 139, 96, 10, 2, '#c4b99f'); r(f, 139, 97, 10, 1, '#9a8f74');
    // tastiera e mouse
    r(f, 134, 98, 20, 2, '#e6dec9'); r(f, 134, 99, 20, 1, '#cfc6ae');
    for (let x = 135; x < 153; x += 2) r(f, x, 98, 1, 1, '#b3a88c');
    r(f, 158, 98, 3, 1, '#e6dec9'); r(f, 161, 98, 4, 1, '#3a372f');
    // modem
    r(f, 122, 93, 8, 5, '#3b3e46'); r(f, 122, 93, 8, 1, '#5d626e'); r(f, 129, 94, 1, 4, '#2a2c32'); r(f, 122, 97, 8, 1, '#2a2c32');
  };

  // La luce della stanza, calcolata una volta: tramonto caldo dalla finestra, bagliore freddo del monitor,
  // penombra negli angoli. Si applica a ogni fotogramma, così illumina anche chi si muove.
  const buio = crea('canvas', { width: W, height: H }), bagliore = crea('canvas', { width: W, height: H });
  const preparaLuce = () => {
    const ib = new ImageData(W, H), ia = new ImageData(W, H);
    const tra01 = v => Math.max(0, Math.min(1, v));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = (y * W + x) * 4;
      const proprio = (x >= 214 && x < 288 && y >= 34 && y < 76) || (x >= 135 && x < 153 && y >= 78 && y < 91);
      const muro = tra01(1 - Math.hypot((x - 251) / 74, (y - 56) / 50)) ** 1.5;
      const terra = y >= 108 ? tra01(1 - Math.hypot((x - 236) / 66, (y - 127) / 15)) ** 1.3 * .85 : 0;
      const fin = Math.max(muro, terra);
      const mon = tra01(1 - Math.hypot((x - 144) / 30, (y - 86) / 22)) ** 2;
      const lato = ((x - 210) / 230) ** 2, alto = tra01((22 - y) / 22);
      let L = .84 + fin * .16 + mon * .1 - lato * .14 - alto * .08;
      if (proprio) L = 1;
      const q = Math.min(1, Math.floor(L / .04 + soglia(x, y)) * .04);
      ib.data[k] = 255 * q * .97; ib.data[k + 1] = 255 * q * .92; ib.data[k + 2] = 255 * Math.min(1, q * 1.03); ib.data[k + 3] = 255;
      if (proprio) continue;
      const fw = Math.max(0, Math.floor(fin * 5 + soglia(x, y) - .5) / 5), mw = Math.max(0, Math.floor(mon * 5 + soglia(x, y) - .5) / 5);
      ia.data[k] = fw * 52 + mw * 6; ia.data[k + 1] = fw * 26 + mw * 26; ia.data[k + 2] = fw * 14 + mw * 38; ia.data[k + 3] = 255;
    }
    buio.getContext('2d').putImageData(ib, 0, 0);
    bagliore.getContext('2d').putImageData(ia, 0, 0);
  };
  const illumina = () => {
    g.globalCompositeOperation = 'multiply'; g.drawImage(buio, 0, 0);
    g.globalCompositeOperation = 'lighter'; g.drawImage(bagliore, 0, 0);
    g.globalCompositeOperation = 'source-over';
  };

  const moka = ['...kk...', '..dssd..', '.dlssdk.', '.dlssd.k', '..dsd..k', '..dd..k.', '.dlssd..', 'dllsssd.', 'dlssssd.', '.dddddd.'];
  const coloriMoka = { k: '#1c1a1e', d: '#6c727c', s: '#a9afb8', l: '#dfe3e8' };
  // La tazza dei Rolling Stones: labbra rosse e linguaccia, in pixel.
  const tazza = ['lllllll..', 'rrrwrrrhh', 'rkkkkkr.h', 'rrkTTrr.h', 'wrrTTrrhh', 'wwwTTTw..', 'wwwwTTw..', '.wwwww...'];
  const coloriTazza = { l: '#f8f5ee', w: '#e6e0d3', r: '#d42a30', k: '#4a0c14', T: '#f06a6e', h: '#cfc7b8' };
  // Il cane dorme acciambellato, il muso sulle zampe.
  const cane = [
    ['..eee...................', '.eeeee......ooooooo.....', '.oeeeoo...ooooooooooo...', 'ooekoooooooooooooooooO..', 'nlooooooooooooooooooooO.', 'lllooooooooooooooooooOOt', '.lll.ooooooooooooooooOOt', '..ll.llllloolllllooOOOt.', '...OOOOOOOOOOOOOOOOOOO..'],
    ['..eee.......oooo........', '.eeeee....oooooooo......', '.oeeeoo..oooooooooooo...', 'ooekoooooooooooooooooO..', 'nlooooooooooooooooooooO.', 'lllooooooooooooooooooOOt', '.lll.ooooooooooooooooOOt', '..ll.llllloolllllooOOOt.', '...OOOOOOOOOOOOOOOOOOO..']
  ];
  cane.forEach(c => conBordo.add(c));
  const coloriCane = { o: '#c08a4a', O: '#8a5a30', l: '#ecd2a4', e: '#6a4224', k: '#2a1a14', n: '#1d1418', t: '#a0703c' };
  // L'avatar: capelli scuri brizzolati alle tempie, barba corta grigia, sorriso, camicia di velluto senape, maglietta nera.
  // L'avatar, alto 60 pixel con la testa di 10: capelli scuri brizzolati alle tempie, barba corta grigia,
  // sorriso, camicia di velluto senape aperta sulla maglietta nera. Di fronte da fermo, di profilo quando cammina.
  const ripeti = (riga, n) => Array(n).fill(riga);
  const velluto = righe => righe.map(riga => [...riga].map((ch, i) => ch === 'y' && i % 2 ? 'c' : ch).join(''));
  const testaFronte = ['.....h.hhh......', '.....hhhhhh.....', '....hhhhhhhh....', '....GhsssshG....', '....GsdssdsG....', '...sssessesss...', '....sssSSsss....', '....nsBBBBsn....', '....bnswwsnb....', '.....bnbnbn.....', '......ssss......'];
  const bustoFronte = ['...yyyYttYyyy...', '..yyyyYttYyyyy..', '.yYyyyttttyyyYy.', '.yYyyyttttyyyYy.', '.yYyyyttttyYYYy.', ...ripeti('.yYyyyttttyyyYy.', 11), '.yYYYYttttYYYYy.', '.ss.pppppppp.ss.', '.ss.pppppppp.ss.'];
  const gambeFronte = [...ripeti('....pppPPppp....', 12), ...ripeti('....ppp..ppp....', 16), '...kkkk..kkkk...', '...KKKK..KKKK...'];
  const fronte = velluto([...testaFronte, ...bustoFronte, ...gambeFronte]);
  const fronteParla = fronte.map((riga, j) => j === 8 ? '....bnsmmsnb....' : riga);
  const testaLato = ['.....hhhh.......', '....hhhhhhh.....', '....hhhhhhhh....', '....GGhsssss....', '....GGssssds....', '....hsSssses....', '....hsssssssS...', '.....nsssBBs....', '.....bnsswws....', '......bnbnb.....', '......sss.......'];
  const bustoLato = mano => {
    const righe = ['.....yyytY......', '....yyyyytY.....', ...ripeti('....yyyyyytY....', 14), '....YYYYYYtY....', '....pppppppp....', '....pppppppp....'];
    return righe.map((riga, j) => {
      const col = j >= 2 && j <= 8 ? 7 : j > 8 && j <= 14 ? (j < 12 ? Math.round((7 + mano) / 2) : mano) : j >= 15 ? mano : -1;
      if (col < 0) return riga;
      const ch = j >= 15 ? 's' : 'Y';
      return riga.slice(0, col) + ch + riga.slice(col + 1);
    });
  };
  const passoLungo = [...ripeti('....pppppppp....', 6), ...ripeti('...pppp.pppp....', 6), ...ripeti('...ppp...ppp....', 16), '..kkkk...kkkkk..', '..KKKK...KKKKK..'];
  const passoChiuso = [...ripeti('....pppppppp....', 12), ...ripeti('.....ppPp.......', 16), '.....kkkkk......', '.....KKKKK......'];
  const destra = [[9, passoLungo], [7, passoChiuso], [5, passoLungo], [7, passoChiuso]].map(([mano, gambe]) => velluto([...testaLato, ...bustoLato(mano), ...gambe]));
  const sinistra = destra.map(f => f.map(riga => [...riga].reverse().join('')));
  [fronte, fronteParla, ...destra, ...sinistra].forEach(c => conBordo.add(c));
  const coloriOmino = { h: '#231a16', G: '#77706a', s: '#e3b48e', S: '#c58f6a', d: '#2a1d18', e: '#2a1a14', b: '#8f8880', n: '#6e6760', B: '#57504a', w: '#f4efe6', m: '#6e2f2a', y: '#d9a52a', c: '#c8961f', Y: '#a87816', t: '#141218', p: '#2f3a55', P: '#252d44', k: '#3a2a20', K: '#241a14' };
  const zeta = ['zzz', '..z', '.z.', 'zzz'], coloriZeta = { z: '#e9dcc8' };
  const cassa = forte => { const righe = []; for (let y = -4; y <= 4; y++) { let riga = ''; for (let x = -4; x <= 4; x++) { const d = Math.hypot(x, y); riga += d > 4.2 ? '.' : d > 3.2 ? 'a' : d < (forte ? 2 : 1.2) ? 'c' : 'n'; } righe.push(riga); } return righe; };
  const casse = [cassa(false), cassa(true)], coloriCassa = { a: '#55525c', c: '#6e6a78', n: '#1d1b21' };
  const ufo = ['.aaa.', 'ccccc', '.y.y.'];
  const coloriUfo = { a: '#a8e0ff', c: '#c9d1d9', d: '#6c727c', y: '#ffd98a' };

  const schermo = (t, mosso) => {
    const x = 136, y = 79;
    if (s.schermo === 'valido') {
      r(g, x, y, 16, 11, '#f6f3ea');
      r(g, x, y, 16, 1, '#3aa655');
      r(g, x + 1, y + 2, 14, 1, '#eaa93a');
      r(g, x + 1, y + 4, 11, 1, '#6a6470'); r(g, x + 1, y + 6, 8, 1, '#6a6470');
      ['#2a579d', '#c8501a', '#2f7d32', '#b01e1e'].forEach((c, i) => { r(g, x + 1 + i * 4, y + 8, 3, 2, c); r(g, x + 1 + i * 4, y + 8, 1, 2, '#fff'); });
    } else {
      r(g, x, y, 16, 11, '#c8c8c8');
      r(g, x, y, 16, 2, '#000080');
      for (let i = 0; i < 3; i++) { r(g, x + 1, y + 3 + i * 3, 4, 2, '#008080'); r(g, x + 1, y + 3 + i * 3, 4, 1, '#5fb0b0'); }
      r(g, x + 6, y + 3, 9, 7, '#fff');
      for (let i = 0; i < 3; i++) r(g, x + 7, y + 4 + i * 2, 5 - (i % 2) * 2, 1, '#9a9a9a');
      const giro = ['#ff2d2d', '#ffd400', '#2dd42d', '#2d6dff'];
      r(g, x + 13, y + 4, 2, 2, giro[mosso ? Math.floor(t / 180) % 4 : 0]);
      r(g, x + 11, y + 8, 4, 2, '#000'); r(g, x + 12, y + 9, 2, 1, '#2dd42d');
      if (s.schermo === 'errori') { r(g, x, y, 16, 2, '#d02a2a'); for (let i = 0; i < 3; i++) r(g, x + 1 + i * 5, y, 3, 1, '#fff'); }
    }
    for (let j = 0; j < 11; j += 2) r(g, x, y + j, 16, 1, 'rgba(0,0,0,.08)');
    // vetro bombato: angoli smussati e un riflesso in alto a sinistra
    [[x, y], [x + 15, y], [x, y + 10], [x + 15, y + 10]].forEach(([a, b]) => r(g, a, b, 1, 1, '#3a372f'));
    r(g, x + 1, y + 1, 3, 1, 'rgba(255,255,255,.4)'); r(g, x + 1, y + 2, 1, 2, 'rgba(255,255,255,.3)');
  };

  const DURATA_UFO = { passa: 2600, via: 3400 };
  const posizioneUfo = t => {
    if (!s.ufo) return null;
    const k = (t - s.ufo.t0) / DURATA_UFO[s.ufo.tipo];
    if (k < 0 || k > 1) return null;
    if (s.ufo.tipo === 'passa') return [206 + k * 90, 40 + Math.sin(k * 9) * 1.5];
    return [274 - k * 40, 43 - k * 14 - Math.sin(k * 12)];
  };

  const disegna = t => {
    const mosso = !ridotto.matches;
    g.drawImage(fondo, 0, 0);
    // luci dei paesi sul mare, qualcuna tremola
    luciPaesi.forEach(([x, y, c], k) => { if (!mosso || (Math.floor(t / 700) + k) % 11) r(g, x, y, 1, 1, c); });
    // UFO
    const p = posizioneUfo(t) || (s.vinto && !mosso ? [276, 38] : null);
    if (p) { g.save(); g.beginPath(); g.rect(214, 34, 36, 28); g.rect(253, 34, 35, 28); g.clip(); mappa(g, ufo, coloriUfo, Math.round(p[0]) - 2, Math.round(p[1]) - 1); g.restore(); }
    if (!s.libro) { r(g, 46, 56, 4, 10, '#e8632a'); r(g, 46, 57, 4, 1, '#fff'); r(g, 46, 64, 4, 1, '#fff'); r(g, 47, 59, 2, 3, '#7a2a10'); }
    mappa(g, moka, coloriMoka, 163, 88);
    if (!s.tazza) mappa(g, tazza, coloriTazza, 173, 90);
    // il vapore della moka appena tolta dal fuoco
    if (mosso && !s.versato) for (let i = 0; i < 3; i++) {
      const k = (t / 1600 + i / 3) % 1;
      r(g, Math.round(166 + Math.sin(t / 420 + i * 2) * 1.2), Math.round(87 - k * 9), 1, 1, `rgba(240,236,230,${(.45 * (1 - k)).toFixed(2)})`);
    }
    if (!s.giornale) {
      r(g, 200, 127, 16, 6, '#e9e4d6'); r(g, 200, 133, 16, 1, '#5d3e29'); r(g, 215, 127, 1, 6, '#c9c2b0');
      r(g, 201, 128, 13, 1, '#c8322a'); r(g, 201, 130, 8, 1, '#1d1a1d'); r(g, 201, 132, 6, 1, '#6a6470');
      r(g, 210, 130, 4, 2, '#4a4458'); r(g, 211, 130, 2, 1, '#c9d1d9');
    }
    schermo(t, mosso);
    r(g, 152, 93, 1, 1, '#5be36b');
    [0, 1, 2].forEach(i => r(g, 123 + i * 2, 95, 2, 1, mosso && ((t / 90 + i * 7) % 5 < 2) ? '#5be36b' : (i === 0 ? '#5be36b' : '#2a4a2e')));
    // stereo: altoparlanti e display
    const batte = s.musica && mosso && Math.floor(t / 300) % 2;
    [16, 28].forEach(cx => mappa(g, casse[batte ? 1 : 0], coloriCassa, cx - 4, 99));
    r(g, 20, 99, 4, 2, s.musica ? '#eaa93a' : '#4a3a2a');
    // cane
    r(g, 41, 126, 23, 1, 'rgba(18,8,22,.35)'); r(g, 39, 125, 2, 1, 'rgba(18,8,22,.25)');
    mappa(g, cane[mosso ? Math.floor(t / 1500) % 2 : 0], coloriCane, 40, 117);
    if (mosso) { const z = (t / 60) % 40; if (z < 30) mappa(g, zeta, coloriZeta, 38 - z / 6, 110 - z / 2); }
    // avatar
    const ox = Math.round(s.x) - 8;
    r(g, ox, PIEDI - 1, 14, 1, 'rgba(18,8,22,.3)'); r(g, ox + 1, PIEDI, 12, 1, 'rgba(18,8,22,.22)');
    if (s.meta != null && mosso) mappa(g, (s.dir < 0 ? sinistra : destra)[Math.floor(t / 130) % 4], coloriOmino, ox, PIEDI - 60);
    else mappa(g, mosso && Date.now() < s.parlaFino && Math.floor(t / 140) % 2 ? fronteParla : fronte, coloriOmino, ox, PIEDI - 60);
    illumina();
    // pulviscolo che gira lento nella luce del tramonto
    if (mosso) for (let i = 0; i < 7; i++) {
      const k = (t / 26000 + i / 7) % 1, x = 206 + ((i * 29) % 70) + Math.sin(t / 2300 + i * 2) * 4, y = 116 - k * 46;
      r(g, Math.round(x), Math.round(y), 1, 1, `rgba(255,222,184,${(.4 * Math.sin(k * Math.PI)).toFixed(2)})`);
    }
  };

  /* ---------- musica (composizione originale, 6/8 in la minore) ---------- */
  let ctx = null, uscita = null, onda = null, rumore = null, orologio = null, passo = 0, prossima = 0;
  const E = .2;
  const melodia = [[69, 2], [72, 1], [76, 2], [72, 1], [81, 3], [76, 3], [77, 2], [76, 1], [74, 2], [72, 1], [74, 3], [77, 2], [74, 1],
    [71, 2], [74, 1], [80, 2], [76, 1], [77, 2], [76, 1], [74, 2], [71, 1], [72, 2], [71, 1], [69, 2], [76, 1], [69, 6],
    [72, 2], [77, 1], [81, 2], [77, 1], [79, 2], [77, 1], [76, 2], [77, 1], [74, 2], [77, 1], [82, 2], [77, 1], [80, 3], [76, 2], [74, 1],
    [72, 2], [76, 1], [81, 2], [79, 1], [77, 2], [74, 1], [81, 2], [77, 1], [76, 2], [74, 1], [71, 2], [68, 1], [69, 6]];
  const passi = [];
  melodia.forEach(([m, d]) => { passi.push([m, d]); for (let i = 1; i < d; i++) passi.push(null); });
  const giro = ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am', 'F', 'F', 'Bb', 'E7', 'Am', 'Dm', 'E7', 'Am'];
  const accordi = { Am: [[45, 52], [57, 60, 64]], Dm: [[50, 45], [57, 62, 65]], E7: [[40, 47], [56, 62, 64]], F: [[41, 48], [57, 60, 65]], Bb: [[46, 53], [58, 62, 65]] };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const suono = (m, t, dur, vol, tipo = 'onda') => {
    const o = ctx.createOscillator(), v = ctx.createGain();
    if (tipo === 'onda') o.setPeriodicWave(onda); else o.type = tipo;
    o.frequency.value = hz(m);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(vol, t + .008);
    v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(v).connect(uscita);
    o.start(t);
    o.stop(t + dur + .02);
  };
  const colpo = (t, vol) => {
    const n = ctx.createBufferSource(), v = ctx.createGain(), filtro = ctx.createBiquadFilter();
    n.buffer = rumore; filtro.type = 'highpass'; filtro.frequency.value = 6000;
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + .06);
    n.connect(filtro).connect(v).connect(uscita);
    n.start(t); n.stop(t + .08);
  };
  const preparaAudio = () => {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    uscita = ctx.createGain();
    uscita.gain.value = .11;
    uscita.connect(ctx.destination);
    const n = 32, re = new Float32Array(n), im = new Float32Array(n);
    for (let k = 1; k < n; k++) re[k] = 2 * Math.sin(Math.PI * k * .25) / (Math.PI * k);
    onda = ctx.createPeriodicWave(re, im);
    rumore = ctx.createBuffer(1, ctx.sampleRate * .1, ctx.sampleRate);
    const d = rumore.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  };
  const programma = () => {
    while (prossima < ctx.currentTime + .3) {
      const t = prossima, b = passo % 6, [basso, acc] = accordi[giro[Math.floor(passo / 6) % 16]];
      if (b === 0) { suono(basso[0], t, E * 2.2, .55, 'triangle'); colpo(t, .12); }
      else if (b === 3) { suono(basso[1], t, E * 2.2, .45, 'triangle'); colpo(t, .08); }
      else acc.forEach(m => suono(m, t, E * .55, .07));
      const nota = passi[passo % passi.length];
      if (nota) {
        const [m, d] = nota;
        if (d >= 3) for (let i = 0; i < d * 3; i++) suono(m, t + i * E / 3, E / 3 * .95, .32 * (1 - i / (d * 4)));
        else suono(m, t, d * E * .9, .34);
      }
      prossima += E;
      passo++;
    }
  };
  const avviaMusica = () => {
    if (!s.musica || !aperto || !preparaAudio()) return;
    ctx.resume();
    if (orologio) return;
    prossima = ctx.currentTime + .08;
    orologio = setInterval(programma, 50);
    programma();
  };
  const fermaMusica = () => { clearInterval(orologio); orologio = null; };
  const effetto = note => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03;
    note.forEach(([m, quando, dur, vol = .35]) => suono(m, t + quando, dur, vol));
  };
  const blip = () => effetto([[84, 0, .08], [88, .08, .14]]);
  const fanfara = () => effetto([[69, 0, .14], [72, .14, .14], [76, .28, .14], [81, .42, .9], [73, .42, .9, .2], [76, .42, .9, .2]]);

  /* ---------- logica ---------- */
  const oggetti = {
    libro: { r: [42, 52, 12, 16], x: 48, c: () => !s.libro },
    moka: { r: [161, 86, 11, 13], x: 167 },
    tazza: { r: [172, 88, 11, 11], x: 177, c: () => !s.tazza },
    orologio: { r: [158, 36, 12, 12], x: 164 },
    giornale: { r: [198, 124, 20, 12], x: 208, c: () => !s.giornale },
    modem: { r: [120, 91, 12, 8], x: 126 },
    monitor: { r: [130, 74, 28, 24], x: 144 },
    poster: { r: [74, 24, 56, 38], x: 102 },
    cane: { r: [38, 113, 26, 14], x: 78 },
    radio: { r: [8, 92, 28, 18], x: 34 },
    finestra: { r: [206, 28, 90, 56], x: 251 }
  };
  const ordineStanza = ['finestra', 'poster', 'orologio', 'libro', 'monitor', 'modem', 'moka', 'tazza', 'giornale', 'cane', 'radio'];
  const daUsareCon = ['giornale', 'tazza'];
  let s, verbo = null, pendente = null, turno = 0, bloccato = false, aperto = false, inViaggio = false, rafId = null, timerBattuta = null, apritore = null, origine = null;
  const nuovoStato = () => ({ x: 110, meta: null, arrivo: null, libro: false, letto: false, tazza: false, versato: false, giornale: false, caffe: false, lettura: 0, schermo: 'vecchio', vinto: false, ufo: null, prossimoUfo: performance.now() + 25000, musica: s ? s.musica : true, parlaFino: 0 });
  s = nuovoStato();

  const nome = id => id === 'tazza' && s.tazza ? T.nomi[s.caffe ? 'tazzaVuota' : s.versato ? 'tazzaPiena' : 'tazza'] : T.nomi[id];
  const inTasca = id => ['libro', 'tazza', 'giornale'].includes(id) && s[id];
  const pausa = ms => new Promise(ok => setTimeout(ok, ms));
  const aCaso = a => a[Math.floor(Math.random() * a.length)];

  const stretto = matchMedia('(max-width: 640px)');
  const dice = (testo, minimo = 2400) => {
    clearTimeout(timerBattuta);
    const dura = Math.max(minimo, testo.length * 55);
    battuta.textContent = testo;
    const margine = stretto.matches ? 42 : 31;
    battuta.style.left = Math.min(100 - margine, Math.max(margine, s.x / W * 100)) + '%';
    voce.textContent = testo;
    s.parlaFino = Date.now() + Math.min(dura, testo.length * 45);
    timerBattuta = setTimeout(() => { battuta.textContent = ''; }, dura);
    return pausa(Math.min(dura, 2800));
  };

  const cammina = meta => new Promise(ok => {
    s.arrivo?.();
    meta = Math.min(310, Math.max(10, meta));
    if (ridotto.matches) { s.x = meta; s.meta = null; s.arrivo = null; return ok(); }
    s.dir = meta >= s.x ? 1 : -1;
    s.meta = meta;
    s.arrivo = ok;
  });

  const aggiornaFrase = sopra => {
    const parti = [];
    if (pendente) parti.push(T.verbi.usa, nome(pendente), T.con);
    else parti.push(verbo ? T.verbi[verbo] : sopra ? T.verbi.guarda : T.vai);
    if (sopra && sopra !== pendente) parti.push(nome(sopra));
    frase.textContent = parti.join(' ');
  };

  const scegliVerbo = v => {
    verbo = v;
    pendente = null;
    bottoniVerbi.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.verbo === v)));
    aggiornaFrase();
  };

  const aggiorna = () => {
    boxStanza.replaceChildren(...ordineStanza.filter(id => !oggetti[id].c || oggetti[id].c()).map(id => {
      const b = crea('button', { type: 'button', textContent: T.nomi[id] });
      b.addEventListener('click', () => scegli(id, 'stanza'));
      return b;
    }));
    const tasca = ['libro', 'tazza', 'giornale'].filter(inTasca);
    boxTasca.replaceChildren(...(tasca.length ? tasca.map(id => {
      const b = crea('button', { type: 'button', textContent: nome(id) });
      b.addEventListener('click', () => scegli(id, 'tasca'));
      return b;
    }) : [crea('p', { textContent: T.vuota })]));
    aggiornaFrase();
  };

  const scegli = async (id, dove) => {
    if (bloccato) return;
    const v = verbo || 'guarda', usato = pendente;
    const tok = ++turno;
    scegliVerbo(null);
    frase.textContent = usato ? [T.verbi.usa, nome(usato), T.con, nome(id)].join(' ') : [T.verbi[v], nome(id)].join(' ');
    if (dove === 'stanza') { await cammina(oggetti[id].x); if (tok !== turno) return; }
    if (usato) return usaCon(usato, id);
    if (v === 'usa' && dove === 'tasca' && daUsareCon.includes(id) && !(id === 'tazza' && s.versato)) {
      pendente = id;
      verbo = 'usa';
      bottoniVerbi.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.verbo === 'usa')));
      aggiornaFrase();
      voce.textContent = frase.textContent + '…';
      return;
    }
    return reagisci(v, id, dove);
  };

  const reagisci = (v, id, dove) => {
    const o = T.o[id];
    if (v === 'prendi') {
      if (dove === 'tasca') return dice(T.base.gia);
      if (oggetti[id].c) { s[id] = true; blip(); aggiorna(); return dice(o.prendi); }
    }
    if (v === 'guarda') {
      if (id === 'libro' && dove === 'tasca') return dice(s.letto ? o.tasca : o.sfoglia);
      if (id === 'tazza' && dove === 'tasca') return dice(s.caffe ? o.bevuta : s.versato ? o.piena : o.guarda);
      if (id === 'giornale' && dove === 'tasca') return dice(o.leggi[s.lettura++ % o.leggi.length]);
      if (id === 'monitor' && s.vinto) return dice(o.valido);
      if (id === 'finestra' && posizioneUfo(performance.now())) return dice(o.ufo);
      if (id === 'moka' && s.versato) return dice(T.o.moka.vuota);
      if (id === 'orologio') { const d = new Date(); if (d.getHours() % 12 === 3 && d.getMinutes() === 0) return dice(o.giusto); }
    }
    if (v === 'usa') {
      if (id === 'tazza' && dove === 'tasca') {
        if (s.caffe) return dice(o.finita);
        s.caffe = true; aggiorna(); return dice(o.bevi);
      }
      if (id === 'moka') return versa();
      // Usare il libro vuol dire leggerlo; usare il monitor, rimettersi al lavoro.
      if (id === 'libro' && dove === 'tasca') {
        if (s.letto) return dice(o.letto);
        if (!s.caffe) return dice(o.sonno);
        s.letto = true; return dice(o.leggi);
      }
      if (id === 'monitor') {
        if (s.vinto) return dice(o.dopo);
        if (s.letto) return vinci();
        s.schermo = 'errori';
        return dice(s.caffe ? (s.libro ? o.nonLetto : o.sveglio) : (s.libro ? o.caffeManca : o.usa));
      }
      if (id === 'radio') {
        impostaMusica(!s.musica);
        return dice(s.musica ? o.accendi : o.spegni);
      }
    }
    if (id === 'moka' && s.versato && v === 'parla') return dice(o.zitta);
    if (id === 'moka' && s.versato && v === 'prendi') return dice(o.prendiVuota);
    return dice(o[v] || aCaso(T.base[v]));
  };

  const versa = () => {
    const o = T.o.moka;
    if (s.caffe) return dice(o.basta);
    if (s.versato) return dice(o.gia);
    if (!s.tazza) return dice(o.usa);
    s.versato = true; blip(); aggiorna(); return dice(o.versa);
  };

  const usaCon = async (oggetto, bersaglio) => {
    if (oggetto === 'tazza' && bersaglio === 'moka') return versa();
    const speciale = T.o[bersaglio]?.[oggetto];
    if (speciale && oggetto !== bersaglio) return dice(speciale);
    return dice(T.base.con);
  };

  const vinci = async () => {
    bloccato = true;
    await dice(T.o.monitor.vinci1);
    s.schermo = 'valido';
    s.vinto = true;
    s.ufo = { t0: performance.now(), tipo: 'via' };
    fanfara();
    await dice(T.o.monitor.vinci2);
    await pausa(1200);
    bloccato = false;
    return mostraFine();
  };

  const mostraFine = () => {
    if (!aperto) return;
    window.contaEvento?.('easter-egg-finito');
    fine.hidden = false;
    voce.textContent = '';
    fineTitolo.focus();
  };

  const daCanvas = e => {
    const b = tela.getBoundingClientRect();
    return [(e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H];
  };
  const colpito = (x, y) => Object.keys(oggetti).find(id => {
    const o = oggetti[id], [ox, oy, ow, oh] = o.r;
    return (!o.c || o.c()) && x >= ox && x < ox + ow && y >= oy && y < oy + oh;
  });
  tela.addEventListener('pointermove', e => { if (!bloccato) aggiornaFrase(colpito(...daCanvas(e))); });
  tela.addEventListener('pointerleave', () => aggiornaFrase());
  tela.addEventListener('click', e => {
    if (bloccato) return;
    const [x, y] = daCanvas(e), id = colpito(x, y);
    if (id) return scegli(id, 'stanza');
    if (y > 100) { ++turno; scegliVerbo(null); cammina(x); }
  });

  let prima = 0;
  const ciclo = t => {
    const dt = Math.min(64, t - (prima || t));
    prima = t;
    if (s.meta != null) {
      const dx = s.meta - s.x, step = dt * .065;
      if (Math.abs(dx) <= step) { s.x = s.meta; s.meta = null; const ok = s.arrivo; s.arrivo = null; ok?.(); }
      else s.x += Math.sign(dx) * step;
    }
    if (!ridotto.matches && !s.vinto && t > s.prossimoUfo) { s.ufo = { t0: t, tipo: 'passa' }; s.prossimoUfo = t + 45000 + Math.random() * 30000; }
    disegna(t);
    rafId = requestAnimationFrame(ciclo);
  };

  /* ---------- l'ingresso nello schermo e l'uscita ---------- */
  // Il piccolo monitor nella tana si avvicina finché il suo schermo coincide con la scena del gioco.
  const velo = crea('canvas', { className: 'avv-velo' });
  velo.setAttribute('aria-hidden', 'true');
  const vc = velo.getContext('2d');
  const facile = x => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const percorso = o => {
    const c = (o.r ? o.r * 2 : 56) / 40, q = quadro.getBoundingClientRect();
    const w0 = 7 * c, w1 = q.width, x0 = o.x - .5 * c, y0 = o.y - 2 * c, x1 = q.left + q.width / 2, y1 = q.top + q.height / 2;
    return { r0: (o.r || 28) * .5, u: u => { const w = w0 * (w1 / w0) ** u, p = (w - w0) / (w1 - w0); return [w, x0 + (x1 - x0) * p, y0 + (y1 - y0) * p]; } };
  };
  const fotogramma = (via, u, buio, t) => {
    const W2 = innerWidth, H2 = innerHeight;
    if (velo.width !== W2 || velo.height !== H2) { velo.width = W2; velo.height = H2; }
    vc.clearRect(0, 0, W2, H2);
    vc.save();
    if (buio < 1) { vc.beginPath(); vc.arc(...origineVelo, via.r0 + (Math.hypot(W2, H2) - via.r0) * buio, 0, 7); vc.clip(); }
    vc.fillStyle = '#1b1420';
    vc.fillRect(0, 0, W2, H2);
    const [w, cx, cy] = via.u(u), h = w * H / W, m = w * .09, sx = cx - w / 2, sy = cy - h / 2;
    vc.fillStyle = '#c4b99f'; vc.fillRect(cx - w * .22, sy + h + m * 2.2, w * .44, m * .7);
    vc.fillStyle = '#d9cfb6'; vc.fillRect(sx - m, sy - m, w + 2 * m, h + m * 2.3);
    vc.fillStyle = '#ece4d0'; vc.fillRect(sx - m, sy - m, w + 2 * m, m * .2);
    vc.fillStyle = '#b3a88c'; vc.fillRect(sx + w + m * .7, sy - m * .8, m * .3, h + m * 2.1);
    vc.fillStyle = '#9e957d'; vc.fillRect(sx - m * .25, sy - m * .25, w + m * .5, h + m * .5);
    disegna(t);
    vc.imageSmoothingEnabled = false;
    vc.drawImage(tela, sx, sy, w, h);
    const righe = Math.max(0, 1 - u * 1.4);
    if (righe > 0) { vc.fillStyle = `rgba(0,0,0,${.25 * righe})`; for (let y = 0; y < h; y += Math.max(2, h / 40)) vc.fillRect(sx, sy + y, w, Math.max(1, h / 160)); }
    vc.restore();
  };
  let origineVelo = [0, 0];
  const viaggio = (ms, passo) => new Promise(ok => {
    const t0 = performance.now();
    const giro = t => { const k = Math.min(1, (t - t0) / ms); passo(k, t); k < 1 ? requestAnimationFrame(giro) : ok(); };
    requestAnimationFrame(giro);
  });
  const entra = async o => {
    finestra.classList.add('entra');
    finestra.showModal();
    adatta();
    if (ridotto.matches) { await finestra.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }).finished; finestra.classList.remove('entra'); return; }
    const via = percorso(o);
    origineVelo = [o.x, o.y];
    document.body.append(velo);
    await viaggio(1900, (k, t) => fotogramma(via, facile(Math.max(0, (k - .12) / .88)), Math.min(1, (k / .45) ** 2), t));
    finestra.classList.remove('entra');
    velo.remove();
  };
  const esce = async o => {
    if (ridotto.matches || !o) {
      await finestra.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished;
      finestra.close();
      return;
    }
    const via = percorso(o);
    origineVelo = [o.x, o.y];
    fotogramma(via, 1, 1, performance.now());
    document.body.append(velo);
    finestra.close();
    await viaggio(1300, (k, t) => fotogramma(via, facile(1 - Math.min(1, k / .85)), Math.min(1, ((1 - k) / .4) ** 2), t));
    velo.remove();
  };

  /* ---------- apertura e chiusura ---------- */
  const impostaMusica = si => {
    s.musica = si;
    bMusica.setAttribute('aria-pressed', String(si));
    si ? avviaMusica() : fermaMusica();
  };

  const benvenuto = () => setTimeout(() => { if (aperto) dice(T.inizio, 12000); }, 500);
  const inizia = (subito = true) => {
    s = nuovoStato();
    verbo = null; pendente = null; bloccato = false; turno++;
    fine.hidden = true;
    battuta.textContent = '';
    bMusica.setAttribute('aria-pressed', String(s.musica));
    scegliVerbo(null);
    aggiorna();
    if (subito) benvenuto();
  };

  const chiudi = async () => {
    if (!aperto || inViaggio) return;
    aperto = false;
    inViaggio = true;
    fermaMusica();
    ctx?.suspend();
    cancelAnimationFrame(rafId);
    clearTimeout(timerBattuta);
    battuta.textContent = '';
    if (finestra.open) await esce(origine);
    apritore?.focus?.();
    inViaggio = false;
    document.dispatchEvent(new CustomEvent('avventura-chiusa'));
  };

  bMusica.addEventListener('click', () => impostaMusica(!s.musica));
  bEsci.addEventListener('click', chiudi);
  bTorna.addEventListener('click', chiudi);
  bAncora.addEventListener('click', () => { inizia(); bottoniVerbi[0].focus(); });
  finestra.addEventListener('close', () => { if (aperto && !inViaggio) chiudi(); });
  finestra.addEventListener('cancel', e => { e.preventDefault(); chiudi(); });
  finestra.addEventListener('pointerdown', () => { if (s.musica && ctx?.state === 'suspended') ctx.resume(); });

  disegnaFondo();
  preparaLuce();

  window.avventura = {
    async apri(da, o) {
      if (aperto || inViaggio) return;
      inViaggio = true;
      apritore = da || null;
      origine = o || { x: innerWidth / 2, y: innerHeight / 2 };
      aperto = true;
      // Ogni volta che si entra, la partita ricomincia da capo.
      inizia(false);
      preparaAudio();
      avviaMusica();
      await entra(origine);
      benvenuto();
      bottoniVerbi[0].focus();
      prima = 0;
      rafId = requestAnimationFrame(ciclo);
      inViaggio = false;
    }
  };
})();

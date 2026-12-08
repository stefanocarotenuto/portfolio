/* Un'avventura punta e clicca d'inizio Duemila: pixel art, musica e testi originali, senza immagini né librerie. */
(() => {
  const it = document.documentElement.lang === 'it';
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

  const T = it ? {
    titolo: 'Avventura punta e clicca d’inizio Duemila',
    aiuto: 'Scegli un verbo, poi qualcosa nella stanza.',
    musica: 'Musica', esci: 'Torna al 2026',
    scena: 'Una stanza d’inizio Duemila. A sinistra uno stereo, un cane che dorme su un tappeto, il poster di «Ritorno al futuro» e una mensola di libri. Al centro un poster «Under construction», un orologio da parete e una scrivania con un monitor a tubo catodico, un modem, una moka e una tazza; per terra un giornale. A destra una finestra sul Vesuvio al tramonto, con un pino marittimo e le luci dei paesi sul mare.',
    verbi: { guarda: 'Guarda', prendi: 'Prendi', usa: 'Usa', parla: 'Parla' },
    gruppi: { verbi: 'Verbi', stanza: 'Nella stanza', tasca: 'Inventario' },
    vuota: 'Niente in tasca.', vai: 'Vai verso', con: 'con',
    nomi: { finestra: 'finestra', poster: 'poster «Under construction»', film: 'poster di Ritorno al futuro', libro: 'libro di Zeldman', monitor: 'monitor', moka: 'moka', tazza: 'tazza', tazzaPiena: 'tazza di caffè', tazzaVuota: 'tazza vuota', orologio: 'orologio', modem: 'modem', cane: 'cane', radio: 'stereo', giornale: 'giornale' },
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
      film: {
        vicino: '«Marty, non stai pensando quadrimensionalmente!»',
        guarda: 'Ritorno al futuro. Se avessi una DeLorean andrei nel 2026 a prendermi un sito già valido. Ma Doc direbbe che non sto pensando quadrimensionalmente.',
        prendi: 'Lo lascio al muro. Se sparisce, è colpa del flusso canalizzatore.',
        usa: 'Senza 1,21 gigawatt non va da nessuna parte.',
        parla: 'Gli chiedo i risultati sportivi dei prossimi vent’anni. Niente da fare.'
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
    scena: 'A room in the early 2000s. On the left, a stereo, a dog asleep on a rug, a «Back to the Future» poster and a bookshelf. In the middle, an «Under construction» poster, a wall clock and a desk with a CRT monitor, a modem, a moka pot and a mug; a newspaper on the floor. On the right, a window on Vesuvius at sunset, with an umbrella pine and the lights of the towns by the sea.',
    verbi: { guarda: 'Look at', prendi: 'Pick up', usa: 'Use', parla: 'Talk to' },
    gruppi: { verbi: 'Verbs', stanza: 'In the room', tasca: 'Inventory' },
    vuota: 'Pockets empty.', vai: 'Walk to', con: 'on',
    nomi: { finestra: 'window', poster: '«Under construction» poster', film: '«Back to the Future» poster', libro: 'Zeldman’s book', monitor: 'monitor', moka: 'moka pot', tazza: 'mug', tazzaPiena: 'mug of coffee', tazzaVuota: 'empty mug', orologio: 'clock', modem: 'modem', cane: 'dog', radio: 'stereo', giornale: 'newspaper' },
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
      film: {
        vicino: '«Marty, you’re not thinking fourth-dimensionally!»',
        guarda: 'Back to the Future. If I had a DeLorean, I’d go forward to 2026 and grab a site that already validates. But Doc would say I’m not thinking fourth-dimensionally.',
        prendi: 'It stays on the wall. If it vanishes, blame the flux capacitor.',
        usa: 'Without 1.21 gigawatts it’s going nowhere.',
        parla: 'I ask it for the sports results of the next twenty years. No luck.'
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
  const tela = crea('canvas', { width: 640, height: 288 });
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
  // La stanza si pensa in 320 × 144 pixel, ma si disegna al doppio (Q): i dettagli fini usano mezzi pixel.
  const W = 320, H = 144, PIEDI = 140, Q = 2;
  const g = tela.getContext('2d');
  const fondo = crea('canvas', { width: W * Q, height: H * Q });
  const f = fondo.getContext('2d');
  [g, f].forEach(c => { c.setTransform(Q, 0, 0, Q, 0, 0); c.imageSmoothingEnabled = false; });
  // Disegno fine: coordinate e misure in mezzi pixel, a partire da un'origine nella stanza.
  const mezzi = (c, x0, y0) => (x, y, w, h, col) => r(c, x0 + x / Q, y0 + y / Q, w / Q, h / Q, col);
  const bayerFine = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const sfumaFine = (p, x0, y0, x1, y1, colori) => {
    for (let y = y0; y < y1; y++) {
      const t = (y - y0) / (y1 - y0) * (colori.length - 1), i = Math.floor(t), q = t - i;
      for (let x = x0; x < x1; x++) p(x, y, 1, 1, q > (bayerFine[y & 3][x & 3] + .5) / 16 ? colori[Math.min(i + 1, colori.length - 1)] : colori[i]);
    }
  };
  const r = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const dipingi = (c, righe, colori, x, y) => righe.forEach((riga, j) => [...riga].forEach((ch, i) => { if (colori[ch]) r(c, x + i, y + j, 1, 1, colori[ch]); }));
  // Scale2x (EPX): raddoppia uno sprite scritto a caratteri e ne arrotonda le diagonali, senza inventare colori.
  const doppi = new Map();
  const epx = righe => {
    if (doppi.has(righe)) return doppi.get(righe);
    const h = righe.length, w = Math.max(...righe.map(riga => riga.length));
    const at = (i, j) => (j < 0 || j >= h || i < 0 || i >= w) ? '.' : (righe[j][i] || '.');
    const out = Array.from({ length: h * 2 }, () => []);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const P = at(i, j), A = at(i, j - 1), B = at(i + 1, j), C = at(i - 1, j), D = at(i, j + 1);
      out[2 * j][2 * i] = C === A && C !== D && A !== B ? A : P;
      out[2 * j][2 * i + 1] = A === B && A !== C && B !== D ? B : P;
      out[2 * j + 1][2 * i] = D === C && D !== B && C !== A ? C : P;
      out[2 * j + 1][2 * i + 1] = B === D && B !== A && D !== C ? D : P;
    }
    const doppio = out.map(riga => riga.join(''));
    doppi.set(righe, doppio);
    return doppio;
  };
  // Uno sprite a caratteri, raddoppiato e dipinto a mezzi pixel.
  const dipingiFine = (c, righe, colori, x, y) => epx(righe).forEach((riga, j) => [...riga].forEach((ch, i) => { if (colori[ch]) r(c, x + i / Q, y + j / Q, 1 / Q, 1 / Q, colori[ch]); }));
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
      const doppio = epx(righe);
      img = crea('canvas', { width: Math.max(...doppio.map(riga => riga.length)), height: doppio.length });
      dipingi(img.getContext('2d'), doppio, colori, 0, 0);
      if (conBordo.has(righe)) bordoLuce(img);
      perColori.set(colori, img);
    }
    c.drawImage(img, Math.round(x), Math.round(y), img.width / Q, img.height / Q);
  };
  const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const soglia = (x, y) => (bayer[y & 3][x & 3] + .5) / 16;
  // Sfumatura retinata a mezzi pixel: la grana del retino è fine come il resto.
  const sfuma = (c, x0, y0, x1, y1, colori) => {
    for (let y = y0 * Q; y < y1 * Q; y++) {
      const t = (y - y0 * Q) / ((y1 - y0) * Q) * (colori.length - 1), i = Math.floor(t), q = t - i;
      for (let x = x0 * Q; x < x1 * Q; x++) r(c, x / Q, y / Q, 1 / Q, 1 / Q, q > soglia(x, y) ? colori[Math.min(i + 1, colori.length - 1)] : colori[i]);
    }
  };
  const profiloFine = (punti, x) => {
    for (let i = 1; i < punti.length; i++) {
      const [x0, y0] = punti[i - 1], [x1, y1] = punti[i];
      if (x >= x0 && x <= x1 && x1 > x0) return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return null;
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
  const libriSotto = [[20, 3, 9, '#5d8a8a'], [23, 2, 8, '#c9b48a'], [25, 2, 7, '#a3463d'], [27, 3, 9, '#355a7a'], [30, 2, 8, '#d8c27a'], [32, 2, 7, '#4f7c4c'], [34, 3, 8, '#7c5a96'], [37, 2, 9, '#2f4b68'], [52, 2, 8, '#c96f3a'], [54, 3, 7, '#3f6e8f'], [57, 2, 9, '#9a3a5a']];

  // Numeri pseudocasuali ma fissi, per dare a ogni tavola e a ogni venatura il suo carattere.
  const caso = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  // Ombra morbida: più è forte, più scurisce.
  const ombra = (c, x0, y0, w, h, forza = .5) => r(c, x0, y0, w, h, `rgba(18,8,22,${(forza * .5).toFixed(2)})`);

  const disegnaFondo = () => {
    // muro: carta da parati a righe con un motivo minuto, più scura verso il soffitto
    sfuma(f, 0, 0, W, 102, ['#4a3044', '#553a4d', '#5d3d53', '#5d3d53', '#603f56']);
    for (let x = 6; x < W; x += 12) { r(f, x, 0, .5, 102, 'rgba(28,12,28,.24)'); r(f, x + .5, 0, .5, 102, 'rgba(255,214,228,.04)'); r(f, x - 3, 0, .5, 102, 'rgba(28,12,28,.08)'); }
    for (let x = 0; x < W; x += 12) for (let y = 3 + (x / 12 % 2) * 6; y < 100; y += 12) {
      const m = 'rgba(255,214,228,.11)', n = 'rgba(255,214,228,.06)';
      r(f, x, y, .5, 2.5, m); r(f, x - 1, y + 1, 2.5, .5, m); r(f, x - .5, y + .5, .5, .5, n); r(f, x + .5, y + .5, .5, .5, n);
      r(f, x - .5, y + 1.5, .5, .5, n); r(f, x + .5, y + 1.5, .5, .5, n); r(f, x - 1.5, y + 1, .5, .5, n); r(f, x + 1.5, y + 1, .5, .5, n);
    }
    // battiscopa
    r(f, 0, 102, W, 6, '#3c2636'); r(f, 0, 102, W, .5, '#7a586e'); r(f, 0, 102.5, W, .5, '#5e4256'); r(f, 0, 103, W, .5, '#4a3044');
    r(f, 0, 104.5, W, .5, 'rgba(255,214,228,.05)'); r(f, 0, 107, W, 1, '#2a1a26'); r(f, 0, 106.5, W, .5, '#33202e');
    // pavimento in listoni: ogni tavola ha il suo tono e le sue venature
    const toni = ['#6e4a31', '#74503a', '#684530', '#79543a', '#6b4830'];
    for (let y = 108, k = 0; y < H; y += 7, k++) {
      for (let x0 = (k % 2) * 24 - 48; x0 < W; x0 += 48) {
        const a = Math.max(0, x0), b = Math.min(W, x0 + 48);
        if (b <= a) continue;
        r(f, a, y, b - a, 7, toni[Math.floor(caso(x0 + 99, k) * toni.length)]);
        r(f, a, y + .5, b - a, .5, 'rgba(255,214,160,.1)'); r(f, a, y + 6.5, b - a, .5, 'rgba(30,14,8,.18)');
        // venature a mezzi pixel, scure e chiare, e qualche nodo
        for (let v = 0; v < 7; v++) {
          const vy = y + 1 + Math.floor(caso(x0 + v, k * 7) * 10) / 2, vx = x0 + Math.floor(caso(k, x0 + v * 3) * 76) / 2, l = 5 + Math.floor(caso(vx * 2, vy * 2) * 18);
          const da = Math.max(a, vx), fino = Math.min(b, vx + l);
          if (fino > da) r(f, da, vy, fino - da, .5, v % 3 ? 'rgba(42,20,10,.22)' : 'rgba(255,220,170,.07)');
        }
        if (caso(x0, k * 3) > .6) { const nx = x0 + 8 + caso(k, x0) * 30, ny = y + 2.5; if (nx > a && nx < b - 2) { r(f, nx, ny, 1.5, 1, 'rgba(42,20,10,.3)'); r(f, nx + .5, ny + .5, .5, .5, 'rgba(20,8,4,.4)'); } }
        if (x0 >= 0) { r(f, x0, y, .5, 7, '#3e281a'); r(f, x0 + .5, y, .5, 7, 'rgba(255,214,160,.06)'); }
      }
      r(f, 0, y, W, .5, '#45301f'); r(f, 0, y + .5, W, .5, '#5a3c28');
    }
    r(f, 0, 108, W, 1, '#2e1d16');
    // finestra, circa 2,4 × 1,3 m con il davanzale a 90 cm: cielo al tramonto alle spalle di chi guarda, Vesuvio acceso di rosa
    // telaio: faccia uniforme, spigolo in luce in alto e a sinistra, in ombra a destra, battuta sottile attorno al vetro
    r(f, 210, 30, 82, 48, '#e3cfa6');
    r(f, 210, 30, 82, .5, '#fbf1da'); r(f, 210, 30, .5, 48, '#fbf1da'); r(f, 210.5, 30.5, 81, .5, '#efe0bf'); r(f, 210.5, 30.5, .5, 47.5, '#efe0bf');
    r(f, 291.5, 30.5, .5, 47.5, '#a8916c'); r(f, 291, 31, .5, 47, '#d2bd96');
    sfuma(f, 214, 34, 288, MARE, ['#352d5c', '#56407a', '#8a5482', '#c47284', '#e69a88', '#f3be98']);
    [[218, 36], [230, 38], [241, 35], [262, 37], [283, 36], [224, 41], [235.5, 40.5], [257, 35.5], [270.5, 39], [279, 41.5], [247, 38.5]].forEach(([x, y], k) => r(f, x, y, .5, .5, k > 5 ? '#c9bfdc' : '#fbf3e2'));
    // il Vesuvio a mezzi pixel: profilo continuo, la luce del tramonto sul Gran Cono, il Somma più in ombra
    for (let xq = 214 * Q; xq < 288 * Q; xq++) {
      const x = xq / Q, yv = profiloFine(vesuvio, x);
      if (yv == null) continue;
      const cima = Math.ceil(yv * Q);
      for (let yq = cima; yq < MARE * Q; yq++) {
        const y = yq / Q, q = (y - 44) / (MARE - 44), c = x < SOMMA ? ['#c07a86', '#9c5c78', '#7d4a6c', '#63405f', '#523758'] : ['#eba590', '#cc7680', '#a55c77', '#7c476a', '#5e3b60'];
        const t = Math.max(0, q) * (c.length - 1), i = Math.floor(t);
        r(f, x, y, .5, .5, t - i > soglia(xq, yq) ? c[Math.min(i + 1, c.length - 1)] : c[i]);
      }
      r(f, x, cima / Q, .5, .5, x >= 270 && x <= 279 ? '#fbd4b6' : x < SOMMA ? '#d8969a' : '#f2b09c');
      if (x >= SOMMA && x < 286 && (xq % 3 === 0)) r(f, x, cima / Q + .5, .5, .5, 'rgba(255,214,190,.35)');
    }
    // i canaloni sul fianco del cono
    [270, 272.5, 275, 277.5, 280, 283].forEach((x, k) => { const y0 = profiloFine(vesuvio, x) + 1.5; for (let j = 0; j < 6 + k % 3 * 2; j++) r(f, x + j * .25, y0 + j * .5, .5, .5, 'rgba(110,50,90,.45)'); });
    // mare con il riflesso del cielo e della montagna, a righe sottili
    r(f, 214, MARE, 74, 76 - MARE, '#3b4a7e');
    for (let yq = (MARE + .5) * Q; yq < 76 * Q; yq += 2) { const y = yq / Q; for (let x = 214 + ((yq * 5) % 13) / 2; x < 286; x += 6.5) r(f, x, y, 1 + (yq % 3) * .5, .5, y < 68 ? '#7c5a86' : y < 72 ? '#5a5a8e' : '#4d5a8e'); }
    for (let xq = 236 * Q; xq < 288 * Q; xq++) { const x = xq / Q, yv = profiloFine(vesuvio, x); if (yv == null) continue; const h = (MARE - yv) * .35 * Q; for (let yq = 0; yq < h; yq++) if ((xq + yq) % 2) r(f, x, MARE + yq / Q, .5, .5, 'rgba(120,74,120,.75)'); }
    r(f, 214, MARE - .5, 74, .5, '#3d2a4e'); r(f, 214, MARE, 74, .5, 'rgba(255,200,180,.18)');
    // pino marittimo in primo piano, con la chioma a ombrello fatta di ciuffi
    f.save(); f.beginPath(); f.rect(214, 34, 36, 42); f.clip(); f.drawImage(pino, 211, 44, 22, 32); f.restore();
    // vetro: l'incasso fa ombra in alto e a sinistra, e due riflessi in diagonale per anta
    const riflesso = (xa, larg, x1, x2) => { for (let yq = 34 * Q; yq < 76 * Q; yq++) { const y = yq / Q, x = Math.round((xa - (y - 34) * .5) * Q) / Q; for (let i = 0; i < larg; i += .5) if (x + i >= x1 && x + i < x2) r(f, x + i, y, .5, .5, 'rgba(255,240,230,.09)'); } };
    riflesso(240, 4, 214, 250); riflesso(246.5, 1, 214, 250); riflesso(281, 4, 253, 288); riflesso(287.5, 1, 253, 288);
    r(f, 214, 34, 74, 1, 'rgba(20,10,30,.35)'); r(f, 214, 35, 1, 41, 'rgba(20,10,30,.25)'); r(f, 214, 34, 74, .5, 'rgba(20,10,30,.25)');
    r(f, 250, 34, 2.5, 42, '#e3cfa6'); r(f, 250, 34, .5, 42, '#f3e6c8'); r(f, 252, 34, .5, 42, '#b49c76');
    r(f, 213.5, 33.5, 75, .5, '#b49c76'); r(f, 213.5, 33.5, .5, 43, '#b49c76'); r(f, 288, 33.5, .5, 43, '#f3e6c8'); r(f, 213.5, 76, 75, .5, '#f3e6c8');
    r(f, 206, 78, 90, 4, '#e8d6b0'); r(f, 206, 78, 90, .5, '#fbf1da'); r(f, 206, 78.5, 90, .5, '#f1e2c2'); r(f, 206, 81.5, 90, .5, '#cdb891');
    r(f, 206, 82, 90, 2, '#3c2636');
    ombra(f, 206, 84, 90, 3, .45);
    // tende ai lati, con le pieghe
    r(f, 198, 25, 106, 2, '#3a2a20'); r(f, 198, 25, 106, .5, '#5a4232'); r(f, 197, 24, 2, 4, '#c9a25a'); r(f, 303, 24, 2, 4, '#c9a25a'); r(f, 197, 24, .5, 4, '#ecd08a'); r(f, 303, 24, .5, 4, '#ecd08a');
    // tende: le pieghe a mezzi pixel, cinque toni, la luce del tramonto sulle creste
    for (const x0 of [199, 293]) for (let xq = x0 * Q; xq < (x0 + 10) * Q; xq++) {
      const x = xq / Q, v = Math.cos((x - x0) * 1.25 + (x0 > 250 ? 1 : 0)), fondoTenda = 90 + Math.round(caso(Math.floor(x), 5) * 2) + (xq % 2) * .5;
      const c = v > .8 ? '#6e8e89' : v > .3 ? '#587773' : v > -.3 ? '#45605d' : v > -.8 ? '#384f4c' : '#2c403e';
      r(f, x, 27, .5, fondoTenda - 27, c);
      for (let yq = 27 * Q; yq < 31 * Q; yq++) if ((xq + yq) % 2) r(f, x, yq / Q, .5, .5, '#2c403e');
      if (v > .8 && x0 < 250) r(f, x, 40, .5, 44, 'rgba(255,190,150,.08)');
    }
    ombra(f, 197, 30, 2, 60, .35); ombra(f, 303, 30, 2, 60, .35);
    // orologio da parete, con la sua ombra
    for (let yq = -9; yq <= 9; yq++) for (let xq = -9; xq <= 9; xq++) if (Math.hypot(xq, yq) <= 9) r(f, 163.5 + xq / Q, 43 + yq / Q, .5, .5, 'rgba(18,8,22,.12)');
    f.drawImage(orologioParete, 159.5, 37.5, 10, 10);
    // una mensola di libri, larga circa 1,4 m, con l'ombra sul muro, sotto il poster del film
    [80].forEach(y => {
      ombra(f, 17, y + 3, 50, 2, .5); ombra(f, 17, y + 5, 50, 1, .25);
      r(f, 18, y, 48, 2, '#a8703f'); r(f, 18, y, 48, .5, '#d39a62'); r(f, 18, y + .5, 48, .5, '#c08550'); r(f, 18, y + 2, 48, .5, '#4a2f20'); r(f, 18, y + 1.5, 48, .5, '#8e5c34');
      [22, 60].forEach(x => { r(f, x, y + 2, 2, 3, '#6e4429'); r(f, x, y + 2, .5, 3, '#8a5634'); r(f, x + 1.5, y + 2, .5, 3, '#4f321f'); r(f, x, y + 4.5, 2, .5, '#4f321f'); });
    });
    // dorsi a mezzi pixel: fasce, titolo, spigolo in luce e lato in ombra
    const libro = base => ([x, w, h, c], k) => {
      r(f, x - .5, base - h + 1, .5, h - 1, 'rgba(18,8,22,.3)');
      r(f, x, base - h, w, h, c); r(f, x, base - h, w, .5, 'rgba(255,255,255,.25)');
      r(f, x + w - .5, base - h, .5, h, 'rgba(0,0,0,.28)'); r(f, x, base - h, .5, h, 'rgba(255,240,220,.16)');
      r(f, x + .5, base - h + 1.5, w - 1, .5, 'rgba(255,230,170,.35)'); r(f, x + .5, base - 1.5, w - 1, .5, 'rgba(255,230,170,.3)');
      for (let j = 0; j < 3; j++) if (caso(k, j) > .3) r(f, x + w / 2 - .25, base - h + 3 + j, .5, .5, 'rgba(255,245,220,.45)');
    };
    libriSotto.forEach(libro(80));
    r(f, 60, 76, 5, 4, '#b65a3a'); r(f, 60, 76, 5, 1, '#d27a52'); r(f, 64, 77, 1, 3, '#8a3f28');
    dipingiFine(f, ['.g.g.', 'ggGgg', '.ggg.'], { g: '#5f9a55', G: '#3f6e3c' }, 60, 73);
    // poster «Under construction», come la GIF che stava su ogni sito: circa 1,5 × 1 m, fermato con lo scotch
    const px0 = 76, py0 = 26, nero = '#1d1a1d';
    ombra(f, px0 - 1, py0 + 2, 1, 34, .6); ombra(f, px0 - 1, py0 + 34, 51, 1, .6);
    r(f, px0, py0, 52, 34, nero);
    r(f, px0 + 1, py0 + 1, 50, 32, '#efe6cf');
    for (const sy of [py0 + 1, py0 + 30]) for (let xq = (px0 + 1) * Q; xq < (px0 + 51) * Q; xq++) for (let yq = sy * Q; yq < (sy + 3) * Q; yq++) r(f, xq / Q, yq / Q, .5, .5, ((xq + yq) >> 2) % 2 ? nero : '#eaa93a');
    const cx = px0 + 13, cy = py0 + 14;
    dipingiFine(f, ['.....o.....', '....ooO....', '....ooO....', '...wwwwW...', '...wwwwW...', '...oooOO...', '..ooooOOO..', '..wwwwwwW..', '..wwwwwwW..', '.ooooooOOO.', '.ooooooOOO.', 'kkkkkkkkkkk', '.kkkkkkkkk.'],
      { o: '#ec6a2a', O: '#b8461c', w: '#f6f1e4', W: '#cfc6b4', k: nero }, cx - 5, cy - 7);
    const lettere = { U: ['x.x', 'x.x', 'x.x', 'x.x', 'xxx'], N: ['x..x', 'xx.x', 'x.xx', 'x..x', 'x..x'], D: ['xx.', 'x.x', 'x.x', 'x.x', 'xx.'], E: ['xxx', 'x..', 'xx.', 'x..', 'xxx'], R: ['xx.', 'x.x', 'xx.', 'x.x', 'x.x'], C: ['.xx', 'x..', 'x..', 'x..', '.xx'], O: ['.x.', 'x.x', 'x.x', 'x.x', '.x.'], S: ['.xx', 'x..', '.x.', '..x', 'xx.'], T: ['xxx', '.x.', '.x.', '.x.', '.x.'], I: ['x', 'x', 'x', 'x', 'x'] };
    const scrivi = (parola, x, y) => [...parola].forEach(ch => { dipingiFine(f, lettere[ch], { x: nero }, x, y); x += lettere[ch][0].length + 1; });
    scrivi('UNDER', px0 + 26, py0 + 11);
    scrivi('CONSTRUCTION', px0 + 3, py0 + 24);
    for (let xq = (px0 + 1) * Q; xq < (px0 + 51) * Q; xq++) if (caso(xq, 3) > .55) r(f, xq / Q, py0 + 4 + Math.floor(caso(xq, 4) * 52) / Q, .5, .5, 'rgba(120,100,70,.14)');
    r(f, px0 + 1, py0 + 4, 50, .5, 'rgba(0,0,0,.12)'); r(f, px0 + 1, py0 + 29.5, 50, .5, 'rgba(0,0,0,.12)');
    [[px0 - 1, py0 - 1], [px0 + 49, py0 - 1], [px0 - 1, py0 + 32], [px0 + 49, py0 + 32]].forEach(([x, y]) => r(f, x + 1, y, 3, 2, 'rgba(240,226,180,.45)'));
    // poster di «Ritorno al futuro», a mezzi pixel: un omaggio, non la locandina. La DeLorean corre di notte
    // lasciando due scie di fuoco, sullo sfondo la torre dell'orologio colpita dal fulmine.
    const fx = 26, fy = 21, fw = 30, fh = 39, fp = mezzi(f, fx, fy), FW = fw * Q, FH = fh * Q;
    ombra(f, fx - 1, fy + 2, 1, fh - 1, .6); ombra(f, fx - 1, fy + fh, fw - 1, 1, .6);
    fp(0, 0, FW, FH, nero);
    sfumaFine(fp, 1, 1, FW - 1, 54, ['#0a0918', '#110f27', '#1b1638', '#2a1c4a', '#432255', '#6a2b5c', '#9a3a5c', '#cf5652', '#f2834a']);
    sfumaFine(fp, 1, 54, FW - 1, FH - 1, ['#2a1a26', '#1c1420', '#130e18', '#0d0a12']);
    [[5, 24], [12, 29], [30, 26], [52, 23], [8, 40], [22, 36], [56, 33], [34, 44], [48, 47]].forEach(([x, y], k) => fp(x, y, 1, 1, k % 3 ? '#cfc8e8' : '#ffffff'));
    // la torre dell'orologio, in controluce
    const torre = ['.....d.....', '....ddd....', '....ddd....', '...ddddd...', '...ddddd...', '..ddddddd..', '..ddcccdd..', '..dcccCcd..', '..ddcccdd..', '..ddddddd..', '.ddddddddd.', '.ddddddddd.', '.dd.ddd.dd.', '.dd.ddd.dd.', '.ddddddddd.', 'ddddddddddd', 'ddddddddddd', 'ddddddddddd', 'ddd.ddd.ddd', 'ddd.ddd.ddd', 'ddddddddddd', 'ddddddddddd'];
    torre.forEach((riga, j) => [...riga].forEach((ch, i) => { if (ch !== '.') fp(43 + i, 32 + j, 1, 1, { d: '#160f22', c: '#ffe9a8', C: '#fff8dc' }[ch]); }));
    // il fulmine sulla punta della torre
    [[38, 22], [39, 23], [40, 24], [39, 25], [40, 26], [41, 27], [42, 28], [41, 29], [42, 30], [43, 31], [48, 31]].forEach(([x, y]) => { fp(x + 5, y - 1, 1, 1, '#ffffff'); fp(x + 6, y - 1, 1, 1, 'rgba(140,220,255,.55)'); });
    // asfalto e riga di mezzeria
    fp(1, 54, FW - 2, 1, '#3d2a3c');
    for (let x = 3; x < FW - 1; x += 7) fp(x, 66, 4, 1, '#5a4a52');
    // le scie di fuoco: due righe di brace con le fiamme sopra
    const scia = (y, fino) => {
      for (let x = 1; x < fino; x++) {
        const k = x / fino;
        fp(x, y, 1, 1, k > .2 ? '#fff0a8' : '#ffb340');
        fp(x, y + 1, 1, 1, '#e0501c');
        const h = Math.floor(caso(x, y) * (1 + k * 4));
        for (let j = 1; j <= h; j++) fp(x, y - j, 1, 1, j === h ? '#c8341a' : j > h / 2 ? '#f07a26' : '#ffc040');
      }
    };
    scia(59, 20); scia(62, 18);
    // la DeLorean di profilo: cuneo d'acciaio spazzolato, lamelle sul lunotto, ruote con i cerchi, il reattore dietro
    f.drawImage(delorean, fx + 7, fy + 24, 20, 7.5);
    [[18, 49], [21, 46], [57, 55], [55, 50], [15, 56], [13, 52]].forEach(([x, y]) => fp(x, y, 1, 1, '#8fe6ff'));
    // titolo: «BACK TO THE» piccolo e argento, «FUTURE» grande, dal giallo al rosso
    Object.assign(lettere, { B: ['xx.', 'x.x', 'xx.', 'x.x', 'xx.'], A: ['.x.', 'x.x', 'xxx', 'x.x', 'x.x'], K: ['x.x', 'x.x', 'xx.', 'x.x', 'x.x'], H: ['x.x', 'x.x', 'xxx', 'x.x', 'x.x'], M: ['x...x', 'xx.xx', 'x.x.x', 'x...x', 'x...x'], P: ['xx.', 'x.x', 'xx.', 'x..', 'x..'], 8: ['.x.', 'x.x', '.x.', 'x.x', '.x.'] });
    const grandi = {
      F: ['xxxxxx', 'xx....', 'xx....', 'xxxxx.', 'xx....', 'xx....', 'xx....'],
      U: ['xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', '.xxxx.'],
      T: ['xxxxxx', '..xx..', '..xx..', '..xx..', '..xx..', '..xx..', '..xx..'],
      R: ['xxxxx.', 'xx..xx', 'xx..xx', 'xxxxx.', 'xx.xx.', 'xx..xx', 'xx..xx'],
      E: ['xxxxxx', 'xx....', 'xx....', 'xxxxx.', 'xx....', 'xx....', 'xxxxxx']
    };
    const scriviFine = (parola, font, y, colori, ombraCol) => {
      const largo = [...parola].reduce((l, ch) => l + (ch === ' ' ? 2 : font[ch][0].length + 1), -1);
      let x = Math.round((FW - largo) / 2);
      [...parola].forEach(ch => {
        if (ch === ' ') { x += 2; return; }
        font[ch].forEach((righe, j) => [...righe].forEach((p, i) => { if (p === 'x') { fp(x + i + 1, y + j + 1, 1, 1, ombraCol); fp(x + i, y + j, 1, 1, colori[Math.min(j, colori.length - 1)]); } }));
        x += font[ch][0].length + 1;
      });
    };
    scriviFine('BACK TO THE', lettere, 4, ['#ffffff', '#e8e8f0', '#cfd2dc', '#b4b8c4', '#9aa0ae'], '#05040c');
    scriviFine('FUTURE', grandi, 11, ['#fff3a0', '#ffd84a', '#ffb52e', '#ff8a24', '#f2611f', '#d9401c', '#b52a18'], '#2a0606');
    scriviFine('88 MPH', lettere, 70, ['#f2f0f8', '#dcdce6', '#c4c6d2', '#acb0bc', '#9498a6'], '#05040c');
    [[fx - 1, fy - 1], [fx + fw - 3, fy - 1]].forEach(([x, y]) => r(f, x + 1, y, 3, 2, 'rgba(240,226,180,.45)'));
    // stereo portatile, con la maniglia cromata
    ombra(f, 8, 108, 28, 2, .55);
    f.drawImage(stereo, 9, 93, 26, 15);
    // tappeto con la cornice, i rombi e le frange
    r(f, 26, 114, 66, 18, '#a85b4a');
    r(f, 28, 116, 62, 14, '#7a3940');
    r(f, 27, 115, 64, 1, '#c9874f'); r(f, 27, 130, 64, 1, '#c9874f'); r(f, 27, 115, 1, 16, '#c9874f'); r(f, 90, 115, 1, 16, '#c9874f');
    for (let x = 29; x < 89; x += 1.5) { r(f, x, 114, .5, .5, '#7a3940'); r(f, x, 131.5, .5, .5, '#7a3940'); }
    // trama del tappeto: un punto sì e uno no, appena più chiaro
    for (let yq = 116 * Q; yq < 130 * Q; yq++) for (let xq = 28 * Q + (yq % 2); xq < 90 * Q; xq += 4) r(f, xq / Q, yq / Q, .5, .5, 'rgba(255,200,170,.05)');
    r(f, 29, 117, 60, .5, '#c9874f'); r(f, 29, 128.5, 60, .5, '#c9874f');
    for (let x = 30; x < 88; x += 2) { r(f, x, 118, .5, .5, '#d9a05a'); r(f, x + 1, 128, .5, .5, '#d9a05a'); }
    for (let cx = 34; cx < 90; cx += 11) {
      for (let dq = -8; dq <= 8; dq++) { const d = dq / Q, m = 4 - Math.abs(d); r(f, cx - m, 123 + d, .5, .5, '#d9a05a'); r(f, cx + m, 123 + d, .5, .5, '#d9a05a'); const m2 = 2 - Math.abs(d); if (m2 >= 0) { r(f, cx - m2, 123 + d, .5, .5, '#e8c27a'); r(f, cx + m2, 123 + d, .5, .5, '#e8c27a'); } }
      r(f, cx - .5, 122.5, 1, 1, '#2f3a55'); r(f, cx - .5, 122.5, .5, .5, '#4a5a80');
    }
    for (let yq = 115 * Q; yq < 131 * Q; yq++) { if (yq % 2) { r(f, 24, yq / Q, 2, .5, '#e3cfa6'); r(f, 92, yq / Q, 2, .5, '#e3cfa6'); r(f, 24, yq / Q, .5, .5, '#b8a27c'); r(f, 93.5, yq / Q, .5, .5, '#b8a27c'); } }
    ombra(f, 26, 132, 66, 1, .4);
    // scrivania, circa 1,6 m: il piano arriva all'altezza della vita
    ombra(f, 127, 106, 31, 15, .55);
    ombra(f, 116, 121, 68, 3, .6); ombra(f, 114, 124, 70, 1, .3);
    r(f, 123, 106, 4, 16, '#6e4429'); r(f, 123, 106, 1, 16, '#8a5634'); r(f, 126, 106, 1, 16, '#4f321f');
    r(f, 158, 106, 22, 16, '#8a5634');
    [106, 114].forEach(y => {
      r(f, 159, y + 1, 20, .5, '#b07a4c'); r(f, 159, y + 1, .5, 7, '#b07a4c'); r(f, 178.5, y + 1, .5, 7, '#5e3a22'); r(f, 159, y + 7.5, 20, .5, '#5e3a22');
      r(f, 162, y + 3, 6, .5, 'rgba(42,20,10,.2)'); r(f, 170, y + 5.5, 7, .5, 'rgba(42,20,10,.2)'); r(f, 161, y + 6, 4, .5, 'rgba(255,214,160,.07)');
      r(f, 166.5, y + 3, 6, 1.5, '#4f321f'); r(f, 167, y + 3, 5, .5, '#f2d49a'); r(f, 167, y + 3.5, 5, .5, '#c9a462'); r(f, 167, y + 4, 5, .5, '#8e6c3a');
    });
    r(f, 158, 106, 1, 16, '#6e4429'); r(f, 179, 106, 1, 16, '#5a3a24');
    r(f, 120, 98, 62, 3, '#b07644'); r(f, 120, 98, 62, .5, '#e0ad74'); r(f, 120, 98.5, 62, .5, '#c88d58');
    for (let v = 0; v < 9; v++) r(f, 121 + caso(v, 41) * 40, 99 + Math.floor(caso(v, 42) * 4) / 2, 6 + caso(v, 43) * 14, .5, 'rgba(80,40,16,.16)');
    r(f, 120, 101, 62, 5, '#8a5634'); r(f, 120, 101, 62, .5, '#6e4429');
    for (let v = 0; v < 10; v++) r(f, 121 + caso(v, 44) * 44, 102 + Math.floor(caso(v, 45) * 6) / 2, 6 + caso(v, 46) * 14, .5, v % 3 ? 'rgba(42,20,10,.2)' : 'rgba(255,214,160,.07)');
    r(f, 120, 105, 62, 1, '#5a3a24'); r(f, 120, 105, 62, .5, '#704a2e');
    // monitor a tubo catodico, con il guscio smussato e lo schermo incassato
    ombra(f, 130, 78, 2, 20, .5);
    f.drawImage(monitor, 131, 75, 26, 23);
    f.drawImage(tastiera, 133, 97, 22, 3);
    f.drawImage(mouse, 157, 97, 9, 2);
    f.drawImage(modem, 121.5, 92.5, 9, 6);
  };

  // La luce della stanza, calcolata una volta: tramonto caldo dalla finestra, bagliore freddo del monitor,
  // penombra negli angoli. Si applica a ogni fotogramma, così illumina anche chi si muove.
  const buio = crea('canvas', { width: W * Q, height: H * Q }), bagliore = crea('canvas', { width: W * Q, height: H * Q });
  const preparaLuce = () => {
    const WQ = W * Q, ib = new ImageData(WQ, H * Q), ia = new ImageData(WQ, H * Q);
    const tra01 = v => Math.max(0, Math.min(1, v));
    for (let yq = 0; yq < H * Q; yq++) for (let xq = 0; xq < WQ; xq++) {
      const k = (yq * WQ + xq) * 4, x = xq / Q, y = yq / Q;
      const proprio = (x >= 214 && x < 288 && y >= 34 && y < 76) || (x >= 135 && x < 153 && y >= 78 && y < 91);
      const muro = tra01(1 - Math.hypot((x - 251) / 74, (y - 56) / 50)) ** 1.5;
      const terra = y >= 108 ? tra01(1 - Math.hypot((x - 236) / 66, (y - 127) / 15)) ** 1.3 * .85 : 0;
      const fin = Math.max(muro, terra);
      const mon = tra01(1 - Math.hypot((x - 144) / 30, (y - 86) / 22)) ** 2;
      const lato = ((x - 210) / 230) ** 2, alto = tra01((22 - y) / 22);
      let L = .84 + fin * .16 + mon * .1 - lato * .14 - alto * .08;
      if (proprio) L = 1;
      const q = Math.min(1, Math.floor(L / .04 + soglia(xq, yq)) * .04);
      ib.data[k] = 255 * q * .97; ib.data[k + 1] = 255 * q * .92; ib.data[k + 2] = 255 * Math.min(1, q * 1.03); ib.data[k + 3] = 255;
      if (proprio) continue;
      const fw = Math.max(0, Math.floor(fin * 5 + soglia(xq, yq) - .5) / 5), mw = Math.max(0, Math.floor(mon * 5 + soglia(xq, yq) - .5) / 5);
      ia.data[k] = fw * 52 + mw * 6; ia.data[k + 1] = fw * 26 + mw * 26; ia.data[k + 2] = fw * 14 + mw * 38; ia.data[k + 3] = 255;
    }
    buio.getContext('2d').putImageData(ib, 0, 0);
    bagliore.getContext('2d').putImageData(ia, 0, 0);
  };
  const illumina = () => {
    g.globalCompositeOperation = 'multiply'; g.drawImage(buio, 0, 0, W, H);
    g.globalCompositeOperation = 'lighter'; g.drawImage(bagliore, 0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  };

  // Pixel art a mezzi pixel disegnata con forme vere (ellissi, arti, pieghe) e poi riportata a una tavolozza fissa:
  // i bordi restano netti e ogni pixel ha uno dei colori scelti, come se fosse dipinto a mano.
  const esadecimale = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const pixelArt = (w, h, tavolozza, disegno) => {
    const c = crea('canvas', { width: w, height: h }), x = c.getContext('2d');
    disegno(x);
    const d = x.getImageData(0, 0, w, h), p = d.data, pal = tavolozza.map(esadecimale);
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] < 120) { p[i + 3] = 0; continue; }
      let meglio = pal[0], dist = 1e9;
      for (const col of pal) { const dd = (p[i] - col[0]) ** 2 + (p[i + 1] - col[1]) ** 2 + (p[i + 2] - col[2]) ** 2; if (dd < dist) { dist = dd; meglio = col; } }
      p[i] = meglio[0]; p[i + 1] = meglio[1]; p[i + 2] = meglio[2]; p[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    return c;
  };
  // Pennelli per disegnare in quei canvas: poligoni, ellissi, tratti spessi con le punte tonde.
  const pennelli = x => ({
    poli: (col, ...pt) => { x.fillStyle = col; x.beginPath(); pt.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); },
    ell: (col, cx, cy, rx, ry) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); },
    tratto: (col, spessore, ...pt) => { x.strokeStyle = col; x.lineWidth = spessore; x.lineCap = x.lineJoin = 'round'; x.beginPath(); pt.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); },
    px: (col, a, b, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(a, b, w, h); }
  });
  const specchia = img => { const c = crea('canvas', { width: img.width, height: img.height }), x = c.getContext('2d'); x.scale(-1, 1); x.drawImage(img, -img.width, 0); return c; };

  // L'avatar a mezzi pixel: 32 × 120, cioè 16 × 60 nella stanza. La luce viene dalla finestra, a destra.
  const OM = {
    capelli: '#1c1512', capelliL: '#3b2b22', capelliH: '#5a4433', pelle: '#e8bc96', pelleS: '#c8916c', pelleL: '#f6d6b4', pelleD: '#a46c4c',
    occhio: '#2a1a14', bianco: '#fbf6ee', bocca: '#7a3a32', labbro: '#d79a80',
    felpa: '#e2aa2e', felpaS: '#b07f1a', felpaD: '#86600f', felpaL: '#f4c95c', maglia: '#141218', magliaL: '#2a2630', laccio: '#f1ece2',
    jeans: '#4d6c9c', jeansS: '#3a5580', jeansD: '#2c4166', jeansL: '#6789bd', scarpa: '#f2efe8', scarpaS: '#c9c2b6', suola: '#8f877b', riga: '#3d7be0'
  };
  const tavOmino = Object.values(OM);
  const testaFronteHD = (b, parla) => {
    b.ell(OM.pelleS, 8.5, 12.5, 1.8, 2.6); b.ell(OM.pelle, 23.5, 12.5, 1.8, 2.6); b.px(OM.pelleD, 8, 12, 1, 2); b.px(OM.pelleS, 24, 12, 1, 2);
    b.poli(OM.pelleS, [13, 18], [19, 18], [19, 25], [13, 25]);
    b.ell(OM.pelle, 16, 11.5, 7, 8.5);
    b.poli(OM.pelle, [9.5, 13], [22.5, 13], [20.5, 19], [16, 21.5], [11.5, 19]);
    b.poli(OM.pelleS, [9, 9], [11, 9], [11, 16], [12.5, 19.5], [11, 19]);
    b.poli(OM.pelleL, [20, 13], [22, 12], [21.5, 16], [20, 17]);
    b.px(OM.pelleS, 13, 20, 6, 1);
    // capelli corti con il gel, a punte
    b.ell(OM.capelli, 16, 6, 8.6, 5.2);
    b.poli(OM.capelli, [7.5, 6], [9, 0.5], [11, 4], [12.5, -0.5], [14.5, 3.5], [16.5, -1], [18.5, 3.5], [20.5, 0], [22, 4], [24.5, 1], [24.5, 7]);
    b.poli(OM.capelli, [8, 6], [10.5, 9.5], [9, 12], [8, 10]);
    b.poli(OM.capelli, [24, 6], [21.5, 9.5], [23, 12], [24, 10]);
    b.poli(OM.capelli, [11, 7], [13, 9], [15, 7.5], [17, 9], [19, 7.5], [21, 9], [21.5, 7]);
    [[12.5, 0.5], [16.5, 0], [20.5, 1], [24, 2]].forEach(([a, c]) => b.px(OM.capelliH, Math.floor(a), Math.floor(c) + 1, 1, 2));
    b.px(OM.capelliL, 18, 4, 4, 1); b.px(OM.capelliL, 11, 5, 3, 1);
    // sopracciglia, occhi, naso, bocca
    b.px(OM.capelli, 11, 9, 4, 1); b.px(OM.capelli, 18, 9, 4, 1);
    b.px(OM.bianco, 11, 11, 3, 2); b.px(OM.bianco, 18, 11, 3, 2);
    b.px(OM.occhio, 12, 11, 2, 2); b.px(OM.occhio, 19, 11, 2, 2); b.px(OM.bianco, 13, 11); b.px(OM.bianco, 20, 11);
    b.px(OM.pelleS, 16, 12, 1, 3); b.px(OM.pelleS, 15, 15, 3, 1); b.px(OM.pelleL, 17, 13, 1, 2);
    if (parla) { b.px(OM.bocca, 14, 16, 5, 3); b.px(OM.bianco, 14, 16, 5, 1); b.px(OM.labbro, 15, 19, 3, 1); }
    else { b.px(OM.bocca, 14, 17, 5, 1); b.px(OM.bocca, 13, 16); b.px(OM.bocca, 19, 16); b.px(OM.labbro, 15, 18, 3, 1); }
  };
  const fronteHD = parla => pixelArt(32, 120, tavOmino, x => {
    const b = pennelli(x);
    // jeans larghi, con le pieghe sul fondo
    b.poli(OM.jeans, [7, 57], [25, 57], [26.5, 113], [17, 113], [16.5, 70], [15.5, 70], [15, 113], [5.5, 113]);
    b.poli(OM.jeansD, [5.5, 113], [7, 57], [8.5, 57], [7.5, 113]);
    b.poli(OM.jeansL, [24, 57], [25, 57], [26.5, 113], [24.5, 113]);
    b.poli(OM.jeansS, [14, 72], [16, 70], [15, 113], [13.5, 113]); b.poli(OM.jeansS, [16.5, 70], [18, 72], [18.5, 113], [17, 113]);
    [86, 89, 104, 107, 110].forEach((y, k) => { b.px(OM.jeansS, 8 + (k % 2), y, 4, 1); b.px(OM.jeansS, 19 - (k % 2), y + 1, 4, 1); });
    // scarpe da ginnastica bianche
    [[4, 112], [17, 112]].forEach(([a, c]) => {
      b.poli(OM.scarpa, [a + .5, c + 2], [a + 2, c], [a + 9, c], [a + 11, c + 2], [a + 11, c + 6], [a, c + 6]);
      b.px(OM.scarpaS, a, c + 3, 3, 3); b.px(OM.riga, a + 1, c + 4, 9, 1); b.px(OM.suola, a, c + 6, 11, 2); b.px(OM.scarpaS, a + 3, c + 1, 5, 1);
    });
    // felpa con la zip aperta: maniche, corpo, cappuccio, tasca a marsupio
    b.poli(OM.felpaS, [9, 22], [23, 22], [24, 27], [8, 27]);
    b.tratto(OM.felpa, 6, [5, 30], [4.5, 53]); b.tratto(OM.felpa, 6, [27, 30], [27.5, 53]);
    b.tratto(OM.felpaD, 1.2, [2, 32], [1.8, 54]); b.tratto(OM.felpaL, 1.2, [30, 32], [30.2, 54]);
    b.poli(OM.felpa, [6, 26], [11, 23], [21, 23], [26, 26], [25.5, 58], [6.5, 58]);
    b.poli(OM.felpaS, [6.5, 30], [8.5, 30], [8, 58], [6.5, 58]); b.poli(OM.felpaL, [23.5, 30], [25.5, 30], [25.5, 58], [24, 58]);
    b.poli(OM.maglia, [12.5, 23], [19.5, 23], [19, 56], [13, 56]); b.px(OM.magliaL, 17, 26, 1, 28);
    b.px(OM.felpaD, 12, 24, 1, 32); b.px(OM.felpaL, 19, 24, 1, 32);
    b.px(OM.laccio, 13, 25, 1, 9); b.px(OM.laccio, 18, 25, 1, 8); b.px(OM.scarpaS, 13, 34); b.px(OM.scarpaS, 18, 33);
    b.poli(OM.felpaS, [7, 44], [12, 42], [12, 51], [7, 51]); b.poli(OM.felpa, [8, 45], [11.5, 43.5], [11.5, 50], [8, 50]);
    b.poli(OM.felpaS, [25, 44], [20, 42], [20, 51], [25, 51]); b.poli(OM.felpa, [24, 45], [20.5, 43.5], [20.5, 50], [24, 50]);
    for (let a = 7; a < 25; a += 2) b.px(OM.felpaS, a, 54, 1, 4);
    b.px(OM.felpaD, 6, 57, 20, 1);
    [[2, 50], [25, 50]].forEach(([a, c]) => { for (let k = 0; k < 6; k += 2) b.px(OM.felpaS, a + k, c, 1, 4); b.px(OM.felpaD, a, c + 4, 6, 1); });
    b.px(OM.felpaS, 3, 39, 3, 1); b.px(OM.felpaS, 4, 41, 2, 1); b.px(OM.felpaS, 26, 40, 3, 1);
    // mani
    b.ell(OM.pelle, 4.5, 58, 2.6, 3.4); b.ell(OM.pelle, 27.5, 58, 2.6, 3.4); b.px(OM.pelleS, 2, 57, 1, 3); b.px(OM.pelleL, 29, 57, 1, 3);
    testaFronteHD(b, parla);
  });
  // Di profilo, verso destra. passo: quanto sono aperte le gambe; braccio: dove arriva la mano; alza: la gamba di dietro che passa.
  const latoHD = (passo, braccio, alza) => pixelArt(32, 120, tavOmino, x => {
    const b = pennelli(x);
    const gamba = (col, ombra, piede, ginocchio) => {
      b.tratto(col, 8, [16, 62], ginocchio, piede);
      b.tratto(ombra, 2, [13, 64], [ginocchio[0] - 3, ginocchio[1]], [piede[0] - 3, piede[1] - 1]);
      const [a, c] = piede;
      b.poli(OM.scarpa, [a - 5, c - 1], [a + 2, c - 1], [a + 7, c + 2], [a + 7, c + 4], [a - 5, c + 4]);
      b.px(OM.riga, a - 3, c + 1, 8, 1); b.px(OM.suola, a - 5, c + 4, 12, 2); b.px(OM.scarpaS, a - 5, c, 2, 4);
    };
    const dx = passo * 9;
    if (alza) { gamba(OM.jeansS, OM.jeansD, [13, 107], [19, 86]); gamba(OM.jeans, OM.jeansS, [16, 112], [16, 87]); }
    else { gamba(OM.jeansS, OM.jeansD, [16 - dx, 112], [16 - dx * .45, 87]); gamba(OM.jeans, OM.jeansS, [16 + dx, 112], [16 + dx * .45, 87]); }
    for (let y = 104; y < 111; y += 3) b.px(OM.jeansS, 13 + (alza ? 0 : dx), y, 6, 1);
    // braccio dietro
    b.tratto(OM.felpaD, 5, [15, 29], [15 - braccio * .5, 42], [15 - braccio, 54]); b.ell(OM.pelleS, 15 - braccio, 57, 2.3, 3);
    // corpo con il cappuccio sulla schiena
    b.ell(OM.felpaS, 10.5, 25, 3.5, 4);
    b.poli(OM.felpa, [10, 24], [21, 24], [22, 58], [9.5, 58]);
    b.poli(OM.felpaS, [9.5, 30], [11.5, 30], [11, 58], [9.5, 58]);
    b.poli(OM.maglia, [20, 25], [22, 25], [22.5, 56], [20.5, 56]); b.px(OM.felpaL, 19, 26, 1, 30);
    b.px(OM.laccio, 20, 26, 1, 8); b.px(OM.scarpaS, 20, 34);
    for (let a = 10; a < 22; a += 2) b.px(OM.felpaS, a, 54, 1, 4);
    b.px(OM.felpaD, 9.5, 57, 13, 1);
    // braccio davanti, con il polsino a coste
    b.tratto(OM.felpa, 5.5, [16, 29], [16 + braccio * .5, 42], [16 + braccio, 53]);
    b.tratto(OM.felpaL, 1.2, [18.5, 31], [18.5 + braccio * .5, 42], [18 + braccio, 52]);
    b.tratto(OM.felpaS, 4.5, [16 + braccio * .95, 51], [16 + braccio, 54]);
    b.ell(OM.pelle, 16 + braccio, 57.5, 2.4, 3); b.px(OM.pelleL, Math.round(17 + braccio), 56, 1, 3);
    // testa di profilo
    b.poli(OM.pelleS, [13, 18], [19, 18], [19, 25], [13, 25]);
    b.ell(OM.pelle, 15.5, 11.5, 7, 8.5);
    b.poli(OM.pelle, [15, 5], [21.5, 7], [22.5, 11], [25, 14.5], [22.5, 15.5], [22.5, 18], [20.5, 20.5], [15, 21]);
    b.px(OM.pelleL, 21, 8, 1, 6); b.px(OM.pelleS, 23, 15, 2, 1);
    b.ell(OM.pelleS, 13.5, 12.5, 1.8, 2.6); b.px(OM.pelleD, 13, 12, 1, 2);
    b.ell(OM.capelli, 14, 6, 8.5, 5.2);
    b.poli(OM.capelli, [6, 7], [7, 1.5], [9.5, 4], [11, 0], [13.5, 3.5], [15.5, -0.5], [17.5, 3.5], [19.5, 0.5], [21, 4], [23, 2], [22.5, 7.5], [18, 8]);
    b.poli(OM.capelli, [5.5, 6], [11, 6], [11.5, 14], [8, 15], [6, 12]);
    b.poli(OM.capelli, [14.5, 7], [17, 7], [16.5, 12], [15, 12]);
    [[11, 0.5], [15.5, 0], [19.5, 1]].forEach(([a, c]) => b.px(OM.capelliH, Math.floor(a), Math.floor(c) + 1, 1, 2));
    b.px(OM.capelliL, 9, 5, 4, 1);
    b.px(OM.capelli, 19, 9, 3, 1);
    b.px(OM.bianco, 20, 11, 2, 2); b.px(OM.occhio, 20, 11, 1, 2); b.px(OM.bianco, 21, 11);
    b.px(OM.bocca, 21, 17, 2, 1); b.px(OM.bocca, 20, 16); b.px(OM.labbro, 21, 18, 2, 1);
  });
  // La moka da tre tazze, in alluminio a otto facce: caldaia, raccordo, bricco, coperchio, manico nero.
  const moka = pixelArt(16, 20, ['#1c1a1e', '#4e535c', '#6c727c', '#8e949e', '#a9afb8', '#c5cad1', '#dfe3e8', '#f4f6f8'], x => {
    const b = pennelli(x);
    b.tratto('#1c1a1e', 1.8, [11.5, 4.5], [14.6, 5.2], [14.2, 9], [11.5, 9.6]);
    b.poli('#a9afb8', [4.5, 3.5], [1, 2.2], [2, 4.8], [4.6, 6.2]);
    b.poli('#a9afb8', [4, 3], [12, 3], [11, 10], [5, 10]);
    b.poli('#a9afb8', [3, 11.5], [13, 11.5], [14.6, 19.6], [1.4, 19.6]);
    b.poli('#6c727c', [4, 3], [6, 3], [6, 10], [5, 10]); b.poli('#6c727c', [3, 11.5], [5, 11.5], [4.5, 19.6], [1.4, 19.6]);
    b.poli('#dfe3e8', [7, 3], [8.5, 3], [8.5, 10], [7, 10]); b.poli('#dfe3e8', [7, 11.5], [9, 11.5], [9, 19.6], [7, 19.6]);
    b.px('#f4f6f8', 7, 13, 1, 5); b.px('#f4f6f8', 7, 4, 1, 4);
    b.poli('#8e949e', [10, 3], [12, 3], [11, 10], [10, 10]); b.poli('#8e949e', [11, 11.5], [13, 11.5], [14.6, 19.6], [11.5, 19.6]);
    b.px('#4e535c', 5, 10, 6, 1.5); b.px('#4e535c', 2, 19, 12, 1);
    b.poli('#c5cad1', [3.5, 2], [12.5, 2], [12, 3.4], [4, 3.4]);
    b.ell('#1c1a1e', 8, 1.2, 1.6, 1.1);
  });
  // La tazza dei Rolling Stones: ceramica bianca, labbra rosse con l'arco, denti, linguaccia che pende.
  const tazza = pixelArt(22, 20, ['#a39a8d', '#c4bcae', '#d9d2c5', '#ece6da', '#f6f2ea', '#fffaf0', '#7d756a', '#3e322f', '#4a3c38',
    '#d4202c', '#9c1420', '#ff8a90', '#2a060c', '#fff8f0', '#e83a48', '#ff6a74', '#8e1020'], x => {
    const b = pennelli(x);
    b.tratto('#d9d2c5', 2.6, [16.5, 6.5], [20.2, 7.5], [20.2, 13], [16.5, 14]);
    b.tratto('#fffaf0', 1, [20.8, 8.5], [20.8, 12.5]);
    b.poli('#ece6da', [0.5, 3], [17.5, 3], [17.5, 18.5], [16, 19.6], [2, 19.6], [0.5, 18.5]);
    b.poli('#c4bcae', [0.5, 3], [3, 3], [3, 19.6], [2, 19.6], [0.5, 18.5]); b.poli('#a39a8d', [0.5, 3], [1.4, 3], [1.4, 19], [0.5, 18.5]);
    b.poli('#f6f2ea', [12.5, 3], [15.5, 3], [15.5, 19.6], [12.5, 19.6]); b.poli('#fffaf0', [15.5, 3], [17, 3], [17, 19], [15.5, 19.6]);
    b.px('#7d756a', 2, 19, 14, 1);
    b.ell('#f6f2ea', 9, 2.6, 8.5, 2.2); b.ell('#3e322f', 9, 2.6, 7.2, 1.3); b.px('#4a3c38', 3, 3, 12, 1);
    // il logo: labbro di sopra con l'arco, bocca aperta, denti, labbro di sotto, lingua
    b.ell('#2a060c', 9, 9.6, 6.4, 2.2);
    b.poli('#d4202c', [1.8, 9.2], [3.5, 6.2], [6.4, 5], [9, 6.2], [11.6, 5], [14.5, 6.2], [16.2, 9.2], [13.5, 8.2], [9, 8], [4.5, 8.2]);
    b.px('#ff8a90', 5, 6, 2, 1); b.px('#ff8a90', 11, 6, 2, 1);
    b.px('#fff8f0', 5, 8, 8, 1);
    b.poli('#d4202c', [1.8, 9.6], [4.5, 11.2], [6, 11.6], [12, 11.6], [13.5, 11.2], [16.2, 9.6], [15.4, 12.6], [12.5, 14.2], [5.5, 14.2], [2.6, 12.6]);
    b.px('#9c1420', 3, 12, 12, 1);
    b.poli('#e83a48', [5.8, 10.4], [12.4, 10.4], [12.8, 14.5], [11.5, 17.2], [9.2, 18.4], [7, 17.2], [5.6, 14.5]);
    b.px('#8e1020', 9, 11, 1, 6); b.px('#ff6a74', 7, 12, 1, 3); b.px('#ff6a74', 11, 12, 1, 2);
  });
  // Il cane dorme acciambellato sul tappeto, il muso sulle zampe; respira piano.
  const caneHD = fiato => pixelArt(48, 20, ['#c08a4a', '#8a5a30', '#6e4424', '#d9a466', '#ecd2a4', '#c9ab7c', '#6a4224', '#2a1a14', '#1d1418', '#a0703c'], x => {
    const b = pennelli(x);
    b.tratto('#a0703c', 3, [44, 15.5], [46.5, 12.5], [43.5, 17.5], [36, 18]);
    b.ell('#c08a4a', 27, 12.5 - fiato * .3, 17, 6.6 + fiato * .5);
    b.ell('#d9a466', 28, 9 - fiato * .3, 13, 2.8);
    b.ell('#8a5a30', 27, 16.8, 15, 2.2);
    b.ell('#c08a4a', 38, 13, 6, 4.6); b.tratto('#8a5a30', 1, [33, 15.5], [36, 17.4], [41, 17.4], [43.5, 15]);
    b.ell('#ecd2a4', 16, 14.5, 4.5, 3.2);
    b.ell('#ecd2a4', 6, 18, 5, 1.8); b.ell('#ecd2a4', 14, 18.4, 4, 1.5); b.px('#c9ab7c', 3, 18, 6, 1); b.px('#c9ab7c', 11, 18, 4, 1);
    b.ell('#c08a4a', 9.5, 11.5, 7, 5.5);
    b.ell('#ecd2a4', 4.5, 14, 4.2, 2.9);
    b.ell('#d9a466', 10, 9, 4, 2);
    b.ell('#1d1418', 1.4, 12.8, 1.4, 1.1);
    b.tratto('#2a1a14', 1, [7, 11], [8.5, 11.6], [10, 11]);
    b.poli('#6a4224', [10, 7], [14.5, 6.5], [17, 9], [16, 14], [13.5, 13.5], [12.5, 10]);
    b.px('#8a5a30', 14, 11, 1, 2);
  });
  const cane = [caneHD(0), caneHD(1)];
  cane.forEach(bordoLuce);
  // La DeLorean del poster, 40 × 15 a mezzi pixel.
  const delorean = pixelArt(40, 15, ['#f2f4f7', '#d6dae0', '#b9bec7', '#8f95a0', '#6a707b', '#1a2238', '#56709a', '#0c0c12', '#18171d', '#dfe3ea', '#8c929c', '#fff6c8', '#ff4a2e', '#ffb050'], x => {
    const b = pennelli(x);
    b.poli('#b9bec7', [1.5, 6.8], [11, 2.4], [21.5, 2], [28.5, 6.2], [39, 8.4], [39.6, 10.6], [38.2, 12.2], [2, 12.2], [1, 10]);
    b.poli('#d6dae0', [1.5, 6.8], [11, 2.4], [21.5, 2], [28.5, 6.2], [39, 8.4], [38.6, 9.2], [2, 8.2]);
    b.poli('#1a2238', [12.4, 3.2], [20.6, 2.8], [26.4, 6.2], [13, 6.4]);
    b.tratto('#56709a', .8, [15, 6], [17.5, 3.2]); b.px('#b9bec7', 19.5, 3, .8, 3.4);
    b.poli('#0c0c12', [3, 6.4], [10.6, 3], [12, 3.2], [12.4, 6.4]);
    for (let k = 0; k < 5; k++) b.tratto('#8f95a0', .5, [4 + k * 1.7, 6.2], [5.5 + k * 1.4, 3.7]);
    b.tratto('#f2f4f7', .7, [2, 7.4], [28, 7.6], [38.6, 8.9]);
    b.px('#8f95a0', 21, 7.8, .5, 3.4); b.px('#6a707b', 23, 8.6, 1.2, .5);
    b.poli('#18171d', [1.4, 10.6], [39.4, 10.9], [38.2, 12.4], [2, 12.4]);
    [8, 31].forEach(cx => { b.ell('#0c0c12', cx, 11.6, 3.9, 3.4); b.ell('#18171d', cx, 11.8, 3.1, 3.1); b.ell('#8c929c', cx, 11.8, 1.9, 1.9); b.ell('#dfe3ea', cx - .3, 11.5, .8, .8); });
    b.px('#fff6c8', 37.6, 8.8, 1.8, 1); b.px('#ff4a2e', 1, 7.4, 1, 1.6);
    b.ell('#f2f4f7', 4.4, 5.2, 1.4, 1.2); b.px('#8f95a0', 3.6, 5.6, 1.6, .5);
    b.px('#ffb050', .5, 9.2, 1.5, 1.2); b.px('#6a707b', 2, 9, 1, 1.4);
  });
  // Pino marittimo in controluce: tronco storto e chioma a ombrello fatta di ciuffi.
  const pino = pixelArt(44, 64, ['#22182b', '#2a1e33', '#3e2c48', '#5a3d5a'], x => {
    const b = pennelli(x);
    b.tratto('#2a1e33', 3.4, [17, 64], [17.5, 50], [19.5, 34], [21, 22]);
    b.tratto('#2a1e33', 2, [19.5, 26], [12, 15]); b.tratto('#2a1e33', 2, [20, 24], [29, 14]); b.tratto('#2a1e33', 1.6, [19.8, 22], [21, 12]);
    [[10, 11, 8, 4.2], [17, 7.5, 8, 5.2], [26, 6.5, 9, 5.4], [34, 9.5, 8, 4.4], [22, 11, 15, 4.6], [13, 12.5, 8, 3.4], [31, 12.5, 9, 3.4], [4.5, 13, 4, 2.4], [39, 12.5, 4, 2.4]].forEach(([a, c, rx, ry]) => b.ell('#2a1e33', a, c, rx, ry));
    [[10, 8.4, 5, 1.4], [17, 3.8, 5.5, 1.5], [26, 2.6, 6, 1.5], [34, 6.6, 5, 1.4], [21, 5.5, 3, 1.2]].forEach(([a, c, rx, ry]) => b.ell('#3e2c48', a, c, rx, ry));
    [[14, 3.4], [21, 2], [27, 1.6], [33, 5.4], [7, 7.6], [38, 9.4], [11, 7]].forEach(([a, c]) => b.px('#5a3d5a', a, c, 2, 1));
    b.ell('#22182b', 22, 15, 15, 1.8);
  });
  // L'orologio fermo alle tre: cornice nera, quadrante crema, tacche e lancette, perno rosso.
  const orologioParete = pixelArt(20, 20, ['#1d1a1d', '#4a4448', '#ece2ca', '#fbf4e4', '#cfc3a6', '#6a6470', '#c8322a'], x => {
    const b = pennelli(x);
    b.ell('#1d1a1d', 10, 10, 9.6, 9.6); b.ell('#4a4448', 9.4, 9.4, 8.8, 8.8); b.ell('#1d1a1d', 10, 10, 8.6, 8.6);
    b.ell('#cfc3a6', 10, 10, 7.6, 7.6); b.ell('#ece2ca', 9.6, 9.6, 7, 7); b.ell('#fbf4e4', 7.5, 7, 3.2, 2.6);
    [[9.5, 3, 1, 2], [9.5, 15.5, 1, 2], [3, 9.5, 2, 1], [15.5, 9.5, 2, 1]].forEach(([a, c, w, h]) => b.px('#6a6470', a, c, w, h));
    b.tratto('#1d1a1d', 1.6, [10, 10], [14.5, 10]); b.tratto('#1d1a1d', 1.1, [10, 10], [10, 4.2]);
    b.px('#c8322a', 9.5, 9.5, 1, 1);
  });
  // Lo stereo portatile: maniglia cromata, griglie delle casse, piastra a cassette con i tasti.
  const stereo = pixelArt(52, 30, ['#1d1b21', '#2d2b33', '#3a3742', '#5a5664', '#6e6a78', '#8a8696', '#b9bcc6', '#e6e8ee', '#c8322a', '#14131a'], x => {
    const b = pennelli(x);
    b.tratto('#b9bcc6', 2.2, [7, 9], [8.5, 3.5], [43.5, 3.5], [45, 9]); b.tratto('#e6e8ee', .8, [9, 2.8], [43, 2.8]);
    b.poli('#2d2b33', [3, 9], [49, 9], [50, 11], [50, 29], [2, 29], [2, 11]);
    b.px('#5a5664', 3, 9, 46, 1); b.px('#3a3742', 2, 10, 1, 19); b.px('#1d1b21', 49, 11, 1, 18); b.px('#1d1b21', 2, 28, 48, 1);
    [14, 38].forEach(cx => { b.ell('#14131a', cx, 20, 9.4, 8.4); for (let yy = 12; yy < 29; yy++) for (let xx = cx - 9; xx < cx + 10; xx++) if ((xx + yy) % 2 === 0 && Math.hypot(xx - cx, yy - 20) < 9 && Math.hypot(xx - cx, yy - 20) > 7.8) b.px('#3a3742', xx, yy); });
    b.px('#14131a', 21, 16, 10, 10); b.px('#3a3742', 22, 17, 8, 6); b.ell('#8a8696', 24, 20, 1.6, 1.6); b.ell('#8a8696', 28, 20, 1.6, 1.6); b.ell('#1d1b21', 24, 20, .6, .6); b.ell('#1d1b21', 28, 20, .6, .6);
    b.px('#5a5664', 22, 23, 8, 1);
    for (let k = 0; k < 5; k++) { b.px(k === 0 ? '#c8322a' : '#6e6a78', 20 + k * 2.5, 11, 2, 1.5); b.px('#1d1b21', 20 + k * 2.5, 12.5, 2, .5); }
    b.px('#1d1b21', 22, 26.5, 8, 1);
  });
  const cassaHD = forte => pixelArt(18, 18, ['#14131a', '#2d2b33', '#3a3742', '#55525c', '#6e6a78', '#8a8696', '#a9a6b4'], x => {
    const b = pennelli(x);
    b.ell('#3a3742', 9, 9, 8.6, 8.6); b.ell('#55525c', 8.6, 8.6, 7.6, 7.6); b.ell('#2d2b33', 9, 9, 6.8, 6.8);
    b.ell('#3a3742', 9, 9, forte ? 5.6 : 5, forte ? 5.6 : 5); b.ell('#6e6a78', 8.4, 8.2, forte ? 3.4 : 2.6, forte ? 3.4 : 2.6);
    b.ell('#8a8696', 8, 7.8, forte ? 1.8 : 1.4, forte ? 1.8 : 1.4); b.px('#a9a6b4', 7, 7, 1, 1);
  });
  const casse = [cassaHD(false), cassaHD(true)];
  // Monitor a tubo catodico beige: guscio smussato, schermo incassato, targhetta, tasti, feritoie, piedistallo.
  const monitor = pixelArt(52, 46, ['#f0e8d4', '#e6dcc4', '#d9cfb6', '#c9bea4', '#b3a88c', '#9a8f74', '#7d735c', '#3a372f', '#2a2822', '#ece4d0'], x => {
    const b = pennelli(x);
    b.poli('#c9bea4', [16, 42], [36, 42], [38, 46], [14, 46]); b.px('#9a8f74', 14, 45, 24, 1); b.px('#e6dcc4', 17, 42, 18, 1);
    b.poli('#d9cfb6', [2, 2], [49, 2], [50, 4], [50, 41], [48, 42], [3, 42], [1, 41], [1, 4]);
    b.px('#f0e8d4', 2, 2, 47, 1); b.px('#e6dcc4', 1, 3, 1, 38); b.px('#b3a88c', 48, 3, 1, 39); b.px('#9a8f74', 49, 4, 1, 37); b.px('#9a8f74', 3, 41, 45, 1);
    b.poli('#b3a88c', [5, 4], [47, 4], [46, 34], [6, 34]); b.px('#a89d82', 5, 4, 42, 1);
    b.poli('#c9bea4', [6, 5], [46, 5], [45, 33], [7, 33]); b.px('#ece4d0', 7, 33, 38, 1); b.px('#9a8f74', 6, 5, 40, 1);
    b.poli('#3a372f', [8, 6], [44, 6], [44, 32], [8, 32]); b.px('#2a2822', 8, 6, 36, 1);
    b.px('#9a8f74', 10, 36, 7, 1.5); b.px('#7d735c', 11, 36.5, 5, .5);
    b.px('#b3a88c', 28, 36, 4, 2); b.px('#b3a88c', 33, 36, 4, 2); b.px('#e6dcc4', 28, 36, 4, .5); b.px('#e6dcc4', 33, 36, 4, .5);
    for (let k = 0; k < 4; k++) b.px('#9a8f74', 39 + k * 2, 37, 1, 3);
  });
  const tastiera = pixelArt(44, 6, ['#f2ecdc', '#e6dec9', '#cfc6ae', '#b3a88c', '#9a8f74'], x => {
    const b = pennelli(x);
    b.poli('#cfc6ae', [2, 1], [42, 1], [43.5, 5.5], [.5, 5.5]); b.px('#9a8f74', .5, 5, 43, 1);
    for (let k = 0; k < 15; k++) { b.px('#f2ecdc', 3 + k * 2.6, 1.5, 2, 1); b.px('#b3a88c', 3 + k * 2.6, 2.5, 2, .5); }
    for (let k = 0; k < 14; k++) if (k < 4 || k > 9) { b.px('#e6dec9', 2.5 + k * 2.8, 3.2, 2.2, 1); b.px('#b3a88c', 2.5 + k * 2.8, 4.2, 2.2, .5); }
    b.px('#e6dec9', 14, 3.2, 15, 1); b.px('#b3a88c', 14, 4.2, 15, .5);
  });
  const mouse = pixelArt(18, 4, ['#f2ecdc', '#e6dec9', '#b3a88c', '#3a372f'], x => {
    const b = pennelli(x);
    b.tratto('#3a372f', 1, [7, 2.6], [11, 3.4], [14, 2], [17.5, 2.4]);
    b.ell('#e6dec9', 4, 2.4, 3.6, 1.7); b.ell('#f2ecdc', 3.4, 1.8, 2.2, .8); b.px('#b3a88c', 4, 1, .5, 2);
  });
  const modem = pixelArt(18, 12, ['#2a2c32', '#3b3e46', '#4b4f59', '#5d626e', '#7a8090', '#c9c2b0'], x => {
    const b = pennelli(x);
    b.poli('#3b3e46', [1, 2], [17, 2], [17, 11], [1, 11]); b.poli('#5d626e', [2, 1], [16, 1], [17, 2.5], [1, 2.5]);
    for (let k = 0; k < 5; k++) b.px('#2a2c32', 4 + k * 2, 1.5, 1, .5);
    b.px('#2a2c32', 1, 10.5, 16, .5); b.px('#2a2c32', 16.5, 2.5, .5, 8); b.px('#4b4f59', 1, 3, .5, 7.5);
    b.px('#c9c2b0', 11, 7.5, 4, 1); b.px('#7a8090', 2, 3.5, 13, .5);
  });
  // Il libro di Zeldman sulla mensola: dorso arancione, fasce bianche, titolo.
  const libroZ = pixelArt(8, 20, ['#e8632a', '#c44c1c', '#ff8a4a', '#fff4e8', '#7a2a10', '#1d1a1d'], x => {
    const b = pennelli(x);
    b.px('#e8632a', 0, 0, 8, 20); b.px('#c44c1c', 7, 0, 1, 20); b.px('#ff8a4a', 0, 0, 1, 20);
    b.px('#fff4e8', 0, 2, 8, 1.5); b.px('#fff4e8', 0, 16, 8, 1.5);
    b.px('#7a2a10', 2.5, 5, 3, 7); b.px('#1d1a1d', 3, 6, 2, .5); b.px('#1d1a1d', 3, 8, 2, .5); b.px('#1d1a1d', 3, 10, 1.5, .5);
    b.px('#fff4e8', 3, 13.5, 2, 1);
  });
  // Il giornale per terra, piegato: testata, titolo, foto dell'UFO, colonne di testo.
  const giornale = pixelArt(34, 14, ['#f1ece0', '#e0d9c8', '#c9c2b0', '#c8322a', '#1d1a1d', '#6a6470', '#4a4458', '#c9d1d9', '#9a947f'], x => {
    const b = pennelli(x);
    b.poli('#e0d9c8', [1, 2], [32, 1], [33, 12.5], [0, 13]); b.poli('#f1ece0', [1.5, 1.5], [31.5, 1], [32, 12], [1, 12.5]);
    b.px('#c9c2b0', 31, 1.5, 1, 11); b.px('#9a947f', 16, 1.5, .5, 11);
    b.px('#c8322a', 2.5, 2.5, 27, 1.5);
    b.px('#1d1a1d', 2.5, 5, 13, 1); b.px('#1d1a1d', 2.5, 6.5, 10, .5);
    for (let k = 0; k < 4; k++) { b.px('#6a6470', 2.5, 8 + k * 1.2, 12 - (k % 2) * 3, .5); b.px('#6a6470', 18, 10 + k * .6, 12 - (k % 3) * 2, .5); }
    b.px('#4a4458', 18, 5, 12, 4.5); b.ell('#c9d1d9', 24, 7, 3, 1); b.ell('#a8e0ff', 24, 6.2, 1.4, .8);
  });
  const ufo = pixelArt(12, 8, ['#a8e0ff', '#e2f4ff', '#c9d1d9', '#8c939c', '#6c727c', '#ffd98a'], x => {
    const b = pennelli(x);
    b.ell('#a8e0ff', 6, 3, 2.6, 2.2); b.px('#e2f4ff', 5, 1.5, 1, 1);
    b.ell('#c9d1d9', 6, 4.6, 5.6, 1.6); b.px('#8c939c', 1, 5, 10, .8);
    [3, 6, 9].forEach(a => b.px('#ffd98a', a - .5, 6.2, 1, 1));
  });
  const fermo = fronteHD(false), fermoParla = fronteHD(true);
  const destra = [[1, 5, false], [0, 1, true], [1, -3, false], [0, 1, true]].map(([p, br, al]) => latoHD(p, br, al));
  const sinistra = destra.map(specchia);
  [fermo, fermoParla, ...destra, ...sinistra].forEach(bordoLuce);
  const zeta = ['zzz', '..z', '.z.', 'zzz'], coloriZeta = { z: '#e9dcc8' };

  // Lo schermo a mezzi pixel: una finestra di Windows di allora con la barra del titolo, le icone e il testo;
  // dopo la vittoria, la pagina valida con il bollino verde e i quattro badge.
  const schermo = (t, mosso) => {
    const x = 136, y = 79, p = (a, b, w, h, col) => r(g, x + a / Q, y + b / Q, w / Q, h / Q, col);
    if (s.schermo === 'valido') {
      p(0, 0, 32, 22, '#f6f3ea');
      p(0, 0, 32, 3, '#2f8f4a'); p(1, 1, 18, 1, '#bfe8c9'); p(27, 1, 3, 1, '#ffffff');
      p(2, 5, 3, 3, '#3aa655'); p(2.5, 6.5, 1, 1, '#ffffff'); p(3.5, 5.5, 1, 1, '#ffffff');
      p(7, 5, 20, 1, '#2a579d'); p(7, 7, 14, 1, '#6a6470');
      p(2, 10, 26, 1, '#9a9a9a'); p(2, 12, 22, 1, '#9a9a9a'); p(2, 14, 24, 1, '#9a9a9a');
      ['#2a579d', '#c8501a', '#2f7d32', '#b01e1e'].forEach((c, i) => { p(2 + i * 7, 17, 6, 3, c); p(2 + i * 7, 17, 2, 3, '#ffffff'); p(4.5 + i * 7, 18, 3, 1, 'rgba(255,255,255,.6)'); });
    } else {
      p(0, 0, 32, 22, '#008080');
      p(1, 1, 30, 20, '#c8c8c8'); p(1, 1, 30, .5, '#ffffff'); p(1, 1, .5, 20, '#ffffff'); p(30.5, 1, .5, 20, '#7a7a7a');
      p(1.5, 1.5, 29, 3, s.schermo === 'errori' ? '#d02a2a' : '#000080'); p(2.5, 2.5, 12, 1, s.schermo === 'errori' ? '#ffd0d0' : '#9ab0ff');
      [24, 26.5].forEach(a => { p(a, 2, 2, 2, '#c8c8c8'); p(a + .5, 2.5, 1, 1, '#000000'); }); p(29, 2, 1.5, 2, '#c8c8c8');
      for (let i = 0; i < 3; i++) { p(2.5, 6 + i * 5, 5, 4, '#008080'); p(2.5, 6 + i * 5, 5, 1, '#5fb0b0'); p(3.5, 8 + i * 5, 3, 1, '#ffffff'); }
      p(9, 6, 20, 14, '#ffffff'); p(9, 6, 20, .5, '#7a7a7a'); p(9, 6, .5, 14, '#7a7a7a');
      for (let i = 0; i < 6; i++) p(10.5, 7.5 + i * 2, 15 - (i % 3) * 4, 1, i === 0 ? '#000080' : '#9a9a9a');
      const giro = ['#ff2d2d', '#ffd400', '#2dd42d', '#2d6dff'];
      p(25, 7.5, 3, 3, giro[mosso ? Math.floor(t / 180) % 4 : 0]);
      p(21, 16, 7, 3, '#000000'); p(22, 17, 1, 1, '#2dd42d'); p(23.5, 17, 1, 1, mosso && Math.floor(t / 400) % 2 ? '#2dd42d' : '#145a14');
      if (s.schermo === 'errori') for (let i = 0; i < 3; i++) { p(10.5 + i * 6, 17, 4, 2, '#d02a2a'); p(12 + i * 6, 17.5, 1, 1, '#ffffff'); }
    }
    for (let j = 0; j < 22; j += 2) p(0, j, 32, 1, 'rgba(0,0,0,.07)');
    // vetro bombato: angoli smussati e un riflesso in alto a sinistra
    [[0, 0], [31, 0], [0, 21], [31, 21]].forEach(([a, b]) => p(a, b, 1, 1, '#3a372f'));
    p(1, 1, 7, 1, 'rgba(255,255,255,.35)'); p(1, 2, 1, 5, 'rgba(255,255,255,.28)'); p(2, 2, 3, 1, 'rgba(255,255,255,.2)');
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
    g.drawImage(fondo, 0, 0, W, H);
    // luci dei paesi sul mare, qualcuna tremola
    luciPaesi.forEach(([x, y, c], k) => { if (!mosso || (Math.floor(t / 700) + k) % 11) { r(g, x, y, .5, .5, c); r(g, x + .5, y, .5, .5, 'rgba(255,200,120,.35)'); } });
    // UFO
    const p = posizioneUfo(t) || (s.vinto && !mosso ? [276, 38] : null);
    if (p) { g.save(); g.beginPath(); g.rect(214, 34, 36, 28); g.rect(253, 34, 35, 28); g.clip(); g.drawImage(ufo, Math.round(p[0] * Q) / Q - 3, Math.round(p[1] * Q) / Q - 2, 6, 4); g.restore(); }
    if (!s.libro) { r(g, 45.5, 71, .5, 9, 'rgba(18,8,22,.3)'); g.drawImage(libroZ, 46, 70, 4, 10); }
    g.drawImage(moka, 163, 88, 8, 10);
    if (!s.tazza) g.drawImage(tazza, 172, 88, 11, 10);
    // il vapore della moka appena tolta dal fuoco
    if (mosso && !s.versato) for (let i = 0; i < 3; i++) {
      const k = (t / 1600 + i / 3) % 1;
      r(g, Math.round((166 + Math.sin(t / 420 + i * 2) * 1.2) * Q) / Q, Math.round((87 - k * 9) * Q) / Q, .5, 1, `rgba(240,236,230,${(.45 * (1 - k)).toFixed(2)})`);
    }
    if (!s.giornale) {
      r(g, 200, 133, 17, .5, 'rgba(18,8,22,.3)'); r(g, 216.5, 127, .5, 6.5, 'rgba(18,8,22,.2)');
      g.drawImage(giornale, 199.5, 126.5, 17, 7);
    }
    schermo(t, mosso);
    r(g, 151.5, 93, 1, .5, '#5be36b'); r(g, 151.5, 92.5, 1, .5, 'rgba(91,227,107,.3)');
    [0, 1, 2].forEach(i => r(g, 123.5 + i * 2, 95, 1, .5, mosso && ((t / 90 + i * 7) % 5 < 2) ? '#5be36b' : (i === 0 ? '#5be36b' : '#2a4a2e')));
    // stereo: altoparlanti e display
    const batte = s.musica && mosso && Math.floor(t / 300) % 2;
    [16, 28].forEach(cx => g.drawImage(casse[batte ? 1 : 0], cx - 4.5, 98.5, 9, 9));
    r(g, 20, 98, 4, 1.5, '#14131a'); r(g, 20.5, 98.5, 3, .5, s.musica ? '#eaa93a' : '#4a3a2a'); if (s.musica) r(g, 20.5, 99, Math.floor(t / 200) % 6 / 2, .5, '#ffd27a');
    // cane
    r(g, 41, 126, 23, 1, 'rgba(18,8,22,.35)'); r(g, 39, 125, 2, 1, 'rgba(18,8,22,.25)');
    g.drawImage(cane[mosso ? Math.floor(t / 1500) % 2 : 0], 40, 116, 24, 10);
    if (mosso) { const z = (t / 60) % 40; if (z < 30) mappa(g, zeta, coloriZeta, 38 - z / 6, 110 - z / 2); }
    // avatar
    const ox = Math.round(s.x * Q) / Q - 8;
    r(g, ox + .5, PIEDI - 1, 15, 1, 'rgba(18,8,22,.28)'); r(g, ox + 1.5, PIEDI, 13, .5, 'rgba(18,8,22,.2)');
    const posa = s.meta != null && mosso ? (s.dir < 0 ? sinistra : destra)[Math.floor(t / 130) % 4]
      : mosso && Date.now() < s.parlaFino && Math.floor(t / 140) % 2 ? fermoParla : fermo;
    g.drawImage(posa, ox, PIEDI - 60, 16, 60);
    illumina();
    // pulviscolo che gira lento nella luce del tramonto
    if (mosso) for (let i = 0; i < 7; i++) {
      const k = (t / 26000 + i / 7) % 1, x = 206 + ((i * 29) % 70) + Math.sin(t / 2300 + i * 2) * 4, y = 116 - k * 46;
      r(g, Math.round(x * Q) / Q, Math.round(y * Q) / Q, .5, .5, `rgba(255,222,184,${(.55 * Math.sin(k * Math.PI)).toFixed(2)})`);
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
    libro: { r: [42, 66, 12, 16], x: 48, c: () => !s.libro },
    moka: { r: [161, 86, 11, 13], x: 167 },
    tazza: { r: [172, 88, 11, 11], x: 177, c: () => !s.tazza },
    orologio: { r: [158, 36, 12, 12], x: 164 },
    giornale: { r: [198, 124, 20, 12], x: 208, c: () => !s.giornale },
    modem: { r: [120, 91, 12, 8], x: 126 },
    monitor: { r: [130, 74, 28, 24], x: 144 },
    poster: { r: [74, 24, 56, 38], x: 102 },
    film: { r: [24, 19, 34, 43], x: 41 },
    cane: { r: [38, 113, 26, 14], x: 78 },
    radio: { r: [8, 92, 28, 18], x: 34 },
    finestra: { r: [206, 28, 90, 56], x: 251 }
  };
  const ordineStanza = ['finestra', 'film', 'poster', 'orologio', 'libro', 'monitor', 'modem', 'moka', 'tazza', 'giornale', 'cane', 'radio'];
  const daUsareCon = ['giornale', 'tazza'];
  let s, verbo = null, pendente = null, turno = 0, bloccato = false, aperto = false, inViaggio = false, rafId = null, timerBattuta = null, apritore = null, origine = null;
  const nuovoStato = () => ({ x: 110, meta: null, arrivo: null, libro: false, letto: false, tazza: false, versato: false, giornale: false, caffe: false, lettura: 0, schermo: 'vecchio', vinto: false, ufo: null, prossimoUfo: performance.now() + 25000, musica: s ? s.musica : true, parlaFino: 0, filmDetto: false });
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
    if (id === 'film') s.filmDetto = true;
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
    // passando davanti al poster del film, una volta per partita, torna in mente Doc
    if (!s.filmDetto && !bloccato && Math.abs(s.x - oggetti.film.x) < 10 && Date.now() > s.parlaFino) { s.filmDetto = true; dice(T.o.film.vicino); }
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
  // Il monitor del tunnel, in pixel art come la stanza: guscio beige smussato, cornice incassata, vetro nero,
  // targhetta, feritoie, tasto e spia verde, piedistallo. Misure a mezzi pixel: lo schermo è 640 × 288 a (40, 40).
  const cornice = pixelArt(720, 424, ['#f0e8d4', '#ece4d0', '#e6dcc4', '#d9cfb6', '#c9bea4', '#c4b99f', '#b3a88c', '#9e957d', '#9a8f74', '#7d735c', '#2a2822', '#1a1916', '#5be36b', '#2f7d32'], x => {
    const b = pennelli(x), tondo = (col, x0, y0, w, h, rr) => { x.fillStyle = col; x.beginPath(); x.roundRect(x0, y0, w, h, rr); x.fill(); };
    b.poli('#c9bea4', [300, 390], [420, 390], [432, 410], [288, 410]); b.px('#9e957d', 292, 404, 136, 6);
    tondo('#9a8f74', 244, 406, 232, 18, 8); tondo('#c9bea4', 244, 404, 232, 14, 8); b.px('#e6dcc4', 252, 405, 216, 2);
    tondo('#9a8f74', 0, 2, 720, 392, 22); tondo('#d9cfb6', 0, 0, 716, 388, 22);
    tondo('#f0e8d4', 4, 0, 708, 6, 4); b.px('#e6dcc4', 0, 18, 6, 352); b.px('#b3a88c', 708, 18, 8, 352);
    tondo('#c9bea4', 22, 22, 676, 334, 14); tondo('#b3a88c', 26, 26, 668, 326, 12); b.px('#9e957d', 34, 26, 652, 3); b.px('#ece4d0', 34, 349, 652, 3);
    tondo('#1a1916', 32, 32, 656, 304, 10); tondo('#2a2822', 34, 34, 652, 300, 9);
    tondo('#9a8f74', 56, 360, 64, 12, 3); b.px('#7d735c', 62, 364, 52, 2); b.px('#c4b99f', 56, 360, 64, 2);
    for (let k = 0; k < 14; k++) { b.px('#9e957d', 450 + k * 9, 360, 4, 16); b.px('#ece4d0', 450 + k * 9, 376, 4, 1); }
    b.ell('#9a8f74', 652, 369, 10, 10); b.ell('#c4b99f', 651, 368, 8, 8); b.ell('#d9cfb6', 649, 366, 4, 4);
    b.ell('#2f7d32', 618, 369, 4, 4); b.ell('#5be36b', 617, 368, 2.5, 2.5);
  });
  const fotogramma = (via, u, buio, t) => {
    const W2 = innerWidth, H2 = innerHeight;
    if (velo.width !== W2 || velo.height !== H2) { velo.width = W2; velo.height = H2; }
    vc.clearRect(0, 0, W2, H2);
    vc.save();
    if (buio < 1) { vc.beginPath(); vc.arc(...origineVelo, via.r0 + (Math.hypot(W2, H2) - via.r0) * buio, 0, 7); vc.clip(); }
    vc.fillStyle = '#1b1420';
    vc.fillRect(0, 0, W2, H2);
    const [w, cx, cy] = via.u(u), h = w * H / W, sx = cx - w / 2, sy = cy - h / 2, k = w / (W * Q);
    vc.imageSmoothingEnabled = false;
    vc.drawImage(cornice, sx - 40 * k, sy - 40 * k, cornice.width * k, cornice.height * k);
    disegna(t);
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

/* Un'avventura punta e clicca d'inizio Duemila: pixel art, musica e testi originali, senza immagini né librerie. */
(() => {
  const it = document.documentElement.lang === 'it';
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

  const T = it ? {
    titolo: 'Avventura punta e clicca d’inizio Duemila',
    aiuto: 'Scegli un’azione, poi qualcosa nella stanza.',
    musica: 'Musica', esci: 'Torna al 2026',
    scena: 'Una stanza d’inizio Duemila. A sinistra uno stereo, Duck, un Jack Russell che dorme su un tappeto, il poster di «Ritorno al futuro» e una mensola di libri. Al centro un poster «Under construction», un orologio da parete e una scrivania con un computer dal monitor a tubo catodico, un modem, una moka e una tazza; per terra un giornale. A destra una finestra sul Vesuvio al tramonto, con un pino marittimo e le luci dei paesi sul mare.',
    verbi: { guarda: 'Guarda', prendi: 'Prendi', usa: 'Usa', parla: 'Parla' },
    gruppi: { verbi: 'Azioni', stanza: 'Nella stanza', tasca: 'Inventario' },
    vuota: 'Niente in tasca.', vai: 'Vai verso', con: 'con',
    nomi: { finestra: 'finestra', poster: 'poster «Under construction»', film: 'poster di Ritorno al futuro', libro: 'libro di Zeldman', monitor: 'computer', moka: 'moka', tazza: 'tazza', tazzaPiena: 'tazza di caffè', tazzaVuota: 'tazza vuota', orologio: 'orologio', modem: 'modem', cane: 'Duck', antenna: 'antenna aliena', radio: 'stereo', giornale: 'giornale' },
    inizio: 'Inizio Duemila. Ho appena finito il mio primo sito, ma il validatore, il programma che controlla se il codice rispetta le regole del web, lo boccia. Vediamo che si può fare.',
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
        letto: 'L’ho già letto. Ora tocca al computer.',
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
        prendi: 'Il monitor è un CRT da 17 pollici. Pesa più della scrivania.',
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
        dopo: 'Adesso so perché si è fermato alle tre.',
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
        guarda: 'Duck, il mio Jack Russell. Dorme sul tappeto da quando ho iniziato il sito. Ogni tanto sogna e muove le zampe.',
        dopo: 'Duck dorme con l’antenna tra le zampe. Sogna altri alieni.',
        prendi: 'Pesa sei chili, ma ha deciso che il tappeto è suo.',
        usa: 'Gli lancio una pallina. Non si alza: è in risparmio energetico.',
        parla: 'Spiego a Duck la differenza tra div e table. Scodinzola: per Duck va bene tutto.',
        giornale: 'Sa benissimo cosa si fa con un giornale. Meglio di no.',
        tazza: 'Annusa la tazza e torna a dormire. Il caffè non è roba da cani.'
      },
      antenna: {
        guarda: 'Un’antenna aliena. Duck non la molla e non la restituisce.',
        prendi: 'Duck ringhia senza svegliarsi. L’antenna è sua.',
        usa: 'Provo a sintonizzarla: si sente solo il fischio del modem. Allora il giornale aveva ragione.',
        parla: '«Pronto?» Una voce lontana risponde: «Riprovo più tardi.»'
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
        parla: 'Leggo i titoli ad alta voce. Duck alza un orecchio.'
      }
    },
    // Alle tre, o alle quindici, l'orologio riparte e arriva un alieno.
    alieno: {
      chi: 'Alieno',
      tre: 'Sono le tre: per una volta l’orologio ha ragione. Ehi… le lancette si muovono!',
      arriva: 'Quello non è dietro il Vesuvio. È qui fuori.',
      klaatu: 'Klaatu barada nikto. Portami dal tuo webmaster.',
      sonoIo: 'Il webmaster sono io. Più o meno.',
      poster: 'In costruzione? Dai nostri registri questo pianeta doveva essere demolito per far posto a una superstrada iperspaziale.',
      sito: 'È solo il mio sito. Il pianeta va bene così.',
      esemplare: 'Un umano che si interessa agli standard web. Nei nostri archivi del 2026 ne risultano pochissimi: ci serve un esemplare.',
      giu: 'Ehi! Mettimi giù!',
      lento: 'Teletrasporto al 3%. Perché è così lento?',
      modem: 'La linea è occupata dal modem. Va a 56k.',
      aiuto: 'Se solo Duck si svegliasse…',
      lassu: 'Da quassù non ci arrivo.',
      ora: 'Non è il momento: sto fluttuando a mezz’aria!',
      dorme: 'Duck dorme. Proprio adesso.',
      pallina: 'Tiro la pallina di Duck dritta sull’alieno. Questa volta Duck si alza.',
      chiama: 'DUCK! L’antenna! Prendi l’antenna!',
      giornale: 'Agito il giornale. Duck sa benissimo cosa vuol dire e salta su.',
      solo: 'Duck apre un occhio: c’è odore di alieno.',
      bau: 'BAU! BAU!',
      ahia: 'La mia antenna! Senza antenna non ho segnale!',
      persa: 'Connessione persa. Riprovo più tardi.',
      fine: 'Ecco perché nessuno ha mai visto un alieno: i Jack Russell li prendono prima.'
    },
    fine: {
      titolo: 'Fine',
      testo: 'Il sito è valido, il web d’inizio Duemila è salvo e gli alieni sono tornati a casa.',
      nota: 'Un omaggio alle avventure grafiche degli anni Ottanta e Novanta e al web dei primi anni Duemila.',
      ancora: 'Gioca ancora', torna: 'Torna al 2026'
    }
  } : {
    titolo: 'An early-2000s point-and-click adventure',
    aiuto: 'Pick an action, then something in the room.',
    musica: 'Music', esci: 'Back to 2026',
    scena: 'A room in the early 2000s. On the left, a stereo, Duck, a Jack Russell asleep on a rug, a «Back to the Future» poster and a bookshelf. In the middle, an «Under construction» poster, a wall clock and a desk with a computer and its CRT monitor, a modem, a moka pot and a mug; a newspaper on the floor. On the right, a window on Vesuvius at sunset, with an umbrella pine and the lights of the towns by the sea.',
    verbi: { guarda: 'Look at', prendi: 'Pick up', usa: 'Use', parla: 'Talk to' },
    gruppi: { verbi: 'Actions', stanza: 'In the room', tasca: 'Inventory' },
    vuota: 'Pockets empty.', vai: 'Walk to', con: 'on',
    nomi: { finestra: 'window', poster: '«Under construction» poster', film: '«Back to the Future» poster', libro: 'Zeldman’s book', monitor: 'computer', moka: 'moka pot', tazza: 'mug', tazzaPiena: 'mug of coffee', tazzaVuota: 'empty mug', orologio: 'clock', modem: 'modem', cane: 'Duck', antenna: 'alien antenna', radio: 'stereo', giornale: 'newspaper' },
    inizio: 'The early 2000s. I’ve just finished my first website, but the validator, the tool that checks whether the code follows the rules of the web, rejects it. Let’s see what can be done.',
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
        letto: 'I’ve already read it. Now it’s the computer’s turn.',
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
        prendi: 'The monitor is a 17-inch CRT. It weighs more than the desk.',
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
        dopo: 'Now I know why it stopped at three.',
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
        guarda: 'Duck, my Jack Russell, has been asleep on the rug since I started the site. Now and then Duck dreams and paddles.',
        dopo: 'Duck is asleep with the antenna between the paws, dreaming of more aliens.',
        prendi: 'Only six kilos, but the rug belongs to Duck.',
        usa: 'I throw a ball. Duck doesn’t get up: power-saving mode.',
        parla: 'I explain the difference between div and table. Duck wags happily: anything is fine.',
        giornale: 'Duck knows exactly what a newspaper is for. Better not.',
        tazza: 'Duck sniffs the mug and goes back to sleep. Coffee isn’t for dogs.'
      },
      antenna: {
        guarda: 'An alien antenna. Duck won’t let go of it, and won’t give it back.',
        prendi: 'Duck growls without waking up. The antenna belongs to Duck now.',
        usa: 'I try to tune it in: all I hear is the modem whistling. So the newspaper was right.',
        parla: '«Hello?» A distant voice answers: «I’ll try again later.»'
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
        parla: 'I read the headlines aloud. Duck lifts one ear.'
      }
    },
    alieno: {
      chi: 'Alien',
      tre: 'Three o’clock: for once the clock is right. Hey… the hands are moving!',
      arriva: 'That one isn’t behind Vesuvius. It’s right outside.',
      klaatu: 'Klaatu barada nikto. Take me to your webmaster.',
      sonoIo: 'I’m the webmaster. More or less.',
      poster: 'Under construction? According to our records, this planet was scheduled for demolition to make way for a hyperspace bypass.',
      sito: 'It’s just my website. The planet is fine as it is.',
      esemplare: 'A human who cares about web standards. Our 2026 archives list very few of them: we need a specimen.',
      giu: 'Hey! Put me down!',
      lento: 'Teleport at 3%. Why is it so slow?',
      modem: 'The modem is using the phone line. It runs at 56k.',
      aiuto: 'If only Duck would wake up…',
      lassu: 'I can’t reach it from up here.',
      ora: 'Not now: I’m floating in mid-air!',
      dorme: 'Duck is asleep. Right now, of all times.',
      pallina: 'I throw Duck’s ball straight at the alien. This time Duck gets up.',
      chiama: 'DUCK! The antenna! Get the antenna!',
      giornale: 'I wave the newspaper. Duck knows exactly what that means and leaps up.',
      solo: 'Duck opens one eye: something smells of alien.',
      bau: 'WOOF! WOOF!',
      ahia: 'My antenna! Without my antenna I have no signal!',
      persa: 'Connection lost. I’ll try again later.',
      fine: 'That’s why nobody has ever seen an alien: Jack Russells catch them first.'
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
    f.globalAlpha = .45; f.drawImage(coniglio, 173, 44.5, 6, 5); f.drawImage(uovo, 180, 45.5, 3, 4); f.globalAlpha = 1;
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
    for (let cx = 37; cx < 90; cx += 11) {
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
  const testaFronteHD = (b, parla, chiusi) => {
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
    if (chiusi) { b.px(OM.occhio, 11, 12, 3, 1); b.px(OM.occhio, 18, 12, 3, 1); }
    else {
      b.px(OM.bianco, 11, 11, 3, 2); b.px(OM.bianco, 18, 11, 3, 2);
      b.px(OM.occhio, 12, 11, 2, 2); b.px(OM.occhio, 19, 11, 2, 2); b.px(OM.bianco, 13, 11); b.px(OM.bianco, 20, 11);
    }
    b.px(OM.pelleS, 16, 12, 1, 3); b.px(OM.pelleS, 15, 15, 3, 1); b.px(OM.pelleL, 17, 13, 1, 2);
    if (parla) { b.px(OM.bocca, 14, 16, 5, 3); b.px(OM.bianco, 14, 16, 5, 1); b.px(OM.labbro, 15, 19, 3, 1); }
    else { b.px(OM.bocca, 14, 17, 5, 1); b.px(OM.bocca, 13, 16); b.px(OM.bocca, 19, 16); b.px(OM.labbro, 15, 18, 3, 1); }
  };
  // opz.braccia: 'su' per esultare, 'bere0' e 'bere' per portare la tazza alla bocca, 'libro' per tenerlo aperto;
  // opz.occhi: 'chiusi'; opz.testa: di quanto ciondola in giù.
  const fronteHD = (parla, opz = {}) => pixelArt(32, 120, tavOmino, x => {
    const b = pennelli(x), br = opz.braccia, sxGiu = br !== 'su' && br !== 'libro', dxGiu = !br;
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
    if (br === 'su') {
      b.tratto(OM.felpa, 6, [5, 30], [3.5, 17], [3, 9]); b.tratto(OM.felpa, 6, [27, 30], [28.5, 17], [29, 9]);
      b.tratto(OM.felpaD, 1.2, [2, 30], [.6, 11]); b.tratto(OM.felpaL, 1.2, [30, 30], [31.4, 11]);
    } else if (br === 'libro') {
      b.tratto(OM.felpa, 6, [5, 30], [5.5, 44]); b.tratto(OM.felpa, 6, [27, 30], [26.5, 44]);
      b.tratto(OM.felpaD, 1.2, [2, 32], [2.6, 44]); b.tratto(OM.felpaL, 1.2, [30, 32], [29.4, 44]);
    } else {
      b.tratto(OM.felpa, 6, [5, 30], [4.5, 53]); b.tratto(OM.felpaD, 1.2, [2, 32], [1.8, 54]);
      if (dxGiu) { b.tratto(OM.felpa, 6, [27, 30], [27.5, 53]); b.tratto(OM.felpaL, 1.2, [30, 32], [30.2, 54]); }
      else b.tratto(OM.felpa, 6, [27, 30], [28.5, 43]);
    }
    b.poli(OM.felpa, [6, 26], [11, 23], [21, 23], [26, 26], [25.5, 58], [6.5, 58]);
    b.poli(OM.felpaS, [6.5, 30], [8.5, 30], [8, 58], [6.5, 58]); b.poli(OM.felpaL, [23.5, 30], [25.5, 30], [25.5, 58], [24, 58]);
    b.poli(OM.maglia, [12.5, 23], [19.5, 23], [19, 56], [13, 56]); b.px(OM.magliaL, 17, 26, 1, 28);
    b.px(OM.felpaD, 12, 24, 1, 32); b.px(OM.felpaL, 19, 24, 1, 32);
    b.px(OM.laccio, 13, 25, 1, 9); b.px(OM.laccio, 18, 25, 1, 8); b.px(OM.scarpaS, 13, 34); b.px(OM.scarpaS, 18, 33);
    b.poli(OM.felpaS, [7, 44], [12, 42], [12, 51], [7, 51]); b.poli(OM.felpa, [8, 45], [11.5, 43.5], [11.5, 50], [8, 50]);
    b.poli(OM.felpaS, [25, 44], [20, 42], [20, 51], [25, 51]); b.poli(OM.felpa, [24, 45], [20.5, 43.5], [20.5, 50], [24, 50]);
    for (let a = 7; a < 25; a += 2) b.px(OM.felpaS, a, 54, 1, 4);
    b.px(OM.felpaD, 6, 57, 20, 1);
    [[2, 50, sxGiu], [25, 50, dxGiu]].forEach(([a, c, giu]) => { if (!giu) return; for (let k = 0; k < 6; k += 2) b.px(OM.felpaS, a + k, c, 1, 4); b.px(OM.felpaD, a, c + 4, 6, 1); });
    if (sxGiu) { b.px(OM.felpaS, 3, 39, 3, 1); b.px(OM.felpaS, 4, 41, 2, 1); }
    if (dxGiu) b.px(OM.felpaS, 26, 40, 3, 1);
    // mani
    if (sxGiu) { b.ell(OM.pelle, 4.5, 58, 2.6, 3.4); b.px(OM.pelleS, 2, 57, 1, 3); }
    if (dxGiu) { b.ell(OM.pelle, 27.5, 58, 2.6, 3.4); b.px(OM.pelleL, 29, 57, 1, 3); }
    if (br === 'su') [[3, 9], [29, 9]].forEach(([a, c]) => { b.tratto(OM.felpaS, 5, [a, c + 2], [a, c]); b.ell(OM.pelle, a, c - 3, 2.6, 3.2); });
    if (br === 'libro') {
      b.tratto(OM.felpa, 5.5, [5.5, 44], [10, 47]); b.tratto(OM.felpa, 5.5, [26.5, 44], [22, 47]);
      b.ell(OM.pelle, 11, 47, 2.4, 2.6); b.ell(OM.pelle, 21, 47, 2.4, 2.6);
    }
    x.save(); x.translate(0, opz.testa || 0);
    testaFronteHD(b, parla, opz.occhi === 'chiusi');
    x.restore();
    // la mano con la tazza passa davanti al busto o al viso
    if (br === 'bere0') { b.tratto(OM.felpa, 5.5, [28.5, 43], [24.5, 37]); b.tratto(OM.felpaS, 4.5, [25.5, 38.5], [24.5, 37]); b.ell(OM.pelle, 23.5, 35, 2.4, 2.6); }
    if (br === 'bere') { b.tratto(OM.felpa, 5.5, [28.5, 43], [23.5, 26]); b.tratto(OM.felpaS, 4.5, [24, 28], [23.5, 26]); b.ell(OM.pelle, 22.5, 23, 2.4, 2.6); }
  });
  // Un braccio di due pezzi che arriva con la mano in un punto: il gomito si piega verso il basso.
  const arto = (spalla, mano, L = 14.3) => {
    let dx = mano[0] - spalla[0], dy = mano[1] - spalla[1], d = Math.hypot(dx, dy);
    const max = 2 * L - .3;
    if (d > max) { dx *= max / d; dy *= max / d; d = max; }
    const h = Math.sqrt(L * L - d * d / 4), mx = spalla[0] + dx / 2, my = spalla[1] + dy / 2;
    const a = [mx - dy / d * h, my + dx / d * h], c = [mx + dy / d * h, my - dx / d * h];
    return [a[1] > c[1] ? a : c, [spalla[0] + dx, spalla[1] + dy]];
  };
  // Di profilo, verso destra. passo: quanto sono aperte le gambe; braccio: dove arriva la mano; alza: la gamba di dietro che passa.
  // Le pose delle azioni (opz) sono larghe 96 mezzi pixel con il corpo al centro: opz.mano e opz.dietro dicono dove arrivano
  // le mani, in coordinate della posa in piedi; opz.chino: quanto si piega il busto; opz.giu: quanto si accovaccia.
  const latoHD = (passo, braccio, alza, opz = null) => pixelArt(opz ? 96 : 32, 120, tavOmino, x => {
    const b = pennelli(x), giu = opz?.giu || 0, chino = opz?.chino || 0;
    if (opz) x.translate(32, 0);
    const tra = (p, q) => [p[0] + (q[0] - p[0]) * giu, p[1] + (q[1] - p[1]) * giu];
    const anca = tra([16, 62], [10, 86]);
    // accovacciato: coscia e stinco lunghi 24,5, il ginocchio va in avanti
    const ginocchio = piede => {
      const dx = piede[0] - anca[0], dy = piede[1] - anca[1], l = Math.hypot(dx, dy), d = Math.min(l, 48.6), h = Math.sqrt(24.5 ** 2 - d * d / 4);
      return [anca[0] + dx / l * d / 2 + dy / l * h, anca[1] + dy / l * d / 2 - dx / l * h];
    };
    const ruota = ([px, py]) => [anca[0] + (px - 16) * Math.cos(chino) - (py - 62) * Math.sin(chino), anca[1] + (px - 16) * Math.sin(chino) + (py - 62) * Math.cos(chino)];
    const mano = (spalla, punto, manica, polsino, pelle) => {
      const [gomito, m] = arto(spalla, punto), ux = m[0] - gomito[0], uy = m[1] - gomito[1], l = Math.hypot(ux, uy) || 1;
      const polso = [m[0] - ux / l * 4, m[1] - uy / l * 4];
      b.tratto(manica, 5.5, spalla, gomito, polso);
      b.tratto(polsino, 4.5, [polso[0] - ux / l * 2, polso[1] - uy / l * 2], polso);
      b.ell(pelle, m[0], m[1], 2.5, 2.6);
    };
    const gamba = (col, ombra, piede, ginocchio) => {
      b.tratto(col, 8, anca, ginocchio, piede);
      b.tratto(ombra, 2, [anca[0] - 3, anca[1] + 2], [ginocchio[0] - 3, ginocchio[1]], [piede[0] - 3, piede[1] - 1]);
      const [a, c] = piede;
      b.poli(OM.scarpa, [a - 5, c - 1], [a + 2, c - 1], [a + 7, c + 2], [a + 7, c + 4], [a - 5, c + 4]);
      b.px(OM.riga, a - 3, c + 1, 8, 1); b.px(OM.suola, a - 5, c + 4, 12, 2); b.px(OM.scarpaS, a - 5, c, 2, 4);
    };
    const dx = passo * 9;
    if (giu) { const pd = tra([16, 112], [13, 112]), pa = tra([16, 112], [20, 112]); gamba(OM.jeansS, OM.jeansD, pd, ginocchio(pd)); gamba(OM.jeans, OM.jeansS, pa, ginocchio(pa)); }
    else if (alza) { gamba(OM.jeansS, OM.jeansD, [13, 107], [19, 86]); gamba(OM.jeans, OM.jeansS, [16, 112], [16, 87]); }
    else { gamba(OM.jeansS, OM.jeansD, [16 - dx, 112], [16 - dx * .45, 87]); gamba(OM.jeans, OM.jeansS, [16 + dx, 112], [16 + dx * .45, 87]); }
    if (!giu) for (let y = 104; y < 111; y += 3) b.px(OM.jeansS, 13 + (alza ? 0 : dx), y, 6, 1);
    // dal busto in su, chinato se serve
    x.save();
    if (opz) { x.translate(...anca); x.rotate(chino); x.translate(-16, -62); }
    // braccio dietro
    if (opz?.dietro) mano([15, 29], opz.dietro, OM.felpaD, OM.felpaD, OM.pelleS);
    else { b.tratto(OM.felpaD, 5, [15, 29], [15 - braccio * .5, 42], [15 - braccio, 54]); b.ell(OM.pelleS, 15 - braccio, 57, 2.3, 3); }
    // corpo con il cappuccio sulla schiena
    b.ell(OM.felpaS, 10.5, 25, 3.5, 4);
    b.poli(OM.felpa, [10, 24], [21, 24], [22, 58], [9.5, 58]);
    b.poli(OM.felpaS, [9.5, 30], [11.5, 30], [11, 58], [9.5, 58]);
    b.poli(OM.maglia, [20, 25], [22, 25], [22.5, 56], [20.5, 56]); b.px(OM.felpaL, 19, 26, 1, 30);
    b.px(OM.laccio, 20, 26, 1, 8); b.px(OM.scarpaS, 20, 34);
    for (let a = 10; a < 22; a += 2) b.px(OM.felpaS, a, 54, 1, 4);
    b.px(OM.felpaD, 9.5, 57, 13, 1);
    // braccio davanti, con il polsino a coste
    if (!opz) {
      b.tratto(OM.felpa, 5.5, [16, 29], [16 + braccio * .5, 42], [16 + braccio, 53]);
      b.tratto(OM.felpaL, 1.2, [18.5, 31], [18.5 + braccio * .5, 42], [18 + braccio, 52]);
      b.tratto(OM.felpaS, 4.5, [16 + braccio * .95, 51], [16 + braccio, 54]);
      b.ell(OM.pelle, 16 + braccio, 57.5, 2.4, 3); b.px(OM.pelleL, Math.round(17 + braccio), 56, 1, 3);
    }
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
    x.restore();
    // nelle azioni il braccio davanti si disegna per ultimo: può passare davanti alla testa
    if (opz) mano(ruota([16, 29]), opz.mano, OM.felpa, OM.felpaS, OM.pelle);
  });
  // La moka da tre tazze, in alluminio a otto facce: caldaia, raccordo, bricco, coperchio, manico nero.
  const tavMoka = ['#1c1a1e', '#4e535c', '#6c727c', '#8e949e', '#a9afb8', '#c5cad1', '#dfe3e8', '#f4f6f8'];
  const disegnaMoka = x => {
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
  };
  const moka = pixelArt(16, 20, tavMoka, disegnaMoka);
  // La moka in mano, girata con il beccuccio verso la tazza e inclinata di a: 28 × 28 a mezzi pixel, centrata.
  const mokaInclinata = a => pixelArt(28, 28, tavMoka, x => { x.translate(14, 14); x.rotate(a); x.scale(-1, 1); x.translate(-8, -10); disegnaMoka(x); });
  // un punto della moka girata (in mezzi pixel del disegno diritto), nella stanza, con il centro in cx, cy
  const sullaMoka = (cx, cy, a, [px, py]) => { const lx = -(px - 8) / 2, ly = (py - 10) / 2; return [cx + lx * Math.cos(a) - ly * Math.sin(a), cy + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const MOKA_SU = { cx: 169, cy: 90, a: .35 }, MOKA_VERSA = { cx: 171.8, cy: 86.5, a: .95 };
  MOKA_SU.img = mokaInclinata(MOKA_SU.a); MOKA_VERSA.img = mokaInclinata(MOKA_VERSA.a);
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
  // La tazza in mano, piccola: 10 × 9 a mezzi pixel.
  const tazzina = pixelArt(10, 9, ['#ece6da', '#c4bcae', '#a39a8d', '#3e322f', '#d4202c', '#e83a48'], x => {
    const b = pennelli(x);
    b.tratto('#c4bcae', 1.4, [7.5, 3], [9.3, 3.6], [9.3, 6], [7.5, 6.6]);
    b.poli('#ece6da', [.5, 1.5], [8, 1.5], [8, 8.6], [.5, 8.6]); b.poli('#c4bcae', [.5, 1.5], [1.8, 1.5], [1.8, 8.6], [.5, 8.6]);
    b.ell('#3e322f', 4.25, 1.6, 3.6, .9);
    b.ell('#d4202c', 4.6, 4.8, 2.3, 1.2); b.ell('#e83a48', 4.6, 5.8, 1, 1.2);
  });
  // Il libro di Zeldman aperto, visto da chi guarda: le copertine arancioni e il bordo delle pagine. fase 1 e 2: una pagina che gira.
  const libroDietro = [0, 1, 2].map(fase => pixelArt(18, 12, ['#e8632a', '#c44c1c', '#ff8a4a', '#fff4e8', '#7a2a10', '#d9cbb8'], x => {
    const b = pennelli(x);
    b.poli('#d9cbb8', [1, 2.6], [17, 2.6], [17, 4], [1, 4]); b.px('#fff4e8', 2, 2.8, 14, .6);
    b.poli('#e8632a', [0, 3], [8.6, 3.6], [8.6, 12], [0, 11]);
    b.poli('#c44c1c', [9.4, 3.6], [18, 3], [18, 11], [9.4, 12]);
    b.px('#7a2a10', 8.6, 3.6, .8, 8.4);
    b.px('#fff4e8', 1.5, 5.5, 6, 1); b.px('#ff8a4a', 2, 8, 5, .8);
    if (fase === 1) b.poli('#fff4e8', [9, 3.4], [12.5, .2], [14, .2], [10.4, 3.6]);
    if (fase === 2) b.poli('#fff4e8', [9, 3.4], [5.5, .2], [4, .2], [7.6, 3.6]);
  }));
  // La pallina di Duck, da tennis: 5 × 5 a mezzi pixel.
  const palla = pixelArt(5, 5, ['#c8d84a', '#e8f07a', '#8a9a2a', '#f4f6e0'], x => {
    const b = pennelli(x);
    b.ell('#8a9a2a', 2.5, 2.7, 2.4, 2.2); b.ell('#c8d84a', 2.4, 2.4, 2.1, 2); b.ell('#e8f07a', 1.8, 1.8, 1, .9); b.tratto('#f4f6e0', .5, [.8, 3.2], [2.5, 2.4], [4.2, 3.2]);
  });
  // Duck, un Jack Russell: bianco, la testa fulva con l'orecchio piegato, una macchia sulla schiena, il collare rosso.
  const JR = ['#efe8dc', '#fbf8f2', '#cfc5b4', '#a99d8a', '#c98a3c', '#8e5a24', '#e0a85a', '#1d1418', '#fbf6ee', '#2a1a14', '#e0707a', '#c8322a', '#ffd98a', '#6a4a3a'];
  // Acciambellato sul tappeto, il muso sulle zampe; respira piano. v: come reagisce senza svegliarsi.
  // zampe: sogna e le muove (-1 o 1); coda: scodinzola (1 o 2); orecchio: lo alza; occhio: lo apre; naso: annusa; denti: ringhia.
  const caneHD = (fiato, v = {}) => pixelArt(48, 20, JR, x => {
    const b = pennelli(x), y = -fiato * .3, z = v.zampe || 0;
    if (v.coda) b.tratto('#efe8dc', 2.4, [41, 12], ...(v.coda === 1 ? [[45, 8.5], [44, 4.5]] : [[46.5, 10], [47.6, 6.2]]));
    else b.tratto('#cfc5b4', 3, [44, 15.5], [46.5, 12.5], [43.5, 17.5], [36, 18]);
    b.ell('#efe8dc', 27, 12.5 + y, 17, 6.6 + fiato * .5);
    b.ell('#fbf8f2', 26, 8.6 + y, 12, 2.4);
    b.ell('#cfc5b4', 27, 17, 15, 2);
    b.ell('#c98a3c', 34, 9.4 + y, 6.5, 3.4); b.ell('#e0a85a', 33, 8 + y, 3.4, 1.1);
    b.ell('#efe8dc', 38.5, 13.5, 5.5, 4); b.tratto('#cfc5b4', 1, [33, 15.5], [36, 17.4 + z], [41, 17.4 - z], [43.5, 15]);
    b.ell('#efe8dc', 6 - z * 2.6, 18 - Math.max(0, z), 5, 1.8); b.ell('#efe8dc', 14 + z * 2.2, 18.4 - Math.max(0, -z), 4, 1.5); b.px('#cfc5b4', 3 - z * 2.6, 18.6 - Math.max(0, z), 6, .8); b.px('#cfc5b4', 11 + z * 2.2, 18.8 - Math.max(0, -z), 4, .8);
    b.ell('#efe8dc', 9.5, 11.5, 7, 5.5);
    b.ell('#efe8dc', 4.5, 14, 4.2, 2.9); b.px('#cfc5b4', 1.5, 15.8, 6, .8);
    b.ell('#c98a3c', 10.5, 9.6, 5.2, 3.8); b.ell('#e0a85a', 11, 7.6, 2.8, .9);
    if (v.occhio) { b.ell('#1d1418', 8.2, 11.1, 1.1, 1); b.px('#fbf6ee', 7.6, 10.4, .6, .6); }
    else b.tratto('#2a1a14', 1, [6.6, 11.2], [8.2, 11.8], [9.8, 11.2]);
    if (v.naso) { b.ell('#efe8dc', 2.4, 12.6, 2.6, 2); b.ell('#1d1418', .3, 12, 1.8, 1.3); } else b.ell('#1d1418', 1.4, 12.8, 1.4, 1.1);
    if (v.denti) { b.px('#2a1a14', 1.6, 14.2, 4, .6); b.px('#fbf6ee', 2.2, 13.6, 2.6, .6); }
    if (v.orecchio) b.poli('#8e5a24', [10.5, 7], [12, 2.4], [13.6, .8], [15.8, 6.6], [13.6, 9]);
    else b.poli('#8e5a24', [10, 6.4], [14.6, 6], [16.2, 9.4], [13.6, 11.2], [12.4, 8.8]);
    b.tratto('#c8322a', 1.5, [15.6, 6.4], [17, 15.2]); b.px('#ffd98a', 16.4, 15, 1.2, 1.2);
  });
  // In piedi, di profilo verso destra: 44 × 30 a mezzi pixel, cioè 22 × 15 nella stanza. zampe: di quanto si allungano
  // in avanti le quattro zampe (dietro lontana, dietro vicina, davanti lontana, davanti vicina); salto: il corpo si inclina.
  const jrHD = (zampe, bocca, salto) => pixelArt(44, 30, JR, x => {
    const b = pennelli(x);
    x.translate(0, 2);
    if (salto) { x.translate(22, 14); x.rotate(-.42); x.translate(-22, -14); }
    const gamba = (col, hx, dx) => { const py = 27 - Math.abs(dx) * .25; b.tratto(col, 2.6, [hx, 15.5], [hx + dx * .4, 21], [hx + dx, py]); b.ell(col, hx + dx + .5, py, 1.6, 1); };
    gamba('#cfc5b4', 10, zampe[0]); gamba('#cfc5b4', 30.5, zampe[2]);
    b.tratto('#efe8dc', 2.2, [9.5, 10], [7.4, 5], [7.8, 3]);
    b.ell('#efe8dc', 12, 13.5, 4.6, 4.4);
    b.ell('#efe8dc', 21, 12.8, 12, 5.2);
    b.ell('#fbf8f2', 21, 9, 9, 1.3);
    b.ell('#cfc5b4', 21, 16.8, 8.5, 1.5);
    b.ell('#c98a3c', 13.5, 10, 4.8, 3); b.ell('#e0a85a', 13.5, 8.4, 2.6, .8);
    b.ell('#efe8dc', 32, 13, 4.4, 5);
    gamba('#efe8dc', 12.5, zampe[1]); gamba('#efe8dc', 33, zampe[3]);
    b.poli('#efe8dc', [29.5, 9], [34.5, 4.5], [38.5, 7.5], [35.5, 14]);
    b.ell('#efe8dc', 37, 6.6, 4.6, 4.2);
    b.poli('#efe8dc', [38.5, 6], [43.6, 7.8], [43.6, 10.4], [38.5, 10.8]);
    b.px('#cfc5b4', 39, 10.4, 4.4, .6);
    b.ell('#c98a3c', 36, 5.6, 3.8, 3.4); b.ell('#e0a85a', 36.6, 3.6, 2, .8);
    b.poli('#8e5a24', [33.2, 2.6], [37.4, 1.6], [38.4, 4.6], [35.6, 5.6]);
    b.ell('#1d1418', 39.2, 6, .9, .9); b.px('#fbf6ee', 39, 5.4, .6, .6);
    b.ell('#1d1418', 43.3, 8.3, 1, .9);
    if (bocca) { b.poli('#2a1a14', [39.6, 9.6], [43.8, 9.6], [43, 12.6], [40, 11.2]); b.px('#e0707a', 40.8, 11.2, 1.6, 1); }
    else b.tratto('#6a4a3a', .6, [40, 10], [43, 9.8]);
    b.tratto('#c8322a', 1.6, [33.6, 7.6], [35.4, 12.6]); b.px('#ffd98a', 35, 12.8, 1.2, 1.2);
  });
  const ZAMPE = { fermo: [0, 0, 0, 0], corsa0: [-5, -3, 5, 6], corsa1: [4, 5, -4, -3], salto: [-6, -5, 7, 8] };
  const jrDx = { fermo: jrHD(ZAMPE.fermo), abbaia: jrHD(ZAMPE.fermo, true), corsa: [jrHD(ZAMPE.corsa0), jrHD(ZAMPE.corsa1)], salto: jrHD(ZAMPE.salto, true, true) };
  const jrSx = { fermo: specchia(jrDx.fermo), abbaia: specchia(jrDx.abbaia), corsa: jrDx.corsa.map(specchia), salto: specchia(jrDx.salto) };
  [jrDx, jrSx].forEach(set => [set.fermo, set.abbaia, ...set.corsa, set.salto].forEach(bordoLuce));
  const varianti = new Map();
  const caneV = (fiato, v = {}) => { const k = fiato + JSON.stringify(v); if (!varianti.has(k)) { const c = caneHD(fiato, v); bordoLuce(c); varianti.set(k, c); } return varianti.get(k); };
  [0, 1].forEach(f => caneV(f));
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
  // minuti e ore: angoli delle lancette, da mezzogiorno in senso orario.
  const orologioHD = (minuti, ore) => pixelArt(20, 20, ['#1d1a1d', '#4a4448', '#ece2ca', '#fbf4e4', '#cfc3a6', '#6a6470', '#c8322a'], x => {
    const b = pennelli(x);
    b.ell('#1d1a1d', 10, 10, 9.6, 9.6); b.ell('#4a4448', 9.4, 9.4, 8.8, 8.8); b.ell('#1d1a1d', 10, 10, 8.6, 8.6);
    b.ell('#cfc3a6', 10, 10, 7.6, 7.6); b.ell('#ece2ca', 9.6, 9.6, 7, 7); b.ell('#fbf4e4', 7.5, 7, 3.2, 2.6);
    [[9.5, 3, 1, 2], [9.5, 15.5, 1, 2], [3, 9.5, 2, 1], [15.5, 9.5, 2, 1]].forEach(([a, c, w, h]) => b.px('#6a6470', a, c, w, h));
    b.tratto('#1d1a1d', 1.6, [10, 10], [10 + Math.sin(ore) * 4.5, 10 - Math.cos(ore) * 4.5]); b.tratto('#1d1a1d', 1.1, [10, 10], [10 + Math.sin(minuti) * 5.8, 10 - Math.cos(minuti) * 5.8]);
    b.px('#c8322a', 9.5, 9.5, 1, 1);
  });
  const orologioParete = orologioHD(0, Math.PI / 2);
  // le lancette impazzite: due giri dei minuti e uno delle ore, poi di nuovo le tre
  const lancette = Array.from({ length: 24 }, (_, i) => orologioHD(i / 12 * Math.PI * 2, Math.PI / 2 + i / 24 * Math.PI * 2));
  // il coniglio e l'uovo, come nel piè di pagina del sito
  const coniglio = pixelArt(12, 10, ['#efe9de', '#c9c0b0', '#e8a0a8', '#1d1418', '#a89e8c', '#ffffff'], x => {
    const b = pennelli(x);
    b.ell('#c9c0b0', 7.2, 7, 4.2, 2.8); b.ell('#efe9de', 7, 6.6, 4, 2.6);
    b.ell('#efe9de', 3, 5, 2.4, 2);
    b.tratto('#efe9de', 1.2, [3.6, 3.6], [5.2, .8]); b.tratto('#c9c0b0', 1.1, [4.6, 3.8], [7, 1.2]); b.px('#e8a0a8', 4.6, 1.6, .6, 1.2);
    b.ell('#ffffff', 11, 6, 1.1, 1.1);
    b.px('#1d1418', 2.2, 4.4, .8, .8); b.px('#e8a0a8', .8, 5.4, .6, .6);
    b.px('#a89e8c', 3, 9, 3, .8); b.px('#a89e8c', 8.5, 9, 3, .8);
  });
  const uovo = pixelArt(6, 8, ['#efe6d2', '#c9bea4', '#fffaf0', '#a89a7c'], x => {
    const b = pennelli(x);
    b.ell('#c9bea4', 3, 4.4, 2.6, 3.4); b.ell('#efe6d2', 3.3, 4.2, 2.2, 3.1); b.px('#fffaf0', 3.6, 1.8, 1, 1); b.px('#a89a7c', 1.6, 5, .6, .6);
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
  // L'alieno: testa a goccia, occhi a mandorla, antenna, tuta argento; guarda verso sinistra. Disegnato su 36 × 58
  // e ingrandito di 1,3 prima di riportarlo alla tavolozza: 48 × 76 a mezzi pixel, cioè 24 × 38 nella stanza.
  const AL = ['#8fdc6e', '#5fae55', '#3f7a3c', '#c4f0a0', '#0d0b12', '#fbf6ee', '#c9d1d9', '#8c939c', '#eef3f7', '#6c727c', '#3a3e4a', '#ffd98a', '#d4202c', '#8e1020', '#7dffb0', '#e8ff7a', '#b8e04a', '#2a3a22', '#ffffff'];
  const alieni = new Map();
  const alienoHD = (antenna, mira, parla) => {
    const chiave = `${+antenna}${+mira}${+parla}`;
    if (alieni.has(chiave)) return alieni.get(chiave);
    const img = pixelArt(48, 76, AL, x => {
      const b = pennelli(x);
      x.scale(1.3, 1.3);
      b.px('#8c939c', 15, 46, 3.4, 7); b.px('#c9d1d9', 21.5, 46, 3.4, 7);
      b.poli('#3a3e4a', [12.4, 52.5], [18.6, 52.5], [18.6, 56], [12, 56]); b.poli('#3a3e4a', [19.4, 52.5], [25.4, 52.5], [25.4, 56], [19, 56]);
      b.px('#6c727c', 13, 52.5, 5, .6); b.px('#6c727c', 20, 52.5, 5, .6);
      b.tratto('#8c939c', 2.6, [26.5, 35], [28.4, 43]); b.ell('#5fae55', 28.6, 44.6, 1.5, 1.5);
      b.poli('#c9d1d9', [14, 33], [26, 33], [27.8, 46.5], [12.2, 46.5]);
      b.poli('#8c939c', [14, 33], [16, 33], [14.6, 46.5], [12.2, 46.5]);
      b.poli('#eef3f7', [24.4, 33], [26, 33], [27.8, 46.5], [26.2, 46.5]);
      b.px('#ffd98a', 12.6, 42, 15, 1.4); b.px('#3a3e4a', 19, 41.8, 2, 1.8);
      b.ell('#d4202c', 21.5, 37.4, 1.6, 1.6); b.px('#ffd98a', 21, 37, 1, 1);
      b.tratto('#6c727c', 1.4, [14.6, 33.4], [25.4, 33.4]);
      b.px('#5fae55', 18.5, 30, 3, 3.4);
      b.ell('#8fdc6e', 20, 20.5, 9.5, 8.4);
      b.poli('#8fdc6e', [11.5, 22], [28.5, 22], [22.6, 31.2], [17.4, 31.2]);
      b.poli('#5fae55', [11, 18], [12.6, 14.6], [13.2, 24], [17.6, 31.2], [15, 29.6], [11.2, 24]);
      b.ell('#c4f0a0', 24.4, 15, 3, 1.5);
      b.poli('#0d0b12', [11.4, 20.6], [14, 18.4], [18.2, 20], [15.8, 23.6], [12.4, 22.9]);
      b.poli('#0d0b12', [21, 20.2], [24.6, 18.6], [26.8, 20], [24.6, 23.4], [21.8, 22.8]);
      b.px('#fbf6ee', 13.2, 19.4, 1, 1); b.px('#fbf6ee', 22.4, 19.4, 1, 1);
      if (parla) b.ell('#2a3a22', 19.4, 27.6, 1.4, 1.1); else b.px('#2a3a22', 18.2, 27.4, 2.6, .7);
      if (antenna) { b.tratto('#5fae55', 1, [20, 12.8], [21.6, 7.4], [24, 4]); b.ell('#b8e04a', 24.6, 3, 2.4, 2.4); b.ell('#e8ff7a', 24.3, 2.7, 1.7, 1.7); b.px('#ffffff', 23.6, 2, .8, .8); }
      else b.ell('#3f7a3c', 20.2, 12.6, 1.2, .9);
      // il braccio davanti: lungo il fianco, o teso con la pistola a raggi
      if (mira) {
        b.tratto('#c9d1d9', 2.8, [14.4, 35], [9.6, 36.6], [6, 36.8]);
        b.px('#8e1020', 4.4, 36.2, 1.3, 2.6); b.ell('#d4202c', 3.6, 35.2, 2.9, 1.5);
        b.px('#ffd98a', 2, 33.9, .7, 2.6); b.px('#ffd98a', 3.4, 33.9, .7, 2.6); b.px('#8e1020', 4.8, 33.2, 1.6, .8);
        b.ell('#7dffb0', 1, 35.2, 1, 1); b.ell('#8fdc6e', 5.6, 37, 1.6, 1.6);
      } else { b.tratto('#c9d1d9', 2.8, [14.2, 35], [12, 43]); b.ell('#8fdc6e', 11.8, 44.6, 1.6, 1.6); }
    });
    bordoLuce(img);
    alieni.set(chiave, img);
    return img;
  };
  [0, 1].forEach(a => [0, 1].forEach(m => [0, 1].forEach(p => alienoHD(a, m, p))));
  // Il disco volante visto da vicino, con il pilota nella cupola e le luci che si alternano. 48 × 24 a mezzi pixel.
  const ufoVicinoHD = accese => pixelArt(48, 24, ['#a8e0ff', '#e2f4ff', '#c9d1d9', '#8c939c', '#6c727c', '#eef3f7', '#ffd98a', '#ff6a4a', '#7dffb0', '#5fae55', '#0d0b12', '#4a5060'], x => {
    const b = pennelli(x);
    b.ell('#a8e0ff', 24, 8, 8.5, 7);
    b.ell('#5fae55', 24, 9.5, 3, 3.6); b.px('#0d0b12', 22.4, 8.6, 1.2, .8); b.px('#0d0b12', 24.6, 8.6, 1.2, .8);
    b.ell('#e2f4ff', 21, 4.6, 2.6, 1.4);
    b.ell('#8c939c', 24, 16.4, 20, 3.4);
    b.ell('#c9d1d9', 24, 14, 23, 4.6);
    b.ell('#eef3f7', 22, 12.4, 17, 1.4);
    b.px('#6c727c', 2, 15.4, 44, .8);
    [7, 15.5, 24, 32.5, 41].forEach((a, k) => b.ell((k + accese) % 2 ? '#ffd98a' : '#ff6a4a', a, 15.8, 1.3, 1));
    b.ell('#4a5060', 24, 19.4, 6, 1.6); b.ell('#7dffb0', 24, 20, 4, 1.2);
  });
  const ufoVicino = [ufoVicinoHD(0), ufoVicinoHD(1)];
  // l'antenna dell'alieno, da sola: 12 × 6 a mezzi pixel
  const antennaHD = pixelArt(12, 6, ['#5fae55', '#3f7a3c', '#b8e04a', '#e8ff7a', '#ffffff'], x => {
    const b = pennelli(x);
    b.tratto('#5fae55', 1, [.8, 4.4], [5, 3.6], [8, 3]); b.ell('#b8e04a', 9.4, 2.8, 2.3, 2.3); b.ell('#e8ff7a', 9.1, 2.5, 1.6, 1.6); b.px('#ffffff', 8.4, 1.8, .8, .8);
  });
  const antennaSx = specchia(antennaHD);
  const fermo = fronteHD(false), fermoParla = fronteHD(true);
  const destra = [[1, 5, false], [0, 1, true], [1, -3, false], [0, 1, true]].map(([p, br, al]) => latoHD(p, br, al));
  const sinistra = destra.map(specchia);
  [fermo, fermoParla, ...destra, ...sinistra].forEach(bordoLuce);
  // Le pose delle azioni. Di profilo, una coppia [verso destra, verso sinistra] larga 48 nella stanza; di fronte, larghe 16.
  const coppia = opz => { const d = latoHD(0, 0, false, opz), sx = specchia(d); bordoLuce(d); bordoLuce(sx); return [d, sx]; };
  const davanti = opz => { const c = fronteHD(false, opz); bordoLuce(c); return c; };
  // dove si ferma il personaggio per prendere la tazza, versare il caffè, scrivere al computer, raccogliere il giornale
  const STA = { libro: 41, tazza: 165, moka: 161, monitor: 126, giornale: 256 };
  const versoMano = ([wx, wy], sta) => [(wx - sta + 8) * 2, (wy - (PIEDI - 60)) * 2];
  const MANICO = [14, 7], BECCO = [1, 2.2];
  const POSE = {
    libro: [coppia({ mano: [31, 22] }), coppia({ mano: [30, 4] })],
    tazza: [coppia({ mano: [30, 36] }), coppia({ mano: [41, 26] })],
    giornale: [coppia({ chino: .45, giu: .5, mano: [34, 66] }), coppia({ chino: .9, giu: 1, mano: [44, 94] })],
    moka: [coppia({ mano: versoMano([163 + MANICO[0] / 2, 88 + MANICO[1] / 2], STA.moka) }),
      ...[MOKA_SU, MOKA_VERSA].map(m => coppia({ mano: versoMano(sullaMoka(m.cx, m.cy, m.a, MANICO), STA.moka) }))],
    tasti: [coppia({ mano: [40, 36], dietro: [33, 38] }), coppia({ mano: [43, 34], dietro: [35, 36] })],
    lancia: coppia({ mano: [34, 28] }),
    stereo: coppia({ mano: [36, 36] }),
    bere: [davanti({ braccia: 'bere0' }), davanti({ braccia: 'bere', occhi: 'chiusi' })],
    libroAperto: [davanti({ braccia: 'libro' }), davanti({ braccia: 'libro', occhi: 'chiusi' }), davanti({ braccia: 'libro', occhi: 'chiusi', testa: 2 })],
    esulta: davanti({ braccia: 'su' })
  };
  // la sagoma verde del personaggio preso dal raggio
  const alone = crea('canvas', { width: fermo.width, height: fermo.height });
  { const x = alone.getContext('2d'); x.drawImage(fermo, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#7dffb0'; x.fillRect(0, 0, alone.width, alone.height); }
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
  // Il raggio traente: un cono verde a strati, più denso al centro, con il bordo retinato, le fasce che scendono,
  // le scintille che cadono e una pozza di luce sul pavimento.
  const raggio = (x0, y0, x1, y1, w0, w1, forza, t) => {
    g.globalCompositeOperation = 'lighter';
    forza *= .92 + .08 * Math.sin(t / 70);
    const verde = a => `rgba(90,255,150,${(a * forza).toFixed(3)})`, px = v => Math.round(v * Q) / Q;
    for (let yq = Math.round(y0 * Q); yq < y1 * Q; yq++) {
      const y = yq / Q, k = (y - y0) / (y1 - y0), cx = x0 + (x1 - x0) * k, w = w0 + (w1 - w0) * k;
      const fascia = ((yq - Math.floor(t / 30)) % 10 + 10) % 10 < 3 ? .06 : 0;
      [[1.18, .05, true], [1, .07], [.62, .08], [.26, .12]].forEach(([f, alfa, retino]) => {
        if (retino && yq % 2) return;
        const l = px(w * f);
        r(g, px(cx - l / 2), y, l, .5, verde(alfa + fascia));
      });
    }
    r(g, px(x0 - w0 * .7), y0 - .5, px(w0 * 1.4), .5, verde(.3));
    for (let jq = -4; jq <= 4; jq++) {
      const e = Math.sqrt(1 - (jq / 4.5) ** 2);
      [[1.5, .05], [1.05, .07], [.55, .1]].forEach(([f, alfa]) => { const l = px(w1 * f * e); r(g, px(x1 - l / 2), y1 + jq / Q, l, .5, verde(alfa)); });
    }
    for (let i = 0; i < 18; i++) {
      const k = (t / 2400 + i / 18) % 1, y = y0 + (y1 - y0) * k, w = w0 + (w1 - w0) * k, x = x0 + (x1 - x0) * k + (caso(i, 7) - .5) * w * .8;
      r(g, px(x), px(y), .5, .5, `rgba(225,255,235,${(.75 * forza * Math.sin(k * Math.PI)).toFixed(2)})`);
    }
    g.globalCompositeOperation = 'source-over';
  };
  const posizioneUfo = t => {
    if (!s.ufo) return null;
    const k = (t - s.ufo.t0) / DURATA_UFO[s.ufo.tipo];
    if (k < 0 || k > 1) return null;
    if (s.ufo.tipo === 'passa') return [206 + k * 90, 40 + Math.sin(k * 9) * 1.5];
    return [274 - k * 40, 43 - k * 14 - Math.sin(k * 12)];
  };

  const disegna = t => {
    const mosso = !ridotto.matches, tondo = v => Math.round(v * Q) / Q;
    g.drawImage(fondo, 0, 0, W, H);
    if (s.lancette && mosso && t - s.lancette < 1600) g.drawImage(lancette[Math.floor((t - s.lancette) / 1600 * 24) % 24], 159.5, 37.5, 10, 10);
    // luci dei paesi sul mare, qualcuna tremola
    luciPaesi.forEach(([x, y, c], k) => { if (!mosso || (Math.floor(t / 700) + k) % 11) { r(g, x, y, .5, .5, c); r(g, x + .5, y, .5, .5, 'rgba(255,200,120,.35)'); } });
    // UFO
    const p = posizioneUfo(t) || (s.vinto && !mosso ? [276, 38] : null);
    if (p) { g.save(); g.beginPath(); g.rect(214, 34, 36, 28); g.rect(253, 34, 35, 28); g.clip(); g.drawImage(ufo, Math.round(p[0] * Q) / Q - 3, Math.round(p[1] * Q) / Q - 2, 6, 4); g.restore(); }
    // il disco volante fermo davanti alla finestra
    if (s.vicino) {
      g.save(); g.beginPath(); g.rect(214, 34, 36, 42); g.rect(253, 34, 35, 42); g.clip();
      g.drawImage(ufoVicino[mosso ? Math.floor(t / 250) % 2 : 0], tondo(s.vicino.x - 12), tondo(s.vicino.y - 6 + (mosso ? Math.sin(t / 300) * .5 : 0)), 24, 12);
      g.restore();
    }
    if (!s.libro) { r(g, 45.5, 71, .5, 9, 'rgba(18,8,22,.3)'); g.drawImage(libroZ, 46, 70, 4, 10); }
    if (!s.mokaPosa) g.drawImage(moka, 163, 88, 8, 10);
    if (!s.tazza || s.tazzaGiu) g.drawImage(tazza, 172, 88, 11, 10);
    // il caffè appena versato fuma nella tazza
    if (mosso && s.tazzaFuma) for (let i = 0; i < 2; i++) {
      const k = (t / 900 + i / 2) % 1;
      r(g, tondo(177 + Math.sin(t / 300 + i * 3)), tondo(87 - k * 6), .5, 1, `rgba(240,236,230,${(.4 * (1 - k)).toFixed(2)})`);
    }
    // il vapore della moka appena tolta dal fuoco
    if (mosso && !s.versato) for (let i = 0; i < 3; i++) {
      const k = (t / 1600 + i / 3) % 1;
      r(g, Math.round((166 + Math.sin(t / 420 + i * 2) * 1.2) * Q) / Q, Math.round((87 - k * 9) * Q) / Q, .5, 1, `rgba(240,236,230,${(.45 * (1 - k)).toFixed(2)})`);
    }
    if (!s.giornale) {
      r(g, 262, 133, 17, .5, 'rgba(18,8,22,.3)'); r(g, 278.5, 127, .5, 6.5, 'rgba(18,8,22,.2)');
      g.drawImage(giornale, 261.5, 126.5, 17, 7);
    }
    schermo(t, mosso);
    r(g, 151.5, 93, 1, .5, '#5be36b'); r(g, 151.5, 92.5, 1, .5, 'rgba(91,227,107,.3)');
    const ritmo = s.modemFino > t ? 30 : 90;
    [0, 1, 2].forEach(i => r(g, 123.5 + i * 2, 95, 1, .5, mosso && ((t / ritmo + i * 7) % 5 < 2) ? '#5be36b' : (i === 0 ? '#5be36b' : '#2a4a2e')));
    // stereo: altoparlanti e display
    const batte = s.musica && mosso && Math.floor(t / 300) % 2;
    [16, 28].forEach(cx => g.drawImage(casse[batte ? 1 : 0], cx - 4.5, 98.5, 9, 9));
    r(g, 20, 98, 4, 1.5, '#14131a'); r(g, 20.5, 98.5, 3, .5, s.musica ? '#eaa93a' : '#4a3a2a'); if (s.musica) r(g, 20.5, 99, Math.floor(t / 200) % 6 / 2, .5, '#ffd27a');
    // Duck che dorme, con l'antenna tra le zampe dopo la visita dell'alieno
    if (!s.duck) {
      r(g, 41, 126, 23, 1, 'rgba(18,8,22,.35)'); r(g, 39, 125, 2, 1, 'rgba(18,8,22,.25)');
      const df = s.duckFa && t - s.duckFa.t0 < s.duckFa.ms ? s.duckFa : null, fase = mosso && df ? Math.floor((t - df.t0) / 150) % 2 : 0;
      const v = !df ? {} : df.tipo === 'sogno' ? { zampe: fase ? 1 : -1 } : df.tipo === 'coda' ? { coda: fase + 1 } : df.tipo === 'naso' ? { naso: fase }
        : df.tipo === 'ringhio' ? { denti: true } : { [df.tipo]: true };
      g.drawImage(caneV(mosso ? Math.floor(t / 1500) % 2 : 0, v), 40 + (df?.tipo === 'ringhio' && fase ? .5 : 0), 116, 24, 10);
      if (s.antenna) g.drawImage(antennaHD, 34.5, 122.5, 6, 3);
      // le zeta salgono verso destra, lontano dallo stereo; con un occhio aperto o mentre ringhia, niente zeta
      const sveglio = df && (df.tipo === 'occhio' || df.tipo === 'ringhio');
      if (mosso && !sveglio) { const z = (t / 60) % 40; if (z < 30) mappa(g, zeta, coloriZeta, 46 + z / 6, 110 - z / 2); }
    }
    if (s.palla) g.drawImage(palla, tondo(s.palla.x - 1.25), tondo(s.palla.y - 2.5), 2.5, 2.5);
    // l'alieno
    const a = s.alieno;
    if (a) {
      if (a.y > PIEDI - 1) r(g, tondo(a.x - 6), PIEDI - .5, 12, 1, 'rgba(18,8,22,.3)');
      g.globalAlpha = a.alfa ?? 1;
      g.drawImage(alienoHD(a.antenna, a.mira, mosso && Date.now() < a.parlaFino && Math.floor(t / 140) % 2), tondo(a.x - 13), tondo(a.y - 36.5), 24, 38);
      g.globalAlpha = 1;
    }
    // avatar, che il raggio può sollevare
    const su = tondo(s.su || 0), ox = tondo(s.x) - 8 + (su && mosso ? tondo(Math.sin(t / 230) * .5) : 0), oy = PIEDI - 60 - su;
    r(g, ox + .5 + su * .3, PIEDI - 1, 15 - su * .6, 1, 'rgba(18,8,22,.28)'); r(g, ox + 1.5 + su * .3, PIEDI, 13 - su * .6, .5, 'rgba(18,8,22,.2)');
    // durante un'azione (prendere, bere, leggere, scrivere) la posa dell'azione prende il posto di quella ferma
    const az = s.meta == null ? s.posa : null;
    const posa = az ? az.img : s.meta != null && mosso ? (s.dir < 0 ? sinistra : destra)[Math.floor(t / 130) % 4]
      : mosso && Date.now() < s.parlaFino && Math.floor(t / 140) % 2 ? fermoParla : fermo;
    if (s.presa) { g.globalAlpha = .6; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => g.drawImage(alone, ox + dx, oy + dy, 16, 60)); g.globalAlpha = 1; }
    const largo = az?.largo || 16, salto = az?.su || 0;
    g.drawImage(posa, ox - (largo - 16) / 2, oy - salto, largo, 60);
    az?.sopra?.(ox, oy - salto);
    // la moka in mano, davanti al personaggio, con il filo di caffè che scende nella tazza
    const mp = s.mokaPosa;
    if (mp) {
      g.drawImage(mp.img, tondo(mp.x), tondo(mp.y), mp.w, mp.h);
      if (mp.getto) for (let y = tondo(mp.getto[1]); y < 89; y += .5) r(g, tondo(mp.getto[0] + (mosso ? Math.sin(y * 2 + t / 60) * .25 : 0)), y, .5, .5, '#4a2a14');
    }
    // Duck sveglio: abbaia, corre, salta
    const d = s.duck;
    if (d) {
      const set = d.dir < 0 ? jrSx : jrDx;
      const img = d.posa === 'salto' ? set.salto : d.posa === 'corsa' ? set.corsa[mosso ? Math.floor(t / 90) % 2 : 0] : d.abbaia && Math.floor(t / 150) % 2 ? set.abbaia : set.fermo;
      r(g, tondo(d.x - 7), d.y - .5, 14, 1, 'rgba(18,8,22,.3)');
      const sx = tondo(d.x - 11), sy = tondo(d.y - 15 - (d.alto || 0));
      g.drawImage(img, sx, sy, 22, 15);
      if (d.bocca) d.dir < 0 ? g.drawImage(antennaSx, sx - 5, sy + 4.5, 6, 3) : g.drawImage(antennaHD, sx + 20.5, sy + 4.5, 6, 3);
    }
    illumina();
    // il raggio traente, il raggio della pistola e la barra del teletrasporto fanno luce da sé
    if (s.raggio && s.vicino) raggio(s.vicino.x, s.vicino.y + 4, 232, PIEDI, 4, 22, s.raggio.forza, mosso ? t : 0);
    if (s.presa && a) {
      g.globalCompositeOperation = 'lighter';
      const x0 = a.x - 12.4, y0 = a.y - 13.6, x1 = s.x, y1 = oy + 30, n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * Q), l = Math.hypot(x1 - x0, y1 - y0);
      for (let i = 0; i <= n; i++) {
        const k = i / n, o = Math.sin(i * .7 - (mosso ? t / 40 : 0)) * 1.2 * Math.sin(k * Math.PI);
        r(g, tondo(x0 + (x1 - x0) * k - (y1 - y0) / l * o), tondo(y0 + (y1 - y0) * k + (x1 - x0) / l * o), .5, .5, 'rgba(150,255,180,.6)');
      }
      g.globalAlpha = .1; g.drawImage(alone, ox, oy, 16, 60); g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }
    if (s.carica) {
      const bx = tondo(s.x) - 12, by = oy - 8;
      r(g, bx, by, 24, 4, '#c8c8c8'); r(g, bx, by, 24, .5, '#ffffff'); r(g, bx, by, .5, 4, '#ffffff'); r(g, bx, by + 3.5, 24, .5, '#7a7a7a'); r(g, bx + 23.5, by, .5, 4, '#7a7a7a');
      r(g, bx + 1, by + 1, 22, 2, '#bdbdbd'); r(g, bx + 1, by + 1, 22, .5, '#7a7a7a'); r(g, bx + 1, by + 1, .5, 2, '#7a7a7a');
      r(g, bx + 1.5, by + 1.5, 1.5, 1.5, '#000080');
    }
    // pulviscolo che gira lento nella luce del tramonto
    if (mosso) for (let i = 0; i < 7; i++) {
      const k = (t / 26000 + i / 7) % 1, x = 206 + ((i * 29) % 70) + Math.sin(t / 2300 + i * 2) * 4, y = 116 - k * 46;
      r(g, Math.round(x * Q) / Q, Math.round(y * Q) / Q, .5, .5, `rgba(255,222,184,${(.55 * Math.sin(k * Math.PI)).toFixed(2)})`);
    }
  };

  /* ---------- musica (composizione originale, 6/8 in la minore) ---------- */
  // Arrangiata come sulle schede audio FM dei primi anni Novanta: melodia al centro, controcanto a sinistra, arpeggio a destra,
  // accordi tenuti larghi, basso morbido e un po' di riverbero. A ogni giro cambia qualcosa; quando arriva l'alieno cambia brano.
  let ctx = null, uscita = null, onda = null, rumore = null, orologio = null, passo = 0, prossima = 0;
  let musica = null, eco = null, canali = null, umore = 'stanza';
  const E = .2, E_MISTERO = .3, VOLUME = .65;
  const melodia = [[69, 2], [72, 1], [76, 2], [72, 1], [81, 3], [76, 3], [77, 2], [76, 1], [74, 2], [72, 1], [74, 3], [77, 2], [74, 1],
    [71, 2], [74, 1], [80, 2], [76, 1], [77, 2], [76, 1], [74, 2], [71, 1], [72, 2], [71, 1], [69, 2], [76, 1], [69, 6],
    [72, 2], [77, 1], [81, 2], [77, 1], [79, 2], [77, 1], [76, 2], [77, 1], [74, 2], [77, 1], [82, 2], [77, 1], [80, 3], [76, 2], [74, 1],
    [72, 2], [76, 1], [81, 2], [79, 1], [77, 2], [74, 1], [81, 2], [77, 1], [76, 2], [74, 1], [71, 2], [68, 1], [69, 6]];
  // il controcanto: si muove soprattutto dove la melodia tiene una nota lunga
  const controcanto = [[60, 3], [64, 3], [67, 2], [65, 1], [64, 3], [62, 3], [65, 3], [69, 2], [67, 1], [65, 3], [64, 3], [62, 3], [59, 3], [62, 3], [60, 3], [64, 3],
    [72, 2], [71, 1], [69, 2], [67, 1], [65, 3], [69, 3], [72, 3], [69, 3], [65, 3], [62, 3], [64, 2], [62, 1], [59, 3], [60, 3], [64, 3], [65, 3], [62, 3], [64, 3], [62, 3], [64, 2], [62, 1], [60, 3]];
  const inPassi = note => { const p = []; note.forEach(([m, d]) => { p.push([m, d]); for (let i = 1; i < d; i++) p.push(null); }); return p; };
  const passi = inPassi(melodia), passiContro = inPassi(controcanto);
  const giro = ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am', 'F', 'F', 'Bb', 'E7', 'Am', 'Dm', 'E7', 'Am'];
  const accordi = { Am: [[45, 52], [57, 60, 64]], Dm: [[50, 45], [57, 62, 65]], E7: [[40, 47], [56, 62, 64]], F: [[41, 48], [57, 60, 65]], Bb: [[46, 53], [58, 62, 65]] };
  // il brano dell'alieno: più lento, accordi sospesi sopra un la che non si muove, campanelli radi e un orologio che ticchetta
  const mistero = {
    accordi: [[57, 60, 64, 71], [58, 62, 65, 69], [57, 60, 64, 71], [56, 59, 62, 65]],
    campane: inPassi([[76, 3], [75, 3], [77, 4], [70, 2], [76, 2], [83, 1], [81, 3], [74, 3], [68, 3]])
  };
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
  const colpo = (t, vol, dove = uscita) => {
    const n = ctx.createBufferSource(), v = ctx.createGain(), filtro = ctx.createBiquadFilter();
    n.buffer = rumore; filtro.type = 'highpass'; filtro.frequency.value = 6000;
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + .06);
    n.connect(filtro).connect(v).connect(dove);
    n.start(t); n.stop(t + .08);
  };
  // Una voce FM: un'onda (la modulante) fa vibrare l'altezza di un'altra (la portante). Più è forte la modulante, più il suono è
  // brillante: qui parte forte e cala, così l'attacco è squillante e la coda morbida. tiene 0 dà un suono a campana, che si spegne da solo.
  const fm = (dove, m, t, dur, vol, { rapporto = 1, indice = 2, fine = .5, attacco = .01, tiene = .6, rilascio = .15, vibrato = false } = {}) => {
    const f = hz(m), o = ctx.createOscillator(), mod = ctx.createOscillator(), mg = ctx.createGain(), v = ctx.createGain();
    o.frequency.value = f; mod.frequency.value = f * rapporto;
    mg.gain.setValueAtTime(f * indice, t); mg.gain.exponentialRampToValueAtTime(f * fine + .01, t + Math.min(dur, .45));
    mod.connect(mg).connect(o.frequency);
    v.gain.setValueAtTime(.0008, t);
    v.gain.linearRampToValueAtTime(vol, t + attacco);
    let fineSuono = t + dur;
    if (tiene) {
      const ferma = Math.max(t + dur, t + attacco + .2);
      v.gain.exponentialRampToValueAtTime(vol * tiene, t + attacco + .18);
      v.gain.setValueAtTime(vol * tiene, ferma);
      v.gain.exponentialRampToValueAtTime(.0008, ferma + rilascio);
      fineSuono = ferma + rilascio;
    } else v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    const fermi = [o, mod];
    if (vibrato && dur > .45) {
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 5.5;
      lg.gain.setValueAtTime(0, t); lg.gain.setValueAtTime(0, t + .25); lg.gain.linearRampToValueAtTime(f * .009, t + .6);
      lfo.connect(lg).connect(o.frequency);
      fermi.push(lfo);
    }
    o.connect(v).connect(dove);
    fermi.forEach(x => { x.start(t); x.stop(fineSuono + .05); });
  };
  // gli accordi tenuti: due onde a dente di sega leggermente stonate tra loro, una a sinistra e una a destra, con un filtro che si apre piano
  const tappeto = (m, t, dur, vol, da = 800, a = 1500) => {
    [[-8, canali.sinistra], [8, canali.destra]].forEach(([cent, dove]) => {
      const o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = cent;
      fl.type = 'lowpass'; fl.Q.value = .4;
      fl.frequency.setValueAtTime(da, t); fl.frequency.exponentialRampToValueAtTime(a, t + dur);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + .35);
      v.gain.setValueAtTime(vol, t + dur - .1); v.gain.exponentialRampToValueAtTime(.0008, t + dur + .5);
      o.connect(fl).connect(v).connect(dove);
      o.start(t); o.stop(t + dur + .55);
    });
  };
  // la grancassa: un'onda che scende di colpo, appena accennata
  const cassa = (t, vol) => {
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(46, t + .12);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + .22);
    o.connect(v).connect(canali.basso); o.start(t); o.stop(t + .25);
  };
  // il riverbero: la risposta di una stanza piccola, fatta di rumore che si spegne in un secondo e mezzo
  const riverbero = () => {
    const lungo = Math.floor(ctx.sampleRate * 1.5), ir = ctx.createBuffer(2, lungo, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      let prima = 0;
      for (let i = 0; i < lungo; i++) { prima = prima * .55 + (Math.random() * 2 - 1) * .45; d[i] = prima * (1 - i / lungo) ** 3; }
    }
    const cv = ctx.createConvolver(); cv.buffer = ir;
    return cv;
  };
  // un canale per strumento: posizione tra sinistra e destra e quanta parte va nel riverbero
  const canale = (pan, mandata) => {
    const g = ctx.createGain();
    let dopo = g;
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); dopo = p; }
    dopo.connect(musica);
    const m = ctx.createGain(); m.gain.value = mandata; dopo.connect(m).connect(eco);
    return g;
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
    rumore = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate);
    const d = rumore.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    musica = ctx.createGain(); musica.gain.value = VOLUME; musica.connect(uscita);
    eco = riverbero(); const ritorno = ctx.createGain(); ritorno.gain.value = .5; eco.connect(ritorno).connect(musica);
    canali = { melodia: canale(.1, .3), contro: canale(-.45, .35), arpeggio: canale(.5, .45), sinistra: canale(-.7, .4), destra: canale(.7, .4), basso: canale(0, .08), ritmo: canale(.3, .12) };
    return true;
  };
  const passoStanza = (t, p) => {
    const b = p % 6, battuta = Math.floor(p / 6) % 16, variante = Math.floor(p / 96) % 4, nome = giro[battuta], [basso, acc] = accordi[nome];
    // il basso sul primo e sul quarto ottavo, la grancassa sul primo, il charleston leggero
    if (b === 0 || b === 3) fm(canali.basso, basso[b ? 1 : 0], t, E * 2.4, b ? .4 : .48, { indice: 1.3, fine: .3, tiene: .45, rilascio: .1 });
    if (b === 0) cassa(t, .4);
    if (b === 0 || b === 3) colpo(t, b ? .1 : .13, canali.ritmo);
    else if (variante) colpo(t, .05, canali.ritmo);
    // gli accordi tenuti: partono quando cambia l'accordo e durano finché resta lo stesso
    if (b === 0 && (battuta === 0 || giro[battuta - 1] !== nome)) {
      let quante = 1;
      while (battuta + quante < 16 && giro[battuta + quante] === nome) quante++;
      acc.forEach(m => tappeto(m, t, quante * 6 * E, .045));
    }
    const nota = passi[p % 96];
    if (nota) fm(canali.melodia, nota[0], t, nota[1] * E * .92, .42, { indice: 2.4, fine: .7, tiene: .6, vibrato: true });
    // dal secondo giro entra l'arpeggio; al secondo e al quarto anche il controcanto
    if (variante) fm(canali.arpeggio, [acc[0], acc[1], acc[2], acc[0] + 12, acc[2], acc[1]][b], t, E * 2, .17, { rapporto: 3, indice: 2.2, fine: .2, tiene: 0 });
    const contro = variante % 2 && passiContro[p % 96];
    if (contro) fm(canali.contro, contro[0], t, contro[1] * E * .9, .2, { rapporto: 2, indice: 1, fine: .5, attacco: .06, tiene: .8, rilascio: .2, vibrato: true });
  };
  const passoMistero = (t, p) => {
    const b = p % 6, acc = mistero.accordi[Math.floor(p / 6) % 4];
    if (b === 0) {
      fm(canali.basso, 45, t, E_MISTERO * 6, .45, { indice: .9, fine: .25, tiene: .7, rilascio: .4 });
      acc.forEach(m => tappeto(m, t, E_MISTERO * 6, .05, 500, 900));
    }
    if (b === 0 || b === 3) colpo(t, .08, canali.ritmo);
    const c = mistero.campane[p % 24];
    if (c) fm(canali.arpeggio, c[0], t, 1.8, .2, { rapporto: 3.5, indice: 3, fine: .2, tiene: 0 });
  };
  const programma = () => {
    const vuole = s.mistero ? 'mistero' : 'stanza';
    // cambio di brano: quello in corso sfuma, il nuovo riparte da capo e sale piano
    if (vuole !== umore) {
      umore = vuole; passo = 0;
      const ora = ctx.currentTime, g = musica.gain;
      prossima = Math.max(prossima, ora + 1);
      g.cancelScheduledValues(ora); g.setValueAtTime(g.value, ora); g.linearRampToValueAtTime(0, ora + .8);
      g.setValueAtTime(0, prossima - .05); g.linearRampToValueAtTime(VOLUME, prossima + .6);
    }
    while (prossima < ctx.currentTime + .3) {
      umore === 'mistero' ? passoMistero(prossima, passo) : passoStanza(prossima, passo);
      prossima += umore === 'mistero' ? E_MISTERO : E;
      passo++;
    }
  };
  const avviaMusica = () => {
    if (!s.musica || !aperto || !preparaAudio()) return;
    ctx.resume();
    if (orologio) return;
    passo = 0;
    umore = s.mistero ? 'mistero' : 'stanza';
    prossima = ctx.currentTime + .08;
    musica.gain.cancelScheduledValues(0); musica.gain.setValueAtTime(VOLUME, ctx.currentTime);
    orologio = setInterval(programma, 50);
    programma();
  };
  // spenta, la musica sfuma in un attimo, così gli accordi tenuti e il riverbero non restano sospesi
  const fermaMusica = () => {
    clearInterval(orologio); orologio = null;
    if (!musica) return;
    const ora = ctx.currentTime;
    musica.gain.cancelScheduledValues(ora); musica.gain.setValueAtTime(musica.gain.value, ora); musica.gain.linearRampToValueAtTime(0, ora + .25);
  };
  const effetto = note => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03;
    note.forEach(([m, quando, dur, vol = .35]) => suono(m, t + quando, dur, vol));
  };
  const blip = () => effetto([[84, 0, .08], [88, .08, .14]]);
  const fanfara = () => effetto([[69, 0, .14], [72, .14, .14], [76, .28, .14], [81, .42, .9], [73, .42, .9, .2], [76, .42, .9, .2]]);
  const giraLancette = () => effetto(Array.from({ length: 16 }, (_, i) => [76 + i, i * .09, .06, .18]));
  const schiocco = () => effetto([[96, 0, .04, .3], [91, .05, .06, .25]]);
  // il disco volante: un'onda che sale e scende, con il tremolo dei film di fantascienza
  const teremin = (ms, da = 520, a = 900) => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03, d = ms / 1000, o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), v = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(da, t); o.frequency.exponentialRampToValueAtTime(a, t + d * .6); o.frequency.exponentialRampToValueAtTime(da * 1.2, t + d);
    lfo.frequency.value = 6; lg.gain.value = 22; lfo.connect(lg).connect(o.frequency);
    v.gain.setValueAtTime(.0008, t); v.gain.exponentialRampToValueAtTime(.4, t + .25); v.gain.setValueAtTime(.4, t + Math.max(.3, d - .3)); v.gain.exponentialRampToValueAtTime(.0008, t + d);
    o.connect(v).connect(uscita); o.start(t); lfo.start(t); o.stop(t + d + .05); lfo.stop(t + d + .05);
  };
  const abbaia = () => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03;
    [0, .26].forEach(q => { suono(62, t + q, .05, .35, 'square'); suono(57, t + q + .04, .1, .3, 'square'); });
  };
  const tonfo = () => {
    if (!preparaAudio()) return;
    ctx.resume();
    suono(38, ctx.currentTime + .03, .2, .6, 'triangle'); colpo(ctx.currentTime + .03, .2);
  };
  // I rumori della stanza. versi: note brevi con un timbro scelto; soffio: rumore filtrato che parte dopo quando secondi.
  const versi = (note, tipo) => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03;
    note.forEach(([m, quando, dur, vol]) => suono(m, t + quando, dur, vol, tipo));
  };
  const soffio = (quando, dur, vol, f0, f1 = f0, tipo = 'bandpass', q = 1.2) => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03 + quando, n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
    n.buffer = rumore; n.loop = true;
    fl.type = tipo; fl.Q.value = q;
    fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    v.gain.setValueAtTime(.0008, t); v.gain.exponentialRampToValueAtTime(vol, t + Math.min(.02, dur / 4)); v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    n.connect(fl).connect(v).connect(uscita);
    n.start(t); n.stop(t + dur + .02);
  };
  // un'onda che scivola da una frequenza all'altra
  const glissato = (da, a, dur, vol, tipo = 'triangle') => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03, o = ctx.createOscillator(), v = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(da, t); o.frequency.exponentialRampToValueAtTime(a, t + dur);
    v.gain.setValueAtTime(.0008, t); v.gain.exponentialRampToValueAtTime(vol, t + dur * .3); v.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(v).connect(uscita); o.start(t); o.stop(t + dur + .02);
  };
  // la tastiera meccanica: un colpo secco ogni 60-130 millisecondi
  const tasti = ms => { for (let q = 0; q < ms / 1000; q += .06 + Math.random() * .07) soffio(q, .025, .5, 2600 + Math.random() * 1800, undefined, 'highpass', .7); };
  // il «ding» delle finestre di errore
  const erroreSuono = () => effetto([[81, 0, .1, .22], [76, .09, .4, .22]]);
  const pagina = () => soffio(0, .22, .3, 1600, 4200, 'bandpass', .6);
  const sbadiglio = () => glissato(330, 190, .9, .25);
  const sorso = () => { soffio(.05, .16, .4, 1000, 520); soffio(.4, .2, .4, 950, 460); };
  const gorgoglio = () => { for (let i = 0; i < 11; i++) soffio(i * .085, .1, .28, 420 + Math.random() * 380, 300, 'bandpass', 5); };
  const tintinnio = () => versi([[96, 0, .05, .12], [100, .03, .12, .08]], 'sine');
  const clic = () => { soffio(0, .03, .5, 2500, 2500, 'highpass'); versi([[64, 0, .03, .12]], 'square'); };
  const wuf = () => versi([[52, 0, .05, .12], [47, .05, .09, .1]], 'square');
  const codaSuono = () => versi([[36, 0, .07, .35], [36, .3, .07, .3], [36, .6, .07, .25], [36, .9, .07, .2]], 'triangle');
  const rimbalzo = (vol = 1) => versi([[57, 0, .05, .35 * vol]], 'triangle');
  const annusa = () => { soffio(0, .06, .3, 2600); soffio(.13, .06, .3, 2600); soffio(.28, .08, .25, 2300); };
  const ringhio = () => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03, o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), v = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = 72; fl.type = 'lowpass'; fl.frequency.value = 380;
    lfo.frequency.value = 23; lg.gain.value = .1; lfo.connect(lg).connect(v.gain);
    v.gain.setValueAtTime(.0008, t); v.gain.exponentialRampToValueAtTime(.2, t + .15); v.gain.setValueAtTime(.2, t + .8); v.gain.exponentialRampToValueAtTime(.0008, t + 1.1);
    o.connect(fl).connect(v).connect(uscita); o.start(t); lfo.start(t); o.stop(t + 1.15); lfo.stop(t + 1.15);
  };
  // il modem a 56k: compone il numero, la risposta, poi il fischio e il fruscio della negoziazione
  const modemSuono = () => {
    if (!preparaAudio()) return;
    ctx.resume();
    const t = ctx.currentTime + .03;
    const tono = (f, q, d, vol, tipo = 'sine') => {
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = tipo; o.frequency.value = f;
      v.gain.setValueAtTime(vol, t + q); v.gain.setValueAtTime(0, t + q + d);
      o.connect(v).connect(uscita); o.start(t + q); o.stop(t + q + d + .01);
    };
    [[697, 1209], [770, 1336], [852, 1477], [697, 1336], [941, 1336], [770, 1209]].forEach(([a, b], i) => { tono(a, i * .13, .09, .1); tono(b, i * .13, .09, .1); });
    tono(2100, .95, .45, .07);
    for (let i = 0; i < 10; i++) tono(i % 2 ? 1200 : 2400, 1.45 + i * .05, .05, .04, 'square');
    soffio(1.95, .7, .25, 3200, 1400, 'bandpass', .5);
  };

  /* ---------- logica ---------- */
  const oggetti = {
    libro: { r: [42, 66, 12, 16], x: STA.libro, c: () => !s.libro },
    moka: { r: [161, 86, 11, 13], x: STA.moka },
    tazza: { r: [172, 88, 11, 11], x: STA.tazza, c: () => !s.tazza },
    orologio: { r: [158, 36, 12, 12], x: 164 },
    giornale: { r: [260, 124, 20, 12], x: STA.giornale, c: () => !s.giornale },
    modem: { r: [120, 91, 12, 8], x: 126 },
    monitor: { r: [130, 74, 28, 24], x: STA.monitor },
    poster: { r: [74, 24, 56, 38], x: 102 },
    film: { r: [24, 19, 34, 43], x: 41 },
    antenna: { r: [33, 121, 9, 5], x: 70, c: () => s.antenna },
    cane: { r: [38, 113, 26, 14], x: 78 },
    radio: { r: [8, 92, 28, 18], x: 34 },
    finestra: { r: [206, 28, 90, 56], x: 251 }
  };
  const ordineStanza = ['finestra', 'film', 'poster', 'orologio', 'libro', 'monitor', 'modem', 'moka', 'tazza', 'giornale', 'cane', 'antenna', 'radio'];
  const daUsareCon = ['giornale', 'tazza'];
  let s, verbo = null, pendente = null, turno = 0, bloccato = false, aperto = false, inViaggio = false, rafId = null, timerBattuta = null, apritore = null, origine = null;
  const nuovoStato = () => ({ x: 110, meta: null, arrivo: null, libro: false, letto: false, tazza: false, versato: false, giornale: false, caffe: false, lettura: 0, schermo: 'vecchio', vinto: false, ufo: null, prossimoUfo: performance.now() + 25000, prossimoSogno: performance.now() + 15000, musica: s ? s.musica : true, parlaFino: 0, filmDetto: false,
    alienoFatto: false, antenna: false, alieno: null, duck: null, vicino: null, raggio: null, presa: false, carica: false, su: 0, lancette: 0, rapito: null,
    posa: null, azione: null, duckFa: null, palla: null, mokaPosa: null, tazzaGiu: false, tazzaFuma: false, modemFino: 0, mistero: false });
  s = nuovoStato();

  const nome = id => id === 'tazza' && s.tazza ? T.nomi[s.caffe ? 'tazzaVuota' : s.versato ? 'tazzaPiena' : 'tazza'] : T.nomi[id];
  const inTasca = id => ['libro', 'tazza', 'giornale'].includes(id) && s[id];
  const pausa = ms => new Promise(ok => setTimeout(ok, ms));
  const aCaso = a => a[Math.floor(Math.random() * a.length)];

  const stretto = matchMedia('(max-width: 640px)');
  // chi: chi parla, se non è il personaggio, con la sua posizione, il colore della battuta e il nome per chi usa un lettore di schermo.
  const dice = (testo, minimo = 2400, chi = null) => {
    clearTimeout(timerBattuta);
    const dura = Math.max(minimo, testo.length * 55);
    battuta.textContent = testo;
    battuta.style.color = chi?.colore || '';
    const margine = stretto.matches ? 42 : 31, x = chi ? chi.x : s.x, testa = chi ? chi.testa : PIEDI - 64 - s.su - (s.carica ? 6 : 0);
    battuta.style.left = Math.min(100 - margine, Math.max(margine, x / W * 100)) + '%';
    battuta.style.bottom = ((H - testa) / H * 100).toFixed(1) + '%';
    voce.textContent = chi ? chi.nome + ': ' + testo : testo;
    if (chi) { if (chi.ref) chi.ref.parlaFino = Date.now() + Math.min(dura, testo.length * 45); }
    else s.parlaFino = Date.now() + Math.min(dura, testo.length * 45);
    timerBattuta = setTimeout(() => { battuta.textContent = ''; }, dura);
    return pausa(Math.min(dura, 2800));
  };

  const cammina = meta => new Promise(ok => {
    s.arrivo?.();
    meta = Math.min(310, Math.max(10, meta));
    s.posa = null; s.azione = null;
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
    const conQualcosa = v === 'usa' && dove === 'tasca' && daUsareCon.includes(id) && !(id === 'tazza' && s.versato) && !usato;
    // Sollevato dal raggio, il personaggio non cammina: può solo svegliare Duck.
    if (s.rapito && !conQualcosa) {
      if (id !== 'cane') return dice(dove === 'tasca' ? T.alieno.ora : T.alieno.lassu);
      if (!usato && v === 'guarda') return dice(T.alieno.dorme);
      if (!usato && v === 'prendi') return dice(T.alieno.lassu);
      return s.rapito(usato === 'giornale' ? 'giornale' : usato || v === 'parla' ? 'chiama' : 'pallina');
    }
    if (dove === 'stanza' && !s.rapito) { await cammina(oggetti[id].x); if (tok !== turno) return; }
    if (usato) return usaCon(usato, id);
    if (conQualcosa) {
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
    reazione(v, id);
    if (v === 'prendi') {
      if (dove === 'tasca') return dice(T.base.gia);
      if (oggetti[id].c && id !== 'antenna') { allunga(id, () => { s[id] = true; blip(); aggiorna(); }); return dice(o.prendi); }
    }
    if (v === 'guarda') {
      if (id === 'libro' && dove === 'tasca') return dice(s.letto ? o.tasca : o.sfoglia);
      if (id === 'tazza' && dove === 'tasca') return dice(s.caffe ? o.bevuta : s.versato ? o.piena : o.guarda);
      if (id === 'giornale' && dove === 'tasca') return dice(o.leggi[s.lettura++ % o.leggi.length]);
      if (id === 'monitor' && s.vinto) return dice(o.valido);
      if (id === 'finestra' && posizioneUfo(performance.now())) return dice(o.ufo);
      if (id === 'moka' && s.versato) return dice(T.o.moka.vuota);
      if (id === 'cane' && s.antenna) return dice(o.dopo);
      if (id === 'orologio') {
        if (s.alienoFatto) return dice(o.dopo);
        const ora = new Date().getHours();
        if (ora === 3 || ora === 15 || provaAlieno) return invasione();
      }
    }
    if (v === 'usa') {
      if (id === 'tazza' && dove === 'tasca') {
        if (s.caffe) return dice(o.finita);
        s.caffe = true; aggiorna(); bevi(); return dice(o.bevi);
      }
      if (id === 'moka') return versa();
      // Usare il libro vuol dire leggerlo; usare il monitor, rimettersi al lavoro.
      if (id === 'libro' && dove === 'tasca') {
        if (s.letto) return dice(o.letto);
        if (!s.caffe) { leggi(false); return dice(o.sonno); }
        s.letto = true; leggi(true); return dice(o.leggi);
      }
      if (id === 'monitor') {
        if (s.vinto) return dice(o.dopo);
        if (s.letto) return vinci();
        const mio = s;
        scrivi(1100).then(() => { if (s === mio && !s.vinto) { s.schermo = 'errori'; erroreSuono(); } });
        return dice(s.caffe ? (s.libro ? o.nonLetto : o.sveglio) : (s.libro ? o.caffeManca : o.usa));
      }
      if (id === 'radio') {
        s.dir = -1;
        sequenza([{ posa: lato(POSE.stereo), ms: 320 }]);
        clic(); duckFa('orecchio', 800);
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
    s.versato = true; aggiorna();
    // la tazza torna sulla scrivania, la moka si gira e versa, poi la tazza piena torna in tasca
    s.dir = 1;
    const [ferma, su, giu] = POSE.moka.map(c => lato(c));
    const inMano = m => ({ img: m.img, x: m.cx - 7, y: m.cy - 7, w: 14, h: 14 });
    sequenza([
      { posa: ferma, ms: 260, fai: () => { s.tazzaGiu = true; s.mokaPosa = { img: moka, x: 163, y: 88, w: 8, h: 10 }; tintinnio(); } },
      { posa: su, ms: 240, fai: () => { s.mokaPosa = inMano(MOKA_SU); } },
      { posa: giu, ms: 1000, fai: () => { s.mokaPosa = { ...inMano(MOKA_VERSA), getto: sullaMoka(MOKA_VERSA.cx, MOKA_VERSA.cy, MOKA_VERSA.a, BECCO) }; s.tazzaFuma = true; gorgoglio(); } },
      { posa: su, ms: 240, fai: () => { s.mokaPosa = inMano(MOKA_SU); } },
      { posa: ferma, ms: 200, fai: () => { s.mokaPosa = { img: moka, x: 163, y: 88, w: 8, h: 10 }; } },
      { fai: () => { s.mokaPosa = null; s.tazzaGiu = false; s.tazzaFuma = false; blip(); } }
    ]);
    return dice(o.versa);
  };

  /* ---------- le azioni del personaggio e le reazioni di Duck ---------- */
  // Una sequenza di pose: ognuna resta ms millisecondi e può cambiare qualcosa nella stanza (fai). Se il personaggio
  // si rimette in cammino, o con il movimento ridotto, le pose si saltano e restano solo i cambiamenti.
  const sequenza = async passi => {
    const mio = s, io = {};
    s.azione = io;
    for (const p of passi) {
      if (s !== mio) return;
      p.fai?.();
      if (ridotto.matches || s.azione !== io) continue;
      s.posa = p.posa || null;
      if (p.ms) await pausa(p.ms);
    }
    if (s === mio && s.azione === io) { s.posa = null; s.azione = null; }
  };
  const lato = (c, extra) => ({ img: c[s.dir < 0 ? 1 : 0], largo: 48, ...extra });
  const fronte = (img, sopra, su = 0) => ({ img, largo: 16, sopra, su });
  // Allunga il braccio verso il libro sulla mensola, la tazza sulla scrivania o il giornale per terra: l'oggetto sparisce al tocco.
  const allunga = (id, fatto) => {
    s.dir = 1;
    const [mezzo, pieno] = POSE[id];
    // per il libro sulla mensola si alza sulle punte
    return sequenza([{ posa: lato(mezzo), ms: 170 }, { posa: lato(pieno, { su: id === 'libro' ? 1.5 : 0 }), ms: 300, fai: fatto }, { posa: lato(mezzo), ms: 170 }]);
  };
  const tazzaIn = (dx, dy) => (ox, oy) => g.drawImage(tazzina, ox + dx, oy + dy, 5, 4.5);
  const bevi = () => {
    const [porta, sorsa] = POSE.bere;
    return sequenza([
      { posa: fronte(porta, tazzaIn(9.3, 15.3)), ms: 240 },
      { posa: fronte(sorsa, tazzaIn(6.6, 7.8)), ms: 1000, fai: sorso },
      { posa: fronte(porta, tazzaIn(9.3, 15.3)), ms: 240 }
    ]);
  };
  // Legge il libro di Zeldman: gira le pagine; senza caffè gli si chiudono gli occhi e ciondola la testa.
  const leggi = sveglio => {
    const [aperti, chiusi, giu] = POSE.libroAperto, libro = fase => (ox, oy) => g.drawImage(libroDietro[fase], ox + 3.5, oy + 19.5, 9, 6);
    const gira = [{ posa: fronte(aperti, libro(1)), ms: 160 }, { posa: fronte(aperti, libro(2)), ms: 160 }];
    return sequenza(sveglio
      ? [{ posa: fronte(aperti, libro(0)), ms: 450, fai: pagina }, ...gira, { posa: fronte(aperti, libro(0)), ms: 450, fai: pagina }, ...gira, { posa: fronte(aperti, libro(0)), ms: 450 }]
      : [{ posa: fronte(aperti, libro(0)), ms: 500, fai: pagina }, { posa: fronte(chiusi, libro(0)), ms: 400, fai: sbadiglio },
        { posa: fronte(giu, libro(0)), ms: 600 }, { posa: fronte(chiusi, libro(0)), ms: 250 }, { posa: fronte(aperti, libro(0)), ms: 400 }]);
  };
  // Scrive al computer, girato verso la tastiera.
  const scrivi = ms => {
    s.dir = 1;
    tasti(ms);
    return sequenza(Array.from({ length: Math.round(ms / 110) }, (_, i) => ({ posa: lato(POSE.tasti[i % 2]), ms: 110 })));
  };
  // Il sito è valido: braccia in alto e due saltelli.
  const esulta = () => sequenza([0, 3, 1, 0, 3, 1, 0].map((su, i) => ({ posa: fronte(POSE.esulta, null, su), ms: i === 6 ? 600 : su === 3 ? 170 : 110 })));
  // Lancia la pallina a Duck, che apre un occhio e torna a dormire.
  const lancia = async () => {
    const mio = s;
    s.dir = -1;
    const x0 = s.x - 9, y0 = PIEDI - 46;
    sequenza([{ posa: lato(POSE.lancia), ms: 280 }]);
    s.palla = { x: x0, y: y0 };
    await anima(520, k => { if (s === mio) { s.palla.x = x0 + (66 - x0) * k; s.palla.y = y0 + (127 - y0) * k - Math.sin(k * Math.PI) * 8; } });
    if (s !== mio) return;
    rimbalzo();
    await anima(260, k => { if (s === mio) { s.palla.x = 66 - k; s.palla.y = 127 - Math.sin(k * Math.PI) * 2.5; } });
    if (s !== mio) return;
    rimbalzo(.4);
    duckFa('occhio', 1300);
  };
  // Duck reagisce senza svegliarsi: sogno, coda, orecchio, occhio, naso, ringhio.
  const duckFa = (tipo, ms) => { if (!s.duck) s.duckFa = { tipo, t0: performance.now(), ms }; };
  const sogna = () => { duckFa('sogno', 1600); if (Math.random() < .5) setTimeout(wuf, 500); };
  const reazione = (v, id) => {
    if (id === 'cane' && v === 'guarda') sogna();
    else if (id === 'cane' && v === 'parla') { duckFa('coda', 1600); codaSuono(); }
    else if (id === 'cane' && v === 'usa') lancia();
    else if (id === 'antenna' && v === 'prendi') { duckFa('ringhio', 1300); ringhio(); }
    else if (id === 'giornale' && v === 'parla') duckFa('orecchio', 1700);
    else if (id === 'modem' && v === 'usa') { modemSuono(); s.modemFino = performance.now() + 2600; }
  };

  /* ---------- alle tre: l'alieno ---------- */
  // In locale, con ?alieno nell'indirizzo, l'orologio fa partire la scena a qualsiasi ora: serve a provarla.
  const provaAlieno = /^(localhost|127\.0\.0\.1|\[::1\]|.*\.local|.*\.test|)$/.test(location.hostname) && new URLSearchParams(location.search).has('alieno');
  // Un movimento di ms millisecondi; con il movimento ridotto si salta subito alla fine.
  const anima = (ms, passo) => new Promise(ok => {
    if (ridotto.matches) { passo(1); return ok(); }
    const t0 = performance.now();
    const giro = t => { const k = Math.min(1, (t - t0) / ms); passo(k); k < 1 ? requestAnimationFrame(giro) : ok(); };
    requestAnimationFrame(giro);
  });
  const lentamente = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  const recita = (testo, chi) => { dice(testo, 2400, chi); return pausa(Math.max(1900, testo.length * 52)); };
  const voceAlieno = () => ({ x: s.alieno.x, testa: s.alieno.y - 40, colore: '#a8ff8a', nome: T.alieno.chi, ref: s.alieno });
  const voceDuck = () => ({ x: s.duck.x, testa: s.duck.y - 18, colore: '#ffffff', nome: 'Duck' });

  const invasione = async () => {
    const mio = s, A = T.alieno, ancora = () => s === mio && aperto;
    bloccato = true;
    scegliVerbo(null);
    window.contaEvento?.('easter-egg-alieno');
    s.alienoFatto = true;
    s.mistero = true;
    s.ufo = null;
    s.lancette = performance.now();
    giraLancette();
    await recita(A.tre); if (!ancora()) return;
    // il disco volante scende davanti alla finestra
    s.vicino = { x: 280, y: 18 };
    teremin(2400);
    await anima(1800, k => { const e = lentamente(k); s.vicino.x = 280 - 10 * e; s.vicino.y = 18 + 32 * e; }); if (!ancora()) return;
    // il personaggio arretra a sinistra della scrivania, per lasciare spazio
    const arretra = cammina(112);
    await recita(A.arriva); if (!ancora()) return;
    await arretra; if (!ancora()) return;
    // il raggio traente porta giù l'alieno, che scende lungo il cono fino al pavimento
    s.raggio = { forza: 0 };
    teremin(2600, 300, 420);
    await anima(400, k => { s.raggio.forza = k; }); if (!ancora()) return;
    const cima = s.vicino.y + 4, lungoRaggio = y => s.vicino.x + (232 - s.vicino.x) * (y - cima) / (PIEDI - cima);
    s.alieno = { x: lungoRaggio(72), y: 72, antenna: true, mira: false, parlaFino: 0, alfa: 0 };
    await anima(1800, k => { const e = lentamente(k); s.alieno.y = 72 + (PIEDI - 72) * e; s.alieno.x = lungoRaggio(s.alieno.y); s.alieno.alfa = Math.min(1, k * 3); }); if (!ancora()) return;
    await anima(400, k => { s.raggio.forza = 1 - k; }); if (!ancora()) return;
    s.raggio = null;
    await recita(A.klaatu, voceAlieno()); if (!ancora()) return;
    await recita(A.sonoIo); if (!ancora()) return;
    await recita(A.poster, voceAlieno()); if (!ancora()) return;
    await recita(A.sito); if (!ancora()) return;
    await anima(1200, k => { s.alieno.x = 232 - 36 * lentamente(k); }); if (!ancora()) return;
    s.alieno.mira = true;
    await recita(A.esemplare, voceAlieno()); if (!ancora()) return;
    // la pistola a raggi solleva il personaggio
    s.presa = true;
    teremin(2400, 700, 1100);
    anima(2200, k => { if (s === mio) s.su = 16 * lentamente(k); });
    await recita(A.giu); if (!ancora()) return;
    s.carica = true;
    await recita(A.lento, voceAlieno()); if (!ancora()) return;
    await recita(A.modem); if (!ancora()) return;
    // tocca a chi gioca: svegliare Duck. Se non succede niente, Duck si sveglia da solo.
    dice(A.aiuto);
    bloccato = false;
    const come = await new Promise(ok => { s.rapito = ok; setTimeout(() => ok('solo'), 12000); });
    if (!ancora()) return;
    s.rapito = null;
    bloccato = true;
    scegliVerbo(null);
    // Duck si alza, abbaia, corre sotto il personaggio e salta
    const sveglia = () => { s.duck = { x: 52, y: 127, dir: 1, posa: 'fermo', abbaia: false, bocca: false, alto: 0 }; };
    if (come !== 'solo') sveglia();
    await recita(A[come]); if (!ancora()) return;
    if (!s.duck) sveglia();
    s.duck.abbaia = true;
    abbaia();
    dice(A.bau, 1800, voceDuck());
    await pausa(1100); if (!ancora()) return;
    s.duck.abbaia = false;
    s.duck.posa = 'corsa';
    // giù dal tappeto, poi a terra fino all'alieno, sotto i piedi del personaggio sollevato
    const ax = s.alieno.x, x1 = ax - 20, y1 = PIEDI - 1;
    await anima(450, k => { s.duck.x = 52 + 32 * k; s.duck.y = 127 + (y1 - 127) * k; }); if (!ancora()) return;
    await anima(1100, k => { s.duck.x = 84 + (x1 - 84) * k; }); if (!ancora()) return;
    // il salto: in cima la bocca arriva all'antenna, poi Duck ricade all'indietro con il trofeo
    s.duck.posa = 'salto';
    await anima(400, k => { s.duck.x = x1 + 12.5 * k; s.duck.alto = 24.5 * Math.sin(k * Math.PI / 2); }); if (!ancora()) return;
    s.alieno.antenna = false; s.duck.bocca = true;
    schiocco();
    s.presa = false; s.carica = false;
    anima(340, k => { if (s === mio) s.su = 16 * (1 - k * k); }).then(() => { if (s === mio) tonfo(); });
    await anima(400, k => { s.duck.x = x1 + 12.5 - 14.5 * k; s.duck.alto = 24.5 * Math.cos(k * Math.PI / 2); }); if (!ancora()) return;
    s.duck.alto = 0; s.duck.posa = 'fermo';
    s.alieno.mira = false;
    await recita(A.ahia, voceAlieno()); if (!ancora()) return;
    // Duck torna sul tappeto con il trofeo e si rimette subito a dormire; intanto l'alieno torna nel raggio e risale
    s.duck.dir = -1; s.duck.posa = 'corsa';
    const xd = s.duck.x, torna = anima(1700, k => {
      if (s !== mio) return;
      s.duck.x = xd - (xd - 52) * k;
      s.duck.y = s.duck.x > 84 ? y1 : y1 + (127 - y1) * (84 - s.duck.x) / 32;
    }).then(() => {
      if (s !== mio) return;
      s.duck = null; s.antenna = true;
      aggiorna();
    });
    await recita(A.persa, voceAlieno()); if (!ancora()) return;
    s.raggio = { forza: 0 };
    teremin(2400, 420, 300);
    await anima(300, k => { s.raggio.forza = k; }); if (!ancora()) return;
    const xa = s.alieno.x;
    await anima(700, k => { s.alieno.x = xa + (232 - xa) * lentamente(k); }); if (!ancora()) return;
    await anima(1400, k => { const e = lentamente(k); s.alieno.y = PIEDI - (PIEDI - 72) * e; s.alieno.x = lungoRaggio(s.alieno.y); s.alieno.alfa = Math.min(1, (1 - k) * 3); }); if (!ancora()) return;
    s.alieno = null;
    await anima(300, k => { s.raggio.forza = 1 - k; }); if (!ancora()) return;
    s.raggio = null;
    await torna; if (!ancora()) return;
    teremin(1200, 600, 1400);
    const xv = s.vicino.x, yv = s.vicino.y;
    await anima(1200, k => { s.vicino.x = xv + 20 * k * k; s.vicino.y = yv - 40 * k * k; }); if (!ancora()) return;
    s.vicino = null;
    s.mistero = false;
    s.prossimoUfo = performance.now() + 45000;
    await recita(A.fine); if (!ancora()) return;
    bloccato = false;
  };

  const usaCon = async (oggetto, bersaglio) => {
    if (oggetto === 'tazza' && bersaglio === 'moka') return versa();
    if (oggetto === 'tazza' && bersaglio === 'cane') { duckFa('naso', 1400); annusa(); }
    const speciale = T.o[bersaglio]?.[oggetto];
    if (speciale && oggetto !== bersaglio) return dice(speciale);
    return dice(T.base.con);
  };

  const vinci = async () => {
    bloccato = true;
    scrivi(2400);
    await dice(T.o.monitor.vinci1);
    s.schermo = 'valido';
    s.vinto = true;
    s.ufo = { t0: performance.now(), tipo: 'via' };
    fanfara();
    esulta();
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
    if (y > 100) { if (s.rapito) return dice(T.alieno.lassu); ++turno; scegliVerbo(null); cammina(x); }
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
    if (!ridotto.matches && !s.duck && !bloccato && t > s.prossimoSogno) { sogna(); s.prossimoSogno = t + 15000 + Math.random() * 5000; }
    if (!ridotto.matches && !s.vinto && !s.vicino && t > s.prossimoUfo) { s.ufo = { t0: t, tipo: 'passa' }; s.prossimoUfo = t + 45000 + Math.random() * 30000; }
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

  const benvenuto = () => setTimeout(() => { if (aperto) dice(T.inizio, 15000); }, 500);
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

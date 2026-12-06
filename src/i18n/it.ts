import type { Dict } from "./de";

export const it: Dict = {
  money: {
    monthly: "34,99\u00A0€",
    monthlyYear: "29,99\u00A0€",
    totalYear: "359,88\u00A0€",
    totalFlex: "104,97\u00A0€",
    lernplan: "49\u00A0€",
    lost: "da 10.000 a 20.000\u00A0€",
  },

  meta: {
    titleDefault: "medIQ lab: metodo e community per studenti di medicina",
    titleTemplate: "%s · medIQ lab",
    description:
      "Community di studio per studenti di medicina in Germania e nell'UE: workshop su strategie di studio e resilienza, eventi live settimanali e schemi.",
    ogTitle: "medIQ lab: community di studio per medicina",
    ogDescription:
      "Metodo e community per studenti di medicina in Germania e all'estero: workshop, serie video, schemi ed eventi live ogni settimana su Skool.",
  },

  common: {
    join: "Assicurati il posto",
    toHome: "Vai alla home",
    menuOpen: "Apri il menu",
    menuClose: "Chiudi il menu",
    mainNav: "Navigazione principale",
    skip: "Vai al contenuto",
    language: "Lingua",
    spots: "Solo {spots} posti rimasti",
    infoCall: "Colloquio conoscitivo gratuito",
    toApp: "Vai all'app IA",
  },

  nav: {
    methode: "Metodo",
    programm: "Programma",
    team: "Team",
    ueber: "Chi siamo",
    faq: "FAQ",
    kontakt: "Contatti",
    shop: "Shop",
    app: "App IA",
  },

  mobileBar: { programm: "Programma" },

  footer: {
    tagline: "master your exams. become a physician.",
    blurb: "L'ecosistema di apprendimento per studenti di medicina. Studiare meglio, superare gli esami con sicurezza ed evitare deviazioni costose.",
    pages: "Pagine",
    start: "Inizia",
    joinCommunity: "Entra nella community →",
    programmPreise: "Programma & prezzi",
    legal: "Informazioni legali",
    impressum: "Note legali",
    datenschutz: "Privacy",
    cancel: "Disdici i contratti qui",
    withdraw: "Recedi dal contratto",
    agb: "Condizioni generali",
    widerrufsbelehrung: "Diritto di recesso",
    rights: "© 2026 medIQ lab. Tutti i diritti riservati.",
    disclaimer: "medIQ lab non sostituisce la didattica ufficiale dell'università. I risultati variano da persona a persona.",
  },

  hero: {
    eyebrow: "Faith & Hannah · fondatrici di medIQ lab",
    title: "Il sistema di studio per medicina\n*che avremmo voluto avere noi.*",
    lead: "Siamo Faith e Hannah e studiamo medicina anche noi, al 4° anno. Con medIQ lab ottieni quello che a noi mancava all'inizio: un metodo di studio, una strategia d'esame, la nostra app IA e una community che ti sostiene. Che tu studi in Germania o in un altro Paese dell'UE.",
    note: "Colloquio conoscitivo gratuito · community da {monthlyYear} al mese",
    imgAlt: "Faith (a sinistra) e Hannah (a destra), le fondatrici di medIQ lab, in camice con lo stetoscopio",
    videoCta: "Conoscici nel video",
  },

  homeFounders: {
    eyebrow: "Il volto di medIQ lab",
    title: "Ciao, siamo *Faith e Hannah.*",
    lead: "Due studentesse di medicina con una missione: rendere il percorso di medicina più strutturato, più efficace e un po' meno stressante. Nel video (in inglese) ti raccontiamo in meno di un minuto perché abbiamo fondato medIQ lab.",
    quotes: [
      { name: "Faith", text: "Chi trova presto la strategia di studio giusta viene bocciato meno spesso e si risparmia tempo, denaro e stress." },
      { name: "Hannah", text: "Voglio darti esattamente gli strumenti che avrei voluto avere all'inizio dei miei studi." },
    ],
    cta: "Di più su di noi",
  },

  journey: {
    eyebrow: "Come ti accompagniamo",
    title: "In tre passi *verso il tuo sistema di studio.*",
    subtitle:
      "Prima guardiamo insieme a che punto sei. Poi studi con noi e con la community. E se vuoi, restiamo al tuo fianco ogni mese.",
    step: "Fase",
    optional: "Su richiesta",
    steps: [
      {
        title: "Analisi della situazione",
        body: "Nel colloquio conoscitivo gratuito vediamo a che punto sei: semestre, esami in arrivo e come hai studiato finora. Se vuoi, partendo da qui creiamo il tuo piano di studio personale.",
        meta: "Colloquio gratuito · piano di studio {lernplan}",
        cta: "Prenota il colloquio",
      },
      {
        title: "Workshop & eventi live",
        body: "Nella community metti in pratica il tuo piano: workshop su strategie di studio e resilienza, Study Together, quiz dal vivo e conferenze di medici ospiti. Dal vivo ogni settimana.",
        meta: "da {monthlyYear} al mese",
        cta: "Vai alla community",
      },
      {
        title: "Check-up mensili",
        body: "Una volta al mese guardiamo insieme il tuo piano: cosa funziona, dove ti blocchi, qual è il prossimo passo? Così il tuo sistema di studio resta aggiornato, anche quando inizia un nuovo semestre.",
        meta: "Opzionale, chiedicelo durante il colloquio conoscitivo",
        cta: "Chiedilo nel colloquio",
      },
    ],
    lernplanCta: "Prenota il piano di studio",
  },

  appShowcase: {
    eyebrow: "La nostra app di studio con IA",
    title: "La tua materia come un percorso. *Prof. MedIQ ti spiega quando ti blocchi.*",
    subtitle:
      "La nostra app ti guida livello dopo livello attraverso ogni materia fino all'esame finale. Quello che sbagli finisce nell'arena degli errori (Error Arena), finché non ti resta in testa. In tedesco e in inglese.",
    tabsLabel: "Funzioni dell'app",
    tabs: [
      {
        label: "Percorso",
        title: "Ogni materia come una mappa del mondo",
        body: "Livello dopo livello fino all'esame finale. Prof. MedIQ ti mostra a che punto sei e cosa viene dopo.",
        alt: "App medIQ lab: mappa del mondo di una materia con lezione ed esame finale",
      },
      {
        label: "Spiegazioni IA",
        title: "Spiegato come serve a te",
        body: "Dopo ogni domanda puoi rileggere il materiale, fare altre domande o farti spiegare il contenuto con un'immagine, uno schema, un confronto, un trucco mnemonico o una storiella da ricordare.",
        alt: "App medIQ lab: domanda con risposta corretta e aiuti IA come trucco mnemonico e storiella da ricordare",
      },
      {
        label: "Arena errori",
        title: "Colmare le lacune in modo mirato",
        body: "Le domande sbagliate si raccolgono nell'arena degli errori. Solo quando le hai sconfitte tutte si sblocca l'esame finale.",
        alt: "App medIQ lab: arena degli errori, tutti gli errori sconfitti, esame finale sbloccato",
      },
      {
        label: "Progressi",
        title: "I tuoi progressi a colpo d'occhio",
        body: "Tempo di studio della settimana, serie di giorni consecutivi e percentuale di successo, più tutte le materie attive. In lega e nei duelli ti misuri con gli altri.",
        alt: "App medIQ lab: statistiche con tempo di studio, serie di giorni, percentuale di successo e materie attive",
      },
    ],
    features: ["Tedesco & inglese", "Scelta multipla & risposta aperta", "Lega & duelli"],
    cta: "Vai all'app IA",
  },

  communityShowcase: {
    eyebrow: "Uno sguardo alla community",
    title: "Ecco com'è *dentro la community.*",
    subtitle:
      "Corsi, schemi e un calendario pieno di workshop, Study Together e quiz dal vivo. Tutto in un unico posto, su Skool.",
    courses: {
      title: "Aula",
      body: "Un corso per iniziare, il planner del semestre e schemi di anatomia (in tedesco e in inglese) e di biochimica.",
      alt: "Aula Skool della community medIQ lab con corsi come planner del semestre, schemi di anatomia e schemi di biochimica",
    },
    calendar: {
      title: "Calendario",
      body: "Workshop come Stress & resilienza o SOS Anatomia, Study Together regolari e quiz dal vivo, per esempio sull'ECG.",
      alt1: "Calendario della community medIQ lab: workshop stress e resilienza, Study Together, workshop di anatomia",
      alt2: "Calendario della community medIQ lab: quiz dal vivo sull'ECG, Study Together, workshop per studiare durante le feste",
    },
    caption: "Screenshot della community medIQ lab su Skool, aggiornati a novembre 2026.",
    cta: "Entra nella community",
  },

  shopTeaser: {
    eyebrow: "Novità nello shop · da dicembre",
    title: "Anatomy *Survival Guide.*",
    body: "Il nostro primo prodotto digitale, in tedesco e in inglese. Lasciaci la tua e-mail e ti avvisiamo appena è disponibile.",
    cta: "Vai allo shop",
  },

  problemTeaser: {
    eyebrow: "Il problema",
    title: "Non è perché *studi troppo poco.*",
    lead: "La maggior parte non fallisce per mancanza di impegno, ma per mancanza di un sistema. Tre sintomi che quasi ogni studente di medicina conosce.",
    symptom: "Sintomo",
    figure: "Fig.",
    pains: [
      {
        title: "Sommerso dalla quantità di materia",
        body: "Migliaia di pagine, centinaia di lezioni, e nessuno ti mostra cosa viene davvero chiesto all'esame.",
        caption: "Schema: la materia di un semestre e la parte che conta all'esame.",
      },
      {
        title: "Leggere, evidenziare, dimenticare",
        body: "Quello che ti limiti a leggere ed evidenziare dopo pochi giorni è in gran parte sparito. L'impegno senza sistema svanisce.",
        caption: "Schema basato sulla curva dell'oblio di Hermann Ebbinghaus (1885).",
      },
      {
        title: "Un tentativo fallito crea un effetto a catena",
        body: "Prima l'esame di recupero, poi più pressione e, nel peggiore dei casi, un anno di ripetizione. In un'università privata o all'estero può costare facilmente {lost}.",
        caption: "Come un singolo tentativo fallito può allargarsi.",
      },
    ],
    matrix: { all: "Materia del semestre", exam: "Cosa viene davvero chiesto" },
    curve: {
      retention: "Memoria",
      start: "Giorno di studio",
      exam: "Esame",
      passive: "Solo leggere ed evidenziare",
      spaced: "Ripassare con un sistema",
    },
    ripple: ["Un tentativo fallito", "Esame di recupero", "Più pressione", "Anno di ripetizione"],
    diagnosis: "Diagnosi",
    quote: "Non un problema di talento. Un *problema di metodo.*",
    quoteSub: "E un metodo si può imparare, più in fretta di quanto pensi.",
    cta: "Da dove nasce il problema",
  },

  methodTeaser: {
    eyebrow: "I quattro pilastri",
    title: "Studiare in modo più intelligente, non più duro",
    subtitle: "Il tuo successo negli studi poggia su quattro pilastri: sistema di studio, strategia d'esame, stress & resilienza e rete. Niente frasi motivazionali, ma un sistema che ti accompagna per tutto il percorso.",
    cta: "Scopri tutto il metodo",
  },

  pillars: [
    {
      title: "Sistema di studio",
      sub: "Pilastro 1",
      short: "Un sistema di studio personale adatto alla tua quotidianità: strutture chiare, recupero pianificato, riflessione regolare.",
      body: "Un sistema di studio sostenibile è la base del successo a lungo termine. Non si tratta solo di cosa studi, ma di come strutturi, pianifichi e adatti il tuo studio alle nuove sfide. Ti aiutiamo a costruire un sistema che si adatti alla tua quotidianità: strutture chiare, fasi di recupero pianificate e riflessione regolare, perché il tuo carico resti efficace e sano nel tempo.",
      items: ["Workshop sulle strategie di studio", "Serie video strategie & app di studio", "Creazione del piano di studio dal vivo", "Planner del semestre"],
    },
    {
      title: "Strategia d'esame",
      sub: "Pilastro 2",
      short: "Una tabella di marcia strutturata con tappe realistiche, ripassi mirati e simulazione prima che conti davvero.",
      body: "Una preparazione efficace inizia molto prima del giorno dell'esame. Una strategia chiara aiuta a dare priorità alla materia, mantenere la visione d'insieme e richiamare le conoscenze al momento giusto. Insieme costruiamo la tua tabella di marcia con tappe realistiche, pianifichiamo i ripassi in modo mirato e adattiamo continuamente la strategia al tuo livello.",
      items: ["Tabella di marcia & logica delle domande d'esame passate", "Simulazione dell'esame orale", "Quiz dal vivo, p. es. anatomia", "Guida all'esame"],
    },
    {
      title: "Stress & resilienza",
      sub: "Pilastro 3",
      short: "Studiare in modo efficiente senza mettere a rischio la salute mentale: gestire l'ansia da esame, pause attive, strumenti di mindset.",
      body: "Enormi quantità di materia in poco tempo, paura di fallire, spesso lontano dalla famiglia e dall'ambiente abituale, e la sensazione di non aver mai fatto abbastanza. Insegniamo metodi per studiare in modo efficiente senza compromettere la salute mentale: affrontare con resilienza l'ansia da esame e le battute d'arresto, ancorare pause attive e strumenti di mindset nella quotidianità. Non uno sprint estenuante, ma arrivare all'abilitazione in salute e motivati. I nostri workshop non sostituiscono un trattamento psicologico o medico. Se l'ansia ti blocca in modo persistente, rivolgiti al servizio di consulenza psicologica della tua università o all'ente per il diritto allo studio.",
      items: ["Workshop stress & resilienza", "Serie video stress & resilienza", "Coaching per l'ansia da esame", "Pause attive & strumenti di mindset"],
    },
    {
      title: "Rete",
      sub: "Pilastro 4",
      short: "Una community di studenti di medicina in Germania e nelle università dell'UE che si spronano, condividono conoscenze e passano i consigli degli anni superiori.",
      body: "Quale specializzazione fa per me? Dove si trovano buoni tirocini? Senza contatti, i buoni consigli sono spesso questione di fortuna, e studiare all'estero senza una cerchia consolidata aggiunge ostacoli. Creiamo una community di studenti di medicina in Germania e nelle università dell'UE che si spronano, si motivano e condividono: sessioni di studio, gruppi di scambio e consigli collaudati degli anni superiori.",
      items: ["Study Together, ogni settimana", "Community Café, ogni settimana", "Conferenze di medici ospiti", "High-yield hour & Q&A"],
    },
  ],

  cost: {
    eyebrow: "Cosa c'è in gioco",
    line1: "Un anno di ripetizione in un'università privata o all'estero può costare facilmente",
    value1: "{lost}.",
    line2: "Un mese di medIQ lab:",
    value2: "da {monthlyYear}.",
    text: "La domanda non è se puoi permetterti medIQ lab, ma se puoi permetterti un anno perso.",
  },

  offer: {
    eyebrow: "Come entrare",
    title: "Due durate, tutto incluso",
    subtitle: "Un abbonamento con community, workshop, serie video, eventi live settimanali, download e app IA.",
    plan: "Abbonamento",
    badge: "Tutto incluso",
    blurb: "La community e tutti i workshop. Scegli solo per quanto tempo impegnarti.",
    per: "/ mese",
    billing: "Pagamento mensile, disdetta mensile dopo la durata minima, sicuro tramite Stripe.",
    included: [
      "Accesso alla community su Skool",
      "Serie di workshop, circa 2× a semestre",
      "Serie video su strategie di studio, resilienza & finanze",
      "Study Together & Community Café, ogni settimana",
      "Conferenze di medici & simulazione d'esame",
      "Planner del semestre, schemi & guida all'esame",
      "La nostra app di studio con IA",
    ],
    details: "Vedi tutti i dettagli",
    note: "Pagamento sicuro tramite Stripe · nessun costo nascosto",
    extra: "In più, se vuoi: la creazione del tuo piano di studio personale a {lernplan}.",
    extraCta: "Prenota il piano di studio",
  },

  faqTeaser: {
    eyebrow: "Prima di decidere",
    title: "Le domande più frequenti",
    items: [
      {
        q: "Il prezzo vale davvero la pena?",
        a: "Fai i conti onestamente: un semestre perso costa mesi di affitto e spese di vita, e in un'università privata o all'estero un anno di ripetizione può costare facilmente {lost}. In confronto, {monthly} al mese si ripagano già se ti risparmiano un solo semestre perso.",
      },
      {
        q: "Studio in Germania, fa al caso mio?",
        a: "Sì, assolutamente. medIQ lab è pensato per studenti di medicina in Germania e nell'UE. I metodi funzionano indipendentemente da sede e piano di studi, e workshop, eventi live, download e app IA si usano online.",
      },
      {
        q: "Come funzionano iscrizione e pagamento?",
        a: "In sicurezza tramite Stripe. Clicchi un pulsante, paghi con carta, Klarna o un altro metodo di pagamento e subito dopo ricevi via e-mail l'invito alla community medIQ lab su Skool. Scegli tra una durata minima di 12 mesi ({monthlyYear} al mese) e di 3 mesi ({monthly} al mese), dopo l'abbonamento si può disdire ogni mese. Puoi disdire in qualsiasi momento tramite “Disdici i contratti qui” in fondo a ogni pagina, con effetto al più presto alla fine della durata minima.",
      },
    ],
    all: "Tutte le domande & risposte",
  },

  cta: {
    eyebrow: "medIQ lab",
    title: "Studia in modo più intelligente da oggi, *non più duro.*",
    subtitle: "Ogni semestre che metti al sicuro ora è tempo e denaro che non perdi. Entra nella community medIQ lab e costruisci il tuo sistema di studio con workshop, eventi live settimanali e schemi.",
    note: "Pagamento sicuro tramite Stripe · da {monthlyYear} al mese, tutto incluso · nessun costo nascosto",
    secondary: "Programma & prezzi",
  },

  video: {
    caption: "Video in inglese · meno di un minuto",
    play: "Riproduci il video di presentazione",
    alt: "Faith e Hannah presentano medIQ lab",
    unsupported: "Il tuo browser non può riprodurre questo video.",
    min: "min",
  },

  chat: {
    name: "Assistente medIQ lab",
    status: "Chat automatica, risponde subito",
    open: "Apri l'assistente medIQ lab",
    close: "Chiudi la chat",
    teaser: "medIQ lab fa per te? Chiedimelo, ti aiuto in meno di un minuto. 👋",
    cta: {
      methode: "Come funziona il metodo",
      methode2: "Vedi il metodo",
      programm: "Programma & prezzi",
      programm2: "Vedi il programma",
      kontakt: "Vai alla pagina contatti",
    },
    options: {
      fear: "Ho ansia per il prossimo esame",
      method: "Studio tanto, non mi resta niente",
      cost: "Evitare un anno di ripetizione",
      price: "Quanto costa?",
      priceExact: "Quanto costa esattamente?",
      who: "Per chi è?",
      fit: "Fa al caso mio?",
      contact: "Preferisco chiedere a una persona vera",
      restart: "Ricomincia",
    },
    nodes: {
      start: ["Ehi 👋 In meno di un minuto ti mostro se medIQ lab fa per te.", "Cosa ti descrive meglio in questo momento?"],
      fear: [
        "Conosco bene questa sensazione, e quasi mai è un problema di conoscenze.",
        "Con medIQ lab ottieni strategia d'esame, logica delle domande passate e strumenti concreti contro la pressione, per entrare più tranquillo.",
      ],
      method: [
        "Allora è quasi sempre il metodo, non l'impegno.",
        "Con il richiamo attivo e la ripetizione spaziata ricordi la materia più a lungo, invece di leggerla tre volte e dimenticarla.",
      ],
      cost: [
        "Comprensibile, è il modo più costoso di perdere tempo.",
        "Un anno di ripetizione in un'università privata o all'estero può costare facilmente {lost}. medIQ lab costa da {monthlyYear} al mese ed è pensato per risparmiarti proprio questo.",
      ],
      price: [
        "Due durate, tutto incluso:",
        "{monthlyYear} al mese con durata minima di 12 mesi o {monthly} al mese con 3 mesi, poi disdetta mensile. Community e tutti i workshop sono inclusi.",
        "In più: serie video, eventi live settimanali, conferenze di medici, simulazioni d'esame, download e app IA.",
        "Il pagamento avviene in sicurezza tramite Stripe e ricevi l'accesso alla community via e-mail. Se vuoi, puoi aggiungere la creazione del tuo piano di studio personale a {lernplan}.",
      ],
      who: [
        "Per studenti di medicina in Germania e nell'UE, in università pubbliche o private, dal primo semestre fino agli esami finali.",
        "Se studi tanto e hai comunque la sensazione che non basti: è esattamente per te.",
      ],
      contact: ["Certo. Scrivici semplicemente dalla pagina contatti, rispondiamo con onestà e senza pressioni commerciali."],
    },
  },

  pageMethode: {
    title: "Metodo di studio per medicina: i 4 pilastri",
    description:
      "Come medIQ lab porta il richiamo attivo e la ripetizione spaziata negli studi di medicina: sistema di studio, strategia d'esame, stress e rete.",
    intro: {
      eyebrow: "Il metodo",
      title: "Un metodo con fondamenta, *non intuito.*",
      lead: "medIQ lab non è una raccolta di frasi motivazionali. Si basa su come funziona l'apprendimento e su come sfruttarlo con costanza nel percorso di medicina.",
      ctaProgramm: "Vedi il programma",
    },
    problem: {
      eyebrow: "Ti suona familiare?",
      title: "Non è perché studi troppo poco.",
      lead: "La maggior parte degli studenti di medicina lavora sodo, ma raramente con un sistema che regge davvero. È esattamente qui che entra in gioco medIQ lab.",
      imageAlt: "Studente concentrato al laptop",
      pains: [
        { title: "Sommerso dalla quantità di materia", body: "Migliaia di pagine, centinaia di lezioni, e nessuno ti mostra cosa conta davvero per l'esame." },
        { title: "Studiare senza sistema", body: "Leggi, evidenzi, rileggi, e lo dimentichi prima dell'esame. L'impegno senza metodo svanisce." },
        { title: "Ansia da esame & vuoti di memoria", body: "La materia la sai, ma sotto pressione all'improvviso sparisce tutto." },
        { title: "Recuperi che incombono", body: "Un tentativo fallito e tutto il semestre vacilla. E la paura ti accompagna in ogni ripasso." },
        { title: "Semestri & anni di vita persi", body: "Ogni semestre perso significa: più affitto, più spese di vita, ingresso più tardivo nel lavoro." },
        { title: "Tasse universitarie alte all'estero", body: "In un'università privata o all'estero un anno di ripetizione può costare facilmente {lost}, in aggiunta a tutto il resto." },
      ],
      quote: "Non è un problema di talento. È un *problema di metodo*.",
      quoteSub: "E un metodo si può imparare, più in fretta di quanto pensi.",
    },
    principles: {
      eyebrow: "I quattro pilastri",
      title: "Il tuo successo negli studi poggia su quattro pilastri.",
      lead: "Sistema di studio, strategia d'esame, stress & resilienza e rete. Sono la base di un successo duraturo, e ti aiutiamo a migliorare ciascuno in modo mirato. È la differenza tra studiare più duro e studiare in modo più intelligente.",
      research: "I workshop sulle strategie di studio si basano su studi dedicati al richiamo attivo ([Roediger & Karpicke 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x); [Karpicke & Roediger 2008](https://doi.org/10.1126/science.1152408)) e su una meta-analisi sull'apprendimento distribuito ([Cepeda et al. 2006](https://doi.org/10.1037/0033-2909.132.3.354)).",
    },
    practice: {
      eyebrow: "In pratica",
      title: "Dal principio alla quotidianità",
      subtitle: "I principi da soli non superano un esame. Con medIQ lab diventano strumenti concreti che applichi dal primo giorno.",
      cta: "Vedi tutti i contenuti",
      items: [
        { title: "Anki, flashcard & app IA", body: "Richiamo attivo e ripetizione spaziata diventano concreti: schede che verificano davvero la materia, schemi pronti e la nostra app IA che ti accompagna nel ripasso fino agli esami finali." },
        { title: "Piani di studio personali & struttura settimanale", body: "I principi diventano un piano: una struttura settimanale che regge accanto a tirocinio e lavoro part-time, invece di buoni propositi che crollano dopo due settimane." },
        { title: "Analisi delle domande passate & simulazione dell'orale", body: "Riconoscere gli schemi d'esame, ricavarne le priorità e provare l'orale in condizioni realistiche, perché non sia più un salto nel buio." },
        { title: "Strumenti per la mente", body: "Ansia da esame, pressione e procrastinazione le affronti con metodi che funzionano quando conta, non con un « datti una regolata »." },
      ],
    },
    cta: {
      eyebrow: "Pronto?",
      title: "Studia con *metodo* da oggi.",
      subtitle: "I principi sono metà dell'opera, l'altra metà è metterli in pratica con un sistema e una community. È esattamente per questo che esiste medIQ lab.",
      secondary: "Programma & prezzi",
    },
  },

  pageProgramm: {
    title: "Programma e prezzo per studenti di medicina",
    description:
      "Workshop circa due volte a semestre, Study Together e Community Café ogni settimana, simulazioni dell'orale e schemi in un unico abbonamento.",
    intro: {
      eyebrow: "Il programma",
      title: "Il tuo sistema completo, *dal sistema di studio agli esami finali.*",
      lead: "Un abbonamento, tutto incluso: serie di workshop, serie video, eventi live settimanali come Study Together e Community Café, conferenze di medici, simulazioni dell'orale, download e la nostra app IA. Per studenti di medicina in Germania e nell'UE, in università private o pubbliche.",
      ctaMethod: "Scopri prima il metodo",
    },
    vsl: {
      eyebrow: "Meno di un minuto che vale la pena",
      title: "Faith e Hannah presentano medIQ lab",
      subtitle: "In meno di un minuto (in inglese) scopri chi c'è dietro medIQ lab, cosa ti aspetta nella community e perché lo facciamo. Direttamente dalle fondatrici.",
      ctaAbout: "Di più su di noi",
    },
    modules: {
      eyebrow: "Cosa ottieni",
      title: "Tutto ciò che contiene l'abbonamento",
      lead: "Ecco come i quattro pilastri prendono forma: serie di workshop, serie video, eventi live settimanali e download pronti all'uso, più la nostra app IA. Tutto in un unico prezzo.",
      imgHeart: "Modello anatomico di cuore",
      imgMicroscope: "Microscopio in laboratorio",
      appTitle: "In più: la nostra app di studio con IA",
      appBody: "Interrogarti, ripassare, strutturare: l'app IA di medIQ lab ti accompagna tra un evento e l'altro ed è inclusa nell'abbonamento.",
      note: "Tutte le date, le registrazioni e i materiali si trovano nell'area riservata, direttamente nella community medIQ lab su Skool.",
    },
    formats: [
      {
        title: "Serie di workshop",
        sub: "Circa due volte a semestre, dal vivo",
        items: ["2 o 3 workshop sulle strategie di studio", "Workshop stress & resilienza", "Workshop finanze, assicurazioni & co."],
      },
      {
        title: "Serie video",
        sub: "A integrazione di ogni workshop",
        items: ["Strategie di studio, app & ottimizzazione del percorso", "Stress & resilienza", "Finanze, assicurazioni & co."],
      },
      {
        title: "Eventi live",
        sub: "Ogni settimana",
        items: [
          "Study Together, almeno 1× a settimana",
          "Community Café, 1× a settimana",
          "Creazione del piano di studio & Q&A",
          "Quiz dal vivo, p. es. anatomia",
          "Conferenze di medici ospiti",
          "Simulazione dell'esame orale",
          "High-yield hour sui temi della community",
          "Discussioni di casi clinici (in arrivo)",
        ],
      },
      {
        title: "Download",
        sub: "Subito pronti",
        items: ["Planner del semestre", "Schemi, a partire da muscoli & scheletro", "Guida all'esame"],
      },
    ],
    pricing: {
      eyebrow: "Come entrare",
      title: "Due durate, tutto incluso",
      subtitle: "Un abbonamento con tutto ciò di cui hai bisogno: community e tutti i workshop inclusi. Pagamento sicuro tramite Stripe, la community è su Skool.",
      imgAlt: "Gruppo di studenti in conversazione",
      badge: "Tutto incluso",
      plan: "Abbonamento",
      blurb: "Il tuo sistema completo, mese dopo mese. Community e tutti i workshop sono inclusi.",
      per: "/ mese",
      billing: "Pagamento mensile, disdetta mensile dopo la durata minima, sicuro tramite Stripe.",
      compare: "Per confronto: un solo semestre perso può costare facilmente molto di più in affitto, spese di vita e tempo perso. In un'università privata o all'estero un anno di ripetizione può costare facilmente {lost} in più. L'abbonamento si ripaga già se ti risparmia un solo semestre perso.",
      included: [
        "Accesso alla community medIQ lab su Skool",
        "Serie di workshop: strategie di studio, stress & resilienza, finanze",
        "Serie video a integrazione di ogni workshop",
        "Study Together & Community Café, ogni settimana",
        "Q&A, quiz dal vivo & creazione del piano di studio",
        "Conferenze di medici ospiti",
        "Simulazioni dell'esame orale",
        "Planner del semestre, schemi & guida all'esame",
        "La nostra app di studio con IA",
      ],
      ctaNote: "Disdetta mensile dopo la durata minima · sicuro tramite Stripe · tutto incluso",
      note: "Nota: il pagamento avviene in sicurezza tramite Stripe. Subito dopo ricevi via e-mail l'invito alla community su Skool, dove trovi tutti i contenuti.",
    },
    cta: {
      eyebrow: "Inizia",
      title: "Pronto? *Allora entra nella community.*",
      subtitle: "Il pagamento avviene in sicurezza tramite Stripe, poi trovi tutti i contenuti nella community su Skool.",
      secondary: "Domande aperte? Vai alle FAQ",
    },
  },

  pageUeber: {
    title: "Chi siamo: due studentesse di medicina",
    description:
      "Faith e Hannah, studentesse di medicina al 4° anno, hanno fondato medIQ lab. Perché l'abbiamo creato, per chi è e i principi che ci guidano.",
    intro: {
      eyebrow: "Ci presentiamo",
      title: "Studiare non dovrebbe essere *un percorso solitario.*",
      lead: "Dietro medIQ lab ci sono Faith e Hannah, due studentesse di medicina con un'idea comune: rendere il percorso di medicina più strutturato, più efficace e soprattutto un po' meno stressante.",
    },
    who: {
      eyebrow: "Chi siamo",
      title: "Faith e Hannah",
      imgAlt: "Faith e Hannah, le fondatrici di medIQ lab",
      p1: "Siamo due studentesse di medicina con la stessa missione: rendere lo studio più semplice, più strutturato e più efficace per gli studenti.",
      p2: "Sappiamo per esperienza diretta cosa si prova a studiare medicina, e ne abbiamo ricavato un sistema che regge davvero: dal sistema di studio alla strategia d'esame fino alla community che fa la differenza sulla lunga distanza.",
      quote: "Più che studio. *Una community.*",
      cta: "Vedi tutto il team",
    },
    labels: { year: "Anno di corso:", subjects: "Materie preferite:", motivation: "Cosa mi motiva", founderAlt: "{name}, fondatrice di medIQ lab" },
    founders: [
      {
        name: "Hannah",
        file: "hannah.jpg",
        year: "4° anno",
        subjects: ["Fisiologia", "Simulation Medicine"],
        motivation: "La mia motivazione è la visione di affrontare il percorso di medicina in modo meno stressante, più efficiente e con più successo grazie a un supporto mirato. Voglio dare agli altri studenti esattamente gli strumenti e le conoscenze che avrei voluto avere all'inizio dei miei studi. Perché nessuno dovrebbe affrontare da solo una quotidianità di studio così estrema.",
      },
      {
        name: "Faith",
        file: "faith.jpg",
        year: "4° anno",
        subjects: ["Simulation Medicine", "Fisiopatologia"],
        motivation: "La mia motivazione è sostenere gli studenti perché il minor numero possibile di loro venga bocciato agli esami. Soprattutto al primo anno, molti provano faticosamente approcci diversi. Chi trova presto la strategia di studio giusta viene bocciato meno spesso e si risparmia tempo, denaro e stress.",
      },
    ],
    mission: {
      eyebrow: "La nostra missione",
      title: "Meno semestri persi. Più lauree raggiunte con sicurezza.",
      lead: "Ogni semestre perso costa non solo tempo, ma denaro, nervi e spesso un po' di fiducia in sé. In un'università privata o all'estero un anno di ripetizione può costare facilmente {lost}. Non deve andare così.",
      points: [
        "Trovare insieme a te il tuo percorso di studio.",
        "Creare uno spazio in cui vi sostenete a vicenda e imparate gli uni dagli altri.",
        "Costruire un equilibrio studio-vita che più avanti diventerà equilibrio lavoro-vita.",
      ],
      quote: "La buona medicina ha bisogno di persone che resistono, *non che si esauriscono.*",
    },
    pillarsSection: {
      eyebrow: "Il nostro concetto",
      title: "I quattro pilastri del successo negli studi",
      subtitle: "Sistema di studio, strategia d'esame, stress & resilienza e rete. Sono la base di un successo duraturo, e ti aiutiamo a migliorare ciascuno in modo mirato.",
      cta: "Vedi programma & prezzi",
    },
    values: {
      eyebrow: "Cosa ci guida",
      title: "Quattro principi che prendiamo sul serio",
      subtitle: "Non sono solo scritti qui, decidono come costruiamo i contenuti e come comunichiamo con te.",
      items: [
        { title: "Scienza invece di intuito", body: "Ci basiamo su principi validati dalla psicologia dell'apprendimento, non su citazioni motivazionali o sul prossimo strumento miracoloso." },
        { title: "Metodo invece del mito del talento", body: "Superare gli esami non è questione di genio innato ma di sistemi che si imparano. Questo toglie pressione e ti rende indipendente." },
        { title: "Onestà invece di hype", body: "Nessuna promessa di superamento garantito, nessuna scarsità inventata. Diciamo cosa è realistico, e cosa no." },
        { title: "Insieme invece che da soli", body: "Lo studio è una maratona. Una community che ti sostiene e ti aiuta a restare costante fa la differenza sulla lunga distanza." },
      ],
    },
    cta: {
      eyebrow: "Partecipa",
      title: "Entra a far parte di *medIQ lab.*",
      subtitle: "Se questo ti convince, il miglior passo successivo è il più semplice: entra nella community e comincia.",
      secondary: "Vedi il metodo",
    },
  },

  pageTeam: {
    title: "Il team: le fondatrici Faith e Hannah",
    description:
      "Le fondatrici Faith e Hannah, la coach Daniela e Jessi per i social media: scopri chi fa cosa dietro le quinte di medIQ lab.",
    intro: {
      eyebrow: "Il team",
      title: "Le persone dietro *medIQ lab.*",
      lead: "Dietro medIQ lab ci sono Faith e Hannah, studentesse di medicina. Le supportano Daniela per rilassamento e coaching, e Jessi per i social media.",
    },
    leads: [
      { name: "Faith", role: "Fondatrice & studentessa di medicina", file: "faith.jpg" },
      { name: "Hannah", role: "Fondatrice & studentessa di medicina", file: "hannah.jpg" },
    ],
    team: [
      { name: "Daniela", role: "Heilpraktikerin (operatrice sanitaria non medico, abilitata in Germania), terapeuta del rilassamento, life & business coach", file: "daniela.jpg" },
      { name: "Jessi", role: "Social media", file: "jessi.jpg" },
    ],
    cta: {
      eyebrow: "Conoscici",
      title: "Entra a far parte di *medIQ lab.*",
      subtitle: "Dietro medIQ lab ci sono persone vere che ti accompagnano negli studi. Entra nella community e conoscici.",
      secondary: "Vedi il metodo",
    },
  },

  pageFaq: {
    title: "FAQ: costi, iscrizione e funzionamento",
    description:
      "Quanto costa medIQ lab, come funziona l'iscrizione, se c'è uno sconto campus e se funziona anche studiando in Germania.",
    intro: {
      eyebrow: "FAQ",
      title: "Domande frequenti su medIQ lab",
      lead: "Le domande più frequenti su procedura, accesso e prezzi, con risposte oneste.",
      ctaContact: "Non trovi la tua domanda? Contattaci",
    },
    items: [
      {
        q: "Per chi è medIQ lab?",
        a: "Per studenti di medicina in Germania e nell'UE, in università pubbliche o private, dal primo semestre fino agli esami finali. Se studi tanto e hai comunque la sensazione che non basti, se vuoi superare gli esami con sicurezza ed evitare ritardi costosi, sei nel posto giusto.",
      },
      {
        q: "Funziona anche se studio in Germania?",
        a: "Sì, assolutamente. medIQ lab è pensato per entrambi. I metodi funzionano indipendentemente da sede e piano di studi, e workshop, eventi live, download e app IA si usano online, che tu studi a Heidelberg, Vienna o Pécs.",
      },
      {
        q: "Quanto costa l'abbonamento?",
        a: "Scegli tra due durate: {monthlyYear} al mese con durata minima di 12 mesi o {monthly} al mese con 3 mesi, poi disdetta mensile. Tutto incluso: community, serie di workshop, serie video, eventi live settimanali come Study Together e Community Café, conferenze, simulazioni d'esame, download e app IA. Non ci sono costi nascosti. Se vuoi, puoi aggiungere la creazione del tuo piano di studio personale a {lernplan}. Trovi tutti i formati nel dettaglio nel [programma dell'abbonamento](/it/programm/).",
      },
      {
        q: "Ci sono sconti?",
        a: "Sì, c'è uno sconto campus. Chiedicelo semplicemente nella community o dalla [pagina contatti](/it/kontakt/).",
      },
      {
        q: "Il prezzo vale davvero la pena?",
        a: "Fai i conti onestamente: un solo semestre perso ti costa mesi di affitto e spese di vita più un ingresso più tardivo nel lavoro. In un'università privata o all'estero un anno di ripetizione può costare facilmente {lost} in più. In confronto, {monthly} al mese sono un investimento che si ripaga già se ti risparmia un solo semestre perso.",
      },
      {
        q: "Come funzionano iscrizione e pagamento?",
        a: "Il pagamento avviene in sicurezza tramite Stripe. Clicchi uno dei pulsanti, paghi con carta, Klarna o un altro metodo di pagamento e subito dopo ricevi via e-mail l'invito alla community medIQ lab su Skool. Scegli tra una durata minima di 12 mesi ({monthlyYear} al mese) e di 3 mesi ({monthly} al mese), dopo l'abbonamento si può disdire ogni mese. Puoi disdire in qualsiasi momento tramite “Disdici i contratti qui” in fondo a ogni pagina, con effetto al più presto alla fine della durata minima.",
      },
    ],
    cta: {
      eyebrow: "Altre domande?",
      title: "Tutto chiaro? *Allora via.*",
      subtitle: "Se la tua domanda è rimasta aperta, scrivici due righe, ti aiutiamo prima che tu decida.",
      secondary: "Contattaci",
    },
  },

  pageKontakt: {
    title: "Contatti: domande sull'abbonamento",
    description: "Scrivici tramite il modulo o a info@mediq-lab.de. Di norma rispondiamo entro pochi giorni lavorativi, più in fretta nella community su Skool.",
    intro: {
      eyebrow: "Contatti",
      title: "Parla con noi *prima di decidere.*",
      lead: "Che si tratti del metodo, dell'abbonamento, dello sconto campus o dell'accesso: rispondiamo con onestà e senza pressioni commerciali. Il modo più rapido per raggiungerci è direttamente nella community.",
    },
    community: {
      title: "Community su Skool",
      body: "Il modo più rapido: fai la tua domanda nella community medIQ lab, spesso rispondono anche altri membri.",
      cta: "Vai alla community",
    },
    email: { title: "E-mail", body: "Preferisci il classico? Scrivici direttamente." },
    booking: { title: "Prenota un colloquio", body: "Colloquio conoscitivo gratuito, 30 minuti: vediamo insieme a che punto sei e cosa ti può aiutare di più.", cta: "Scegli un orario" },
    note: "Di norma rispondiamo entro pochi giorni lavorativi. Il pagamento avviene in sicurezza tramite Stripe e ricevi l'accesso alla community via e-mail.",
    form: {
      title: "Scrivici",
      sub: "Ti rispondiamo personalmente.",
      honeypot: "Non compilare:",
      name: "Nome",
      email: "E-mail",
      topic: "Di cosa si tratta?",
      optional: "(facoltativo)",
      topicPlaceholder: "p. es. domanda sull'abbonamento",
      message: "Messaggio",
      submit: "Invia messaggio",
      consent: "Inviando accetti il trattamento dei tuoi dati per la gestione della tua richiesta (vedi privacy).",
    },
  },

  pageKuendigen: {
    title: "Disdici i contratti qui",
    description: "Disdici online l'abbonamento alla community medIQ lab o all'app di studio con IA. Ricevi una conferma via e-mail.",
    intro: {
      eyebrow: "Disdetta",
      title: "Disdici i contratti *qui.*",
      lead: "Qui puoi disdire l'abbonamento alla community medIQ lab o all'app di studio con IA. Compila i campi e clicca su “Disdici ora”. Ti confermiamo la ricezione via e-mail. Se hai scelto una durata minima, l'abbonamento termina al più presto alla sua scadenza, poi alla fine del mese in corso.",
    },
    form: {
      title: "La tua disdetta",
      honeypot: "Non compilare:",
      contract: "Quale contratto vuoi disdire?",
      contractCommunity: "Community medIQ lab (abbonamento)",
      contractApp: "App di studio con IA medIQ lab (abbonamento)",
      name: "Nome e cognome",
      email: "Indirizzo e-mail",
      emailHint: "L'indirizzo usato al momento dell'iscrizione.",
      type: "Tipo di disdetta",
      typeOrdinary: "Disdetta ordinaria",
      typeExtraordinary: "Recesso per giusta causa",
      reason: "Motivo",
      reasonHint: "Necessario solo per il recesso per giusta causa.",
      date: "Da quando?",
      dateNext: "Alla prima data possibile",
      dateCustom: "Da una data precisa",
      dateLabel: "Data",
      submit: "Disdici ora",
      note: "Dopo l'invio vedi la tua disdetta con data e ora e puoi salvarla. Ti inviamo la conferma di ricezione al tuo indirizzo e-mail.",
    },
    mail: {
      hello: "Ciao",
      intro: "ti confermiamo la ricezione della tua disdetta presso medIQ lab.",
      term: "Importante: se l'abbonamento è ancora nella durata minima, termina al più presto alla sua scadenza. Ti confermeremo la data di fine esatta via e-mail.",
      end: "Il tuo abbonamento termina il",
      access: "Fino ad allora mantieni l'accesso completo alla community.",
      received: "Ricevuta il",
      contract: "Contratto",
      type: "Tipo di disdetta",
      date: "Decorrenza",
      reason: "Motivo",
      email: "E-mail",
      questions: "Per qualsiasi domanda rispondi semplicemente a questa e-mail.",
      regards: "Un caro saluto",
      team: "Faith e Hannah di medIQ lab",
      company: "medIQ lab è un marchio di schlenker advisory GmbH, Albert-Einstein-Str. 7, 97990 Weikersheim, Germania",
    },
    danke: {
      title: "Abbiamo ricevuto la tua disdetta.",
      lead: "Grazie. Tra pochi minuti riceverai via e-mail la conferma con la data di fine esatta del tuo abbonamento.",
      summary: "I tuoi dati",
      received: "Ricevuta il",
      print: "Salva o stampa la conferma",
      back: "Torna alla home",
      empty: "Abbiamo ricevuto la tua disdetta. Riceverai la conferma con tutti i dati via e-mail.",
    },
  },

  pageWiderrufen: {
    title: "Recedi dal contratto",
    description: "Recedi online dal tuo contratto con medIQ lab entro il periodo di recesso. Ricevi subito una conferma di ricezione via e-mail.",
    intro: {
      eyebrow: "Recesso",
      title: "Recedi *dal contratto.*",
      lead: "Qui puoi recedere da un contratto con medIQ lab entro il periodo di recesso di 14 giorni. Compila i campi e clicca su “Conferma il recesso”. Ti inviamo la conferma di ricezione con data e ora via e-mail.",
    },
    form: {
      title: "Il tuo recesso",
      honeypot: "Non compilare:",
      contract: "Da quale contratto vuoi recedere?",
      contractCommunity: "Community medIQ lab (abbonamento)",
      contractLernplan: "Piano di studio personale",
      contractApp: "App di studio con IA medIQ lab (abbonamento)",
      name: "Nome e cognome",
      email: "Indirizzo e-mail",
      emailHint: "L'indirizzo usato per il contratto. Lì ti inviamo la conferma di ricezione.",
      ordered: "Ordinato il (facoltativo)",
      note: "Nota (facoltativa)",
      noteHint: "Per esempio un numero d'ordine, così troviamo prima il tuo contratto.",
      submit: "Conferma il recesso",
      after: "Dopo l'invio vedi il tuo recesso con data e ora e puoi salvarlo. Ti inviamo subito la conferma di ricezione al tuo indirizzo e-mail.",
      info: "Termini e conseguenze del recesso sono spiegati nella nostra",
      infoLink: "informativa sul diritto di recesso",
    },
    mail: {
      hello: "Ciao",
      intro: "ti confermiamo la ricezione del tuo recesso presso medIQ lab.",
      received: "Ricevuto il",
      statement: "La tua dichiarazione",
      statementText: "Con la presente recedo dal contratto concluso per",
      ordered: "Ordinato il",
      note: "Nota",
      name: "Nome",
      email: "E-mail",
      next: "Come si procede è descritto nella nostra informativa sul diritto di recesso (in tedesco):",
      questions: "Per qualsiasi domanda rispondi semplicemente a questa e-mail.",
      regards: "Un caro saluto",
      team: "Faith e Hannah di medIQ lab",
      company: "medIQ lab è un marchio di schlenker advisory GmbH, Albert-Einstein-Str. 7, 97990 Weikersheim, Germania",
    },
    danke: {
      title: "Abbiamo ricevuto il tuo recesso.",
      lead: "Grazie. Ti inviamo anche la conferma di ricezione con tutti i dati via e-mail.",
      summary: "I tuoi dati",
      received: "Ricevuto il",
      statement: "Dichiarazione",
      print: "Salva o stampa la conferma",
      back: "Torna alla home",
      empty: "Abbiamo ricevuto il tuo recesso. Riceverai la conferma con tutti i dati via e-mail.",
    },
  },

  pageShop: {
    title: "Shop: Anatomy Survival Guide e piano di studio",
    description:
      "L'Anatomy Survival Guide di medIQ lab esce a dicembre in tedesco e in inglese. In più: piano di studio personale e colloquio conoscitivo gratuito.",
    intro: {
      eyebrow: "Shop",
      title: "Materiale di studio fatto da noi, *per i tuoi esami.*",
      lead: "Prodotti digitali e supporto personale da Faith e Hannah. Si comincia con il nostro Anatomy Survival Guide.",
    },
    product: {
      badge: "In uscita a dicembre 2026",
      eyebrow: "Prodotto digitale",
      name: "Anatomy Survival Guide",
      lead: "Per molti l'anatomia è il primo grande ostacolo del percorso di medicina. Il nostro Survival Guide è pensato proprio per aiutarti a superarlo: compatto, in tedesco e in inglese, scritto da studentesse di medicina per studenti di medicina.",
      coverLabel: "Anteprima della copertina",
      langLabel: "Versione linguistica",
      planned: "in arrivo",
      langs: [
        { code: "DE", label: "Deutsch", cover: "Anatomie", planned: false },
        { code: "EN", label: "English", cover: "Anatomy", planned: false },
        { code: "CZ", label: "Čeština", cover: "Anatomie", planned: true },
      ],
      facts: [
        { k: "Formato", v: "Download digitale" },
        { k: "Lingue", v: "Tedesco, inglese (ceco in arrivo)" },
        { k: "Uscita", v: "Dicembre 2026" },
        { k: "Prezzo", v: "comunicato al lancio" },
      ],
      contentsTitle: "Cosa contiene",
      contentsNote: "Indice e pagine di esempio arriveranno appena la guida sarà pronta.",
      buy: "Disponibile da dicembre",
    },
    waitlist: {
      title: "Avvisami quando esce",
      sub: "Ti mandiamo un'e-mail appena la guida è disponibile.",
      honeypot: "Non compilare:",
      email: "E-mail",
      lang: "Versione linguistica",
      submit: "Avvisami",
      consent:
        "Inviando accetti che salviamo il tuo indirizzo e-mail per informarti sull'uscita della guida (vedi privacy). Puoi revocare il consenso in qualsiasi momento.",
    },
    services: {
      eyebrow: "Supporto personale",
      title: "Preferisci lavorare *direttamente con noi?*",
      subtitle: "Oltre ai prodotti digitali, ti seguiamo anche individualmente. Gli appuntamenti li prenoti direttamente nel nostro calendario.",
      items: [
        {
          price: "gratuito",
          title: "Colloquio conoscitivo individuale",
          duration: "30 minuti",
          body: "Guardiamo insieme a che punto sei e cosa ti aiuterebbe di più in questo momento. Senza impegno.",
          cta: "Scegli un orario",
        },
        {
          price: "{lernplan}",
          title: "Piano di studio personale",
          duration: "60 minuti, pagamento alla prenotazione",
          body: "Creiamo con te il tuo piano di studio, su misura per i tuoi esami e la tua quotidianità.",
          cta: "Prenota un appuntamento",
        },
        {
          price: "da {monthlyYear} / mese",
          title: "Community medIQ lab",
          duration: "",
          body: "Workshop, eventi live, schemi e scambio con altri studenti di medicina su Skool.",
          cta: "Vai alla community",
        },
      ],
      note: "Gli appuntamenti si prenotano tramite Cal.com, l'abbonamento si paga in sicurezza tramite Stripe.",
    },
  },

  legal: {
    impressum: "Note legali",
    datenschutz: "Informativa sulla privacy",
    agb: "Condizioni generali",
    widerrufsbelehrung: "Informativa sul diritto di recesso",
    notice: "Questa pagina è fornita in tedesco, lingua della sede legale della società che gestisce il sito.",
  },

  /** Hinweis unter den Kauf-Buttons (Preis-Karten): AGB und Widerrufsbelehrung vor dem Kauf */
  kaufHinweis: {
    a1: "All'acquisto si applicano le nostre ",
    agb: "condizioni generali",
    a2: ". Diritto di recesso: ",
    wr: "informativa sul recesso",
    a3: ".",
  },

  /** Laufzeiten der Mitgliedschaft (Preis-Karten, seit 06.12.2026) */
  plans: {
    per: "/ mese",
    after: "Poi disdetta mensile",
    jahr: {
      name: "12 mesi",
      badge: "60 € in meno all'anno",
      term: "Durata minima 12 mesi",
      total: "{total} per i primi 12 mesi",
      cta: "Scegli 12 mesi",
    },
    flex: {
      name: "3 mesi",
      badge: "",
      term: "Durata minima 3 mesi",
      total: "{total} per i primi 3 mesi",
      cta: "Scegli 3 mesi",
    },
  },
};

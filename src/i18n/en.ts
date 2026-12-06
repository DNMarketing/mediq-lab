import type { Dict } from "./de";

export const en: Dict = {
  money: {
    monthly: "€34.99",
    monthlyYear: "€29.99",
    totalYear: "€359.88",
    totalFlex: "€104.97",
    lernplan: "€49",
    lost: "€10,000 to €20,000",
  },

  meta: {
    titleDefault: "medIQ lab: study system and community for medical school",
    titleTemplate: "%s · medIQ lab",
    description:
      "Study community for medical students in Germany and across the EU: workshops on study strategies and resilience, weekly live events and study sheets.",
    ogTitle: "medIQ lab: study community for medical students",
    ogDescription:
      "Study system and community for medical students in Germany and abroad: workshops, video series, study sheets and weekly live events on Skool.",
  },

  common: {
    join: "Secure your spot",
    toHome: "Go to homepage",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    mainNav: "Main navigation",
    skip: "Skip to content",
    language: "Language",
    spots: "Only {spots} spots left",
    infoCall: "Free intro call",
    toApp: "Go to the AI app",
  },

  nav: {
    methode: "Method",
    programm: "Programme",
    team: "Team",
    ueber: "About us",
    faq: "FAQ",
    kontakt: "Contact",
    shop: "Shop",
    app: "AI app",
  },

  mobileBar: { programm: "Programme" },

  footer: {
    tagline: "master your exams. become a physician.",
    blurb: "The learning ecosystem for medical students. Study smarter, pass with confidence, and avoid expensive detours.",
    pages: "Pages",
    start: "Get started",
    joinCommunity: "Join the community →",
    programmPreise: "Programme & pricing",
    legal: "Legal",
    impressum: "Legal notice",
    datenschutz: "Privacy policy",
    cancel: "Cancel contracts here",
    withdraw: "Withdraw from contract",
    agb: "Terms and conditions",
    widerrufsbelehrung: "Right of withdrawal",
    rights: "© 2026 medIQ lab. All rights reserved.",
    disclaimer: "medIQ lab is not a substitute for official university teaching. Results vary from person to person.",
  },

  hero: {
    eyebrow: "Faith & Hannah · founders of medIQ lab",
    title: "The study system for medical school\n*we wish we'd had ourselves.*",
    lead: "We're Faith and Hannah, and we're medical students ourselves, in our fourth year. At medIQ lab you get what we were missing at the start: study methods, exam strategy, our own AI study app and a community that has your back. Whether you study in Germany or elsewhere in the EU.",
    note: "Free intro call · community from {monthlyYear} a month",
    imgAlt: "Faith (left) and Hannah (right), the founders of medIQ lab, in white coats with stethoscopes",
    videoCta: "Meet us in the video",
  },

  homeFounders: {
    eyebrow: "The face of medIQ lab",
    title: "Hi, we're *Faith and Hannah.*",
    lead: "Two medical students on a mission: to make medical school more structured, more effective and a little less stressful. In the video we tell you in under a minute why we founded medIQ lab.",
    quotes: [
      { name: "Faith", text: "If you find the right learning strategy early, you fail fewer exams and save time, money and nerves." },
      { name: "Hannah", text: "I want to give you exactly the tools I wish I'd had at the start of my own studies." },
    ],
    cta: "More about us",
  },

  journey: {
    eyebrow: "How we support you",
    title: "Three steps *to your study system.*",
    subtitle:
      "First we look together at where you stand. Then you learn with us and the community. And if you like, we stay by your side every month.",
    step: "Step",
    optional: "Optional",
    steps: [
      {
        title: "Status check",
        body: "In the free intro call we look at where you stand right now: your semester, upcoming exams and how you've been studying so far. If you like, we then build your personal study plan from that.",
        meta: "Intro call free · study plan {lernplan}",
        cta: "Book an intro call",
      },
      {
        title: "Workshops & live events",
        body: "In the community you put your plan into practice: workshops on study strategies and resilience, Study Together, live quizzes and guest lectures by doctors. Live every week.",
        meta: "from {monthlyYear} a month",
        cta: "Go to the community",
      },
      {
        title: "Monthly check-ups",
        body: "Once a month we look at your plan together: what's working, where are you stuck, what's next? That way your study system stays up to date, even when a new semester begins.",
        meta: "Optional, just ask us about it in the intro call",
        cta: "Ask in the intro call",
      },
    ],
    lernplanCta: "Book a study plan",
  },

  appShowcase: {
    eyebrow: "Our AI study app",
    title: "Your material as a learning path. *Prof. MedIQ explains when you get stuck.*",
    subtitle:
      "Our own study app guides you level by level through every subject up to the Final Exam. Anything you get wrong lands in the Error Arena until it sticks. In German and English.",
    tabsLabel: "App features",
    tabs: [
      {
        label: "Learning path",
        title: "Every subject as a World Map",
        body: "Level by level up to the Final Exam. Prof. MedIQ shows you where you stand and what comes next.",
        alt: "medIQ lab app: World Map of a subject with a lesson and the Final Exam",
      },
      {
        label: "AI explanations",
        title: "Explained the way you need it",
        body: "After every question you can look it up in the material, ask a follow-up question or have the content explained as a picture, diagram, side-by-side comparison, mnemonic or memory story.",
        alt: "medIQ lab app: correctly answered question with AI aids such as a mnemonic and a memory story",
      },
      {
        label: "Error Arena",
        title: "Close your knowledge gaps",
        body: "Questions you get wrong collect in the Error Arena. Only once you've defeated them all is the Final Exam unlocked.",
        alt: "medIQ lab app: Error Arena with all errors defeated and the Final Exam unlocked",
      },
      {
        label: "Progress",
        title: "Your progress at a glance",
        body: "Study time this week, study streak and success rate, plus all your active subjects. In the League and in Duels you compete with others.",
        alt: "medIQ lab app: Stats with study time, study streak, success rate and active subjects",
      },
    ],
    features: ["German & English", "Multiple choice & free text", "League & Duels"],
    cta: "Go to the AI app",
  },

  communityShowcase: {
    eyebrow: "A look inside the community",
    title: "This is what it looks like *inside the community.*",
    subtitle:
      "Courses, study sheets and a full calendar with workshops, Study Together and live quizzes. All in one place, on Skool.",
    courses: {
      title: "Classroom",
      body: "A start-here course, the semester planner and study sheets on anatomy (in German and English) and biochemistry.",
      alt: "Skool classroom of the medIQ lab community with courses such as the semester planner, anatomy study sheets and biochemistry study sheets",
    },
    calendar: {
      title: "Calendar",
      body: "Workshops such as Stress & Resilience or SOS Anatomy, regular Study Together sessions and live quizzes, for example on ECGs.",
      alt1: "medIQ lab community calendar: stress and resilience workshop, Study Together, anatomy workshop",
      alt2: "medIQ lab community calendar: ECG live quiz, Study Together, workshop on studying over the holidays",
    },
    caption: "Screenshots from the medIQ lab community on Skool, as of November 2026.",
    cta: "Join the community",
  },

  shopTeaser: {
    eyebrow: "New in the shop · from December",
    title: "The Anatomy *Survival Guide.*",
    body: "Our first digital product, in German and English. Sign up and we'll let you know as soon as it's available.",
    cta: "Go to the shop",
  },

  problemTeaser: {
    eyebrow: "The problem",
    title: "It's not because you *study too little.*",
    lead: "Most people don't fail for lack of effort, but for lack of a system. Three symptoms almost every medical student knows.",
    symptom: "Symptom",
    figure: "Fig.",
    pains: [
      {
        title: "Buried under the sheer volume",
        body: "Thousands of pages, hundreds of lectures, and nobody shows you what's actually examined.",
        caption: "Schematic: a semester's worth of material and the part that matters in the exam.",
      },
      {
        title: "Read, highlight, forget again",
        body: "What you only read and highlight is largely gone again within a few days. Effort without a system simply evaporates.",
        caption: "Schematic, based on Hermann Ebbinghaus's forgetting curve (1885).",
      },
      {
        title: "One failed attempt sends out ripples",
        body: "First the resit, then more pressure, at worst a repeat year. At private and foreign universities that can easily cost {lost}.",
        caption: "How a single failed attempt can spread.",
      },
    ],
    matrix: { all: "Material in a semester", exam: "What's actually examined" },
    curve: {
      retention: "Retention",
      start: "Study day",
      exam: "Exam",
      passive: "Only reading & highlighting",
      spaced: "Reviewing with a system",
    },
    ripple: ["One failed attempt", "Resit", "More pressure", "Repeat year"],
    diagnosis: "Diagnosis",
    quote: "Not a talent problem. A *method problem.*",
    quoteSub: "And methods can be learned, faster than you think.",
    cta: "Why this happens",
  },

  methodTeaser: {
    eyebrow: "The four pillars",
    title: "Study smarter, not harder",
    subtitle: "Your success in med school rests on four pillars: learning system, exam strategy, stress & resilience and network. Not motivational quotes: a system that carries you through your degree.",
    cta: "See the full method",
  },

  pillars: [
    {
      title: "Learning system",
      sub: "Pillar 1",
      short: "A personal learning system that fits your everyday life: clear structures, planned recovery, regular reflection.",
      body: "A sustainable learning system is the foundation of long-term success. It's not just about what you learn, but how you structure, plan and adapt your learning to new challenges. We help you build a system that fits your daily life: clear study structures, scheduled recovery phases and regular reflection, so your workload stays effective and healthy in the long run.",
      items: ["Learning strategy workshops", "Video series on strategies & study apps", "Live study-plan sessions", "Semester planner"],
    },
    {
      title: "Exam strategy",
      sub: "Pillar 2",
      short: "A structured exam roadmap with realistic milestones, targeted revision and simulation before it counts.",
      body: "Successful exam preparation starts long before exam day. A clear strategy helps you prioritise the material, keep the overview and recall knowledge reliably at the right moment. Together we build your exam roadmap with realistic milestones, plan revision deliberately and keep adjusting the strategy to where you stand.",
      items: ["Exam roadmap & past-paper logic", "Oral exam simulation", "Live quiz, e.g. anatomy", "Exam guide"],
    },
    {
      title: "Stress & resilience",
      sub: "Pillar 3",
      short: "Study efficiently without putting your mental health at risk: handling exam anxiety, active breaks, mindset tools.",
      body: "Huge amounts of material in little time, fear of failure, often far from family and familiar surroundings, and the feeling of never having done enough. We teach methods that let you study efficiently without endangering your mental health: handle exam anxiety and setbacks resiliently, anchor active breaks and mindset tools in your routine. No short-term grind, but staying healthy and motivated all the way to your licence. Our workshops don't replace psychological or medical treatment. If anxiety keeps blocking you, contact the psychological counselling service at your university or your student services organisation.",
      items: ["Stress & resilience workshop", "Stress & resilience video series", "Coaching for exam anxiety", "Active breaks & mindset tools"],
    },
    {
      title: "Network",
      sub: "Pillar 4",
      short: "A community of medical students in Germany and at EU universities that pushes each other, shares knowledge and passes on tips from senior years.",
      body: "Which specialty suits me? Where do you find good clinical placements or a good place for the final practical year? Without contacts, good advice is often down to luck, and studying abroad without an established circle adds extra hurdles. We build a community of medical students in Germany and at EU universities that pushes, motivates and shares knowledge: in study sessions, exchange groups and with proven tips from senior students.",
      items: ["Study Together, every week", "Community Café, every week", "Guest lectures by doctors", "High-yield hour & Q&As"],
    },
  ],

  cost: {
    eyebrow: "What's at stake",
    line1: "A repeat year at a private or foreign university can easily cost",
    value1: "{lost}.",
    line2: "One month of medIQ lab:",
    value2: "from {monthlyYear}.",
    text: "The question isn't whether you can afford medIQ lab, but whether you can afford a lost year.",
  },

  offer: {
    eyebrow: "How to get in",
    title: "Two terms, everything included",
    subtitle: "One membership with community, workshops, video series, weekly live events, downloads and the AI study app.",
    plan: "Membership",
    badge: "All inclusive",
    blurb: "Community and all workshops. You only choose how long you commit.",
    per: "/ month",
    billing: "Billed monthly, cancel monthly after the minimum term, securely via Stripe.",
    included: [
      "Access to the community on Skool",
      "Workshop series, about twice per semester",
      "Video series on study strategies, resilience & finances",
      "Study Together & Community Café, every week",
      "Guest lectures by doctors & exam simulation",
      "Semester planner, study sheets & exam guide",
      "Our own AI study app",
    ],
    details: "See all details",
    note: "Payment securely via Stripe · no hidden costs",
    extra: "Optional extra: a personal study-plan session for {lernplan}.",
    extraCta: "Book a study plan",
  },

  faqTeaser: {
    eyebrow: "Before you decide",
    title: "The most common questions",
    items: [
      {
        q: "Is the price really worth it?",
        a: "Do the honest maths: one lost semester costs months of rent and living expenses, and at private or foreign universities a repeat year can easily cost {lost}. Measured against that, {monthly} a month pays for itself if it saves you a single lost semester.",
      },
      {
        q: "I study in Germany, does this fit?",
        a: "Yes, absolutely. medIQ lab is built for medical students in Germany and across the EU. The methods work regardless of location or curriculum, and you use workshops, live events, downloads and the AI study app online.",
      },
      {
        q: "How do sign-up and payment work?",
        a: "Securely via Stripe. You click a button, pay by card, Klarna or another payment method and right after that you receive your invitation to the medIQ lab community on Skool by email. You choose between a 12-month ({monthlyYear} a month) and a 3-month ({monthly} a month) minimum term, after that you can cancel monthly. You can cancel at any time via “Cancel contracts here” at the bottom of every page, effective at the earliest at the end of the minimum term.",
      },
    ],
    all: "All questions & answers",
  },

  cta: {
    eyebrow: "medIQ lab",
    title: "Study smarter from today, *not harder.*",
    subtitle: "Every semester you secure now is time and money you don't lose. Join the medIQ lab community and build your learning system with workshops, weekly live events and study sheets.",
    note: "Payment securely via Stripe · from {monthlyYear} a month, everything included · no hidden costs",
    secondary: "Programme & pricing",
  },

  video: {
    caption: "Meet us in under a minute",
    play: "Play introduction video",
    alt: "Faith and Hannah introduce medIQ lab",
    unsupported: "Your browser can't play this video.",
    min: "min",
  },

  chat: {
    name: "medIQ lab assistant",
    status: "Automated chat, replies instantly",
    open: "Open medIQ lab assistant",
    close: "Close chat",
    teaser: "Is medIQ lab right for you? Ask me, I'll help you in under a minute. 👋",
    cta: {
      methode: "How the method works",
      methode2: "See the method",
      programm: "Programme & pricing",
      programm2: "See the programme",
      kontakt: "Go to contact page",
    },
    options: {
      fear: "Anxious about my next exam",
      method: "I study a lot, nothing sticks",
      cost: "Avoid a repeat year",
      price: "What does it cost?",
      priceExact: "What exactly does it cost?",
      who: "Who is it for?",
      fit: "Is it right for me?",
      contact: "I'd rather ask a real person",
      restart: "Start over",
    },
    nodes: {
      start: ["Hey 👋 In under a minute I'll show you whether medIQ lab is right for you.", "What describes you best right now?"],
      fear: [
        "I know that feeling, and it's almost never a knowledge problem.",
        "At medIQ lab you get exam strategy, past-paper logic and concrete tools against the pressure, so you walk in calmer.",
      ],
      method: [
        "Then it's almost always the method, not the effort.",
        "With active recall and spaced repetition you retain the material longer, instead of reading it three times and forgetting it again.",
      ],
      cost: [
        "Understandable, that's the most expensive way to lose time.",
        "A repeat year at a private or foreign university can easily cost {lost}. medIQ lab costs from {monthlyYear} a month and is designed to save you exactly that.",
      ],
      price: [
        "Two terms, everything included:",
        "{monthlyYear} a month with a 12-month or {monthly} a month with a 3-month minimum term, then cancel monthly. Community and all workshops are included.",
        "Plus: video series, weekly live events, guest lectures by doctors, exam simulations, downloads and the AI study app.",
        "Payment runs securely via Stripe and you get access to the community by email. If you like, you can add a personal study-plan session for {lernplan}.",
      ],
      who: [
        "For medical students in Germany and across the EU, at public or private universities, from the first semester to final exams.",
        "If you study a lot and still feel it's not enough: this is for you.",
      ],
      contact: ["Of course. Just write to us via the contact page, we answer honestly and without sales pressure."],
    },
  },

  pageMethode: {
    title: "Study method for medical school: the 4 pillars",
    description:
      "How medIQ lab brings retrieval practice and spaced repetition into medical school: learning system, exam strategy, stress & resilience and network.",
    intro: {
      eyebrow: "The method",
      title: "A method with a foundation, *not gut feeling.*",
      lead: "medIQ lab isn't a collection of motivational quotes. It's built on how learning works and how to apply that consistently in medical school.",
      ctaProgramm: "See the programme",
    },
    problem: {
      eyebrow: "Sound familiar?",
      title: "It's not because you study too little.",
      lead: "Most medical students work hard, but rarely with a system that truly carries them. That's exactly where medIQ lab comes in.",
      imageAlt: "Focused student at a laptop",
      pains: [
        { title: "Buried under the sheer volume", body: "Thousands of pages, hundreds of lectures, and nobody shows you what's actually exam-relevant." },
        { title: "Studying without a system", body: "You read, highlight, read again, and forget it all by exam day. Effort without method evaporates." },
        { title: "Exam anxiety & blackouts", body: "You actually know the material, but under pressure it's suddenly gone." },
        { title: "Looming resits", body: "One failed attempt and the whole semester wobbles. And the fear follows you into every study session." },
        { title: "Lost semesters & lost time", body: "Every lost semester means more rent, more living costs, a later start to your career." },
        { title: "High tuition fees abroad", body: "At private and foreign universities a repeat year can easily cost {lost}, on top of everything else." },
      ],
      quote: "This isn't a talent problem. It's a *method problem*.",
      quoteSub: "And methods can be learned, faster than you think.",
    },
    principles: {
      eyebrow: "The four pillars",
      title: "Your success in med school rests on four pillars.",
      lead: "Learning system, exam strategy, stress & resilience and network. They form the foundation of lasting success, and we help you improve each one deliberately. That's the difference between studying harder and studying smarter.",
      research: "The learning strategy workshops draw on studies of retrieval practice ([Roediger & Karpicke 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x); [Karpicke & Roediger 2008](https://doi.org/10.1126/science.1152408)) and a meta-analysis of spaced learning ([Cepeda et al. 2006](https://doi.org/10.1037/0033-2909.132.3.354)).",
    },
    practice: {
      eyebrow: "In practice",
      title: "From principle to everyday studying",
      subtitle: "Principles alone don't pass exams. At medIQ lab they become concrete tools you apply from day one.",
      cta: "See everything included",
      items: [
        { title: "Anki, flashcards & AI study app", body: "Active recall and spaced repetition made concrete: cards that truly test the material, ready-made study sheets and our AI study app that supports your reviewing all the way to finals." },
        { title: "Personal study plans & weekly structure", body: "Principles become a plan: a weekly structure that holds up alongside clinic and part-time jobs, instead of good intentions that collapse after two weeks." },
        { title: "Past-paper analysis & oral exam simulation", body: "Recognise exam patterns, derive the focus areas and rehearse the oral exam under realistic conditions, so you don't go in blind." },
        { title: "Tools for your mind", body: "You meet exam anxiety, pressure and procrastination with methods that work when it counts, not with “pull yourself together”." },
      ],
    },
    cta: {
      eyebrow: "Ready?",
      title: "Start studying with *method* today.",
      subtitle: "The principles are half the battle, the other half is putting them into practice with a system and a community. That's exactly what medIQ lab is for.",
      secondary: "Programme & pricing",
    },
  },

  pageProgramm: {
    title: "Programme and price of the membership",
    description:
      "Live workshops about twice a semester, weekly Study Together and Community Café, oral exam simulations and study sheets in one membership.",
    intro: {
      eyebrow: "The programme",
      title: "Your complete system, *from learning system to final exams.*",
      lead: "One membership, everything included: workshop series, video series, weekly live events like Study Together and Community Café, guest lectures by doctors, oral exam simulations, downloads and our own AI study app. For medical students in Germany and across the EU, private or public.",
      ctaMethod: "See the method first",
    },
    vsl: {
      eyebrow: "Under a minute, well spent",
      title: "Faith and Hannah introduce medIQ lab",
      subtitle: "In under a minute you'll learn who's behind medIQ lab, what awaits you in the community and why we do this. Straight from the founders.",
      ctaAbout: "More about us",
    },
    modules: {
      eyebrow: "What you get",
      title: "Everything inside the membership",
      lead: "This is how the four pillars become concrete: workshop series, video series, weekly live events and ready-made downloads, plus our own AI study app. All in one price.",
      imgHeart: "Anatomical heart model",
      imgMicroscope: "Microscope in a lab",
      appTitle: "Plus: our own AI study app",
      appBody: "Quiz yourself, review, structure: the medIQ lab AI study app accompanies you between events and is included in the membership.",
      note: "All dates, recordings and materials are in the members' area, directly in the medIQ lab community on Skool.",
    },
    formats: [
      {
        title: "Workshop series",
        sub: "About twice per semester, live",
        items: ["2 to 3 workshops on learning strategies", "Workshop on stress & resilience", "Workshop on finances, insurance & more"],
      },
      {
        title: "Video series",
        sub: "Complementing every workshop",
        items: ["Learning strategies, study apps & optimising your studies", "Stress & resilience", "Finances, insurance & more"],
      },
      {
        title: "Live events",
        sub: "Every week",
        items: [
          "Study Together, at least once a week",
          "Community Café, once a week",
          "Study-plan sessions & Q&As",
          "Live quiz, e.g. anatomy",
          "Guest lectures by doctors",
          "Oral exam simulation",
          "High-yield hour on topics from the community",
          "Clinical case discussions (coming soon)",
        ],
      },
      {
        title: "Downloads",
        sub: "Ready to use",
        items: ["Semester planner", "Study sheets, starting with muscles & skeleton", "Exam guide"],
      },
    ],
    pricing: {
      eyebrow: "How to get in",
      title: "Two terms, everything included",
      subtitle: "One membership with everything you need: community and all workshops included. Payment runs securely via Stripe, the community itself is on Skool.",
      imgAlt: "Group of students in conversation",
      badge: "All inclusive",
      plan: "Membership",
      blurb: "Your complete system, month after month. Community and all workshops are included.",
      per: "/ month",
      billing: "Billed monthly, cancel monthly after the minimum term, securely via Stripe.",
      compare: "For comparison: a single lost semester quickly costs many times that in rent, living expenses and lost time. At private and foreign universities a repeat year can also easily cost {lost}. The membership pays for itself if it saves you a single lost semester.",
      included: [
        "Access to the medIQ lab community on Skool",
        "Workshop series: learning strategies, stress & resilience, finances",
        "Video series complementing every workshop",
        "Study Together & Community Café, every week",
        "Q&As, live quiz & study-plan sessions",
        "Guest lectures by doctors",
        "Oral exam simulations",
        "Semester planner, study sheets & exam guide",
        "Our own AI study app",
      ],
      ctaNote: "Cancel monthly after the minimum term · securely via Stripe · everything included",
      note: "Note: payment runs securely via Stripe. Right after that you receive your invitation to the community on Skool by email, where you find all content.",
    },
    cta: {
      eyebrow: "Get started",
      title: "Ready? *Then join the community.*",
      subtitle: "Payment runs securely via Stripe, and afterwards you find all content in the community on Skool.",
      secondary: "Open questions? See the FAQ",
    },
  },

  pageUeber: {
    title: "About us: founded by two medical students",
    description:
      "Faith and Hannah are fourth-year medical students and founded medIQ lab. Why we built it, who it's for and the principles we work by.",
    intro: {
      eyebrow: "Meet the founders",
      title: "Nobody should study *alone.*",
      lead: "Behind medIQ lab are Faith and Hannah, two medical students with a shared idea: to make medical school more structured, more effective and, above all, a little less stressful.",
    },
    who: {
      eyebrow: "Who we are",
      title: "Faith and Hannah",
      imgAlt: "Faith and Hannah, the founders of medIQ lab",
      p1: "We're two medical students with the same mission: to make learning simpler, more structured and more effective for students.",
      p2: "We know from our own experience what medical school feels like, and we turned that into a system that truly carries you: from the learning system to exam strategy to a community that makes the difference over the long haul.",
      quote: "More than studying. *A community.*",
      cta: "Meet the whole team",
    },
    labels: { year: "Year of study:", subjects: "Favourite subjects:", motivation: "What drives me", founderAlt: "{name}, founder of medIQ lab" },
    founders: [
      {
        name: "Hannah",
        file: "hannah.jpg",
        year: "4th year",
        subjects: ["Physiology", "Simulation Medicine"],
        motivation: "My motivation is the vision of making medical school less stressful, more efficient and more successful with targeted support. I want to give other students exactly the tools and knowledge I wish I'd had at the start of my own studies. Because nobody should have to fight through the extreme daily grind alone.",
      },
      {
        name: "Faith",
        file: "faith.jpg",
        year: "4th year",
        subjects: ["Simulation Medicine", "Pathophysiology"],
        motivation: "My motivation is to support students so that as few of them as possible fail their exams. Especially in the first year, many painstakingly test different approaches. If you find the right learning strategy early, you fail fewer exams and save valuable time, money and nerves.",
      },
    ],
    mission: {
      eyebrow: "Our mission",
      title: "Fewer lost semesters. More students who graduate.",
      lead: "Every lost semester costs not only time but money, nerves and often a piece of self-confidence. At private and foreign universities, a repeat year can easily cost {lost}. It doesn't have to be that way.",
      points: [
        "Finding your own learning path, together with you.",
        "Creating a space where you support each other and learn from one another.",
        "Building a study-life balance that later becomes a work-life balance.",
      ],
      quote: "Good medicine needs people who last, *not people who burn out.*",
    },
    pillarsSection: {
      eyebrow: "Our concept",
      title: "The four pillars of success in med school",
      subtitle: "Learning system, exam strategy, stress & resilience and network. They form the foundation of lasting success, and we help you improve each one deliberately.",
      cta: "See programme & pricing",
    },
    values: {
      eyebrow: "What guides us",
      title: "Four principles we take seriously",
      subtitle: "They're not just written here, they decide how we build content and how we communicate with you.",
      items: [
        { title: "Science over gut feeling", body: "We build on principles backed by learning psychology, not on motivational quotes or the next miracle tool." },
        { title: "Method over the talent myth", body: "Passing isn't a question of innate genius but of learnable systems. That takes the pressure off and makes you independent." },
        { title: "Honesty over hype", body: "No guaranteed-pass promises, no fake scarcity. We tell you what's realistic, and what isn't." },
        { title: "Together over going it alone", body: "Med school is a marathon. A community that carries you and keeps you accountable makes the difference over the long haul." },
      ],
    },
    cta: {
      eyebrow: "Join us",
      title: "Become part of *medIQ lab.*",
      subtitle: "If this convinces you, the best next step is the simplest: join the community and get going.",
      secondary: "See the method",
    },
  },

  pageTeam: {
    title: "Team: founders Faith and Hannah",
    description:
      "Founders Faith and Hannah, coach Daniela, and Jessi from the social media team: meet the people behind medIQ lab and who does what.",
    intro: {
      eyebrow: "The team",
      title: "The people behind *medIQ lab.*",
      lead: "Behind medIQ lab are medical students Faith and Hannah. They're supported by Daniela for relaxation and coaching, and by Jessi for social media.",
    },
    leads: [
      { name: "Faith", role: "Founder & medical student", file: "faith.jpg" },
      { name: "Hannah", role: "Founder & medical student", file: "hannah.jpg" },
    ],
    team: [
      { name: "Daniela", role: "Heilpraktikerin (licensed non-medical practitioner in Germany), relaxation therapist, life & business coach", file: "daniela.jpg" },
      { name: "Jessi", role: "Social media", file: "jessi.jpg" },
    ],
    cta: {
      eyebrow: "Get to know us",
      title: "Become part of *medIQ lab.*",
      subtitle: "Real people stand behind medIQ lab and accompany you through your studies. Join the community and get to know us.",
      secondary: "See the method",
    },
  },

  pageFaq: {
    title: "FAQ: cost, sign-up and how it works",
    description:
      "What medIQ lab costs, how sign-up works, whether there's a campus discount and whether it fits if you study in Germany: answers at a glance.",
    intro: {
      eyebrow: "FAQ",
      title: "Frequently asked questions about medIQ lab",
      lead: "The most common questions about the process, access and pricing, answered honestly.",
      ctaContact: "Question not covered? Contact us",
    },
    items: [
      {
        q: "Who is medIQ lab for?",
        a: "For medical students in Germany and across the EU, at public or private universities, from the first semester to final exams. If you study a lot and still feel it's not enough, if you want to pass exams with confidence and avoid expensive delays, you're in the right place.",
      },
      {
        q: "Does it also work if I study in Germany?",
        a: "Yes, absolutely. medIQ lab is built for both. The methods work regardless of location or curriculum, and you use workshops, live events, downloads and the AI study app online, whether you study in Heidelberg, Vienna or Pécs.",
      },
      {
        q: "What does the membership cost?",
        a: "You choose between two terms: {monthlyYear} a month with a 12-month minimum term or {monthly} a month with a 3-month minimum term, then cancel monthly. Everything included: community, workshop series, video series, weekly live events like Study Together and Community Café, guest lectures, exam simulations, downloads and the AI study app. There are no hidden costs. If you like, you can add a personal study-plan session for {lernplan}. You'll find every format in detail in the [membership programme](/en/programm/).",
      },
      {
        q: "Are there discounts?",
        a: "Yes, there's a campus discount. Just ask us about it in the community or via the [contact page](/en/kontakt/).",
      },
      {
        q: "Is the price really worth it?",
        a: "Do the honest maths: a single lost semester costs you months of rent and living expenses plus a later start to your career. At private and foreign universities a repeat year can also easily cost {lost}. Measured against that, {monthly} a month is an investment that pays for itself if it saves you a single lost semester.",
      },
      {
        q: "How do sign-up and payment work?",
        a: "Payment runs securely via Stripe. You click one of the buttons, pay by card, Klarna or another payment method and right after that you receive your invitation to the medIQ lab community on Skool by email. You choose between a 12-month ({monthlyYear} a month) and a 3-month ({monthly} a month) minimum term, after that you can cancel monthly. You can cancel at any time via “Cancel contracts here” at the bottom of every page, effective at the earliest at the end of the minimum term.",
      },
    ],
    cta: {
      eyebrow: "Still have questions?",
      title: "All clear? *Then let's go.*",
      subtitle: "If your question is still open, drop us a line, we'll help you before you decide.",
      secondary: "Get in touch",
    },
  },

  pageKontakt: {
    title: "Contact: questions about the membership",
    description: "Write to us via the form or at info@mediq-lab.de. We usually reply within a few working days; the fastest way is the community on Skool.",
    intro: {
      eyebrow: "Contact",
      title: "Talk to us *before you decide.*",
      lead: "Whether it's about the method, the membership, the campus discount or access: we answer honestly and without sales pressure. The fastest way to reach us is directly in the community.",
    },
    community: {
      title: "Community on Skool",
      body: "The quickest way: ask your question directly in the medIQ lab community, often other members answer too.",
      cta: "Go to the community",
    },
    email: { title: "Email", body: "Prefer the classic way? Write to us directly." },
    booking: { title: "Book a call", body: "Free intro call, 30 minutes: together we look at where you stand and what would help you most.", cta: "Pick a time" },
    note: "We usually reply within a few working days. Payment runs securely via Stripe and you get access to the community by email.",
    form: {
      title: "Write to us",
      sub: "We'll get back to you personally.",
      honeypot: "Leave empty:",
      name: "Name",
      email: "Email",
      topic: "What's it about?",
      optional: "(optional)",
      topicPlaceholder: "e.g. question about the membership",
      message: "Message",
      submit: "Send message",
      consent: "By submitting you agree to the processing of your details for handling your request (see privacy policy).",
    },
  },

  pageKuendigen: {
    title: "Cancel contracts here",
    description: "Cancel your medIQ lab membership or your AI study app subscription online. You'll receive a confirmation by email.",
    intro: {
      eyebrow: "Cancellation",
      title: "Cancel contracts *here.*",
      lead: "Here you can cancel your membership in the medIQ lab community or your AI study app subscription. Fill in the fields and click “Cancel now”. We'll confirm receipt by email. If you chose a minimum term, the membership ends at the earliest at the end of it, after that at the end of the current month.",
    },
    form: {
      title: "Your cancellation",
      honeypot: "Don't fill this out:",
      contract: "Which contract would you like to cancel?",
      contractCommunity: "medIQ lab community (membership)",
      contractApp: "medIQ lab AI study app (subscription)",
      name: "First and last name",
      email: "Email address",
      emailHint: "The address you used when signing up.",
      type: "Type of cancellation",
      typeOrdinary: "Regular cancellation",
      typeExtraordinary: "Termination for cause",
      reason: "Reason",
      reasonHint: "Only needed for a termination for cause.",
      date: "As of when?",
      dateNext: "At the earliest possible date",
      dateCustom: "As of a specific date",
      dateLabel: "Date",
      submit: "Cancel now",
      note: "After sending, you'll see your cancellation with date and time and can save it. We'll send the confirmation of receipt to your email address.",
    },
    mail: {
      hello: "Hello",
      intro: "we hereby confirm receipt of your cancellation with medIQ lab.",
      term: "Please note: if your membership is still within its minimum term, it ends at the earliest when the term ends. We'll confirm the exact end date by email.",
      end: "Your membership ends on",
      access: "Until then you keep full access to the community.",
      received: "Received on",
      contract: "Contract",
      type: "Type of cancellation",
      date: "As of",
      reason: "Reason",
      email: "Email",
      questions: "If you have any questions, simply reply to this email.",
      regards: "Best regards",
      team: "Faith and Hannah from medIQ lab",
      company: "medIQ lab is a brand of schlenker advisory GmbH, Albert-Einstein-Str. 7, 97990 Weikersheim, Germany",
    },
    danke: {
      title: "We've received your cancellation.",
      lead: "Thank you. Within a few minutes you'll receive the confirmation with the exact end date of your membership by email.",
      summary: "Your details",
      received: "Received on",
      print: "Save or print confirmation",
      back: "Back to the homepage",
      empty: "We've received your cancellation. You'll get the confirmation with all details by email.",
    },
  },

  pageWiderrufen: {
    title: "Withdraw from contract",
    description: "Withdraw from your contract with medIQ lab online within the withdrawal period. You'll receive the confirmation of receipt by email right away.",
    intro: {
      eyebrow: "Withdrawal",
      title: "Withdraw from *your contract.*",
      lead: "Here you can withdraw from a contract with medIQ lab within the 14-day withdrawal period. Fill in the fields and click “Confirm withdrawal”. We'll send you the confirmation of receipt with date and time by email.",
    },
    form: {
      title: "Your withdrawal",
      honeypot: "Don't fill this out:",
      contract: "Which contract would you like to withdraw from?",
      contractCommunity: "medIQ lab community (membership)",
      contractLernplan: "Personal study plan session",
      contractApp: "medIQ lab AI study app (subscription)",
      name: "First and last name",
      email: "Email address",
      emailHint: "The address you used for the contract. We'll send the confirmation of receipt there.",
      ordered: "Ordered on (optional)",
      note: "Note (optional)",
      noteHint: "For example an order number, so we can find your contract faster.",
      submit: "Confirm withdrawal",
      after: "After sending, you'll see your withdrawal with date and time and can save it. We'll send the confirmation of receipt to your email address right away.",
      info: "The deadline and consequences of withdrawal are explained in our",
      infoLink: "withdrawal policy",
    },
    mail: {
      hello: "Hello",
      intro: "we hereby confirm receipt of your withdrawal with medIQ lab.",
      received: "Received on",
      statement: "Your statement",
      statementText: "I hereby withdraw from the contract I concluded for",
      ordered: "Ordered on",
      note: "Note",
      name: "Name",
      email: "Email",
      next: "What happens next is described in our withdrawal policy (in German):",
      questions: "If you have any questions, simply reply to this email.",
      regards: "Best regards",
      team: "Faith and Hannah from medIQ lab",
      company: "medIQ lab is a brand of schlenker advisory GmbH, Albert-Einstein-Str. 7, 97990 Weikersheim, Germany",
    },
    danke: {
      title: "We've received your withdrawal.",
      lead: "Thank you. We'll also send you the confirmation of receipt with all details by email.",
      summary: "Your details",
      received: "Received on",
      statement: "Statement",
      print: "Save or print confirmation",
      back: "Back to the homepage",
      empty: "We've received your withdrawal. You'll get the confirmation with all details by email.",
    },
  },

  pageShop: {
    title: "Shop: Anatomy Survival Guide and study plan",
    description:
      "The medIQ lab Anatomy Survival Guide comes out in December in German and English. Plus: personal study-plan sessions and a free intro call.",
    intro: {
      eyebrow: "Shop",
      title: "Study material from us, *for your exams.*",
      lead: "Digital products and personal support from Faith and Hannah. First up: our Anatomy Survival Guide.",
    },
    product: {
      badge: "Coming December 2026",
      eyebrow: "Digital product",
      name: "Anatomy Survival Guide",
      lead: "For many students, anatomy is the first big hurdle in medical school. Our Survival Guide is designed to help you clear it: compact, in German and English, by medical students for medical students.",
      coverLabel: "Cover preview",
      langLabel: "Language edition",
      planned: "planned",
      langs: [
        { code: "DE", label: "Deutsch", cover: "Anatomie", planned: false },
        { code: "EN", label: "English", cover: "Anatomy", planned: false },
        { code: "CZ", label: "Čeština", cover: "Anatomie", planned: true },
      ],
      facts: [
        { k: "Format", v: "Digital download" },
        { k: "Languages", v: "German, English (Czech planned)" },
        { k: "Release", v: "December 2026" },
        { k: "Price", v: "announced at launch" },
      ],
      contentsTitle: "What's inside",
      contentsNote: "Table of contents and sample pages will follow once the guide is finished.",
      buy: "Available from December",
    },
    waitlist: {
      title: "Let me know when it's out",
      sub: "We'll email you as soon as the guide is available.",
      honeypot: "Leave empty:",
      email: "Email",
      lang: "Language edition",
      submit: "Notify me",
      consent:
        "By submitting you agree that we store your email address to let you know when the guide launches (see privacy policy). You can withdraw your consent at any time.",
    },
    services: {
      eyebrow: "Personal support",
      title: "Prefer to work *with us directly?*",
      subtitle: "Besides digital products, we also support you personally. You book appointments directly in our calendar.",
      items: [
        {
          price: "free",
          title: "One-to-one intro call",
          duration: "30 minutes",
          body: "Together we look at where you stand and what would help you most right now. No obligation.",
          cta: "Pick a time",
        },
        {
          price: "{lernplan}",
          title: "Personal study-plan session",
          duration: "60 minutes, paid when booking",
          body: "We create your study plan with you, tailored to your exams and your everyday life.",
          cta: "Book a session",
        },
        {
          price: "from {monthlyYear} / month",
          title: "medIQ lab community",
          duration: "",
          body: "Workshops, live events, study sheets and exchange with other medical students on Skool.",
          cta: "Go to the community",
        },
      ],
      note: "You book appointments via Cal.com, you pay the membership securely via Stripe.",
    },
  },

  legal: {
    impressum: "Legal notice",
    datenschutz: "Privacy policy",
    agb: "Terms and conditions",
    widerrufsbelehrung: "Right of withdrawal",
    notice: "This page is provided in German, the language of the operating company's legal seat.",
  },

  /** Hinweis unter den Kauf-Buttons (Preis-Karten): AGB und Widerrufsbelehrung vor dem Kauf */
  kaufHinweis: {
    a1: "Our ",
    agb: "terms and conditions",
    a2: " apply to your purchase. Right of withdrawal: ",
    wr: "withdrawal policy",
    a3: ".",
  },

  /** Laufzeiten der Mitgliedschaft (Preis-Karten, seit 06.12.2026) */
  plans: {
    per: "/ month",
    after: "Then cancel monthly",
    jahr: {
      name: "12 months",
      badge: "€60 less per year",
      term: "12-month minimum term",
      total: "{total} for the first 12 months",
      cta: "Choose 12 months",
    },
    flex: {
      name: "3 months",
      badge: "",
      term: "3-month minimum term",
      total: "{total} for the first 3 months",
      cta: "Choose 3 months",
    },
  },
};

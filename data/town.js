// Content for MildRinrada Town. Edit this file to add projects; the scene and the list view read from it.
//
// Placement uses the town grid: 1 unit = 1 road tile. `pos` is [x, z], `rot` is in degrees.
// Two streets run along x: Main Street at z = 0 and Park Street at z = 3.
// Row 1 (tall buildings) sits behind Main Street at z ≈ -1.3; row 2 sits between the streets at z ≈ 1.6.
//
// Images: every project folder in assets/projects/<id>/ already holds template images (01.png, 02.png, …).
// Overwrite them with your screenshots and keep the file names. To add more, drop 04.png next to them
// and add a line to that place's media.images below. See assets/projects/README.md.
//
// status: 'live' (lights on at night), 'building' (scaffolding, optional progress) or null (no badge)
// type (home page label and order in More projects): 'client' (real work for a client), 'demo' (a full-stack demo
// anyone can try), 'personal' (my own project), 'design' (Figma) or 'university' (KMITL work, folded under Earlier work)
// full: a full-page screenshot (and its sm/ copy) that scrolls slowly on hover; the normal still shows when it is missing
// why: one or two sentences on why a business needs this kind of system (or, for coursework, the problem it explored),
// read before the feature list on the home page and in the town's panel. Thai: th.places[id].why
// media.loop: { src, poster } a short silent clip shown in Selected work instead of the first screenshot
// icon: a file name in assets/icons/ (Fluent UI System Icons, colour set, MIT licence)

export const site = {
  name: 'Rinrada',
  nickname: 'Mild',
  // The name at the top of the CV (cv.html). Taken from the LinkedIn address: check the spelling.
  fullName: 'Rinrada Laiad',
  role: 'Full-Stack Developer',
  github: 'https://github.com/MildRinrada',
  url: 'https://mildrinrada.github.io/', // printed on the CV as the interactive version
  email: 'mildppgd@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rinrada-laiad-375b95282/',
  // The CV as a PDF, English only and one A4 page. It is printed from cv.html, which reads this file: after
  // changing anything here, run  node tools/make-cv.mjs  to print it again. Empty = the buttons print the page instead.
  resume: 'assets/Rinrada-Laiad-Resume.pdf',
  // The projects on the CV, in order, each with its one-line `cv` text (below).
  cvProjects: ['customer-service', 'mrta-learning-center', 'happy-paws-clinic', 'securesight'],
  // What only the CV shows. phone: printed first in the contact line when set, e.g. '08x-xxx-xxxx'. The CV PDF is
  // public on the site, so the number would be too.
  // The featured projects on the home page (index.html), in order, when the link names no role.
  // the three projects told in full on the home page; every other project is a small card below them
  featured: ['dark-grill', 'learndeck', 'customer-service'],
  cv: {
    phone: '',
    school: "King Mongkut's Institute of Technology Ladkrabang",
    degree: 'Bachelor of Science, Computer Science, GPAX 3.56 / 4.00 (First Class Honors)',
    technical: [
      { label: 'Programming & Development', items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'PHP', 'C#', 'SQL', 'HTML', 'CSS'] },
      { label: 'Frameworks & Libraries', items: ['Next.js', 'React', 'NestJS', 'Django', 'FastAPI', 'Flask', 'ASP.NET Core', 'Angular', 'Gin', 'Tailwind CSS'] },
      { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'Redis'] },
      { label: 'Tools & Platforms', items: ['Node.js', 'Docker', 'Nginx', 'Git', 'GitHub', 'n8n', 'OWASP ZAP'] },
      { label: 'Design & Creative', items: ['Figma', 'Photoshop', 'Blender'] },
    ],
    soft: ['Responsibility', 'Open-mindedness', 'Logical Reasoning', 'Curiosity', 'Optimism', 'Divergent Thinking', 'Team Collaboration', 'Leadership Potential'],
    languages: ['Thai (Native)', 'English (Intermediate)'],
  },

  // Links sent with ?to=Company open on a one-card summary: why you fit the role, three projects, when and where
  // you can work, and the résumé and contact buttons. Empty fields stay hidden.
  // based: where you work from, e.g. 'Bangkok' (Thai: add based to site in data/town.th.js).
  // workModes: any of 'onsite', 'hybrid', 'remote'.
  // There is deliberately no start date here: the source is public, and a date would say you're looking.
  // Put it in the link you send instead: &start=now, &start=30 (days of notice) or &start=2026-12-01.
  based: 'Nonthaburi',
  openTo: 'Full-Stack roles', // the home page's first line: experience, where, and the work I'm after
  workModes: [], // TODO

  // Visit counts with GoatCounter (free, no cookies). Sign up at https://www.goatcounter.com and put your
  // site code here, e.g. 'mildrinrada' for mildrinrada.goatcounter.com. Empty = off. See js/analytics.js.
  // Keep your own visits out by opening the site once with ?notrack=1.
  analytics: { goatcounter: '' },

  // "Send me a message" form via EmailJS (free, 200 emails a month). Fill all three from emailjs.com
  // (Email Services → Service ID, Email Templates → Template ID, Account → Public Key). Empty = no form.
  // The template can use {{from_name}}, {{reply_to}}, {{company}}, {{message}} and {{page}}.
  contact: { emailjs: { serviceId: '', templateId: '', publicKey: '' } },
  photo: 'assets/profile/photo.png', // Your photo: square, about 800 × 800. Overwrite the template file.
  // The little character who walks around town and opens About me when clicked.
  // 12 to choose from: characters/character-female-a … f and characters/character-male-a … f.
  // Preview them live: press the ` key to open the terminal and type  avatar list
  avatar: 'characters/character-female-e.glb',
  about: {
    headline: 'I build web apps end to end, from the storefront down to the database.',
    bio: [
      'I care about intuitive, scalable and user-focused web applications, and I like owning the whole path: understanding requirements with stakeholders, designing the API, and shipping both the frontend and the backend.',
      'I also design and build my own platforms to go deeper on architecture, security and developer experience.',
      'My goal is to grow into a technical leader who ships high-quality systems and helps the team around them do the same.',
    ],
    education: { degree: 'B.Sc. Computer Science, First Class Honors (GPAX 3.56)', school: "Faculty of Science, King Mongkut's Institute of Technology Ladkrabang (KMITL)" },
    // Review this list: it combines your CV with the stacks used in your projects.
    skills: [
      { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'PHP', 'C#', 'SQL', 'HTML', 'CSS'] },
      { label: 'Frameworks', items: ['Next.js', 'React', 'Node.js', 'NestJS', 'Django', 'FastAPI', 'Flask', 'ASP.NET Core', 'Angular', 'Gin', 'Tailwind CSS'] },
      { label: 'Data & infra', items: ['PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Nginx', 'Git', 'GitHub'] },
      { label: 'Tools', items: ['n8n', 'OWASP ZAP', 'Herd', 'XAMPP', 'Adobe Photoshop'] },
    ],
    // The home page shows skills in two levels rather than one long list. Only the ones a project on the page
    // uses are shown, each as a button that lists those projects (js/home.js, skillTiers). The rest stay here and
    // come back by themselves once a project's `layers` name them. Hidden now: Git, n8n and OWASP ZAP (no project
    // lists them; they are in the Bookdose entry under Experience) and NestJS (only in MewBark AI, which is hidden).
    skillTiers: [
      { label: 'Often in my own projects', items: ['Next.js', 'TypeScript', 'React', 'Node.js', 'NestJS', 'Go', 'Gin', 'C#', 'ASP.NET Core', 'Django', 'FastAPI', 'Angular', 'PostgreSQL', 'Redis', 'Nginx'] },
      { label: 'At work (Bookdose)', items: ['PHP', 'Laravel', 'Python', 'MySQL', 'Tailwind CSS', 'Docker', 'Git', 'n8n', 'OWASP ZAP'] },
    ],
  },

  // The three figures along the bottom of the home page's first screen (index.html), each a number and what it
  // means: facts someone can check in the projects below. Thai labels: site.proof in data/town.th.js.
  // Outcomes an HR reader can weigh, not counts of code. Years at work are already in the line under the name.
  proof: [
    { value: '3', label: 'organisations use systems I build at Bookdose: MRTA, a school and a foundation' },
    { value: '6', label: 'live demos anyone can open and try: Dark Grill, Happy Paws, Horizon Hotel, LearnDeck, SAENG COFFEE and HOM COFFEE' },
    { value: '3.56', label: 'GPAX, First Class Honors at KMITL' },
  ],
  // The tall photo in the middle of the home page's first screen, behind which DEVELOPER is set large.
  // heroCutout, the same photo with its background removed (transparent WebP, cropped at the knees and faded out),
  // stands in front of the word with no frame. Set heroCutout to null to go back to heroPhoto in an arched frame.
  heroPhoto: { src: 'assets/profile/hero.jpg', small: 'assets/profile/hero-sm.jpg', width: 1029, height: 1591 },
  heroCutout: { src: 'assets/profile/hero-cutout.webp', width: 827, height: 903 },

  // The ?to= card: three points and three projects for each role in the link (&role=frontend, backend, fullstack,
  // security or ai; fullstack when there's none). No company is named anywhere, so the source says nothing about
  // where you've applied. Thai points: site.pitch in data/town.th.js.
  pitch: {
    fullstack: {
      points: [
        'Ships whole features end to end: Next.js and React on top, APIs in Python, Go, C# or Node.js, PostgreSQL underneath.',
        'Builds large systems and keeps them tested: 585 tests in Customer Service, 766 in Happy Paws.',
        'Full-Stack Developer at Bookdose since July 2025, working with stakeholders on web apps for government agencies.',
      ],
      picks: ['customer-service', 'dark-grill', 'happy-paws-clinic'],
    },
    backend: {
      points: [
        'APIs that stay organised as they grow: about 400 routes in Customer Service, and 145 endpoints behind strict service and repository layers in KawaiiBake.',
        'Correctness enforced by the database: an exclusion constraint and Idempotency-Keys stop double bookings in Happy Paws, proven by concurrent tests.',
        'At home in Python (FastAPI, Django), Go (Gin), C# (ASP.NET Core) and Node.js (NestJS), with PostgreSQL, Redis and Docker.',
      ],
      picks: ['happy-paws-clinic', 'customer-service', 'kawaiibake'],
    },
    frontend: {
      points: [
        'Next.js and TypeScript in four full-stack projects, with API types generated from the backend so a contract change shows up as a type error (KawaiiBake).',
        'Designs as well as builds: MildTutor on my own and K-Pop Mart with a university team, both in Figma.',
        'This town is a frontend sample too: three.js without a framework, a list view when 3D can’t run, reduced-motion support, Thai and English.',
      ],
      picks: ['kawaiibake', 'happy-paws-clinic', 'mildtutor'],
    },
    security: {
      points: [
        'Built SecureSight, a passive web scanner that ranks findings by CVSS score and likelihood instead of just listing them.',
        'Security by default: a database per organisation, passkeys, two-step sign-in and a CSP nonce on every page (Customer Service); httpOnly sessions with refresh-token rotation (Happy Paws).',
        'Security testing with OWASP ZAP as part of delivery at Bookdose.',
      ],
      picks: ['securesight', 'customer-service', 'happy-paws-clinic'],
    },
    ai: {
      points: [
        'Thai NLP: an emotion classifier (Naive Bayes with attacut word segmentation), and a local WangchanBERTa service for character-consistency checks in FictionThai.',
        'LLM features with guard rails: each organisation brings its own key, and AI replies cite knowledge-base articles or hand the chat to a person (Customer Service).',
        'AI that assists rather than replaces: in FictionThai the writer accepts or rejects every suggestion, and no text leaves the machine.',
      ],
      picks: ['customer-service', 'fictionthai', 'thai-emotion-detection'],
    },
  },
};

// Layer kinds drive the blueprint view and the stack chips in the panel:
// frontend (top floor), backend (middle), infra (ground floor), data (basement, below the street)
export const LAYER_LABELS = {
  frontend: 'Frontend',
  backend: 'Backend',
  infra: 'Infra & tools',
  data: 'Database',
};

// gallery('kawaiibake', 3) → 01.png, 02.png, 03.png in assets/projects/kawaiibake/.
// Without captions the panel says "Cover" / "Screenshot 2". To describe a screen, write the list out instead:
//   media: { images: [{ src: 'assets/projects/kawaiibake/01.png', caption: 'Course page' }, …] }
const gallery = (id, count) => ({
  images: Array.from({ length: count }, (_, i) => ({ src: `assets/projects/${id}/${String(i + 1).padStart(2, '0')}.png` })),
});
// shots('happy-paws-clinic', [{ en, th }, …]) → 01.webp, 02.webp, … in assets/projects/happy-paws-clinic/, one caption each.
const shots = (id, captions) => ({
  images: captions.map((caption, i) => ({ src: `assets/projects/${id}/${String(i + 1).padStart(2, '0')}.webp`, caption })),
});

// The one-minute tour ("Tour the town" button): the buildings in the order the camera visits them,
// roughly in the order the work happened. Reorder freely; ids that are hidden or missing are skipped.
export const tour = [
  'kmitl',
  'laptop-recommendation',
  'thai-emotion-detection',
  'line-movie-bot',
  'kpop-mart',
  'mildtutor',
  'nk-digital-library',
  'thai-breastfeeding-center',
  'securesight',
  'kawaiibake',
  'fictionthai',
  'happy-paws-clinic',
  'customer-service',
  'dark-grill',
  'horizon-hotel',
  'learndeck',
  'saeng-coffee',
  'hom-coffee',
  'bookdose',
  'next-lot',
];

export const places = [
  // ---------------- row 1, behind Main Street ----------------
  {
    id: 'kmitl',
    kind: 'education',
    icon: 'certificate',
    logo: 'assets/logos/kmitl.webp', // beside the school on the home page (square, transparent)
    title: 'KMITL',
    tagline: 'B.Sc. Computer Science, First Class Honors',
    period: 'Aug 2020 – May 2024',
    location: 'Bangkok', // on the CV
    status: null,
    at: { pos: [-5.4, -1.35] },
    model: { file: 'commercial/building-n.glb', scale: 0.72 },
    summary: "Bachelor of Science in Computer Science with First Class Honors, Faculty of Science, King Mongkut's Institute of Technology Ladkrabang, 2020–2024. Where the road through town starts.",
    highlights: [
      'First Class Honors, with a cumulative GPA of 3.56 over 136 credits.',
      'Special problem project: Laptop Recommendation, a web app driven by a rule-based expert system.',
    ],
    layers: [],
    // The transcript, with the date of birth and student ID covered. Keep the unredacted original off the site.
    media: {
      images: [{ src: 'assets/projects/kmitl/transcript.pdf', type: 'pdf', caption: { en: 'Transcript of records', th: 'ใบแสดงผลการศึกษา' } }],
    },
  },
  {
    id: 'fictionthai',
    kind: 'project',
    type: 'personal',
    icon: 'book_open',
    title: 'FictionThai',
    tagline: 'Full-stack novel & writing platform',
    why:
      'Thai web fiction is read both as prose and as chat-style stories, and moving a story from one format to the other usually means rewriting every chapter. Writers also want help with spelling and consistency without sending their manuscript to an online AI service, so here the assistant runs locally and only suggests.',
    category: 'Solo full-stack project',
    status: 'building',
    statusNote: 'In development, running locally',
    at: { pos: [-3.6, -1.3] },
    model: { file: 'commercial/building-g.glb', scale: 1 },
    summary:
      'A Thai fiction platform I designed and built from scratch on my own. One story can be published as prose or as chat-style fiction, and switching format only changes metadata, never the original writing.',
    highlights: [
      'Flexible formats: one story supports both prose and chat-style content without rewriting a word.',
      'Guest-first reading, writer studios, multiple pen names and privacy-focused visibility controls.',
      'Community features with moderation and audit systems, plus secure file handling.',
      'AI as an assistant, not a replacement: Thai spelling, repetition, summarisation and character-consistency checks that writers accept or reject. AI runs locally and never trains on user content.',
      'API designed independently from the UI, ready for future mobile clients.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js', 'TypeScript', 'Tailwind CSS'] },
      { kind: 'backend', items: ['Go', 'Gin', 'FastAPI ML services (optional)'] },
      { kind: 'data', items: ['PostgreSQL', 'Redis'] },
    ],
    // Behind the build (written from the project's docs and code): the hard part, the choice and why, and the outcome.
    story: {
      problem:
        'One story has to work as prose and as chat-style fiction, and the writer must be free to switch at any time without losing a word. The AI has to stay a helper: no sentence changes unless the writer says so, and no manuscript leaves the machine.',
      choice:
        'Prose, chat messages and side notes live in their own tables, and the format is just a setting that picks which one readers see. One column holding either prose or serialised chat was rejected, because it turns every format switch into a rewrite. The AI only returns suggestions: a rule engine for Thai spelling, plus an optional local WangchanBERTa service for character consistency. An accepted suggestion goes through the normal edit path, so it lands in the revision history.',
      result:
        'Switching format is a single UPDATE that touches no chapter, with a round-trip test to prove it, and there is no conversion step to get wrong. There is deliberately no “accept all” for style edits: one click should never rewrite thirty sentences. Still to do: restoring old revisions, and moving files from local disk to S3.',
    },
    links: { live: '', repo: '' },
    media: shots('fictionthai', [
      { en: 'Home: featured stories, categories and the popular shelf', th: 'หน้าแรก: เรื่องแนะนำ หมวดหมู่ และเรื่องยอดนิยม' },
      { en: 'Story page: cover, stats, synopsis, tags and chapters', th: 'หน้าเรื่อง: ปก สถิติ เรื่องย่อ แท็ก และสารบัญ' },
      { en: 'Prose chapter reader with reading controls', th: 'หน้าอ่านตอนแบบร้อยแก้ว พร้อมแถบปรับการอ่าน' },
      { en: 'Chat-style chapter reader', th: 'หน้าอ่านตอนแบบแชต' },
      { en: 'Writer studio editor with the writing assistant', th: 'หน้าเขียนในสตูดิโอนักเขียน พร้อมเครื่องมือช่วยเขียน' },
      { en: 'Community feed with reader and writer posts', th: 'หน้าชุมชน โพสต์จากนักอ่านและนักเขียน' },
    ]),
  },
  {
    // Written from C:\Customer Service Github (README, docs/architecture.md, docs/features, docs/security).
    id: 'customer-service',
    kind: 'project',
    type: 'client',
    icon: 'chat_multiple',
    title: 'Bookdose Customer Service',
    short: 'Customer Service', // the pin label in town
    tagline: 'Customer service platform for many organisations',
    why:
      'When a team answers LINE, Facebook, Instagram, email and web chat in separate apps, messages slip through and nobody can see whether a promised reply went out on time. One inbox with SLAs puts every conversation and every deadline in one place, and a database for each organisation keeps one client\'s customers away from another\'s.',
    cv: 'A multi-tenant customer service platform with a database per organisation: web chat, LINE, email, Facebook and Instagram in one inbox, SLAs, a knowledge base and AI reply drafts. About 400 API routes and 585 automated tests.',
    category: 'Full-stack project',
    status: null,
    at: { pos: [-1.8, -1.3] },
    model: { file: 'commercial/building-f.glb', scale: 1 },
    summary:
      'A Thai customer service platform where many organisations share one system, each with its own database. Teams answer web chat, LINE, email, Facebook and Instagram from one inbox, work tickets against SLAs, and lean on a knowledge base, automations, reports and AI. Customers get a support page, guest chat, a chat button for their own website, and one account that works with every organisation.',
    highlights: [
      'About 400 API routes across 29 backend modules, covered by 585 automated tests.',
      'Inbox and tickets: every channel in one place, internal notes and @mentions, six ticket states, SLAs with business hours and holidays, auto-assignment, escalation, macros, CSAT surveys and auto-close.',
      'AI that each organisation connects with its own key: reply drafts that cite knowledge-base articles, rewriting, tag and priority suggestions, a chatbot on web, LINE and email, an assistant that can act on tickets, summaries, sentiment and translation.',
      'Reports that forecast ticket volume and the staff needed each day, plus team-spirit touches: an inbox weather forecast, a kudos wall, monthly recaps and achievements.',
      'Security in depth: a separate SQLite database per organisation, encrypted secrets, passkeys and two-step sign-in, CSRF protection, a fresh CSP nonce on every page, rate limits, Turnstile, honeypots and honeytokens.',
      'Next.js forwards every /api call and WebSocket to FastAPI, where one catch-all route feeds a custom dispatcher: access-level middleware, then controller, service and repository.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Query'] },
      { kind: 'backend', items: ['Python', 'FastAPI', 'uvicorn', 'WebSocket'] },
      { kind: 'infra', items: ['LINE Messaging API', 'Facebook & Instagram', 'IMAP / SMTP'] },
      { kind: 'data', items: ['SQLite, one per organisation'] },
    ],
    // Behind the build (written from the project's docs and code): the hard part, the choice and why, and the outcome.
    story: {
      problem:
        'Many organisations share one system, and their tickets, customers and chat history must never meet. With shared tables, one forgotten WHERE tenant_id = ? is all it takes for one organisation to see another’s data.',
      choice:
        'One SQLite database per organisation, plus a control database that holds only accounts and sessions. No query can see across organisations in the first place, so a missing condition can’t turn into a leak. Organisation ids must be exactly 32 hex characters, and a request whose organisation doesn’t match its session gets a 409, so a second tab can’t write to the wrong one.',
      result:
        'Isolation holds by design rather than by discipline, and the system runs on any machine with no database server to set up. The cost is scale: SQLite limits concurrent writes and the API runs as a single worker, so the next step is moving sessions, rate limits and realtime events onto a broker such as Redis.',
    },
    links: { live: '', repo: '' },
    // The demo video plays first. Overwrite demo.mp4 with your own video and keep the name.
    // Pictures stay as they are: 01.png is still the cover in the list view and the CV.
    // Captured from a local run with demo data only (made-up organisation, staff and customers).
    media: {
      images: [
        ...shots('customer-service', [
          { en: 'Unified inbox for every channel', th: 'กล่องข้อความรวมทุกช่องทาง' },
          { en: 'Case detail with live SLA tracking', th: 'รายละเอียดเคสพร้อมติดตาม SLA' },
          { en: 'Team dashboard and SLA watch', th: 'แดชบอร์ดภาพรวมงานและ SLA' },
          { en: 'AI reply draft from the knowledge base', th: 'AI ช่วยร่างคำตอบจากคลังความรู้' },
          { en: 'Service report by channel', th: 'รายงานประสิทธิภาพแยกตามช่องทาง' },
          { en: 'Knowledge base', th: 'คลังความรู้' },
        ]).images,
        { src: 'assets/projects/customer-service/demo.mp4', type: 'video' },
      ],
    },
  },
  {
    id: 'bookdose',
    kind: 'work',
    icon: 'building',
    logo: 'assets/logos/bookdose.webp', // beside the job on the home page (square)
    title: 'Bookdose Co., Ltd.',
    short: 'Bookdose',
    tagline: 'Full-Stack Developer',
    period: 'Jul 2025 – Present',
    workMode: 'Hybrid',
    location: 'Pak Kret, Nonthaburi', // on the CV
    cvStack: ['Next.js', 'TypeScript', 'NestJS', 'Laravel', 'PHP', 'MySQL', 'Python', 'Docker', 'n8n', 'OWASP ZAP'], // after the role on the CV
    status: 'live', // a workplace in daily use, so its windows light up at night
    glow: 0.45, // the tower is mostly glass, so keep the night glow soft
    at: { pos: [0, -1.35] },
    model: { file: 'commercial/building-skyscraper-c.glb', scale: 1.15 },
    summary:
      'I build and maintain web systems for Bookdose clients, on both the frontend and the backend: a learning centre for the Mass Rapid Transit Authority of Thailand (MRTA), a school library website, a foundation website and a customer service platform with AI features. I work with stakeholders to pin down requirements and design features before building them.',
    highlights: [
      'MRTA Learning Center: seven Laravel 13 apps behind one sign-in (portal, e-learning, e-library, room and event booking, knowledge centre, news). About 860 of my commits since March 2026; the system is on staging now.',
      'NK Digital Library for Matthayom Wat Nongkhaem School and the Thai Breastfeeding Center Foundation website: PHP backend and Bootstrap frontend, both live.',
      'Bookdose Customer Service: a customer service platform for many organisations, with web chat, LINE, email, Facebook and Instagram in one inbox.',
      'AI in Customer Service: each organisation connects its own LLM key. AI drafts replies that cite knowledge-base articles, suggests tags and priority, summarises and translates conversations, and runs a chatbot on web, LINE and email that hands the chat to a person when it can\'t answer.',
      'Quality and security as part of delivery, including security testing with OWASP ZAP.',
      'Workflow automation with n8n.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js', 'TypeScript', 'React', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'] },
      { kind: 'backend', items: ['NestJS', 'Node.js', 'Laravel', 'PHP', 'Python', 'FastAPI'] },
      { kind: 'data', items: ['MySQL'] },
      { kind: 'infra', items: ['Docker', 'n8n', 'OWASP ZAP'] },
    ],
    links: { map: 'https://maps.app.goo.gl/SbG2STgVaaFLfuqV7' },
  },
  {
    id: 'securesight',
    kind: 'project',
    type: 'personal',
    icon: 'shield_checkmark',
    title: 'SecureSight',
    tagline: 'Web security scanning & risk management',
    why:
      'Scanners that call every missing header High bury the few findings that matter, so teams stop reading the report. Ranking findings by CVSS score and likelihood tells them what to fix first, and a passive scan can run against a live site without looking like an attack.',
    cv: 'A passive web security scanner: 50 checks in 9 modules, with findings ranked by CVSS 3.1 score and likelihood rather than listed, role-based access, two-factor sign-in and reports in four formats.',
    category: 'Full-stack project',
    status: null,
    at: { pos: [1.8, -1.3] },
    model: { file: 'commercial/building-m.glb', scale: 1 },
    summary:
      'A passive web security assessment platform. It evaluates websites through normal HTTP requests and responses, never attacking or modifying the target, and helps teams prioritise fixes by risk and likelihood rather than as isolated findings.',
    highlights: [
      'Analyses security headers, cookies, CORS, TLS configuration, redirects and web technologies.',
      'Explains each finding in the context of the overall security posture, not just what is missing.',
      'Modular checks, crawling, fingerprinting, risk scoring, triage, team assignment, notifications, scan comparison and scheduled scans.',
      'Role-based access control, two-factor authentication, audit logging and machine-to-machine API access.',
      'Reports in PDF, HTML, JSON and CSV, with multilingual support.',
    ],
    layers: [
      { kind: 'frontend', items: ['Angular', 'Angular Material', 'Chart.js'] },
      { kind: 'backend', items: ['Go', 'Gin', 'GORM', 'JWT', 'SMTP'] },
      { kind: 'infra', items: ['Docker Compose', 'Nginx'] },
      { kind: 'data', items: ['MySQL'] },
    ],
    // Behind the build (written from the project's docs and code): the hard part, the choice and why, and the outcome.
    story: {
      problem:
        'A scanner that calls every missing header “High” is noise, and people stop reading it. The real question is what to fix first, and the scan itself must never look like an attack on someone else’s site.',
      choice:
        'Severity and priority are kept apart on purpose. Each finding gets a CVSS 3.1 score held inside its severity band, then likelihood moves its priority up or down one step. Protections actually seen on the site lower the likelihood, but one aggravating sign cancels that, and a confirmed weakness caps the overall grade, so no site can buy its way out of cleartext transport by setting six headers.',
      result:
        'Ranked results from 50 checks in 9 modules, with one catalogue that keeps hardening advice from being reported as a vulnerability. The traffic stays polite: evenly paced requests instead of bursts, robots.txt respected, GET only, and every module reads one shared crawl. Next: scans run in a single process and lose their progress on a restart, so they belong in a job queue.',
    },
    links: { live: '', repo: 'https://github.com/MildRinrada/SecureSight' },
    // Captured from a local run: demo users, and scans of test sites on 127.0.0.1 only.
    media: shots('securesight', [
      { en: 'Security overview', th: 'แดชบอร์ดภาพรวมความปลอดภัย' },
      { en: 'Findings ranked by severity and CVSS', th: 'ช่องโหว่เรียงตามความรุนแรงและคะแนน CVSS' },
      { en: 'Finding detail: why it is rated High', th: 'รายละเอียดช่องโหว่และเหตุผลของระดับความรุนแรง' },
      { en: 'Scan result and report export', th: 'ผลการสแกนและส่งออกรายงาน 4 รูปแบบ' },
      { en: 'Users and roles', th: 'จัดการผู้ใช้และสิทธิ์ตามบทบาท' },
    ]),
  },
  {
    id: 'next-lot',
    kind: 'lot',
    icon: 'lightbulb_filament',
    at: { pos: [3.6, -1.3] },
    lot: { size: [1.7, 1.35], ghost: [1.1, 2.3, 0.9] },
  },
  {
    id: 'laptop-recommendation',
    kind: 'project',
    type: 'university',
    icon: 'laptop',
    title: 'Laptop Recommendation',
    short: 'Laptop Advisor',
    // Written from C:\Portfolio Project\Web-Application-For-Laptops-Recommendation (README, docs/UI.md, app/).
    tagline: 'Laptop advice from a rule-based expert system',
    why:
      'Laptop spec sheets are hard to compare for people who only know their budget and what they need the laptop for. This special project explored whether a rule-based expert system, asking one plain question at a time, can turn those answers into a short list of models that fit.',
    category: 'Special problem project, KMITL',
    status: null,
    at: { pos: [5.4, -1.3] },
    model: { file: 'commercial/building-c.glb', scale: 1.1 },
    summary:
      'A web application that helps people choose a laptop. It asks one question at a time (budget, how the laptop will be used, operating system, touchscreen), runs the answers through a rule-based expert system, and lists the models that fit. Visitors can also browse a catalog by brand, filter it, open full specs and compare two models side by side.',
    highlights: [
      'Rule-based expert system: a step-by-step question flow that ends in one of 18 rules, each matched to the laptops tagged with it in the database.',
      'Catalog for 7 brands (Acer, Apple, Asus, Dell, HP, Lenovo, MSI) with model search, instant price sorting, and filters for brand, price, RAM and storage that work without reloading and apply to whatever is on screen, recommendation results included.',
      'Detail pages with CPU, GPU, RAM, storage, display, ports, pros and cons and where to buy, plus a side-by-side comparison of two models.',
      'Flask with an application factory and blueprints, split into routes, a repository layer that keeps every query in shared functions using parameterised SQL, and Jinja2 template inheritance.',
      'MySQL schema of 8 tables. The real questionnaire responses stay private; the repository ships only code, schema and made-up seed data.',
    ],
    layers: [
      { kind: 'frontend', items: ['Jinja2', 'HTML', 'CSS', 'jQuery'] },
      { kind: 'backend', items: ['Python', 'Flask', 'SQLAlchemy'] },
      { kind: 'infra', items: ['EmailJS'] },
      { kind: 'data', items: ['MySQL / MariaDB'] },
    ],
    links: { live: '', repo: 'https://github.com/MildRinrada/Web-Application-For-Laptops-Recommendation' },
    // From the repo's docs/images (1.png–5.png).
    media: shots('laptop-recommendation', [
      { en: 'Home page', th: 'หน้าแรก' },
      { en: 'Laptop catalogue', th: 'รายการแล็ปท็อป' },
      { en: 'Laptop details', th: 'รายละเอียดแล็ปท็อป' },
      { en: 'Recommendation', th: 'ผลการแนะนำ' },
      { en: 'Side-by-side comparison', th: 'เปรียบเทียบรุ่น' },
    ]),
  },

  // ---------------- row 2, between Main Street and Park Street ----------------
  {
    id: 'nk-digital-library',
    kind: 'project',
    type: 'client',
    full: 'assets/projects/nk-digital-library/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'library',
    title: 'NK Digital Library',
    short: 'NK Library',
    tagline: 'Official website of Matthayom Wat Nongkhaem School',
    why:
      'A school library\'s books, news and activities only reach students and parents if they can be found online. A website the school keeps up to date puts the book catalogue and announcements where students already look, on their phones.',
    category: 'Work project at Bookdose',
    status: 'live',
    at: { pos: [-5.0, 1.6] },
    model: { file: 'commercial/building-k.glb', scale: 1 },
    summary: 'I developed and maintained the official website for Matthayom Wat Nongkhaem School, on both the frontend and the backend.',
    highlights: [
      'Implemented both the frontend (HTML, CSS, Bootstrap) and the backend (PHP).',
      'Worked with the team to fix bugs, optimise performance and keep the system stable.',
    ],
    layers: [
      { kind: 'frontend', items: ['HTML', 'CSS', 'Bootstrap'] },
      { kind: 'backend', items: ['PHP'] },
    ],
    links: { live: 'https://elib.nk.ac.th/' },
    // Captured from elib.nk.ac.th at 1440x900.
    media: shots('nk-digital-library', [
      { en: 'Home page', th: 'หน้าแรก' },
      { en: 'Book catalogue', th: 'หนังสือทั้งหมด' },
      { en: 'News and articles', th: 'ข่าวสารและบทความ' },
      { en: 'Board games', th: 'บอร์ดเกม' },
    ]),
  },
  {
    id: 'thai-breastfeeding-center',
    kind: 'project',
    type: 'client',
    full: 'assets/projects/thai-breastfeeding-center/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'person_heart',
    title: 'Thai Breastfeeding Center Foundation',
    short: 'Breastfeeding Center',
    tagline: 'Official foundation website',
    why:
      'New parents look for breastfeeding advice online at any hour, and advice from forums and social posts is hard to check. The foundation\'s own site puts its learning resources, articles by the child\'s age and a clinic finder in one place parents can trust.',
    category: 'Work project at Bookdose',
    status: 'live',
    at: { pos: [-3.0, 1.55] },
    model: { file: 'suburban/building-type-f.glb', scale: 0.95 },
    summary: 'I developed and maintained the official website for the Thai Breastfeeding Center Foundation, on both the frontend and the backend.',
    highlights: [
      'Implemented both the frontend (HTML, CSS, Bootstrap) and the backend (PHP).',
      'Worked with the team to fix bugs, optimise performance and keep the system stable.',
    ],
    layers: [
      { kind: 'frontend', items: ['HTML', 'CSS', 'Bootstrap'] },
      { kind: 'backend', items: ['PHP'] },
    ],
    links: { live: 'https://content.thaibf.com/' },
    // Captured from content.thaibf.com at 1440x900.
    media: shots('thai-breastfeeding-center', [
      { en: 'Home page', th: 'หน้าแรก' },
      { en: 'Learning resources', th: 'สื่อการเรียนรู้' },
      { en: 'Articles by age', th: 'บทความแบ่งตามช่วงวัย' },
      { en: 'Breastfeeding clinics near you', th: 'ค้นหาคลินิกนมแม่' },
    ]),
  },
  {
    id: 'kawaiibake',
    kind: 'project',
    type: 'personal',
    icon: 'building_store',
    title: 'KawaiiBake',
    tagline: 'Full-stack bakery tutorial platform',
    why:
      'Baking videos show a recipe, but they cannot tell learners whether they got it right, and a learner who gets stuck has nobody to ask. Structured courses with quizzes, certificates that can be checked and a community gallery for questions turn watching into learning someone can measure.',
    category: 'Full-stack project',
    status: null, // TODO: confirm. Only 'live' lights the windows at night.
    at: { pos: [-1.0, 1.6] },
    model: { file: 'commercial/building-e.glb', scale: 1.05 },
    props: [
      { file: 'food/cupcake.glb', roof: true, at: [0.42, 0, 0.05], scale: 2.1, rot: 20 },
      { file: 'commercial/detail-parasol-a.glb', at: [-0.5, 0, 0.82], scale: 0.55 },
      { file: 'commercial/detail-parasol-b.glb', at: [0.05, 0, 0.82], scale: 0.55 },
    ],
    summary:
      'A Thai bakery learning platform designed as more than a recipe CRUD app: structured courses with enrolment-gated lessons, reusable quizzes, verifiable certificates, an AI baking assistant, a community gallery with Q&A, and learning that feels like a game.',
    highlights: [
      'API-only backend: 28 domain apps and 145 REST endpoints, organised into strict service, repository, selector and validator layers.',
      'OpenAPI contracts are generated from DRF and compiled into TypeScript, so a backend change shows up as a frontend type error.',
      'Gamified learning (XP, levels, streaks, badges, rewards) with progress derived from activity and checked by reconciliation jobs.',
      'Security built in: Argon2 hashing, rate limiting, enumeration-safe password recovery, threat monitoring with append-only evidence logs.',
      'Pluggable AI providers with an offline mock, and swappable authentication.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4'] },
      { kind: 'backend', items: ['Python 3.12', 'Django 5', 'DRF', 'Celery'] },
      { kind: 'infra', items: ['Docker'] },
      { kind: 'data', items: ['PostgreSQL', 'Redis'] },
    ],
    links: { live: '', repo: 'https://github.com/MildRinrada/Kawaii-Bake-TH' },
    media: gallery('kawaiibake', 4),
  },
  {
    id: 'happy-paws-clinic',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/happy-paws-clinic/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'animal_paw_print',
    title: 'Happy Paws Clinic',
    short: 'Happy Paws',
    tagline: 'Veterinary clinic system, demo version',
    why:
      'Most clinics still take bookings by phone and chat, so the front desk is busiest exactly when owners and their pets are waiting in front of it, and a slot given to two people ends in an argument. Online booking that cannot double-book and a queue board that shows who is next take that load off the desk.',
    brief: [
      'Built the clinic’s public website and the staff system end to end: online booking, a live queue board, a calendar for each vet and a pet register.',
      'Pet owners book without an account, and two people can never get the same slot, even when they click at the same moment.',
      'Backed by 766 automated tests, and the live demo is open for anyone to try.',
    ],
    cv: 'A veterinary clinic system with online booking, a live queue board and a pet register. A PostgreSQL exclusion constraint and Idempotency-Keys prevent double bookings, backed by 364 unit and 402 integration tests.',
    category: 'Full-stack project (demo)',
    // Written from the demo repo (C:\Portfolio Project\Happy Paws Clinic copy): the part of the system shown
    // to people, not the product being sold, so no build progress is shown.
    status: null,
    at: { pos: [0.9, 1.6] },
    model: { file: 'commercial/building-a.glb', scale: 1 },
    summary:
      'A demo of a full-stack veterinary clinic system: the clinic’s public website with online booking, and the staff side with sign-in, a live queue board, an appointment calendar and the customer and pet register.',
    highlights: [
      'Public website: services and prices, the vet team, pet-health articles, an emergency page showing which branches are open right now, and a vaccine schedule calculator. Every part reads from the real API, with sitemap and structured data for SEO.',
      'Online booking without an account: pick a service and a free slot, the slot is held for 10 minutes while a phone OTP is verified, and a returning number links to the existing record. A PostgreSQL exclusion constraint stops double bookings, and an Idempotency-Key makes a repeated confirm book only once.',
      'Staff sign-in with password and authenticator (TOTP); a real-time queue board over Server-Sent Events, with waiting-room TV screens paired by a one-time code that show only queue numbers and rooms.',
      'A day calendar with a column per vet, and a customer and pet register with search by name, phone, HN or pet, automatic HN numbers and allergy warnings.',
      'Clean Architecture, httpOnly-cookie sessions with refresh rotation, scope-based permissions that deny by default, optimistic concurrency, rate limits, and 364 unit plus 402 integration tests against a real PostgreSQL via Testcontainers.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zod'] },
      { kind: 'backend', items: ['C#', 'ASP.NET Core 10', 'EF Core 10', 'FluentValidation', 'Server-Sent Events'] },
      { kind: 'infra', items: ['Docker Compose', 'xUnit', 'Testcontainers'] },
      { kind: 'data', items: ['PostgreSQL 17'] },
    ],
    // Behind the build (written from the project's docs and code): the hard part, the choice and why, and the outcome.
    story: {
      problem:
        'Two people booking the last free slot at the same moment. Under READ COMMITTED both requests see an empty calendar, so no check in application code can stop the double booking. And a customer who taps Confirm twice on a weak signal shouldn’t end up with two appointments.',
      choice:
        'Let PostgreSQL decide. An exclusion constraint on vet, branch and time range is the final guard (back-to-back visits still fit), and the API turns a clash into a plain “slot unavailable”. A slot is held for 10 minutes while the phone OTP is checked, and the hold expires on its own, with no cleanup job. An Idempotency-Key makes a repeated Confirm run only once.',
      result:
        'A test fires four bookings at one slot at once against a real PostgreSQL, and only one succeeds. What I’d change: the live queue board keeps its listeners in one server’s memory, so running more than one server needs a shared message backplane first.',
    },
    links: { live: 'https://clinic-web-demo-seven.vercel.app/', repo: 'https://github.com/MildRinrada/Happy-Paws-Clinic-Demo' },
    // From the Dev Portal's captures (C:\My Project\Rinrada-Dev-Portal\assets\shots\paws-*.webp).
    media: {
      ...shots('happy-paws-clinic', [
        { en: 'Home page', th: 'หน้าแรกของคลินิก' },
        { en: 'Online booking', th: 'จองนัดออนไลน์' },
        { en: 'Appointment calendar', th: 'ปฏิทินนัดหมาย' },
        { en: 'Live queue board', th: 'จอคิวแบบ realtime' },
      ]),
    },
  },
  {
    // The project README spells it "MeowBark AI". Pick one spelling and use it everywhere.
    // Hidden until there is more to show. Delete the next line to put it back in town.
    hidden: true,
    id: 'mewbark-ai',
    kind: 'project',
    type: 'personal',
    icon: 'bot_sparkle',
    title: 'MewBark AI',
    tagline: 'AI pet companion on LINE',
    why:
      'Pet owners keep vaccine dates, vet visits and feeding notes in their heads or scattered across chats. A companion inside LINE, the app they already open every day, keeps a journal and reminders for each pet with nothing new to install.',
    category: 'Full-stack project',
    status: 'building',
    progress: { value: 3, total: 8, label: 'build phases complete' },
    at: { pos: [2.9, 1.6] },
    model: { file: 'suburban/building-type-a.glb', scale: 1 },
    summary:
      'An AI pet companion that lives inside LINE. Owners keep a journal for each pet, set reminders and chat with an assistant, with a safety layer in front of the language model.',
    highlights: [
      'LINE webhook and rich menu, authentication, users and pet profiles.',
      'Pet journal with media uploads, reminders and a scheduler.',
      'A safety layer in front of the LLM chat.',
      'Deterministic pet resolution: an explicit mention, then an exact name or nickname, then the last pet discussed, then the only pet.',
      'UI built before the data pipelines on purpose: each card is a contract for what the pipeline has to produce.',
    ],
    layers: [
      { kind: 'frontend', items: ['LINE Messaging API', 'Rich menu', 'Flex cards'] },
      { kind: 'backend', items: ['NestJS 10', 'TypeScript', 'Prisma', 'BullMQ', 'OpenAI'] },
      { kind: 'infra', items: ['Docker Compose', 'S3-compatible storage'] },
      { kind: 'data', items: ['PostgreSQL 16 + pgvector', 'Redis 7'] },
    ],
    links: { live: '', repo: '' },
    media: gallery('mewbark-ai', 3),
  },
  {
    id: 'thai-emotion-detection',
    kind: 'project',
    type: 'university',
    icon: 'person_feedback',
    title: 'Thai Emotion Detection',
    short: 'Emotion AI',
    tagline: 'Reads a Thai sentence and names the feeling',
    why:
      'Thai is written without spaces between words, so text tools built for English cannot read the feeling in a Thai sentence. This coursework explored how far word segmentation with attacut and a Naive Bayes classifier get with four emotions.',
    category: 'Machine learning project',
    status: null,
    at: { pos: [2.4, 1.6] },
    model: { file: 'commercial/building-d.glb', scale: 0.9 },
    summary: 'A web application that classifies Thai sentences into four emotions: happiness, sadness, love and anger.',
    highlights: [
      'Naive Bayes classifier with Thai word segmentation by attacut.',
      'The trained model is saved and reused, so the app never retrains on start-up.',
      'Trained on an Excel dataset of labelled Thai sentences.',
    ],
    layers: [
      { kind: 'frontend', items: ['HTML', 'CSS'] },
      { kind: 'backend', items: ['Python', 'Flask', 'Naive Bayes', 'attacut'] },
    ],
    links: { live: '', repo: 'https://github.com/MildRinrada/Thai-Sentence-Emotion-Detection-Website' },
    media: shots('thai-emotion-detection', [
      { en: 'A happy sentence, read as happiness', th: 'ประโยคดีใจ ทายว่า "ความสุข"' },
      { en: 'A sad sentence, read as sadness', th: 'ประโยคเสียใจ ทายว่า "ความเศร้า"' },
      { en: 'A loving sentence, read as love', th: 'ประโยคบอกรัก ทายว่า "ความรัก"' },
      { en: 'An angry sentence, read as anger', th: 'ประโยคโมโห ทายว่า "ความโกรธ"' },
    ]),
  },
  {
    // Written from https://github.com/MildRinrada/Movie-Recommendation-Bot-Line and the project deck.
    id: 'line-movie-bot',
    kind: 'project',
    type: 'university',
    icon: 'video',
    title: 'LINE Chatbot “วันนี้ดูอะไร”',
    short: 'Movie Bot',
    tagline: 'A LINE chatbot that recommends movies',
    why:
      'Choosing something to watch takes longer than it should when films are spread across many streaming apps. This project explored answering that inside LINE, where people already chat, by asking for a genre, language or year in plain words.',
    category: 'Chatbot project',
    status: null,
    at: { pos: [3.9, 1.6] },
    model: { file: 'commercial/building-h.glb', scale: 0.85 },
    summary:
      'A LINE chatbot that suggests what to watch. Users ask by genre, language, year, any mix of the three, or just for a surprise, and the bot picks a matching film and sends its poster, title, where to watch it, a description and a button to the trailer.',
    highlights: [
      'Recommends films by preferred genre, language and year, or picks one at random when the user has no preference.',
      'Dialogflow understands the request and a Node.js (Express) webhook built with dialogflow-fulfillment chooses a film that matches every condition.',
      'Replies as a LINE buttons template: poster, title, where to watch and a "watch the trailer" button, followed by the film’s description.',
      'Film data from a CSV of about 200 titles, each with a poster, description, release year, language and up to three genres.',
    ],
    layers: [
      { kind: 'frontend', items: ['LINE Messaging API', 'Buttons template'] },
      { kind: 'backend', items: ['Node.js', 'Express', 'Dialogflow', 'dialogflow-fulfillment'] },
      { kind: 'data', items: ['CSV dataset'] },
    ],
    links: { live: '', repo: 'https://github.com/MildRinrada/Movie-Recommendation-Bot-Line' },
    // The chat on a phone first; the project deck (PDF) stays as its own link.
    media: {
      images: [
        { src: 'assets/projects/line-movie-bot/01.webp', caption: { en: 'Asking by genre and language, the menu, and a recommendation with its trailer button', th: 'ถามตามแนวและภาษา เมนูหลัก และหนังที่แนะนำพร้อมปุ่มดูตัวอย่าง' } },
        { src: 'assets/projects/line-movie-bot/project-AI.pdf', type: 'pdf' },
      ],
    },
  },
  {
    id: 'kpop-mart',
    kind: 'project',
    type: 'university',
    icon: 'headphones',
    title: 'K-Pop Mart Thailand',
    short: 'K-Pop Mart',
    tagline: 'UI design for an online K-pop album store',
    why:
      'K-pop fans choose albums by cover, version and artist, and general online shops bury those details in long product lists. This design starts from the cover art and the weekly best-sellers, so a fan can find the right album quickly, in Thai or English.',
    category: 'UI design, university group project',
    status: null,
    at: { pos: [5.75, 1.6] },
    model: { file: 'commercial/building-b.glb', scale: 0.9 },
    summary:
      'A university group project: the design of an online shop for K-pop albums, made in Figma. It covers browsing albums by cover art, weekly best-sellers, search, a wishlist, a cart and notifications, in both Thai and English.',
    highlights: [
      'Album-first browsing: a cover-art grid with title, artist and price in baht, plus a heart to add to the wishlist.',
      'Weekly best-sellers, search, cart, notifications and a signed-in profile in the top bar.',
      'A side menu for home, favourites, profile, settings and help, with a Thai / English switch.',
      // TODO: add what you did in the team, e.g. which screens you designed or the user research you ran.
    ],
    layers: [{ kind: 'frontend', items: ['Figma', 'UI design', 'Prototype'] }],
    // The design opens in Figma's read-only viewer (embed link), so visitors can look but not edit.
    links: {
      design: 'https://embed.figma.com/design/f1noWusGb4P6HAkWi5XBJZ?node-id=1075-10278&embed-host=share',
    },
    media: gallery('kpop-mart', 5),
  },

  // ---------------- the park, in front of Park Street ----------------
  {
    id: 'mildtutor',
    kind: 'project',
    type: 'university',
    icon: 'book_star',
    title: 'MildTutor',
    tagline: 'Online course app, designed in Figma',
    why:
      'Most people take online courses on a phone, in short breaks, so a course app has to keep the next lesson within one tap. MildTutor is a solo design exercise in exactly that, with every screen designed for the phone first.',
    category: 'App UI design, university solo project',
    status: null,
    at: { pos: [-2.15, 4.12] },
    model: { file: 'suburban/building-type-l.glb', scale: 0.95 },
    summary: 'The design of a mobile app for taking courses online, made on my own in Figma from start to finish.',
    highlights: [
      'A solo project: every screen designed in Figma by me.',
      // TODO: add what the app covers (e.g. browsing courses, a lesson player, progress, payment) and any user research.
    ],
    layers: [{ kind: 'frontend', items: ['Figma', 'App UI design', 'Prototype'] }],
    // Opens in Figma's read-only viewer, so visitors can look but not edit.
    links: {
      design: 'https://embed.figma.com/design/UFuH2B4y2ronYcEJdoSWWO?node-id=0-1&embed-host=share',
    },
    media: gallery('mildtutor', 4),
  },
  {
    // Work project at Bookdose. Not in the 3D town (no `at`): it shows on the home page only.
    // Written from a quick look at C:\XAMPP-8.5 (seven Laravel apps: composer.json, models, routes, git log).
    id: 'mrta-learning-center',
    kind: 'project',
    type: 'client',
    full: 'assets/projects/mrta-learning-center/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'library',
    title: 'MRTA Learning Center',
    short: 'MRTA Learning Center',
    tagline: 'One sign-in across seven apps for a state transit agency, about 860 commits',
    why:
      'An organisation that runs learning, a library, bookings and news as separate systems makes staff and visitors sign in again for each one, and keeps their records apart. One sign-in across seven apps, with shared roles and permissions, ends that and gives one place to decide who can do what.',
    brief: [
      'Built for the Mass Rapid Transit Authority of Thailand (MRTA): e-learning, an e-library, room and event booking and news, all behind one sign-in.',
      'My job at Bookdose: full-stack developer across all seven apps, from the database to the screens people use.',
      'About 860 of my commits since March 2026; the system is on staging now.',
    ],
    cv: 'A learning centre platform for the MRTA: seven Laravel 13 apps (portal, e-learning, e-library, booking, knowledge centre, news) behind one sign-in, with two-factor authentication, role-based permissions and a threat monitor.',
    category: 'Work project at Bookdose',
    status: 'building',
    statusNote: 'On staging',
    summary:
      'A learning centre platform for the MRTA, built at Bookdose. Seven Laravel 13 applications share one sign-in: a portal, e-learning, an e-library, room and event booking, a knowledge centre, news and events, and the central authentication service. I work across all of them as a full-stack PHP developer, from migrations and APIs to the Blade, Tailwind and Alpine.js screens.',
    highlights: [
      'One sign-in for all seven apps: single sign-on with JWT and Sanctum tokens, social login, and two-factor authentication with recovery codes.',
      'E-learning with courses, chapters, assignments, scoring and grading, PDF certificates and chat.',
      'Booking for rooms and events, with rounds, closed dates, documents and QR codes.',
      'Role-based permissions, Excel import and export, PDF reports and PDPA cookie consent across the apps.',
      'A threat monitor: each IP builds a risk score from security events, with hidden honeypot links to catch scanners, and it blocks only on the accumulated score, never on one event.',
      'About 860 of my commits across the seven repositories since March 2026.',
    ],
    layers: [
      { kind: 'backend', items: ['PHP 8.3', 'Laravel 13', 'Laravel Sanctum', 'JWT', 'Laravel Reverb'] },
      { kind: 'frontend', items: ['Blade', 'Tailwind CSS', 'Alpine.js', 'Vite'] },
      { kind: 'data', items: ['MySQL'] },
    ],
    links: { live: 'https://mrta-portal-staging.belib.app/', staging: true }, // the client's staging portal: public, no sign-in; labelled "Staging site"
    // Public pages of the staging sites (mrta-portal / -elearn / -booking / -belib-staging.belib.app), no sign-in.
    media: shots('mrta-learning-center', [
      { en: 'Portal home with service shortcuts', th: 'หน้าแรกพอร์ทัลและทางลัดบริการ' },
      { en: 'e-Learning course catalogue', th: 'รายการหลักสูตร e-Learning' },
      { en: 'Visit booking: pick a date and time slot', th: 'จองเข้าชม: เลือกวันและรอบเวลา' },
      { en: 'e-Library home with search', th: 'หน้าแรกห้องสมุดดิจิทัล' },
      { en: 'News and events calendar', th: 'ข่าวสารและปฏิทินกิจกรรม' },
      { en: 'Course detail', th: 'รายละเอียดหลักสูตร' },
      { en: 'Special events', th: 'กิจกรรมพิเศษ' },
      { en: 'E-book detail', th: 'รายละเอียดอีบุ๊ก' },
    ]),
  },
  {
    // Written from https://github.com/MildRinrada/Dark-Grill-Web-Demo (README) and the Dev Portal page.
    // Screenshots from C:\My Project\Rinrada-Dev-Portal\assets\shots (grill-home, -build, -kitchen, -admin).
    id: 'dark-grill',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/dark-grill/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'building_store',
    title: 'Dark Grill',
    tagline: 'Restaurant ordering system, from the table to the kitchen',
    why:
      'Delivery apps take a commission on every order and keep the customer\'s details for themselves. Ordering through the restaurant\'s own website, table QR and kiosk keeps the margin and the customer list, and one kitchen screen for every channel stops orders going missing at rush hour.',
    // The first thing a reader sees on the home page: what I did, who it is for, and what came of it.
    brief: [
      'Designed and built on my own, end to end: the customer website, a self-order kiosk, ordering by QR at the table, the kitchen screen and the back office.',
      'Made for a burger restaurant with several branches: orders from every channel arrive on one kitchen screen as they happen.',
      'A dish switches itself off when an ingredient runs out, and the live demo runs the whole system in the browser.',
    ],
    cv: 'An ordering system for a multi-branch restaurant: web, table QR, kiosk and LINE orders on one kitchen display, with stock deducted by recipe and PromptPay or cash payments.',
    category: 'Full-stack project (demo)',
    status: 'live',
    statusNote: 'The public demo runs on Vercel',
    at: { pos: [2.35, 4.12] },
    model: { file: 'commercial/building-j.glb', scale: 0.95 },
    summary:
      'An ordering system for a burger restaurant with several branches. Orders come in from the website, QR codes at the table, a self-order kiosk and LINE, and all of them land on one kitchen screen. Menu items switch themselves off when an ingredient in their recipe runs out. The public demo runs the whole thing in the browser, customer side and back office alike.',
    highlights: [
      'Customers: menu, build-your-own burger with live price and calories, community recipes, cart, PromptPay or cash, delivery, pickup or dine-in, order again, group orders, Crowns rewards and reviews.',
      'Back office: sales overview, orders (take cash, refund, move status), menu and sold-out switches, stock and recipes, menu analysis, promotions, reviews and staff.',
      'Restaurant screens: a kitchen display (KDS) that moves orders from new to ready, a kiosk, and a QR page for each table.',
      'Stock is deducted by recipe on every order, and a dish is taken off the menu once an ingredient runs out.',
      'The demo is a static export of the real Next.js frontend: every API endpoint it calls is simulated in the browser from data recorded off the real API, with the same pricing, discount codes, Happy Hour and buy-2-get-1 rules, PromptPay QR and Thai order parser.',
      'Realtime without a server: the Socket.IO rooms become an in-browser event bus over BroadcastChannel, so a customer tab and the kitchen screen update each other live.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'] },
      { kind: 'backend', items: ['Socket.IO (realtime)', 'Simulated API in the browser (demo)'] },
      { kind: 'infra', items: ['Static export', 'Vercel', 'BroadcastChannel'] },
      { kind: 'data', items: ['Recorded API data', 'localStorage (demo)'] },
    ],
    links: { live: 'https://dark-grill-web-demo.vercel.app/', repo: 'https://github.com/MildRinrada/Dark-Grill-Demo' }, // the portfolio copy of the code, some features cut
    media: {
      images: ['01', '02', '03', '04'].map((n, i) => ({
        src: `assets/projects/dark-grill/${n}.webp`,
        caption: [
          { en: 'Home page', th: 'หน้าแรกของร้าน' },
          { en: 'Build your own burger', th: 'แต่งเบอร์เกอร์เอง' },
          { en: 'Kitchen display', th: 'จอครัว' },
          { en: 'Back-office overview', th: 'ภาพรวมหลังร้าน' },
        ][i],
      })),
      loop: { src: 'assets/projects/dark-grill/loop.webm', poster: 'assets/projects/dark-grill/loop-poster.webp' },
    },
  },
  {
    // Written from C:\My Project\Horizon-Hotel-Resort (README, docs/roadmap.md, docs/features) and the static demo
    // in C:\My Project\Horizon-Hotel-And-Resort-Web-Demo. Screenshots taken from the live demo at 1440 × 900.
    // Not in the 3D town (no `at`): it shows on the home page only.
    id: 'horizon-hotel',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/horizon-hotel/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'building_multiple',
    title: 'Horizon Hotel & Resort',
    short: 'Horizon Hotel',
    tagline: 'Hotel website with its own booking engine and back office',
    why:
      'Hotels pay online travel agencies a commission on every booking those sites bring in. A booking engine on the hotel\'s own website moves guests to booking direct, but only if it can sell the last room without ever selling it twice.',
    brief: [
      'Designed and built on my own, end to end: a hotel website in Thai and English, a booking engine from search to cancellation, and a back office for the front desk.',
      'Made for hotels and resorts that want direct bookings: guests book in four steps, and the hotel sees occupancy, rates and the room chart in one place.',
      'The last room can only be sold once: of 50 requests for it at the same moment, exactly one succeeds. The live demo can be tried end to end in the browser.',
    ],
    cv: 'A hotel website with its own booking engine: guest pages in Thai and English, four-step booking with 15-minute room holds, and a back office with occupancy, ADR and RevPAR, bulk rate edits and a room chart that suggests room moves.',
    category: 'Full-stack project (demo)',
    status: 'live',
    statusNote: 'The public demo runs on Vercel',
    summary:
      'A website and booking engine for a fictional resort in Krabi. Guests search, pick a room and a rate, add extras, enter their details and pay in test mode, then open or cancel the booking later with its code. Behind it, a back office shows tonight’s occupancy, ADR and RevPAR, a 30-day forecast, reservations, rates and availability, a room chart and the OTA channels. Next.js on the front, a FastAPI service behind it, and the API contract written first in OpenAPI.',
    highlights: [
      'Guests: every hotel page in Thai and English, a search bar, booking in four steps (room and rate, extras, guest details, payment), a confirmation page, and Manage booking to view or cancel, with the refund shown before cancelling.',
      'Prices are worked out on the server only, in satang, with the 10% service charge and 7% VAT applied in a fixed order. The browser sends codes and choices, never a price or a total.',
      'Rooms are held for 15 minutes under one lock across every night of the stay, so the last room cannot be double-booked: 50 requests at once, one booking.',
      'Sold-out dates suggest the nearest free dates for the same number of nights, and “3 rooms left” comes from real inventory, not a sales line.',
      'Back office: tonight’s occupancy, ADR and RevPAR against last month, a 30-day occupancy forecast with a range, reservations, bulk rate and availability edits with a preview, a room chart that suggests up to three room moves to open the longest free stay, and channel sync with Booking.com, Agoda and Expedia (simulated).',
      'Contract first: the API is described in OpenAPI 3.1, the website’s TypeScript types are generated from it, and pytest checks that the API still matches it.',
      'The public demo is a snapshot of the real site: a script books every room and rate against the API and records the answers, and a small runtime in the browser stands in for the server.',
      'The illustrations in the demo, such as the room and resort photos, were generated with ChatGPT.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'] },
      { kind: 'backend', items: ['Python 3.12', 'FastAPI', 'OpenAPI 3.1', 'pytest'] },
      { kind: 'infra', items: ['Vercel', 'Recorded API responses (demo)'] },
      { kind: 'data', items: ['In-memory data, reseeded daily'] },
    ],
    links: { live: 'https://horizon-hotel-and-resort-web-demo.vercel.app/', repo: 'https://github.com/MildRinrada/Horizon-Hotel-Resort-Demo' }, // the portfolio copy of the code, some features cut
    media: shots('horizon-hotel', [
      { en: 'Home page with the search bar', th: 'หน้าแรกพร้อมแถบค้นหาห้องว่าง' },
      { en: 'Booking step 1: choose a room and rate', th: 'ขั้นที่ 1 ของการจอง: เลือกห้องและเรต' },
      { en: 'Room chart in the back office', th: 'ผังห้องพักในระบบหลังบ้าน' },
      { en: 'Back-office dashboard', th: 'แดชบอร์ดหลังบ้าน' },
    ]),
  },
  {
    // Written from C:\My Project\LearnDeck-Tutor-Online (README, docs/features) and the static demo in
    // C:\My Project\LearnDeck-Tutor-Online-Web-Demo. Screenshots taken from the live demo at 1440 × 900.
    // Not in the 3D town (no `at`): it shows on the home page only.
    id: 'learndeck',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/learndeck/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'video',
    title: 'LearnDeck',
    tagline: 'Online video courses for Thai students, with tutors on hand',
    why:
      'Tutors who sell courses one by one in chat handle every sale by hand, and course marketplaces take a share of each sale and keep the student list. A site of their own removes both problems, and because students forget a video lesson they never practise, quizzes and spaced review are part of the classroom.',
    brief: [
      'Designed and built on my own, end to end: a Thai video-course website, a classroom that remembers where each student stopped, and a back office for sales, refunds and coupons.',
      'Made for tutors who sell courses one by one in chat: students watch free trial clips without signing up, buy a course themselves, and parents of students under 20 consent by email.',
      'The live demo runs the real services and API route handlers in the browser on PGlite, a PostgreSQL build for the browser, with a switch to try it as a student, a tutor or an admin.',
    ],
    cv: 'A Thai online video-course platform: free trial clips, single-course checkout with coupons and refunds, resume on any device, end-of-lesson quizzes with spaced review, questions to the tutor from a moment in the clip, and parental consent for learners under 20.',
    category: 'Full-stack project (demo)',
    status: 'live',
    statusNote: 'The public demo runs on Vercel',
    summary:
      'A video-course website for Thai students from upper primary to university entrance. Visitors watch trial clips without an account, find a course by subject and level, and buy it on its own, with a coupon if they have one. In the classroom the video resumes where it stopped on any device, each lesson ends with a quiz, and missed questions come back later in Leitner boxes. Students ask the tutor from the exact second that confused them. Five roles share one system: guest, student, parent, tutor and admin.',
    highlights: [
      'Learners: free trial clips with chapters and questions inside the clip, course search with the filters kept in the URL, a 30-second course finder, single-course checkout, My courses, and a player that resumes on any device.',
      'Learning that sticks: end-of-lesson quizzes, spaced review in Leitner boxes, and a question to the tutor pinned to the second in the clip, with personal details masked.',
      'Parents: a learner under 20 needs consent through a link in an email, and a parent can approve an order or pay for it.',
      'Back office: tasks waiting, sales and charts, learners at risk of dropping out, a sales report, refunds (full or pro rata), coupons and promo links, review checks, user roles, 19 settings with their history, and an audit log of who did what.',
      'Video, email and payment sit behind one interface each, with local stand-ins for now, ready to switch to Cloudflare Stream, Amazon SES and Stripe without touching the services.',
      'Every figure on the website comes from the database, never typed in by hand.',
      'The public demo is the real app, not a recording: the same services and route handlers run in the browser on PGlite, and what a visitor does is kept in IndexedDB until they reset the demo.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'] },
      { kind: 'backend', items: ['Next.js route handlers', 'Zod 4', 'Prisma 7', 'Vitest'] },
      { kind: 'infra', items: ['Docker', 'Vercel'] },
      { kind: 'data', items: ['PostgreSQL 16', 'PGlite and IndexedDB (demo)'] },
    ],
    links: { live: 'https://learndeck-tutor-online-web-demo.vercel.app/', repo: 'https://github.com/MildRinrada/LearnDeck-Tutor-Online-Demo' }, // the portfolio copy of the code, some features cut
    media: shots('learndeck', [
      { en: 'Home page with the course search', th: 'หน้าแรกพร้อมช่องค้นหาคอร์ส' },
      { en: 'All courses, filtered by subject and level', th: 'คอร์สทั้งหมด กรองตามวิชาและระดับชั้น' },
      { en: 'Classroom with the lesson list', th: 'ห้องเรียนพร้อมรายการบทเรียน' },
      { en: 'Admin dashboard', th: 'แดชบอร์ดหลังบ้านแอดมิน' },
    ]),
  },
  {
    // Written from C:\My Project\Saeng-Coffee-Cafe (DESIGN-1-saeng-brand.md, CLAUDE.md) and the static demo in
    // C:\My Project\Saeng-Coffee-Cafe-Web-Demo. Screenshots taken from the live demo at 1440 × 900.
    // Not in the 3D town (no `at`): it shows on the home page only.
    id: 'saeng-coffee',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/saeng-coffee/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'food',
    title: 'SAENG COFFEE',
    tagline: 'Cafe website with a photo menu, live opening hours and a back office',
    why:
      'Customers check the menu, prices and opening hours on their phone before they leave home, and a PDF menu or an old social media post sends them somewhere else. A menu page the staff can update in seconds, with an open-now status, answers those questions where they are asked.',
    brief: [
      'Designed and built on my own, end to end: a cafe brand website with a photo menu, opening hours and ordering links, and a back office where the owner and staff keep it up to date.',
      'Made for cafe owners whose customers check the menu and hours before they leave home: no PDF menu, and the page says whether the cafe is open right now.',
      'Staff mark a dish sold out with one tap on a phone, and the website shows it within seconds. The live demo shows the public website.',
    ],
    cv: 'A cafe brand website with a back office: a photo menu by category with sold-out tags, open or closed status in Bangkok time with special days, ordering through LINE, GrabFood or LINE MAN, and owner and staff roles with an audit log.',
    category: 'Full-stack project (demo)',
    status: 'live',
    statusNote: 'The public demo runs on Vercel',
    summary:
      'A website for a fictional specialty cafe in Thonglor, Bangkok. Visitors see the menu as a web page with a photo of every item, read the story and the beans behind the coffee, check the opening hours and whether the cafe is open now, and order through the channels the cafe uses. Behind it, the owner edits the menu, prices, photos, hours, special days and page text, and staff switch dishes to sold out from their phones.',
    highlights: [
      'Visitors: a menu page by category with a photo, price and food tags on every item and a "sold out today" tag, the story and bean profiles, a visit page with daily hours, special days, a map and directions, and an order page that shows only the channels the cafe has turned on.',
      'Open or closed is worked out in Bangkok time in the browser, so the pages stay static; a closing time at or before opening means past midnight, and special days override the weekly hours.',
      'Back office in Thai: menu items with drag-to-reorder and photo upload, categories, cafe details, hours and special days, page text with a rich-text editor, bean profiles, announcement banners, newsletter sign-ups with CSV export, users and an audit log.',
      'Two roles: the owner manages everything, staff can only open the dashboard, the sold-out switches and announcements. Every change is written to the audit log.',
      'A dish marked "sold out for today" comes back by itself at midnight, and a change in the back office clears the page cache so the website updates within seconds.',
      'Data and look are kept apart (enforced by ESLint rules), so the same core can be reused with a new theme for the next cafe; every customer-facing field is stored in Thai and English.',
      'The illustrations in the demo, such as the coffee, cafe and barista photos, were generated with ChatGPT.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui'] },
      { kind: 'backend', items: ['Server actions', 'Better Auth', 'Zod 4', 'Drizzle ORM', 'Vitest', 'Playwright'] },
      { kind: 'infra', items: ['Docker', 'Vercel', 'Vercel Blob'] },
      { kind: 'data', items: ['PostgreSQL'] },
    ],
    links: { live: 'https://saeng-coffee-cafe-web-demo.vercel.app/' }, // no code link
    media: shots('saeng-coffee', [
      { en: 'Home page with the open-now status', th: 'หน้าแรกพร้อมสถานะร้านเปิดอยู่' },
      { en: 'Menu by category, with photos and prices', th: 'เมนูแยกหมวด พร้อมรูปและราคา' },
      { en: 'The cafe and its details', th: 'บรรยากาศร้านและข้อมูลร้าน' },
      { en: 'Visit page with hours and a map', th: 'หน้าการเดินทาง เวลาเปิด และแผนที่' },
    ]),
  },
  {
    // Written from C:\My Project\HOM-Coffee-Cafe (README, docs/features) and the static demo in
    // C:\My Project\HOM-Coffee-Web-Demo. Screenshots taken from the live demo at 1440 × 900.
    // Not in the 3D town (no `at`): it shows on the home page only.
    id: 'hom-coffee',
    kind: 'project',
    type: 'demo',
    full: 'assets/projects/hom-coffee/full.webp', // full-page screenshot that scrolls on hover; sm/full.webp for cards
    icon: 'food',
    title: 'HOM COFFEE',
    tagline: 'Order-ahead website for a coffee roaster, in Thai and English',
    why:
      'At peak hours the queue at the counter is where a cafe loses customers who are short on time. Ordering ahead, with size, milk and sweetness chosen on the phone, means the drink is ready on arrival, and the price is always worked out on the server, so a changed cart cannot change what is paid.',
    brief: [
      'Designed and built on my own, end to end: the second cafe website on the same core as SAENG COFFEE, this time made for ordering ahead, in Thai and English.',
      'Made for cafes whose customers want their drink ready when they walk in: pick a drink, choose size, milk and sweetness, and see the total before paying.',
      'The cart total is worked out on the server from the database, never taken from the phone. The live demo lets you build a cart; checkout and payment are the next stage.',
    ],
    cv: 'An order-ahead website for a coffee roaster in Thai and English: a menu with a drink option sheet (size, milk, sweetness, extra shot), a cart priced on the server, a beans page with roast dates and stock, review rules with no made-up scores, and a back office shared with SAENG COFFEE.',
    category: 'Full-stack project (demo)',
    status: 'live',
    statusNote: 'The public demo runs on Vercel',
    summary:
      'A website for a fictional coffee roaster in Ari, Bangkok, built as the second version of the SAENG COFFEE system. Visitors switch between Thai and English, choose drinks with their options, keep a cart, read about the single-origin beans from Chiang Rai, Nan and Chiang Mai with their roast dates, and find the cafe. Behind it, the owner and staff run the menu, sold-out switches, announcements, beans and page text in a Thai back office.',
    highlights: [
      'Visitors: every page in Thai (/th) and English (/en), first visit sent to the browser’s language and remembered after a switch; a menu by category with food tags and live sold-out tags; and an option sheet for size, milk, sweetness, an extra shot and a note.',
      'The cart lives in the browser, but its prices are always worked out on the server by calculateCart() from the database, in satang, with checks for sold-out items, wrong options and per-order limits.',
      'Beans page: bag prices, bags left, roast level, tasting notes and the roast date, with "3 days fresh" counted in the browser in Bangkok time so the pages stay static.',
      'Reviews follow fixed rules: only reviews with the customer’s permission, initials instead of photos, no typed-in average or count, and every sample review labelled "Sample".',
      'Newsletter sign-up with double opt-in and PDPA consent, and a privacy page in both languages.',
      'The core (data and logic) is kept apart from the theme by ESLint rules, which is how the SAENG COFFEE core was reused with a new look; every customer-facing field is stored in Thai and English.',
      'The illustrations in the demo, such as the drinks, bean bags and cafe photos, were generated with ChatGPT.',
    ],
    layers: [
      { kind: 'frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'next-intl', 'Zustand'] },
      { kind: 'backend', items: ['Server actions', 'Better Auth', 'Zod 4', 'Drizzle ORM', 'Vitest', 'Playwright'] },
      { kind: 'infra', items: ['Docker', 'Vercel', 'Vercel Blob'] },
      { kind: 'data', items: ['PostgreSQL'] },
    ],
    links: { live: 'https://hom-coffee-cafe-web-demo.vercel.app/' }, // no code link: the owner asked for none on HOM
    media: shots('hom-coffee', [
      { en: 'Home page in Thai', th: 'หน้าแรกภาษาไทย' },
      { en: 'Menu with photos and prices', th: 'เมนูพร้อมรูปและราคา' },
      { en: 'Choosing size, milk and sweetness', th: 'เลือกขนาด นม และความหวาน' },
      { en: 'The cart with its total', th: 'ตะกร้าพร้อมยอดรวม' },
      { en: 'Beans with roast dates and bags left', th: 'เมล็ดกาแฟ พร้อมวันคั่วและจำนวนถุงที่เหลือ' },
    ]),
  },
];

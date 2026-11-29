/**
 * All of the site's words live in this file.
 * To change what the site says, edit here and push; the layout stays the same.
 *
 * Rule for this file: every fact must be one Drabid has confirmed.
 * Do not add numbers, employers, dates or outcomes that are not verified.
 */

export interface Photo {
  /** Path under /public, e.g. '/images/portrait-960.webp'. */
  src: string;
  /** Describe what the photo shows, for people who cannot see it. */
  alt: string;
  width: number;
  height: number;
  /** Optional smaller and larger versions, e.g. '/images/a-480.webp 480w, /images/a-960.webp 960w'. */
  srcset?: string;
  /** Optional line shown under the photo. */
  caption?: string;
}


/** Builds a Photo from an optimised pair in /public/images (name-720.webp and name-1440.webp). */
function ph(name: string, width: number, height: number, alt: string, caption?: string): Photo {
  return {
    src: `/images/${name}-1440.webp`,
    srcset: `/images/${name}-720.webp 720w, /images/${name}-1440.webp ${width}w`,
    alt,
    width,
    height,
    caption,
  };
}

export const site = {
  name: 'Drabid Subedi',
  url: 'https://drabid.com.np',
  title: 'Drabid Subedi · AI education, adoption and security',
  description:
    'Drabid Subedi teaches people to work with AI and helps institutions trust it. AI education and adoption specialist at NAAMII, AI researcher at CARI, former cybersecurity and GRC lead at SecurityPal AI, and secretary and founding member of GRCPN. Based in Kathmandu.',
  location: 'Kathmandu, Nepal',
  email: 'drabid09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/drabid-subedi-77913b1b2',
  github: 'https://github.com/drabid09',
  /**
   * PHOTO SLOT: hero portrait. Set to null to go back to the type-only hero.
   * Images live in /public/images. Keep them 4:5 (portrait) for this slot.
   */
  portrait: ph('portrait-studio', 1330, 2000, 'Drabid Subedi smiling with arms crossed, in a grey sweater over a white collared shirt.') as Photo | null,
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'AIESEC', href: '#aiesec' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Security', href: '#security' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Work with me', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Drabid Subedi · Kathmandu, Nepal',
  headline: ['I teach people to work with AI,', 'and institutions to trust it.'],
  lede: 'AI education and adoption specialist at NAAMII, and a researcher on how institutions reorganise around AI. Before that, five years in enterprise security and compliance.',
  stats: [
    { value: '531', label: 'learners in 12 AI Native cohorts, Jul to Oct 2026' },
    { value: '~50', label: 'security and GRC professionals led at SecurityPal AI' },
    { value: '30+', label: 'Fortune 500 clients supported' },
  ],
};

/** The letter. <strong> marks the phrases that stay dark while the rest recedes. */
export const letter = {
  greeting: "Hello, I'm Drabid.",
  paragraphs: [
    'For five years my job was <strong>turning complicated security and compliance work into something people could act on.</strong> At SecurityPal AI I grew a delivery team to around 50 people, answering the questions enterprises ask before they trust a vendor with their data.',
    'Then AI reached the workplace faster than most people could learn to use it well, or safely. <strong>Now I do the same work with AI.</strong>',
    'I teach professionals who do not write code. I research how institutions reorganise around AI. And I design data-quality processes for AI in security. Before any of this I hosted events and ran marketing with AIESEC in Nepal, which is where I learned to hold a room.',
    '<strong>Technology only works when people understand it and can trust it.</strong>',
  ],
  signoff: 'Drabid',
  /** PHOTO SLOT: a small photo beside the letter. Set to null to remove it. Keep it 4:5. */
  photo: ph('meet-greet-islington', 1440, 1920, 'Drabid Subedi standing on stage in front of an MBA Meet and Greet with Industry Professionals backdrop at Islington College.') as Photo | null,
};

export interface Role {
  org: string;
  title: string;
  period?: string;
  text?: string;
  /** Short supporting lines, shown as a list. */
  facts?: string[];
  /** Names shown inline, e.g. the frameworks a role worked with. */
  tags?: string[];
  /** Optional link shown under the role. */
  link?: { label: string; href: string };
  /** Optional photo shown with the role. */
  photo?: Photo;
}

export const experience = {
  headline: 'What I do now, and what taught me to do it.',
  now: [
    {
      org: 'NAAMII',
      title: 'AI Education and Adoption Specialist',
      period: 'Jun 2026 to now',
      photo: ph('naamii-gemini-demo', 1440, 960, 'Drabid Subedi explaining an AI-drafted message plan on a large screen during an AI Native training.'),
      text: 'I design and deliver AI literacy and adoption programmes for people who do not write code, under the EU-funded UDAAN project.',
      facts: [
        'AI Native Instructor for professional cohorts across UDAAN partner organisations in health, education, fintech, government and hospitality',
        'Sessions adapted to each sector while the curriculum stays intact',
        'Led AI Native training for the leadership and management teams of SuryaJyoti Life Insurance',
        'Built the registration, cohort and attendance tools the AI School runs on',
      ],
    },
    {
      org: 'CARI at NAAMII',
      title: 'AI Researcher',
      period: 'Sep 2026 to now',
      text: 'I am a member of the Collective for AI Adoption and the Reorganization of Institutions, studying how organisational behaviour changes after AI adoption.',
      facts: ['Contributing across a multi-instrument study of AI adoption in the financial sector', 'Research in progress'],
      link: { label: 'CARI on the NAAMII website', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' },
    },
    {
      org: 'SecurityPal AI',
      title: 'Data Annotation Contractor',
      period: 'Aug 2026 to now',
      text: 'I write labelling guidelines and run quality control for AI training data in the security domain.',
      facts: [
        'Calibrate reviewers before annotation starts',
        'Own the quality process: sampling, double-labelling, disagreement resolution and a reviewer-agreement scorecard',
      ],
    },
    {
      org: 'Independent',
      title: 'AI Trainer and Facilitator',
      period: 'Ongoing',
      photo: ph('usyc-room', 1440, 960, 'Drabid Subedi with a microphone addressing a room of USYC 2026 participants at round tables.'),
      text: 'Practical AI sessions for professionals, students, colleges, public health students, insurance professionals and government workers, plus guest lectures on cybersecurity careers.',
    },
  ] as Role[],
  before: [
    {
      org: 'SecurityPal AI',
      title: 'Customer Operations Lead · Cybersecurity Assurance Engineering Lead',
      period: 'Oct 2021 to May 2026',
      photo: ph('securitypal-event', 1333, 2000, 'Drabid Subedi in a grey coat and tie at a SecurityPal event, in front of a Golden Gate Bridge and mountain backdrop.'),
      text: 'Full-time from October 2021 to May 2026. I worked as a Security Research Analyst from February 2022, then led customer operations from November 2022, growing a cybersecurity and GRC delivery team to around 50 people and serving more than 30 Fortune 500 clients.',
      facts: [
        'Managed Fortune 500 client accounts and the team serving that portfolio',
        'Designed and kept improving internal and external processes for efficiency, delivery quality and cross-functional work',
        'Supported the SecurityPal New Analyst Program, giving students and young professionals real cybersecurity operations experience',
        'Built a central questionnaire knowledge base and AI-assisted automation that cut turnaround time',
        'Owned hiring, onboarding and coaching for the team',
        'As an analyst: vendor security assessments, RFP and RFI responses, enterprise security questionnaires, quality audits of client deliverables, and mapping policies to industry frameworks',
      ],
      tags: ['ISO 27001', 'ISO 27701', 'ISO 42001', 'NIST 800-53', 'NIST CSF', 'FedRAMP', 'StateRAMP', 'PCI DSS', 'GDPR', 'CCPA', 'HITRUST'],
    },
  ] as Role[],
  also: [
    { org: 'GRC Professional Network (GRCPN)', title: 'Secretary and Founding Member' },
    { org: 'Islington College Kathmandu', title: 'Business Lead, MBA Pulse Team. Organised and MC\'d Islington Strategic Sprint 2026' },
    { org: 'AIESEC in Nepal', title: 'General member to LCVP Marketing. Best Marketing Team, twice', period: '2019 to 2022' },
    { org: 'Yarsa Labs', title: 'Quality Analyst', period: '2020' },
  ] as Role[],
};

export interface Project {
  name: string;
  status: string;
  line: string;
  flow: string[];
  problem: string;
  built: string;
  stands: string;
  features: string[];
  stack: string[];
  links: { label: string; href: string }[];
  /** PHOTO SLOT: a screenshot. Same shape as the other photos. Shown full width above the text. */
  image: Photo | null;
}

export const projects = {
  headline: ['Find the problem. Specify it.', 'Hand it to AI. Own the result.'],
  lede: 'That is the method I teach, and these tools were built the same way. I defined the problem and the architecture, directed AI coding agents through the build, and verified each phase before the next one started.',
  items: [
    {
      name: 'NEPSE Analyzer',
      status: 'Live · Open source',
      line: 'A live dashboard for exploring the Nepal Stock Exchange.',
      flow: ['Scheduled jobs', 'Supabase Postgres', 'Analytics engine', 'Next.js on Vercel'],
      problem:
        'Following the Nepal Stock Exchange means stitching scattered data together by hand. I wanted one always-current view of trends, signals and price ranges for each company, running entirely on free tiers.',
      built:
        'Scheduled jobs collect market data into a Postgres database. An analytics layer runs data checks, signals, price ranges and a backtest. A Next.js dashboard presents the result, with a guide page for first-time visitors.',
      stands:
        'Live and updating. Tests run on every change, a monitor watches the live site and the database is backed up weekly. It is educational analysis, not financial advice.',
      features: [
        'Signals and estimated price ranges, with a backtested track record',
        'Freshness warnings whenever data is late or missing',
        'A personal watchlist',
        'Live-site monitor and weekly database backup',
        'Automated tests and click-through checks on every change',
      ],
      stack: ['Python', 'PostgreSQL on Supabase', 'GitHub Actions', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      links: [
        { label: 'Open the live site', href: 'https://nepse-analyzer-peach.vercel.app' },
        { label: 'View the code on GitHub', href: 'https://github.com/drabid09/nepse-analyzer' },
      ],
      image: null,
    },
    {
      name: 'AI School Toolkit',
      status: 'In use · Internal',
      line: 'Registration, cohorts and attendance for an EU-funded AI training programme.',
      flow: ['Register', 'Schedule the cohort', 'Mark attendance', 'Track progress'],
      problem:
        'The UDAAN AI School runs several courses across many cohorts. Registration lived in a Google Form and cohort records were tracked by hand.',
      built:
        'Three small web apps: a registration form for AI Native, AI Foundation and AI Deep; a cohort calendar with a project tracking dashboard and admin sign-in; and a workshop attendance app.',
      stands:
        'Used by the AI School team at NAAMII. These are internal tools holding learner records, so there are no public links.',
      features: [
        'One registration form covering all three courses',
        'Cohort calendar linked to attendance',
        'Project tracking dashboard for the programme team',
        'Admin sign-in so learner data stays private',
      ],
      stack: ['Static web apps', 'Firebase', 'GitHub Pages'],
      links: [],
      image: null,
    },
    {
      name: 'Real or AI?',
      status: 'Built for exhibition play',
      line: 'A perception game with one question: is it real, or is it AI?',
      flow: ['Look', 'Guess', 'See the leaderboard'],
      problem:
        'The UDAAN AI School wanted something many exhibition visitors could play at once, on their own phones, and compare scores.',
      built:
        'A browser game with a shared online leaderboard, so players on different devices compete on one board.',
      stands: 'Built with UDAAN AI School and NAAMII branding for use at an exhibition stand.',
      features: ['Plays in any phone browser, nothing to install', 'One shared leaderboard across all devices'],
      stack: ['Static web app', 'Firebase', 'GitHub Pages'],
      links: [],
      image: null,
    },
  ] as Project[],
};

export const research = {
  headline: 'Problem first. Name it after.',
  lede: 'The AI Native curriculum I teach and help design at NAAMII follows one rule: learners run into the problem before they are given the word for it.',
  courses: [
    { word: 'Context', topic: 'Context engineering', text: 'Giving AI the facts, rules and examples it needs.' },
    { word: 'Agents', topic: 'Agentic AI', text: 'Handing work to AI agents, and owning the result.' },
    { word: 'Safety', topic: 'Responsible AI', text: 'Catching hallucination and bias, and knowing what not to share.' },
  ],
  totals: [
    { value: '3', label: 'courses' },
    { value: '15', label: 'units' },
    { value: '26', label: 'assessed checkpoints' },
  ],
  cycleTitle: 'How each unit runs',
  cycle: ['Experience', 'Discover', 'Name', 'Apply', 'Generalise'],
  principlesTitle: 'Designed for Nepal',
  principles: [
    { title: 'No-code before code.', text: 'Nobody needs to program to start.' },
    { title: 'Free tools first.', text: 'Bandwidth, hardware and budgets are real constraints.' },
    { title: 'Prompting in Nepali.', text: 'Local language is part of the course.' },
    {
      title: 'Built to catch failure.',
      text: 'Some checkpoints are designed so the AI gets it wrong. Learners who catch the mistake score higher than those who hand in a clean answer.',
    },
  ],
  premise:
    'The limit on what AI is worth to an organisation is no longer the model. It is workflow, data, governance and whether people know how to use it.',
  study: {
    label: 'Research at CARI',
    question: 'What changes inside an institution after it adopts AI?',
    text: 'At CARI, the Collective for AI Adoption and the Reorganization of Institutions at NAAMII, I contribute across a multi-instrument study of AI adoption in the financial sector. The work is in progress, and findings will be linked here once they are published.',
    link: { label: 'CARI on the NAAMII website', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' },
  },
  frameworksTitle: 'Frameworks I work with',
  frameworks: [
    'UNESCO AI literacy framework',
    'OECD AILit',
    'NIST AI Risk Management Framework',
    'ISO/IEC 42001',
    "Nepal's National AI Policy 2082",
  ],
};

/** Security and GRC: the five years before AI, and the community work alongside it. */
export const security = {
  label: 'Cybersecurity and GRC',
  headline: ['Five years in security.', 'Now I help AI earn trust.'],
  lede: 'Before AI training, I spent five years in enterprise security assurance at SecurityPal, answering the questions companies ask before they trust a vendor with their data. Governance, risk and compliance is still how I think about AI: what can go wrong, who owns it, and how you prove it is under control.',
  stats: [
    { value: '~5', label: 'years in security assurance at SecurityPal AI, 2021 to 2026' },
    { value: '~50', label: 'people in the cybersecurity and GRC team I led' },
    { value: '30+', label: 'Fortune 500 clients supported' },
    { value: '11', label: 'security and privacy frameworks worked with' },
  ],
  grcpn: {
    badge: 'Secretary · Founding member',
    name: 'GRCPN',
    full: 'Governance, Risk and Compliance Professional Network',
    text: 'A professional network launched in Kathmandu in October 2024 by ten SecurityPal professionals, to strengthen GRC practice in Nepal and beyond. It brings GRC practitioners, researchers and organisations together for knowledge exchange, professional development and collaboration.',
    links: [
      { label: 'Launch coverage on Techpana', href: 'https://www.techpana.com/2024/148122/grcpn-launch-of-a-new-network-for-governance-risk-and-compliance' },
      { label: 'GRCPN on LinkedIn', href: 'https://www.linkedin.com/company/grcpnorg/' },
    ],
  },
  work: [
    { title: 'Vendor security assessments', text: 'Evaluating third-party security posture and compliance readiness.' },
    { title: 'Enterprise security questionnaires', text: 'Answering due diligence and security reviews for enterprise customers.' },
    { title: 'Policy and framework mapping', text: 'Mapping organisational policies to industry standards.' },
    { title: 'Quality audits', text: 'Checking client deliverables for accuracy, completeness and standards.' },
    { title: 'RFP and RFI responses', text: 'Accurate, timely security and compliance information for bids.' },
    { title: 'AI governance', text: 'AI policy and ISO/IEC 42001, now applied to AI adoption.' },
  ],
  frameworks: ['ISO 27001', 'ISO 27701', 'ISO/IEC 42001', 'NIST 800-53', 'NIST CSF', 'NIST AI RMF', 'FedRAMP', 'StateRAMP', 'PCI DSS', 'GDPR', 'CCPA', 'HITRUST'],
  community: [
    { name: 'OWASP Kathmandu Meetup 0x07', text: 'Speaker at the chapter meetup run with GRCPN at SecurityPal: talks plus a capture-the-flag challenge, 221 participants.', where: '26 Apr 2025' },
    { name: 'Cybersecurity in Nepal', text: 'Guest lecture on opportunities and career pathways for BIT students.', where: 'KIST College · 18 Jun 2026' },
    { name: 'Cybersecurity Starts With You', text: 'Everyday habits that keep people safe, from mobile wallets to OTP scams.', where: 'Talk' },
    { name: "Cybersecurity in Today's World", text: 'Protecting the digital future, and what a career in security looks like.', where: 'Talk' },
  ],
  certs: ['CompTIA Security+', 'ISC2 Certified in Cybersecurity', 'ISO/IEC 42001:2023 Lead Auditor', 'MBA, Cybersecurity'],
};

export const teaching = {
  figure: '531',
  headline: 'learners trained in 12 AI Native cohorts.',
  lede: 'From July to October 2026, at Sunway College, St. Xavier\'s, Khwopa College of Engineering, MIT College, Manmohan Memorial Institute of Health Sciences, Lord Buddha Education Foundation, NAAMII and with municipality fellows, plus college students and youth programmes. Every session is hands-on, and everyone should leave with something they can do on Monday.',
  note: 'Workshops in English and Nepali, in person in Kathmandu or online. I also host and MC events and talk shows.',
  groups: [
    {
      title: 'AI',
      sessions: [
        { name: 'AI Nativity', text: 'A full-day workshop: find the right problem, specify it, hand it to AI workers, and own the result.', where: 'NAAMII · EU UDAAN · 2026' },
        { name: 'Context Engineering', text: 'Ninety minutes on giving AI the facts, rules and examples it needs, with a fashion-industry block.', where: 'Namuna College of Fashion Technology · 2026' },
        { name: 'Guard Your Inputs', text: 'A three-hour laptop workshop on what not to put into ChatGPT, and why.', where: 'NAAMII · EU UDAAN' },
        { name: 'Building AI-Powered Products', text: 'From using AI to building with it: consumer, creator, product builder.', where: 'Career Kaushal' },
        { name: 'AI for Resume Development', text: 'AI suggests, you decide. Refining a resume accurately, authentically and safely.', where: 'USYC 2026', photo: ph('usyc-point', 1440, 960, 'Drabid Subedi presenting with a clicker and microphone at the USYC 2026 career workshop.') },
        { name: 'AI Meets Governance in Nepal', text: 'Where Nepal stands, the capacity gap in public institutions, and pathways forward.', where: 'Research module · 2026' },
      ],
    },
    {
      title: 'Cybersecurity',
      sessions: [
        { name: "Cybersecurity in Today's World", text: 'Protecting the digital future, and what a career in security looks like.', where: 'Talk' },
        { name: 'Cybersecurity Starts With You', text: 'From eSewa and Khalti to OTP scams: everyday habits that keep you safe.', where: 'Talk' },
      ],
    },
    {
      title: 'Talks and events',
      sessions: [
        { name: 'IT Leadership Session with Industry Expert', text: 'IT trends and career pathways, with AIESEC.', where: 'Westminster College · 31 Mar 2026' },
        { name: 'Cybersecurity in Nepal', text: 'Opportunities, career pathways and industry insights for BIT students.', where: 'KIST College · 18 Jun 2026', photo: ph('kist-lecture', 1440, 1080, 'Drabid Subedi speaking to a packed room of KIST College students.') },
        { name: 'Flash Hackathon', text: 'Co-facilitated with Youth Innovation Lab: participants built web apps with AI chat tools.', where: 'EU Youth Fest 2026 · NAAMII' },
        { name: 'OWASP Kathmandu Meetup 0x07', text: 'Speaker at the chapter meetup, hosted at SecurityPal, 221 attendees.', where: 'OWASP Kathmandu · 26 Apr 2025' },
        { name: 'Islington Strategic Sprint 2026', text: 'Helped organise it with the MBA Pulse Team and MC\'d the opening and closing.', where: 'Islington College · 7 Aug 2026', photo: ph('iss-sponsors', 1440, 963, 'Drabid Subedi with a microphone on stage in front of a sponsors slide at Islington Strategic Sprint.') },
        { name: 'SXC Sandbox 2.0', text: 'Judge at a national 48-hour hackathon on the theme Walking with the Excluded.', where: 'St. Xavier\'s College · 7–9 Mar 2025', photo: ph('judge-panel', 1440, 960, 'Drabid Subedi speaking into a microphone while seated with other judges at SXC Sandbox 2.0.') },
        { name: 'CodeYatra 2025', text: 'Judge at the hackathon and career fest.', where: 'Himalaya College of Engineering · Feb 2025' },
        { name: 'MBA Meet & Greet with Industry Professionals', text: 'Hosted the meet and greet that brought industry professionals to MBA students.', where: 'Islington College' },
        { name: 'YES Nepal', text: 'Speaker at the youth event.', where: 'YES Nepal' },
        { name: 'Kathmandu University', text: 'Invited speaker.', where: 'Kathmandu University' },
        { name: 'Career Kaushal', text: 'Judge for the programme, alongside running a session on building AI-powered products.', where: 'Career Kaushal' },
      ],
    },
    {
      title: 'Founders and early career',
      sessions: [
        { name: 'From Raw Ideas to Executable Plans', text: 'A train-the-trainers workshop for execution mentors.', where: 'Workshop' },
        { name: 'Internal Foundations for Founders', text: 'Roles, decisions and agreements that keep an early team from breaking.', where: '60-minute workshop' },
        { name: 'Operations Playbook', text: 'Building the internal engine of a startup: systems, team, vesting and IP.', where: '60-minute workshop' },
        { name: 'Managing Up and Ownership', text: 'Communication and ownership habits for new analysts.', where: 'SecurityPal New Analyst Program' },
      ],
    },
  ],
  /** A sideways-scrolling strip of photos from sessions. Landscape (3:2) photos work best; a portrait one spans both rows. */
  photos: [
    ph('udaan-st-xaviers', 1440, 960, 'Drabid Subedi, wearing a khada, shaking hands in front of a UDAAN screen funded by the European Union.', 'UDAAN AI Native cohort, St. Xavier\'s College'),
    ph('responsible-ai-bias', 1440, 923, 'Drabid Subedi presenting a slide titled Bias is not prejudice to professionals at round tables.', 'Responsible AI session: what bias really is'),
    ph('usyc-laugh', 1440, 960, 'Drabid Subedi laughing with a microphone among USYC 2026 participants.', 'USYC 2026'),
    ph('naamii-bias-question', 1440, 960, 'Drabid Subedi in front of a slide asking what an AI CV scorer started doing.', 'AI Native training: spotting bias in AI hiring'),
    ph('iss-23-teams', 1440, 963, 'Drabid Subedi on stage in front of a slide reading 23 teams, one trophy.', 'MC, Islington Strategic Sprint 2026'),
    ph('talk-full-room', 1440, 1920, 'Drabid Subedi speaking with a microphone on a small stage in an office event space.', 'Speaking to a full room'),
    ph('responsible-ai-privacy', 1440, 924, 'Drabid Subedi presenting a slide titled Privacy is not secrecy to a full room.', 'Responsible AI session: privacy as appropriate flow'),
    ph('judge-mic', 1440, 960, 'Drabid Subedi asking a question into a microphone from the judges\' table.', 'Judge, SXC Sandbox 2.0'),
    ph('usyc-table', 1440, 960, 'Drabid Subedi talking with three USYC 2026 participants at their table.', 'Table by table at USYC 2026'),
    ph('iss-trophies', 1440, 954, 'Drabid Subedi speaking on stage beside a table of trophies.', 'Islington Strategic Sprint 2026'),
    ph('responsible-ai-open', 1440, 923, 'Drabid Subedi standing between tables with arms open in front of a bias slide.', 'Responsible AI session'),
    {
      src: '/images/speaking-sunway-college-1800.webp',
      srcset: '/images/speaking-sunway-college-900.webp 900w, /images/speaking-sunway-college-1800.webp 1800w',
      alt: 'Drabid Subedi speaking into a microphone at a lectern, with a slide about ChatGPT projected behind.',
      width: 1800,
      height: 1200,
      caption: 'Sunway College Kathmandu',
    },
    ph('iss-mc', 1440, 963, 'Drabid Subedi reading from a card on stage with a microphone.', 'Islington Strategic Sprint 2026'),
    ph('exhibition-guide', 1440, 809, 'Drabid Subedi pointing at a photo board while guests look on.', 'Walking guests through an exhibition'),
    ph('securitypal-mic', 1440, 1440, 'Drabid Subedi speaking with a microphone outdoors, wearing a SecurityPal lanyard.', 'SecurityPal'),
] as Photo[],
};

export const featuredTalk = {
  label: 'Featured talk',
  title: 'Overcoming Fear',
  text: 'A personal talk on stage about fear, and what it takes to move through it.',
  poster: ph('overcoming-fear-poster', 1440, 1567, 'Poster for the talk Overcoming Fear by Drabid Subedi, with a photo of the speaker on a dark stage.'),
  stills: [
    ph('overcoming-fear-stage', 1440, 960, 'Drabid Subedi speaking on a dark stage with a headset microphone.'),
    ph('overcoming-fear-quiet', 1440, 960, 'Drabid Subedi pausing on stage, looking down, under a single spotlight.'),
  ],
};

export const beyond = {
  label: 'Off the clock',
  headline: ["If I'm not in a training room,", "I'm on a mountain trail."],
  text: "When I'm not delivering a session or working on how people use AI, you'll find me somewhere in the hills, on foot or on two wheels, stopping to take in the view.",
  quote: "If you don't find me delivering sessions, you'll find me on a mountain trail, admiring the beauty of nature.",
  hobbies: ['Trekking', 'Riding', 'Exploring new places', 'Writing', 'Guitar and music', 'Basketball', 'Big-time foodie'],
  photos: {
    lake: ph('trek-lake', 1440, 1538, 'Drabid Subedi standing above the turquoise water of Tilicho Lake, with snow-covered mountains and a deep blue sky.', 'Tilicho Lake'),
    mountains: ph('ride-mountains', 1280, 1280, 'Drabid Subedi on a loaded motorcycle facing a towering snow-capped mountain range in Mustang.', 'Riding in Mustang'),
    sunset: ph('ride-sunset', 900, 1600, 'A rider on a motorcycle on a tree-lined road at sunset, waving to the camera.'),
    forest: ph('ride-forest', 1280, 1254, 'A rider in touring gear on a motorcycle on an empty forest road.'),
    ride: ph('ride-illustration', 896, 1200, 'Illustration of a rider in a helmet and jacket making a peace sign beside a motorcycle, with a rising sun over blue hills.'),
    home: ph('boudhanath', 1440, 1920, 'Boudhanath Stupa at golden hour against a deep blue sky, strung with prayer flags.', 'Boudhanath, Kathmandu'),
  },
};

export const aiesec = {
  label: 'AIESEC in Nepal · 2019 to 2022',
  headline: ['Three years at AIESEC.', 'Best marketing team, twice.'],
  lede: "AIESEC is the world's largest youth-led organisation, founded in 1948 and active in more than 100 countries. At AIESEC in Patan I went from general member to running marketing for the whole committee. It is where I learned to lead a team, sell an idea and hold a room.",
  stats: [
    { value: '2×', label: 'Best Marketing Team, in both six-month terms as LCVP' },
    { value: '500K+', label: 'people reached during my LCVP Marketing term' },
    { value: '300K+', label: 'social reach for a single YES Nepal event' },
    { value: '30+', label: 'schools and colleges brought on as partners' },
  ],
  steps: [
    { when: 'Feb 2019', role: 'General member', text: 'Brought more than 30 schools and colleges on board as partners, and more than 4 international volunteers to Nepal.' },
    { when: 'Mar 2020', role: 'Project Manager', text: 'Sales specialist in the Executive Entrepreneur role.' },
    { when: 'Apr 2020', role: 'Business Team Lead', text: 'Led business development for 10 months and owned events including YES Nepal and Youth Speak Forum.' },
    { when: 'Feb 2021', role: 'LCVP Marketing', text: 'Built the marketing department of AIESEC in Patan and led Udaan, my marketing team of 4 to 5 people. Best Marketing Team in both terms.' },
    { when: 'Oct 2021', role: 'Change for Change', text: 'Organised one of the biggest local events of AIESEC in Patan, bringing together people who changed their industries, from film to media.' },
  ],
  spotlight: {
    title: 'YES Nepal, in one event',
    figures: [
      { value: '300K+', label: 'social media reach' },
      { value: '300+', label: 'joined on Zoom' },
      { value: '1,500+', label: 'watched live' },
    ],
  },
  link: { label: 'AIESEC in Patan executive board on Instagram', href: 'https://www.instagram.com/eb_aiesecinpatann/' },
};

export const credentials = {
  headline: 'Credentials',
  education: [
    { name: 'MBA, Cybersecurity', detail: 'Islington College · 2025 to 2026 · Completed with distinction' },
    { name: 'BE, Information Technology', detail: 'Nepal College of Information Technology · 2016 to 2021' },
  ],
  certifications: [
    { name: 'ISO/IEC 42001:2023 Lead Auditor', detail: 'AI management systems · Course certificate, Mastermind' },
    { name: 'CompTIA Security+', detail: '2026' },
    { name: 'Certified in Cybersecurity (CC)', detail: 'ISC2 · 2023' },
  ],
};

/** Excerpts from LinkedIn recommendations, quoted word for word. "…" marks a cut. */
export const testimonials = {
  label: 'What people say',
  headline: ['In their words.'],
  source: { label: 'Read the full recommendations on LinkedIn', href: 'https://www.linkedin.com/in/drabid-subedi-77913b1b2/details/recommendations/' },
  items: [
    {
      quote: 'Drabid is a remarkably dynamic professional who consistently brings a solutions-oriented and curious mindset. … His ability to navigate both technical and non-technical challenges makes him highly reliable.',
      name: 'Ramiz Karna',
      role: 'Customer Operations Manager, SecurityPal AI',
      relation: "Drabid's manager",
    },
    {
      quote: 'What distinguishes him most is his remarkable ability to take ownership of long-term projects, dive deep into the details, and maintain patience throughout the development process, all while refusing to compromise on standards or quality.',
      name: 'Alok Khatri',
      role: 'AI Adoption in Organizations · CARI, NAAMII',
      relation: 'Worked with Drabid for nearly two years',
    },
    {
      quote: "He was one of the best team leads I've worked with. He was always supportive and provided equal opportunities to every team member, allowing us all to grow.",
      name: 'Rajeev Thapa',
      role: 'Governance, Risk and Compliance',
      relation: "Was a member of Drabid's team",
    },
    {
      quote: 'It was truly inspiring to see him excel in both marketing and leadership at such a high level. … No matter how tough the situation, he remained calm and focused, always seeking solutions rather than dwelling on problems.',
      name: 'Cindy Bajracharya',
      role: 'Co-founder',
      relation: 'Worked with Drabid in the AIESEC leadership body',
    },
    {
      quote: 'I find Drabid very thoughtful. His critical thinking on subject matter and his ability to relate subject matter to the real life example is very impressive.',
      name: 'Binaya Ratna Shakya',
      role: 'Head of Region, Muktinath Bikas Bank · Corporate trainer',
      relation: "Drabid's Breakthrough Leadership tutor",
    },
  ],
};

/** Organisations shown in the moving strip under the hero. Names only, no logos. */
export const workedWith = {
  label: 'Worked with and spoken at',
  names: [
    'NAAMII',
    'EU UDAAN',
    'SecurityPal AI',
    'AIESEC in Nepal',
    "St. Xavier's College",
    'Sunway College',
    'Islington College',
    'KIST College',
    'Westminster College',
    'USYC 2026',
    'OWASP Kathmandu',
    'EU Youth Fest',
    'SuryaJyoti Life Insurance',
    'Namuna College',
  ],
};

/** What organisers can book. Lengths come from sessions already delivered. */
export const work = {
  label: 'Work with me',
  headline: ['Bring a session', 'to your team.'],
  lede: 'Every session is hands-on and adapted to your sector. Delivered in English or Nepali, in person in Kathmandu or online.',
  offers: [
    {
      name: 'AI Nativity workshop',
      length: 'Full day',
      format: 'In person',
      audience: 'Professional teams who do not write code',
      outcome: 'Find the right problem, specify it, hand it to AI workers built in Gemini, and check the result.',
    },
    {
      name: 'Context engineering',
      length: '90 minutes',
      format: 'In person or online',
      audience: 'Colleges and teams starting with AI',
      outcome: 'Give AI the facts, rules and examples it needs, so the first draft is close to usable.',
    },
    {
      name: 'Guard Your Inputs',
      length: '3 hours',
      format: 'Laptop workshop',
      audience: 'Anyone using ChatGPT or Gemini at work',
      outcome: 'Know what never goes into an AI tool, and how to work safely with what can.',
    },
    {
      name: 'Cybersecurity and GRC sessions',
      length: 'On request',
      format: 'In person or online',
      audience: 'Teams, colleges and anyone handling data',
      outcome: 'Everyday security habits, how vendor risk and compliance reviews work, and careers in security and GRC.',
    },
    {
      name: 'Talks, panels, judging and hosting',
      length: 'On request',
      format: 'In person or online',
      audience: 'Conferences, colleges and youth programmes',
      outcome: 'AI and careers, cybersecurity careers, responsible AI. I also judge hackathons and MC events.',
    },
  ],
  steps: ['Email me your audience, date and goal', 'We agree the format and length', 'I adapt the session to your sector'],
  cta: { label: 'Ask about a session', subject: 'Session enquiry' },
  press: {
    title: 'On the record',
    items: [
      { label: 'KIST College guest lecture on cybersecurity', source: 'Edusanjal', href: 'https://edusanjal.com/post/kist-college-organize-guest-lecture-on-cybersecurity/' },
      { label: 'IT Leadership Session with Industry Expert', source: 'Westminster College', href: 'https://www.thewestminstercollege.edu.np/event/it-leadership-session-with-industry-expert' },
      { label: 'Judge, SXC Sandbox 2.0', source: "St. Xavier's College", href: 'https://sxc-sandbox.vercel.app/' },
      { label: 'Flash hackathon facilitator', source: 'EU Youth Fest 2026', href: 'https://www.eeas.europa.eu/euyf2026_en' },
      { label: 'Speaker, Meetup 0x07', source: 'OWASP Kathmandu', href: 'https://github.com/OWASP/www-chapter-kathmandu/blob/main/tab_pastevents.md' },
      { label: 'Member, CARI research group', source: 'NAAMII', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' },
    ],
  },
};

/**
 * Speaker kit: what organisers paste into posters, programmes and introductions.
 * The bios avoid pronouns on purpose; add them here once confirmed.
 */
export const kit = {
  label: 'Speaker kit',
  headline: ['Everything an organiser needs,', 'in one place.'],
  lede: 'Copy a bio for your programme or poster, download a headshot, and find answers to the questions organisers usually ask.',
  bios: [
    {
      name: 'Short bio',
      words: 'About 50 words',
      text: 'Drabid Subedi teaches people to work with AI and helps institutions trust it. An AI Education and Adoption Specialist at NAAMII in Kathmandu and an AI researcher in its CARI group, Drabid has trained 531 learners across 12 AI Native cohorts, after five years in cybersecurity and GRC at SecurityPal AI.',
    },
    {
      name: 'Long bio',
      words: 'About 150 words',
      text: 'Drabid Subedi teaches people to work with AI and helps institutions trust it. As AI Education and Adoption Specialist at NAAMII, Drabid designs and delivers AI literacy programmes for professionals who do not write code, under the EU-funded UDAAN project, and has trained 531 learners across 12 AI Native cohorts in health, education, fintech, government and hospitality. Drabid is also an AI researcher in NAAMII\'s Collective for AI Adoption and the Reorganization of Institutions (CARI), studying how organisations change after adopting AI. Before this, Drabid spent five years at SecurityPal AI, growing a cybersecurity and GRC delivery team to around 50 people and serving more than 30 Fortune 500 clients. Drabid is secretary and a founding member of the GRC Professional Network (GRCPN), holds an MBA in Cybersecurity with distinction, CompTIA Security+, ISC2 Certified in Cybersecurity, and ISO/IEC 42001 Lead Auditor training, and has spoken at OWASP Kathmandu, KIST College and Westminster College.',
    },
  ],
  headshot: {
    src: '/downloads/drabid-subedi-headshot.jpg',
    label: 'Download headshot',
    detail: 'JPG · 1330 × 2000 px',
  },
  card: { src: '/downloads/drabid-subedi.vcf', label: 'Save contact card', detail: 'vCard for phone or email contacts' },
  /** Only facts already true of past sessions. Fees, travel and recording go here once decided. */
  faq: [
    {
      q: 'Does the audience need to know how to code?',
      a: 'No. The AI sessions are built for people who do not write code. Participants bring their own work problems, not technical skills.',
    },
    {
      q: 'Which languages can you deliver in?',
      a: 'English or Nepali, or a mix of the two, whichever the room is most comfortable with.',
    },
    {
      q: 'In person or online?',
      a: 'Both. In person in Kathmandu, or online. The hands-on workshops work best in person, with a laptop for each participant.',
    },
    {
      q: 'Can you adapt a session to our sector?',
      a: 'Yes. Sessions have been adapted for health, education, insurance, fintech, government and hospitality teams. The method stays the same and the examples change to your work.',
    },
    {
      q: 'How much notice do you need?',
      a: 'Email the audience, date and goal as early as you can. A new or sector-adapted session needs more lead time than a talk already delivered.',
    },
  ],
};

/** Shown in the contact section and footer so visitors can tell the page is current. */
export const now = {
  updated: '29 November 2026',
  items: [
    'Teaching AI Native cohorts across UDAAN partner organisations',
    'Researching AI adoption in the financial sector with CARI',
    'Secretary of GRCPN',
  ],
};

export const contact = {
  headline: ['Bringing AI into a team,', 'a classroom or an institution?'],
  lede: "I'd like to hear about it.",
  openTo: ['Training and speaking', 'AI adoption programmes', 'Research collaboration', 'Technology and business projects'],
};

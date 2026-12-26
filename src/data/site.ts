/**
 * All of the site's words live in this file.
 * To change what the site says, edit here and push; the layout stays the same.
 *
 * Rule for this file: every fact must be one Drabid has confirmed.
 * Do not add numbers, employers, dates or outcomes that are not verified.
 */

/**
 * The four colours of the site, with white as the fifth. The names are colour families; the shades are set in global.css.
 * Each colour stands for one kind of work, everywhere on the page:
 * blue (iris) = AI education · yellow (marigold) = research and study · green (jade) = security and GRC · red (ruby) = the stage (speaking, hosting, events).
 */
export type Hue = 'blue' | 'red' | 'green' | 'yellow';

export interface Photo {
  /** Path under /public, e.g. '/images/portrait-1440.webp'. */
  src: string;
  /** Describe what the photo shows, for people who cannot see it. */
  alt: string;
  width: number;
  height: number;
  /** Smaller and larger versions, e.g. '/images/a-720.webp 720w, /images/a-1440.webp 1440w'. */
  srcset?: string;
  /** Optional line shown with the photo. */
  caption?: string;
  /** Where the subject sits in the frame, as CSS object-position, for when the photo is cropped. Default: centre. */
  focus?: string;
}

/**
 * Builds a Photo from an optimised pair in /public/images (name-720.webp and name-1440.webp).
 * Make the pair with `node scripts/photos.mjs`, which prints this line for you.
 */
function ph(name: string, width: number, height: number, alt: string, caption?: string, focus?: string): Photo {
  return {
    src: `/images/${name}-1440.webp`,
    srcset: `/images/${name}-720.webp 720w, /images/${name}-1440.webp ${width}w`,
    alt,
    width,
    height,
    caption,
    focus,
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
  /** The photo search engines and link previews use for Drabid. */
  portrait: ph('hero-set', 1440, 1080, "Drabid Subedi smiling at a judge's desk on a studio set, pen in hand."),
  /** The one label every booking button uses. */
  bookLabel: 'Book a session',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Kathmandu, Nepal',
  /** The headline is two lines. `accent` is the closing phrase of line two, set in italic. */
  headline: { first: 'I teach people to work with AI,', second: 'and institutions to', accent: 'trust it.' },
  lede: 'AI education and adoption specialist at NAAMII, and a researcher on how institutions reorganise around AI. Before that, five years in enterprise security and compliance.',
  secondary: { label: 'See my experience', href: '#experience' },
  stats: [
    { value: '1,000+', label: 'people trained in AI and security sessions', hue: 'blue' },
    { value: '24', label: 'AI Native cohorts, Jul to Dec 2026', hue: 'red' },
    { value: '~50', label: 'security and GRC professionals led', hue: 'green' },
    { value: '30+', label: 'Fortune 500 clients supported', hue: 'yellow' },
  ] as { value: string; label: string; hue: Hue }[],
  /**
   * PHOTO SLOT: the hero photos, shown one at a time. Keep it to five, the best one first.
   * Landscape 4:3 photos. `focus` keeps the face in frame when a phone crops the photo square.
   */
  slides: [
    {
      photo: ph('hero-set', 1440, 1080, "Drabid Subedi smiling at a judge's desk on a studio set, pen in hand, with an orange banner and a video camera behind.", undefined, '62% 50%'),
      kicker: 'Judging',
      text: 'Career Kaushal',
    },
    {
      photo: ph('hero-teach', 1440, 1080, 'Drabid Subedi explaining an AI-drafted message plan on a large screen during an AI Native training.', undefined, '72% 50%'),
      kicker: 'Teaching',
      text: 'AI Native training, NAAMII',
    },
    {
      photo: ph('hero-stage', 1440, 1080, 'Drabid Subedi speaking into a microphone at a lectern, with a slide about ChatGPT projected behind.', undefined, '54% 50%'),
      kicker: 'Speaking',
      text: 'Sunway College Kathmandu',
    },
    {
      photo: ph('hero-room', 1440, 1080, 'Drabid Subedi laughing with a microphone among USYC 2026 participants.', undefined, '50% 50%'),
      kicker: 'Facilitating',
      text: 'USYC 2026',
    },
    {
      photo: ph('hero-host', 1440, 1080, 'Drabid Subedi smiling and holding up a card among the red seats of an auditorium.', undefined, '44% 40%'),
      kicker: 'Hosting',
      text: 'Islington Strategic Sprint 2026',
    },
  ],
};

/** Organisations shown in the moving strip under the hero. Names only, no logos. */
export const workedWith = {
  label: 'Trained, worked with and spoken at',
  names: [
    'NAAMII',
    'EU UDAAN',
    'Ministry of Industry, Commerce and Supplies',
    'Konjyosom Rural Municipality',
    'SecurityPal AI',
    'SuryaJyoti Life Insurance',
    "St. Xavier's College",
    'Sunway College',
    'Khwopa College of Engineering',
    'Manmohan Memorial Institute of Health Sciences',
    'MIT College',
    'Lord Buddha Education Foundation',
    'Islington College',
    'KIST College',
    'Westminster College',
    'Kathmandu University',
    'Namuna College',
    'USYC 2026',
    'OWASP Kathmandu',
    'EU Youth Fest',
    'AIESEC in Nepal',
  ],
};

/** The letter. <strong> marks the phrases that stay dark while the rest recedes. */
export const letter = {
  label: 'A note from me',
  greeting: "Hello, I'm Drabid.",
  paragraphs: [
    'For five years my job was <strong>turning complicated security and compliance work into something people could act on.</strong> At SecurityPal AI I grew a delivery team to around 50 people, answering the questions enterprises ask before they trust a vendor with their data.',
    'Then AI reached the workplace faster than most people could learn to use it well, or safely. <strong>Now I do the same work with AI.</strong>',
    'I teach professionals who do not write code. I research how institutions reorganise around AI. And I design data-quality processes for AI in security. Before any of this I hosted events and ran marketing with AIESEC in Nepal, which is where I learned to hold a room.',
  ],
  /** The closing line, set large. */
  closing: 'Technology only works when people understand it and can trust it.',
  signoff: 'Drabid',
  /** PHOTO SLOT: the portrait beside the letter. Keep it 4:5. */
  photo: ph('about-portrait', 1440, 1800, 'Drabid Subedi smiling in a grey coat and tie at a SecurityPal event.', 'At a SecurityPal event') as Photo | null,
};

export interface Role {
  /** Short unique name, used for in-page links. */
  id: string;
  group: 'now' | 'before' | 'alongside';
  hue: Hue;
  org: string;
  title: string;
  period?: string;
  /** A short line shown beside the title, e.g. an award. */
  badge?: string;
  text?: string;
  /** Short supporting lines, shown as a list. */
  facts?: string[];
  /** Names shown inline, e.g. the frameworks a role worked with. */
  tags?: string[];
  stats?: { value: string; label: string }[];
  /** Dated steps inside one role. */
  steps?: { when: string; role: string; text: string }[];
  /** One event told in figures. */
  spotlight?: { title: string; figures: { value: string; label: string }[] };
  links?: { label: string; href: string }[];
  photo?: Photo;
}

export const experience = {
  label: 'Experience',
  headline: 'What I do now, and what taught me to do it.',
  groups: { now: 'Now', before: 'Before', alongside: 'Alongside and earlier' },
  roles: [
    {
      id: 'naamii',
      group: 'now',
      hue: 'blue',
      org: 'NAAMII',
      title: 'AI Education and Adoption Specialist',
      period: 'Jun 2026 to now',
      text: 'I design and deliver AI literacy and adoption programmes for people who do not write code, under the EU-funded UDAAN project.',
      facts: [
        '972 learners in 24 AI Native cohorts between July and December 2026',
        'Trained officials of the Ministry of Industry, Commerce and Supplies, including its secretaries, and local government representatives of Konjyosom Rural Municipality',
        'Led AI Native training for the leadership and management teams of SuryaJyoti Life Insurance',
        'AI Native Instructor for professional cohorts across UDAAN partner organisations in health, education, fintech, government and hospitality',
        'Sessions adapted to each sector while the curriculum stays intact',
        'Built the registration, cohort and attendance tools the AI School runs on',
      ],
      photo: ph('naamii-bias-question', 1440, 960, 'Drabid Subedi in front of a slide asking what an AI CV scorer started doing.', 'AI Native training: spotting bias in AI hiring', '70% 40%'),
    },
    {
      id: 'cari',
      group: 'now',
      hue: 'yellow',
      org: 'CARI at NAAMII',
      title: 'AI Researcher',
      period: 'Sep 2026 to now',
      text: 'I am a researcher in the Collective for AI Adoption and the Reorganization of Institutions. We study how organisations redesign work once people and AI agents share responsibility for it.',
      facts: ['Starting with banking and health', 'Research in progress. The findings will come out in our paper'],
      links: [{ label: 'CARI on the NAAMII website', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' }],
    },
    {
      id: 'securitypal-contract',
      group: 'now',
      hue: 'green',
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
      id: 'independent',
      group: 'now',
      hue: 'red',
      org: 'Independent',
      title: 'AI Trainer and Facilitator',
      period: 'Ongoing',
      text: 'Practical AI sessions for professionals, students, colleges, public health students, insurance professionals and government workers, plus guest lectures on cybersecurity careers.',
      photo: ph('usyc-room', 1440, 960, 'Drabid Subedi with a microphone addressing a room of USYC 2026 participants at round tables.', 'USYC 2026', '85% 45%'),
    },
    {
      id: 'securitypal',
      group: 'before',
      hue: 'green',
      org: 'SecurityPal AI',
      title: 'Customer Operations Lead · Cybersecurity Assurance Engineering Lead',
      period: 'Oct 2021 to May 2026',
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
      photo: ph('securitypal-mic', 1440, 957, 'Drabid Subedi speaking with a microphone outdoors, wearing a SecurityPal lanyard.', 'SecurityPal', '50% 35%'),
    },
    {
      id: 'grcpn',
      group: 'alongside',
      hue: 'green',
      org: 'GRCPN',
      title: 'Secretary and Founding Member',
      period: 'Launched Oct 2024',
      text: 'The Governance, Risk and Compliance Professional Network. A professional network launched in Kathmandu in October 2024 by ten SecurityPal professionals, to strengthen GRC practice in Nepal and beyond. It brings GRC practitioners, researchers and organisations together for knowledge exchange, professional development and collaboration.',
      links: [
        { label: 'Launch coverage on Techpana', href: 'https://www.techpana.com/2024/148122/grcpn-launch-of-a-new-network-for-governance-risk-and-compliance' },
        { label: 'GRCPN on LinkedIn', href: 'https://www.linkedin.com/company/grcpnorg/' },
      ],
    },
    {
      id: 'islington',
      group: 'alongside',
      hue: 'red',
      org: 'Islington College Kathmandu',
      title: 'Business Lead, MBA Pulse Team',
      text: "Organised and MC'd Islington Strategic Sprint 2026.",
      photo: ph('iss-host', 1440, 960, 'Drabid Subedi smiling and holding up a card among the red seats of an auditorium.', 'Islington Strategic Sprint 2026', '40% 30%'),
    },
    {
      id: 'aiesec',
      group: 'alongside',
      hue: 'red',
      org: 'AIESEC in Nepal',
      title: 'General member to LCVP Marketing',
      period: '2019 to 2022',
      badge: 'Best Marketing Team, twice',
      text: "AIESEC is the world's largest youth-led organisation, founded in 1948 and active in more than 100 countries. At AIESEC in Patan I went from general member to running marketing for the whole committee. It is where I learned to lead a team, sell an idea and hold a room.",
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
      links: [{ label: 'AIESEC in Patan executive board on Instagram', href: 'https://www.instagram.com/eb_aiesecinpatann/' }],
    },
    {
      id: 'yarsa',
      group: 'alongside',
      hue: 'blue',
      org: 'Yarsa Labs',
      title: 'Quality Analyst',
      period: '2020',
    },
  ] as Role[],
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
  /** PHOTO SLOT: shown with the credentials. Keep it 4:5. */
  photo: ph('mba-graduation', 1440, 1800, 'Drabid Subedi in a graduation gown and sunglasses, holding a red degree folder and a mortarboard beside a Class of 2026 banner.', 'MBA graduation, Class of 2026', '55% 40%') as Photo | null,
};

/** The three fields of work, one card each. */
export const expertise = {
  label: 'Expertise',
  headline: 'AI education, adoption research and security.',
  education: {
    hue: 'blue' as Hue,
    label: 'AI education',
    headline: 'Problem first. Name it after.',
    lede: 'The AI Native curriculum I teach and help design at NAAMII follows one rule: learners run into the problem before they are given the word for it.',
    totals: [
      { value: '3', label: 'courses' },
      { value: '15', label: 'units' },
      { value: '26', label: 'assessed checkpoints' },
    ],
    courses: [
      { word: 'Context', topic: 'Context engineering', text: 'Giving AI the facts, rules and examples it needs.' },
      { word: 'Agents', topic: 'Agentic AI', text: 'Handing work to AI agents, and owning the result.' },
      { word: 'Safety', topic: 'Responsible AI', text: 'Catching hallucination and bias, and knowing what not to share.' },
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
  },
  research: {
    hue: 'yellow' as Hue,
    label: 'Research at CARI',
    headline: 'What changes inside an institution after it adopts AI?',
    /** Say what the group studies, not how. The method and the findings are released with the paper. */
    lede: 'CARI is the Collective for AI Adoption and the Reorganization of Institutions, a research group at NAAMII. We study how organisations can redesign work as people and AI agents come to share responsibility for it, so that performance improves and accountability stays clear. We are starting with banking and health.',
    areasTitle: 'What we are looking at',
    areas: [
      'Human and AI capability development',
      'Capability representation and matching',
      'Process and organisational optimisation',
      'Governance and auditability',
      'Institutional transition during AI adoption',
    ],
    status: 'Research in progress. The findings will come out in our paper, and be linked here.',
    premise:
      'The limit on what AI is worth to an organisation is no longer the model. It is workflow, data, governance and whether people know how to use it.',
    frameworksTitle: 'Frameworks I work with',
    frameworks: [
      'UNESCO AI literacy framework',
      'OECD AILit',
      'NIST AI Risk Management Framework',
      'ISO/IEC 42001',
      "Nepal's National AI Policy 2082",
    ],
    link: { label: 'CARI on the NAAMII website', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' },
  },
  security: {
    hue: 'green' as Hue,
    label: 'Cybersecurity and GRC',
    headline: 'Five years in security. Now I help AI earn trust.',
    lede: 'Before AI training, I spent five years in enterprise security assurance at SecurityPal, answering the questions companies ask before they trust a vendor with their data. Governance, risk and compliance is still how I think about AI: what can go wrong, who owns it, and how you prove it is under control.',
    stats: [
      { value: '~5', label: 'years in security assurance at SecurityPal AI, 2021 to 2026' },
      { value: '11', label: 'security and privacy frameworks worked with' },
    ],
    workTitle: 'What the work involved',
    work: [
      { title: 'Vendor security assessments', text: 'Evaluating third-party security posture and compliance readiness.' },
      { title: 'Enterprise security questionnaires', text: 'Answering due diligence and security reviews for enterprise customers.' },
      { title: 'Policy and framework mapping', text: 'Mapping organisational policies to industry standards.' },
      { title: 'Quality audits', text: 'Checking client deliverables for accuracy, completeness and standards.' },
      { title: 'RFP and RFI responses', text: 'Accurate, timely security and compliance information for bids.' },
      { title: 'AI governance', text: 'AI policy and ISO/IEC 42001, now applied to AI adoption.' },
    ],
    frameworksTitle: 'Frameworks',
    frameworks: ['ISO 27001', 'ISO 27701', 'ISO/IEC 42001', 'NIST 800-53', 'NIST CSF', 'NIST AI RMF', 'FedRAMP', 'StateRAMP', 'PCI DSS', 'GDPR', 'CCPA', 'HITRUST'],
  },
};

export const teaching = {
  label: 'Speaking, training and facilitation',
  figure: '1,000+',
  headline: 'people trained, most of them in 24 AI Native cohorts.',
  lede: 'Between July and December 2026, 972 learners came through 24 AI Native cohorts, in person and online: ministry officials and secretaries, insurance leadership, health students, municipality fellows and college cohorts. Every session is hands-on, and everyone should leave with something they can do on Monday.',
  /** Where sessions have been delivered, by kind of room. Only places already named elsewhere on this page or confirmed by Drabid. */
  roomsTitle: 'Where I have trained and spoken',
  rooms: [
    { title: 'Government', hue: 'blue' as Hue, names: [
        { name: 'Ministry of Industry, Commerce and Supplies', note: 'Officials and secretaries' },
        { name: 'Konjyosom Rural Municipality', note: 'Local government representatives' },
        'Municipality fellows',
      ],
    },
    { title: 'Insurance', hue: 'green' as Hue, names: [{ name: 'SuryaJyoti Life Insurance', note: 'Leadership and management teams' }] },
    { title: 'Health', hue: 'red' as Hue, names: ['Manmohan Memorial Institute of Health Sciences'] },
    {
      title: 'Colleges',
      hue: 'yellow' as Hue,
      names: [
        'Sunway College',
        "St. Xavier's College",
        'Khwopa College of Engineering',
        'MIT College',
        'Lord Buddha Education Foundation',
        'Namuna College of Fashion Technology',
        'KIST College',
        'Westminster College',
        'Kathmandu University',
      ],
    },
    { title: 'Community', hue: 'blue' as Hue, names: ['USYC 2026', 'EU Youth Fest 2026', 'NAXA and DPNet Nepal', 'Career Kaushal', 'YES Nepal', 'OWASP Kathmandu'] },
  ] as { title: string; hue: Hue; names: (string | { name: string; note: string })[] }[],
  note: 'Workshops in English and Nepali, in person in Kathmandu or online. I also host and MC events and talk shows.',
  sessionsTitle: 'Sessions and talks delivered',
  groups: [
    {
      title: 'AI',
      hue: 'blue' as Hue,
      sessions: [
        { name: 'AI Nativity', text: 'A full-day workshop: find the right problem, specify it, hand it to AI workers, and own the result.', where: 'NAAMII · EU UDAAN · 2026' },
        { name: 'Context Engineering', text: 'Ninety minutes on giving AI the facts, rules and examples it needs, with a fashion-industry block.', where: 'Namuna College of Fashion Technology · 2026' },
        { name: 'Guard Your Inputs', text: 'A three-hour laptop workshop on what not to put into ChatGPT, and why.', where: 'NAAMII · EU UDAAN' },
        { name: 'Responsible AI', text: 'Ethics, privacy and accountability, for a two-day workshop on AI-assisted loss and damage assessment.', where: 'NAXA with DPNet Nepal · Aug 2026' },
        { name: 'Building AI-Powered Products', text: 'From using AI to building with it: consumer, creator, product builder.', where: 'Career Kaushal · 17 Jun 2026' },
        { name: 'AI for Resume Development', text: 'AI suggests, you decide. Refining a resume accurately, authentically and safely.', where: 'USYC 2026' },
        { name: 'AI Meets Governance in Nepal', text: 'Where Nepal stands, the capacity gap in public institutions, and pathways forward.', where: 'Research module · 2026' },
      ],
    },
    {
      title: 'Talks and events',
      hue: 'red' as Hue,
      sessions: [
        { name: 'IT Leadership Session with Industry Expert', text: 'IT trends and career pathways, with AIESEC.', where: 'Westminster College · 31 Mar 2026' },
        { name: 'Cybersecurity in Nepal', text: 'Opportunities, career pathways and industry insights for BIT students.', where: 'KIST College · 18 Jun 2026' },
        { name: 'Flash Hackathon', text: 'Co-facilitated with Youth Innovation Lab: participants built web apps with AI chat tools.', where: 'EU Youth Fest 2026 · NAAMII' },
        { name: 'OWASP Kathmandu Meetup 0x07', text: 'Speaker at the chapter meetup run with GRCPN at SecurityPal: talks plus a capture-the-flag challenge, 221 participants.', where: 'OWASP Kathmandu · 26 Apr 2025' },
        { name: 'Islington Strategic Sprint 2026', text: "Helped organise it with the MBA Pulse Team and MC'd the opening and closing.", where: 'Islington College · 7 Aug 2026' },
        { name: 'SXC Sandbox 2.0', text: 'Judge at a national 48-hour hackathon on the theme Walking with the Excluded.', where: "St. Xavier's College · 7–9 Mar 2025" },
        { name: 'CodeYatra 2025', text: 'Judge at the hackathon and career fest.', where: 'Himalaya College of Engineering · Feb 2025' },
        { name: 'MBA Meet & Greet with Industry Professionals', text: 'Hosted the meet and greet that brought industry professionals to MBA students.', where: 'Islington College' },
        { name: 'The Storyyellers, session 54', text: 'Told a personal story on stage. The recording is on YouTube.', where: 'Moksh, Jhamsikhel · 17 Jul 2024' },
        { name: 'Be Nerd Podcast', text: 'Guest on the last episode of season two: from quality analyst to marketing to operations lead.', where: 'Be Nerd · Jun 2024' },
        { name: 'Our Stories, Chapter III', text: "Storyteller at SecurityPal's evening of stories told by its own people.", where: 'SecurityPal AI · 21 Jun 2024' },
        { name: 'YES Nepal', text: 'Speaker at the youth event.', where: 'YES Nepal' },
        { name: 'Kathmandu University', text: 'Invited speaker.', where: 'Kathmandu University' },
        { name: 'Career Kaushal', text: 'Judge for the programme, alongside running a session on building AI-powered products.', where: 'Career Kaushal' },
      ],
    },
    {
      title: 'Cybersecurity',
      hue: 'green' as Hue,
      sessions: [
        { name: "Cybersecurity in Today's World", text: 'Protecting the digital future, and what a career in security looks like.', where: 'Talk' },
        { name: 'Cybersecurity Starts With You', text: 'From eSewa and Khalti to OTP scams: everyday habits that keep you safe.', where: 'Talk' },
      ],
    },
    {
      title: 'Founders and early career',
      hue: 'yellow' as Hue,
      sessions: [
        { name: 'From Raw Ideas to Executable Plans', text: 'A train-the-trainers workshop for execution mentors.', where: 'Workshop' },
        { name: 'Internal Foundations for Founders', text: 'Roles, decisions and agreements that keep an early team from breaking.', where: '60-minute workshop' },
        { name: 'Operations Playbook', text: 'Building the internal engine of a startup: systems, team, vesting and IP.', where: '60-minute workshop' },
        { name: 'Managing Up and Ownership', text: 'Communication and ownership habits for new analysts.', where: 'SecurityPal New Analyst Program' },
      ],
    },
  ],
  /**
   * PHOTO SLOT: photos from sessions. The first four fill the mosaic on the page (the first one large);
   * every photo opens in the full-screen viewer. Landscape photos work best.
   */
  photos: [
    ph('usyc-laugh', 1440, 960, 'Drabid Subedi laughing with a microphone among USYC 2026 participants.', 'USYC 2026', '50% 40%'),
    ph('responsible-ai-open', 1440, 923, 'Drabid Subedi standing between tables with arms open in front of a bias slide.', 'Responsible AI session', '52% 40%'),
    ph('career-kaushal', 1440, 960, "Drabid Subedi laughing at the judges' desks on the Career Kaushal set, beside two fellow judges under Tech, Logic and Present banners.", 'Judge, Career Kaushal', '70% 40%'),
    ph('kist-lecture', 1440, 1080, 'Drabid Subedi speaking to a packed room of KIST College students.', 'Cybersecurity in Nepal, KIST College', '50% 45%'),
    ph('sunway-stage', 1440, 960, 'Drabid Subedi speaking at a lectern on a wide stage, beside a Sunway College banner with a robot mascot.', 'Sunway College Kathmandu'),
    ph('speaking-sunway-college', 1440, 960, 'Drabid Subedi speaking into a microphone at a lectern, with a slide about ChatGPT projected behind.', 'Sunway College Kathmandu'),
    ph('naamii-gemini-demo', 1440, 960, 'Drabid Subedi explaining an AI-drafted message plan on a large screen during an AI Native training.', 'AI Native training, NAAMII'),
    ph('naamii-bias-question', 1440, 960, 'Drabid Subedi in front of a slide asking what an AI CV scorer started doing.', 'AI Native training: spotting bias in AI hiring'),
    ph('udaan-st-xaviers', 1440, 960, 'Drabid Subedi, wearing a khada, shaking hands in front of a UDAAN screen funded by the European Union.', "UDAAN AI Native cohort, St. Xavier's College"),
    ph('responsible-ai-bias', 1440, 923, 'Drabid Subedi presenting a slide titled Bias is not prejudice to professionals at round tables.', 'Responsible AI session: what bias really is'),
    ph('responsible-ai-privacy', 1440, 923, 'Drabid Subedi presenting a slide titled Privacy is not secrecy to a full room.', 'Responsible AI session: privacy as appropriate flow'),
    ph('usyc-point', 1440, 960, 'Drabid Subedi presenting with a clicker and microphone at the USYC 2026 career workshop.', 'AI for Resume Development, USYC 2026'),
    ph('usyc-table', 1440, 960, 'Drabid Subedi talking with three USYC 2026 participants at their table.', 'Table by table at USYC 2026'),
    ph('usyc-room', 1440, 960, 'Drabid Subedi with a microphone addressing a room of USYC 2026 participants at round tables.', 'USYC 2026'),
    ph('iss-23-teams', 1440, 964, 'Drabid Subedi on stage in front of a slide reading 23 teams, one trophy.', 'MC, Islington Strategic Sprint 2026'),
    ph('iss-host', 1440, 960, 'Drabid Subedi smiling and holding up a card among the red seats of an auditorium.', 'Islington Strategic Sprint 2026'),
    ph('judge-mic', 1440, 960, "Drabid Subedi asking a question into a microphone from the judges' table.", 'Judge, SXC Sandbox 2.0'),
    ph('judge-panel', 1440, 960, 'Drabid Subedi speaking into a microphone while seated with other judges at SXC Sandbox 2.0.', 'Judge, SXC Sandbox 2.0'),
    ph('talk-full-room', 1440, 1920, 'Drabid Subedi speaking with a microphone on a small stage in an office event space.', 'Speaking to a full room'),
    ph('exhibition-guide', 1440, 810, 'Drabid Subedi pointing at a photo board while guests look on.', 'Walking guests through an exhibition'),
    ph('securitypal-mic', 1440, 957, 'Drabid Subedi speaking with a microphone outdoors, wearing a SecurityPal lanyard.', 'SecurityPal'),
    ph('meet-greet-islington', 1440, 1920, 'Drabid Subedi standing on stage in front of an MBA Meet and Greet with Industry Professionals backdrop at Islington College.', 'MBA Meet and Greet, Islington College'),
    ph('overcoming-fear-stage', 1440, 960, 'Drabid Subedi speaking on a dark stage with a headset microphone.', 'Overcoming Fear'),
  ] as Photo[],
};

export const featuredTalk = {
  label: 'Featured talk',
  title: 'Overcoming Fear',
  text: 'A personal story about fear and what it takes to move through it, told on stage at The Storyyellers.',
  /** The recording. Take this line out and the tile opens the poster instead. */
  video: { href: 'https://www.youtube.com/watch?v=rt6VWgVVdMs', label: 'Watch on YouTube · 19 min' } as { href: string; label: string } | null,
  poster: ph('overcoming-fear-poster', 1440, 1567, 'Poster for the talk Overcoming Fear by Drabid Subedi, with a photo of the speaker on a dark stage.', 'Featured talk: Overcoming Fear', '60% 30%'),
};

/** Recordings of talks and conversations. Each opens on YouTube. Lengths are as YouTube shows them. */
export const watch = {
  title: 'Watch and listen',
  items: [
    {
      title: 'Overcoming Fear',
      kind: 'Story on stage',
      length: '19 min',
      source: 'The Storyyellers, session 54',
      when: 'Jul 2024',
      href: 'https://www.youtube.com/watch?v=rt6VWgVVdMs',
      hue: 'red' as Hue,
    },
    {
      title: 'QA to marketing, marketing to operations lead',
      kind: 'Podcast',
      length: '1 h 38 min',
      source: 'Be Nerd Podcast, season 2, episode 11',
      when: 'Jun 2024',
      href: 'https://www.youtube.com/watch?v=F6Z3H5q6H5Y',
      hue: 'green' as Hue,
    },
    {
      title: 'Building AI-Powered Products: From Idea to Prototype',
      kind: 'Live session',
      length: '1 h 12 min',
      source: 'Career Kaushal',
      when: 'Jun 2026',
      href: 'https://www.youtube.com/watch?v=cq9k8RBRXjo',
      hue: 'blue' as Hue,
    },
  ],
};

/** Excerpts from LinkedIn recommendations, quoted word for word. "…" marks a cut. */
export const testimonials = {
  label: 'What people say',
  headline: 'In their words.',
  source: { label: 'Read the full recommendations on LinkedIn', href: 'https://www.linkedin.com/in/drabid-subedi-77913b1b2/details/recommendations/' },
  items: [
    {
      quote: 'What distinguishes him most is his remarkable ability to take ownership of long-term projects, dive deep into the details, and maintain patience throughout the development process, all while refusing to compromise on standards or quality.',
      name: 'Alok Khatri',
      role: 'AI Adoption in Organizations · CARI, NAAMII',
      relation: 'Worked with Drabid for nearly two years',
      hue: 'blue' as Hue,
    },
    {
      quote: 'Drabid is a remarkably dynamic professional who consistently brings a solutions-oriented and curious mindset. … His ability to navigate both technical and non-technical challenges makes him highly reliable.',
      name: 'Ramiz Karna',
      role: 'Customer Operations Manager, SecurityPal AI',
      relation: "Drabid's manager",
      hue: 'green' as Hue,
    },
    {
      quote: "He was one of the best team leads I've worked with. He was always supportive and provided equal opportunities to every team member, allowing us all to grow.",
      name: 'Rajeev Thapa',
      role: 'Governance, Risk and Compliance',
      relation: "Was a member of Drabid's team",
      hue: 'green' as Hue,
    },
    {
      quote: 'It was truly inspiring to see him excel in both marketing and leadership at such a high level. … No matter how tough the situation, he remained calm and focused, always seeking solutions rather than dwelling on problems.',
      name: 'Cindy Bajracharya',
      role: 'Co-founder',
      relation: 'Worked with Drabid in the AIESEC leadership body',
      hue: 'red' as Hue,
    },
    {
      quote: 'I find Drabid very thoughtful. His critical thinking on subject matter and his ability to relate subject matter to the real life example is very impressive.',
      name: 'Binaya Ratna Shakya',
      role: 'Head of Region, Muktinath Bikas Bank · Corporate trainer',
      relation: "Drabid's Breakthrough Leadership tutor",
      hue: 'yellow' as Hue,
    },
  ],
};

/** What organisers can book. Lengths come from sessions already delivered. */
export const work = {
  label: 'Work with me',
  headline: 'Bring a session to your team.',
  lede: 'Every session is hands-on and adapted to your sector. Delivered in English or Nepali, in person in Kathmandu or online.',
  offers: [
    {
      name: 'AI Nativity workshop',
      length: 'Full day',
      format: 'In person',
      audience: 'Professional teams who do not write code',
      outcome: 'Find the right problem, specify it, hand it to AI workers built in Gemini, and check the result.',
      hue: 'blue' as Hue,
    },
    {
      name: 'Context engineering',
      length: '90 minutes',
      format: 'In person or online',
      audience: 'Colleges and teams starting with AI',
      outcome: 'Give AI the facts, rules and examples it needs, so the first draft is close to usable.',
      hue: 'blue' as Hue,
    },
    {
      name: 'Guard Your Inputs',
      length: '3 hours',
      format: 'Laptop workshop',
      audience: 'Anyone using ChatGPT or Gemini at work',
      outcome: 'Know what never goes into an AI tool, and how to work safely with what can.',
      hue: 'green' as Hue,
    },
    {
      name: 'Cybersecurity and GRC sessions',
      length: 'On request',
      format: 'In person or online',
      audience: 'Teams, colleges and anyone handling data',
      outcome: 'Everyday security habits, how vendor risk and compliance reviews work, and careers in security and GRC.',
      hue: 'green' as Hue,
    },
    {
      name: 'Talks, panels, judging and hosting',
      length: 'On request',
      format: 'In person or online',
      audience: 'Conferences, colleges and youth programmes',
      outcome: 'AI and careers, cybersecurity careers, responsible AI. I also judge hackathons and MC events.',
      hue: 'red' as Hue,
    },
  ],
  stepsTitle: 'How it works',
  steps: ['Email me your audience, date and goal', 'We agree the format and length', 'I adapt the session to your sector'],
  /** The booking email opens with this subject and these prompts already written. */
  enquiry: { subject: 'Session enquiry', prompts: ['Audience:', 'Date:', 'Goal:'] },
  press: {
    title: 'On the record',
    items: [
      { label: 'KIST College guest lecture on cybersecurity', source: 'Edusanjal', href: 'https://edusanjal.com/post/kist-college-organize-guest-lecture-on-cybersecurity/' },
      { label: 'IT Leadership Session with Industry Expert', source: 'Westminster College', href: 'https://www.thewestminstercollege.edu.np/event/it-leadership-session-with-industry-expert' },
      { label: 'Judge, SXC Sandbox 2.0', source: "St. Xavier's College", href: 'https://sxc-sandbox.vercel.app/' },
      { label: 'Flash hackathon facilitator', source: 'EU Youth Fest 2026', href: 'https://www.eeas.europa.eu/euyf2026_en' },
      { label: 'Speaker, Meetup 0x07', source: 'OWASP Kathmandu', href: 'https://github.com/OWASP/www-chapter-kathmandu/blob/main/tab_pastevents.md' },
      { label: 'Member, CARI research group', source: 'NAAMII', href: 'https://naamii.org/research/research-groups/collective-for-ai-adoption-and-reorganization-of-institutions' },
      { label: 'Instructor, AI-Native Program Cohort I', source: 'NSSR Nepal', href: 'https://nssrnepal.org/events/ai-native-program-cohort-1-khwopa/' },
      { label: 'Responsible AI session, loss and damage workshop', source: 'NAAMII on LinkedIn', href: 'https://www.linkedin.com/posts/naamiinepal_responsibleai-geoai-lossanddamage-activity-7497531644883677184-IB_g' },
      { label: 'AI-Native training, Konjyosom Rural Municipality', source: 'NAAMII on LinkedIn', href: 'https://www.linkedin.com/posts/naamiinepal_naamii-aitraining-artificialintelligence-activity-7507650294781222912-S8mC' },
      { label: 'Storyteller, Our Stories Chapter III', source: 'SecurityPal AI blog', href: 'https://www.securitypalhq.com/blog/embracing-authenticity-a-recap-of-our-stories-chapter-iii' },
      { label: 'The StoryYellers, session 54', source: 'The Kathmandu Post', href: 'https://kathmandupost.com/art-culture/2024/07/13/events-july-13-to-july-19-2024' },
    ],
  },
};

/**
 * Speaker kit: what organisers paste into posters, programmes and introductions.
 * The bios avoid pronouns on purpose; add them here once confirmed.
 */
export const kit = {
  label: 'Speaker kit',
  headline: 'Everything an organiser needs, in one place.',
  bios: [
    {
      name: 'Short bio',
      words: 'About 55 words',
      text: 'Drabid Subedi teaches people to work with AI and helps institutions trust it. An AI Education and Adoption Specialist at NAAMII in Kathmandu and an AI researcher in its CARI group, Drabid has trained more than 1,000 people, including 972 learners across 24 AI Native cohorts, after five years in cybersecurity and GRC at SecurityPal AI.',
    },
    {
      name: 'Long bio',
      words: 'About 170 words',
      text: "Drabid Subedi teaches people to work with AI and helps institutions trust it. As AI Education and Adoption Specialist at NAAMII, Drabid designs and delivers AI literacy programmes for professionals who do not write code, under the EU-funded UDAAN project, and has trained more than 1,000 people, including 972 learners across 24 AI Native cohorts in health, education, fintech, government and hospitality, among them officials and secretaries of Nepal's Ministry of Industry, Commerce and Supplies. Drabid is also an AI researcher in NAAMII's Collective for AI Adoption and the Reorganization of Institutions (CARI), studying how organisations change after adopting AI. Before this, Drabid spent five years at SecurityPal AI, growing a cybersecurity and GRC delivery team to around 50 people and serving more than 30 Fortune 500 clients. Drabid is secretary and a founding member of the GRC Professional Network (GRCPN), holds an MBA in Cybersecurity with distinction, CompTIA Security+, ISC2 Certified in Cybersecurity, and ISO/IEC 42001 Lead Auditor training, and has spoken at OWASP Kathmandu, KIST College and Westminster College.",
    },
  ],
  headshot: {
    src: '/downloads/drabid-subedi-headshot.jpg',
    /** A small preview of the same picture. */
    preview: ph('headshot-preview', 1440, 1800, 'Headshot of Drabid Subedi smiling, in a patterned short-sleeved shirt.'),
    label: 'Download headshot',
    detail: 'JPG · 2400 × 3000 px',
  },
  card: { src: '/downloads/drabid-subedi.vcf', label: 'Save contact card', detail: 'vCard for phone or email contacts' },
  /** Only facts already true of past sessions. Fees, travel and recording go here once decided. */
  faqTitle: 'Questions organisers ask',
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

/** A small strip near the foot of the page. Drawings only, no photographs: this is a professional page. */
export const beyond = {
  label: 'Off the clock',
  line: "If I'm not in a training room, I'm on a mountain trail.",
  /** `key` picks the drawing in src/components/Beyond.astro. */
  items: [
    { key: 'mountains', label: 'Mountains' },
    { key: 'riding', label: 'Riding' },
    { key: 'photography', label: 'Photography' },
    { key: 'boxing', label: 'Boxing' },
    { key: 'basketball', label: 'Basketball' },
    { key: 'guitar', label: 'Guitar' },
    { key: 'singing', label: 'Singing' },
    { key: 'dancing', label: 'Dancing' },
    { key: 'friends', label: 'Friends' },
    { key: 'food', label: 'Good food' },
  ],
};

/** Shown in the contact section and footer so visitors can tell the page is current. */
export const now = {
  updated: '26 December 2026',
  title: 'Right now',
  items: [
    'Teaching AI Native cohorts across UDAAN partner organisations',
    'Researching how institutions reorganise around AI, with CARI',
    'Secretary of GRCPN',
  ],
};

export const contact = {
  label: 'Contact',
  headline: { first: 'Bringing AI into a team, a classroom or an institution?', accent: "I'd like to hear about it." },
  openToTitle: 'Open to',
  openTo: ['Training and speaking', 'AI adoption programmes', 'Research collaboration', 'Technology and business projects'],
  elsewhereTitle: 'Elsewhere',
};

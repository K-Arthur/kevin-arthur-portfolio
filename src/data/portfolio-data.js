import { FaUsers, FaVial, FaFigma, FaCode, FaVideo, FaSyncAlt, FaDatabase, FaBrain, FaPaintBrush, FaBullhorn } from 'react-icons/fa';
import { SiPhp } from 'react-icons/si';
import { BsDiagram3, BsWindow, BsGit, BsPalette2 } from 'react-icons/bs';

export const personalInfo = {
  name: 'Kevin Arthur',
  location: 'Vancouver, Canada',
  email: 'hello@kevinarthur.design',
  phone: '+1 672-380-2593',
  tel: '+16723802593',
  summary: "Some of my work is mostly design. At minoHealth I owned the product design for Moremi AI. Some is mostly code. Varve's editor is React and TypeScript on a Rust/WebAssembly engine. Most of what I build now needs both, so I do both.",
  heroTitle1: 'Software Developer & Product Engineer',
  heroTitle2: '',
};

export const recognition = [
  {
    type: 'impact',
    value: '18 mo',
    label: 'minoHealth',
    context: 'Product design from November 2023 to May 2025',
    confirmed: true,
  },
  {
    type: 'impact',
    value: '23',
    label: 'Clinician interviews',
    context: 'Plus 15 contextual inquiries in Accra, Lagos, and Nairobi',
    confirmed: true,
  },
  {
    type: 'impact',
    value: '100,000+',
    label: 'HealthLink records',
    context: 'Clinical data coordination at HealthLink',
    confirmed: true,
  },
  {
    type: 'impact',
    value: '139,638',
    label: 'Catalogue records',
    context: 'Scent Cousin catalogue, live in active buildout',
    confirmed: true,
  },
  {
    type: 'impact',
    value: 'v0.6.0',
    label: 'Varve public beta',
    context: 'Released 3 Nov 2026 for Linux, macOS, and Windows',
    confirmed: true,
  },
  {
    type: 'impact',
    value: '68% to 94%',
    label: 'Moremi task completion',
    context: 'A/B tests of the initial interface, from the Moremi case study',
    confirmed: true,
  },
];

export const featuredCaseStudy = {
  id: 'varve',
  title: 'Varve: a local-first design suite I designed and shipped in code',
  summary: 'Creator of Varve, a free, local-first design suite in public beta (v0.6.0). Six task workspaces on a React/TypeScript editor and a Rust/WASM engine.',
  heroImage: '/images/case-studies/varve/workspace-light.png',
  heroImageAlt: 'Varve editor in light mode: Layers of time poster on the canvas, layers list on the left, typography inspector on the right',
  role: 'Creator & Software Developer',
  industry: 'creative-tools',
  results: [
    { value: 'v0.6.0', label: 'Public beta' },
    { value: '6', label: 'Task workspaces' },
    { value: '27', label: 'GitHub stars (Dec 2026)' },
  ],
  href: '/case-studies/varve',
};

export const socialProfiles = {
  linkedin: 'https://www.linkedin.com/in/kevinoarthur/',
  behance: 'https://www.behance.net/arthurkevin',
  github: 'https://github.com/K-Arthur',
};

export const skills = {
  'Core Competencies': [
    { name: 'User-centered Design', icon: <FaUsers /> },
    { name: 'Wireframing & Prototyping', icon: <BsDiagram3 /> },
    { name: 'User Research', icon: <FaUsers /> },
    { name: 'Usability Testing', icon: <FaVial /> },
    { name: 'Heuristic Evaluation', icon: <FaBrain /> },
    { name: 'Agile Methodology', icon: <FaSyncAlt /> },
    { name: 'Marketing & Branding', icon: <FaBullhorn /> },
    { name: 'Visual Design', icon: <FaPaintBrush /> },
  ],
  'Technical Skills': [
    { name: 'Figma', icon: <FaFigma /> },
    { name: 'Adobe Suite', icon: <BsPalette2 /> },
    { name: 'HTML/CSS/JS', icon: <FaCode /> },
    { name: 'PHP', icon: <SiPhp /> },
    { name: 'Database Management', icon: <FaDatabase /> },
    { name: 'Version Control', icon: <BsGit /> },
    { name: 'Video Editing', icon: <FaVideo /> },
    { name: 'Cross-platform OS', icon: <BsWindow /> },
  ],
};

export const education = [
  {
    degree: 'MSc Applied Computer Science, Fairleigh Dickinson University Vancouver, expected Dec 2026',
    institution: '',
    period: '',
    compact: true,
  },
  {
    degree: 'BSc Computer Science',
    institution: 'Kwame Nkrumah University of Science And Technology',
    period: 'Graduated November 2023',
    compact: true,
  },
];

export const professionalExperience = [
  {
    role: 'Creator & Software Developer',
    company: 'Hutch',
    location: 'Vancouver, Canada',
    period: 'In development',
    description: 'I designed and built Hutch, a desktop assistant that runs on Windows and Linux on your own computer, can use a small local AI model, and stops to ask before it changes files or sends anything. Telegram can request work but cannot approve an action. Still in development; nothing is published yet.',
    highlights: [
      'Design in Figma and Rust/Tauri engineering',
      'Approvals never happen in Telegram',
      'Linux and Windows installers tested',
    ],
  },
  {
    role: 'Creator & Software Developer',
    company: 'Varve',
    location: 'Vancouver, Canada',
    period: 'Jun 2026 – Present',
    description: 'I created and build Varve, a free, local-first design suite: a React/TypeScript editor on a Rust/WASM engine, its own DTCG token design system, and six task workspaces. Public beta v0.6.0 on Linux, macOS and Windows. Source-available (FSL-1.1-MIT).',
    highlights: [
      'Product direction, interface design, and production editor code',
      'Local-first desktop app, no account required',
      'Browser demo at varve.studio/try',
    ],
  },
  {
    role: 'Creator & Software Developer',
    company: 'Scent Cousin',
    location: 'Vancouver, Canada',
    period: 'Nov 2026 – Present',
    description: 'I designed and built Scent Cousin, a privacy-first fragrance companion: a public editorial catalogue and a personal wardrobe that stays on the device, with no accounts and no tracking. Live in active buildout at scentcousin.com. The core catalogue (139,638 records) and architecture are live, while affiliate integrations and product imagery are still being completed.',
    highlights: [
      'Brand, design system, product design, and frontend build, end to end',
      'Catalogue of 139,638 records built from openly licensed sources, with provenance per record',
      'No accounts or trackers; personal data never leaves the device',
    ],
  },
  {
    role: 'Product Designer',
    company: 'minoHealth AI Labs',
    location: 'Accra, Ghana',
    period: 'November 2023 – May 2025',
    description: 'Owned product design for clinical-AI tools, including Moremi AI. Designed clinical workflows, AI-uncertainty states, and a WCAG 2.2-oriented component system used by clinicians on phones and desktops.',
    highlights: [
      'Clinical workflows and AI-uncertainty states',
      'Component system used on phones and desktops',
    ],
  },
  {
    role: 'Product Designer',
    company: 'Self Employed',
    location: 'Remote',
    period: 'April 2018 – Current',
    description: 'Independent product and interface design across fintech, e-commerce, and SaaS, from research through handoff and production UI.',
    highlights: ['End-to-end design from research to handoff', 'Design systems and component libraries'],
  },
  {
    role: 'UI/UX Design Intern',
    company: 'Charles Technology Africa Ltd',
    location: 'Accra, Ghana',
    period: 'November 2021 – January 2022',
    description: 'Supported enterprise application design alongside senior designers.',
    compact: true,
  },
  {
    role: 'Creative Designer',
    company: 'SISCODE/GH',
    location: 'Accra, Ghana',
    period: 'August 2021 – January 2022',
    description: 'Brand identity systems and visual design in a collaborative agency environment.',
    highlights: ['Brand identity systems', 'Mentored junior designers'],
  },
];

export const expertiseAreas = [
  {
    title: 'Software & Product Engineering',
    description: 'Shipping React, TypeScript, and Next.js products end to end, including the interface. On Varve that includes a Rust/WebAssembly engine. On Hutch, a local desktop assistant in Rust and Tauri.',
    caseStudyId: 'varve',
  },
  {
    title: 'AI & Complex Interfaces',
    description: 'Designing for uncertainty, confidence scoring, and human-in-the-loop workflows. Clinical-AI tools and developer tools where the UI is the contract.',
    caseStudyId: 'moremi-ai-multimodal-medical-platform',
  },
  {
    title: 'Product Design',
    description: 'Product design from research to launch. I look for the constraint that actually blocks the work, then design something that can be built.',
    caseStudyId: null,
  },
];

export const designPhilosophy = "I design for uncertainty in AI products, and I ship the interface in code so the tokens, states, and constraints stay honest.";

export const projects = {
  behance: {
    name: 'Behance Portfolio',
    url: 'https://www.behance.net/arthurkevin',
    description: 'Showcases personal design projects.',
  },
};

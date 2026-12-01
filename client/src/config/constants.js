export const SITE_CONFIG = {
  brandName: 'Independent IT Career Support',
  tagline: 'US IT Candidate Advisory',
  legalEntityPlaceholder: '[PLACEHOLDER: Legal Business Name / Entity]',
  governingStatePlaceholder: '[PLACEHOLDER: US State of Governing Law]',
  contactEmail:
    import.meta.env?.VITE_CONTACT_EMAIL || 'support@independentitcareer.example',
  isContactEmailPlaceholder: !import.meta.env?.VITE_CONTACT_EMAIL,
  whatsappNumber: import.meta.env?.VITE_WHATSAPP_NUMBER || '',
  supportHours: 'Monday – Friday, 9:00 AM – 6:00 PM EST',
  responseSla: 'Typically within 1–2 business days',
};

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Our Services', path: '/services' },
  { label: 'About Our Team', path: '/about' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Contact Us', path: '/contact' },
];

export const CORE_SERVICES = [
  {
    id: 'service-01',
    number: '01',
    slug: 'resume-enhancement-optimization',
    category: 'Foundation',
    title: 'Resume Enhancement & Optimization',
    outcomeTag: 'ATS & Recruiter Ready',
    shortDesc:
      'Transform your technical resume into a clear, achievement-driven, ATS-compatible document tailored to US IT hiring expectations.',
    purpose:
      'Help skilled IT practitioners communicate architecture decisions, stack depth, and measurable project impact clearly to both automated ATS screeners and technical hiring managers.',
    benefits: [
      'Higher ATS parsing accuracy and keyword relevance',
      'Clearer technical narrative without generic fluff',
      'Structured formatting built for US IT standards',
    ],
    included: [
      '1-on-1 technical intake & background review',
      'ATS layout & achievement bullet restructuring',
      'Candidate-ready PDF and DOCX deliverables',
    ],
    experience:
      'Submit your current resume through our confidential intake form; our team reviews gaps, aligns with you on project impact, and delivers an upgraded draft for your approval.',
    iconName: 'FileText',
  },
  {
    id: 'service-02',
    number: '02',
    slug: 'it-candidate-profile-marketing',
    category: 'Visibility',
    title: 'IT Candidate Profile Marketing',
    outcomeTag: 'Consent-First Outreach',
    shortDesc:
      'Professionally position and present your technical profile to relevant US recruitment contacts—strictly when you explicitly opt in.',
    purpose:
      'Increase structured visibility for your technical strengths across relevant US hiring and vendor channels while respecting strict candidate consent.',
    benefits: [
      'Consistent, targeted outreach tailored to your stack',
      'Saves hours of repetitive manual profile distribution',
      'Transparent updates on positioning and outreach',
    ],
    included: [
      'Concise technical capability summary',
      'Targeted outreach to relevant recruitment contacts (opt-in only)',
      'Structured outreach communication updates',
    ],
    experience:
      'Opt into profile sharing during submission (or in consultation), align on target roles and US location preferences, and receive clear status updates.',
    iconName: 'Megaphone',
  },
  {
    id: 'service-03',
    number: '03',
    slug: 'job-search-opportunity-assistance',
    category: 'Search Strategy',
    title: 'Job Search & Opportunity Assistance',
    outcomeTag: 'Curated Pipeline',
    shortDesc:
      'Identify, filter, and prioritize relevant US full-time, contract, and contract-to-hire IT opportunities aligned with your stack.',
    purpose:
      'Replace unfocused mass applying with a structured, prioritized search strategy tailored to your primary technology, seniority, and location goals.',
    benefits: [
      'Saves hours of sifting through misaligned postings',
      'Focuses effort on high-fit enterprise and mid-market roles',
      'Cleaner tracking across active applications',
    ],
    included: [
      'Curated opportunity discovery matching your stack',
      'Job description & role-fit evaluation guidance',
      'Structured application prioritization plan',
    ],
    experience:
      'Share your target roles and US location/remote preferences; receive organized opportunity guidance and ongoing check-ins to refine criteria.',
    iconName: 'Briefcase',
  },
  {
    id: 'service-04',
    number: '04',
    slug: 'interview-preparation-support',
    category: 'Coaching',
    title: 'Interview Preparation & Support',
    outcomeTag: 'Mock Rounds & Debrief',
    shortDesc:
      'Build clarity and technical composure through structured mock screens, system design walkthroughs, and behavioral coaching.',
    purpose:
      'Prepare candidates for multi-stage US technical and client interviews with realistic practice and actionable feedback.',
    benefits: [
      'Greater confidence during live technical & behavioral rounds',
      'Sharper, more concise project and architecture explanations',
      'Actionable post-mock improvement notes',
    ],
    included: [
      'Mock screening, technical & STAR behavioral sessions',
      'Role-specific question & scenario walkthroughs',
      'Pre-interview briefing & communication feedback',
    ],
    experience:
      'Request prep for upcoming interviews or target role levels; schedule focused mock sessions and receive concrete written feedback.',
    iconName: 'MessageSquare',
  },
  {
    id: 'service-05',
    number: '05',
    slug: 'technical-training-skill-development',
    category: 'Skill Alignment',
    title: 'Technical Training & Skill Development',
    outcomeTag: 'Market-Ready Skills',
    shortDesc:
      'Close practical skill gaps in modern cloud, DevOps, data, and software engineering workflows expected across US teams.',
    purpose:
      'Provide structured upskilling guidance so IT professionals target high-demand capabilities instead of scattered tutorials.',
    benefits: [
      'Identifies high-leverage stack gaps quickly',
      'Focuses on real-world enterprise architecture patterns',
      'Supports smoother transitions into senior scopes',
    ],
    included: [
      'Background vs. target-market skill gap assessment',
      'Personalized upskilling & portfolio project roadmap',
      'Periodic technical mentorship & architecture reviews',
    ],
    experience:
      'Discuss your current stack and target direction; receive a practical learning roadmap paired with guided technical check-ins.',
    iconName: 'Code2',
  },
  {
    id: 'service-06',
    number: '06',
    slug: 'career-guidance-consultation',
    category: 'Strategy',
    title: 'Career Guidance & Consultation',
    outcomeTag: '1-on-1 Roadmap',
    shortDesc:
      'Candid 1-on-1 strategic advisory for role transitions, specialization decisions, and realistic US IT career planning.',
    purpose:
      'Equip IT professionals at career crossroads with grounded, realistic guidance on specialization tracks and market positioning.',
    benefits: [
      'Clear 30-day and 90-day career action milestones',
      'Objective guidance on contract vs. full-time paths',
      'Realistic alignment with US hiring expectations',
    ],
    included: [
      'Holistic review of background and strengths',
      'Specialization & role-level positioning advice',
      'Written 30/90-day next-step action summary',
    ],
    experience:
      'Submit an inquiry or profile; connect 1-on-1 with our advisory team to evaluate your options and leave with a concrete roadmap.',
    iconName: 'Compass',
  },
  {
    id: 'service-07',
    number: '07',
    slug: 'it-consultant-bench-marketing-support',
    category: 'Consultants',
    title: 'IT Consultant & Bench Marketing Support',
    outcomeTag: 'Contract Readiness',
    shortDesc:
      'Dedicated readiness and consent-based outreach support for independent IT consultants navigating transitions between projects.',
    purpose:
      'Minimize preparation lag between client engagements by packaging consultant capabilities clearly and coordinating timely outreach.',
    benefits: [
      'Faster profile readiness when rolling off projects',
      'Organized skill matrix & availability packaging',
      'Consistent support across US contract channels',
    ],
    included: [
      'Bench-ready resume & skill summary packaging',
      'Consent-based outreach to relevant recruitment contacts',
      'Rapid screening & vendor-call preparation',
    ],
    experience:
      'Submit your profile indicating consultant/bench status; we prioritize rapid packaging and coordinated outreach updates.',
    iconName: 'Network',
  },
  {
    id: 'service-08',
    number: '08',
    slug: 'recruitment-process-assistance',
    category: 'Coordination',
    title: 'Recruitment Process Assistance',
    outcomeTag: 'Cycle Coordination',
    shortDesc:
      'Responsive guidance through recruiter screens, expectation framing, follow-up etiquette, and onboarding documentation readiness.',
    purpose:
      'Prevent avoidable communication missteps and missed follow-ups while candidates navigate active US hiring workflows.',
    benefits: [
      'Clearer, more professional recruiter communication',
      'Organized documentation & reference readiness',
      'Supportive guidance through final-stage steps',
    ],
    included: [
      'Recruiter screening & follow-up templates',
      'Compensation/rate expectation framing advice',
      'Post-interview debrief & decision-stage guidance',
    ],
    experience:
      'Active candidates receive responsive email or WhatsApp support as they progress through live recruitment steps.',
    iconName: 'ClipboardCheck',
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  ...CORE_SERVICES.map((s) => s.title),
  'General Consultation / Not Sure Yet',
];

export const CAREER_JOURNEY_STAGES = [
  {
    step: '01',
    title: 'IT Professional',
    subtitle: 'Intake & Background Review',
    description:
      'Share your technical stack, project history, US location preferences, and career objectives confidentially.',
    outcome: 'Structured Candidate Baseline',
    iconName: 'UserCheck',
  },
  {
    step: '02',
    title: 'Profile Enhancement',
    subtitle: 'ATS & Narrative Upgrade',
    description:
      'Refine your resume structure and project impact statements to meet US technical screening and hiring standards.',
    outcome: 'Market-Ready Technical Profile',
    iconName: 'FileCheck2',
  },
  {
    step: '03',
    title: 'Opportunity Matching',
    subtitle: 'Role & Stack Alignment',
    description:
      'Align your core competencies with relevant US contract, consulting, and full-time openings—including Fortune 500-caliber environments as an aspirational target.',
    outcome: 'Prioritized Target Pipeline',
    iconName: 'Radar',
  },
  {
    step: '04',
    title: 'Recruitment Connections',
    subtitle: 'Consent-Driven Outreach',
    description:
      'With your explicit opt-in consent, position your enhanced profile with relevant recruitment contacts and hiring channels.',
    outcome: 'Transparent Outreach Updates',
    iconName: 'Send',
  },
  {
    step: '05',
    title: 'Interview Preparation',
    subtitle: 'Technical & Behavioral Prep',
    description:
      'Practice system design, stack deep-dives, and STAR behavioral framing through focused mock sessions and debriefs.',
    outcome: 'Confident Interview Delivery',
    iconName: 'Mic',
  },
  {
    step: '06',
    title: 'Career Growth',
    subtitle: 'Long-Term Progression',
    description:
      'Navigate offer evaluation, onboarding readiness, and ongoing skill development for sustainable US IT career growth.',
    outcome: 'Continued Career Momentum',
    iconName: 'TrendingUp',
  },
];

export const TECH_STACKS = [
  { name: 'Java', sub: 'Spring Boot, Microservices', category: 'engineering', dotColor: 'bg-amber-600' },
  { name: '.NET / C#', sub: 'ASP.NET Core, Azure', category: 'engineering', dotColor: 'bg-blue-600' },
  { name: 'Python', sub: 'FastAPI, Django, Automation', category: 'engineering', dotColor: 'bg-emerald-600' },
  { name: 'React & Next.js', sub: 'TypeScript, Modern UI', category: 'engineering', dotColor: 'bg-cyan-600' },
  { name: 'Angular', sub: 'RxJS, Enterprise Frontend', category: 'engineering', dotColor: 'bg-red-600' },
  { name: 'Node.js', sub: 'Express, NestJS, APIs', category: 'engineering', dotColor: 'bg-green-600' },
  { name: 'AWS Cloud', sub: 'ECS, Lambda, EKS', category: 'cloud', dotColor: 'bg-orange-500' },
  { name: 'Azure Cloud', sub: 'AKS, App Services, IAM', category: 'cloud', dotColor: 'bg-sky-600' },
  { name: 'DevOps & SRE', sub: 'Terraform, Docker, CI/CD', category: 'cloud', dotColor: 'bg-indigo-600' },
  { name: 'Data Engineering', sub: 'Spark, Snowflake, dbt', category: 'data', dotColor: 'bg-teal-600' },
  { name: 'Salesforce', sub: 'Apex, LWC, Admin', category: 'data', dotColor: 'bg-blue-500' },
  { name: 'Business Analysis', sub: 'BRD, Agile, Product Specs', category: 'data', dotColor: 'bg-purple-600' },
  { name: 'QA Automation', sub: 'Playwright, Selenium, CI', category: 'engineering', dotColor: 'bg-pink-600' },
  { name: 'SQL & BI', sub: 'PostgreSQL, Power BI', category: 'data', dotColor: 'bg-slate-600' },
];

export const PRIMARY_TECH_OPTIONS = [
  'Java / Spring Boot',
  '.NET / C#',
  'Python / Backend',
  'React / Full Stack',
  'Node.js / Express',
  'AWS / Cloud Architecture',
  'Azure / Cloud Engineering',
  'DevOps / SRE / Kubernetes',
  'Data Engineering / Snowflake',
  'Cybersecurity / IAM',
  'QA Automation',
  'Business / Systems Analysis',
  'Salesforce',
  'Other IT Specialization',
];

export const EXPERIENCE_BRACKETS = [
  '0–1 Years',
  '1–3 Years',
  '3–5 Years',
  '5–8 Years',
  '8–12 Years',
  '12+ Years',
];

export const EMPLOYMENT_STATUS_OPTIONS = [
  'Currently Employed',
  'Actively Looking',
  'IT Consultant / On Bench',
  'Freelancer / Contractor',
  'Career Transition',
];

export const WORK_AUTHORIZATION_OPTIONS = [
  'Prefer not to say',
  'US Citizen',
  'Permanent Resident (Green Card)',
  'H-1B',
  'OPT / CPT',
  'TN / EAD / Other',
];

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

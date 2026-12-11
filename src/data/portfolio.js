// All portfolio content lives here so the UI stays easy to update.
export const profile = {
  name: 'Sohan Khedekar',
  first: 'Sohan',
  last: 'Khedekar',
  role: 'Full Stack Developer',
  location: 'Mumbai, India',
  email: 'khedekarsohan10@gmail.com',
  github: 'https://github.com/Skar200010',
  tagline: '// full stack developer · mumbai',
  intro:
    'I build CRM platforms, REST APIs, Flutter apps and business automation, then deploy them on AWS. 3+ years shipping production software across MERN, Next.js and Flutter.',
  availability: 'Open to full stack + mobile roles',
  about: [
    'I’m a full stack developer with 3+ years of professional experience building production web apps, enterprise CRM admin panels, REST APIs and Flutter mobile apps.',
    'Most of my work sits where business meets code: role-based admin panels, Excel and XLSX pipelines that replace manual reporting, WhatsApp Business API automation, and mobile apps that talk to hardware like fingerprint scanners.',
    'I handle the full path from database design and SQL tuning to deployment on AWS EC2 and S3, including domains, hosting and pipelines.',
    'B.E. in Information Technology, University of Mumbai (CGPA 8.6). Diploma in Computer Engineering, MSBTE. I speak English, Hindi and Marathi, and I also edit video and photos.',
  ],
  code: {
    name: 'Sohan Khedekar',
    role: 'Full Stack Developer',
    base: 'Mumbai, India',
    experience: '3+ years',
    education: 'B.E. IT · CGPA 8.6',
    speaks: ['English', 'Hindi', 'Marathi'],
    openTo: ['full stack', 'mobile'],
    currently: 'Senior Full Stack Dev @ Being Sevak',
  },
}

export const groups = [
  [
    'Frontend',
    ['React.js', 'Next.js', 'Redux', 'AngularJS', 'Tailwind CSS', 'HTML/CSS'],
  ],
  [
    'Backend & databases',
    [
      'Node.js',
      'Express',
      'REST APIs',
      'JWT auth',
      'RBAC',
      'MongoDB aggregations',
      'PostgreSQL',
      'SQL stored procedures',
      'Socket.io',
    ],
  ],
  [
    'Mobile',
    ['Flutter', 'Dart', 'Android', 'Fingerprint SDK', 'Native integration'],
  ],
  [
    'Cloud & automation',
    [
      'AWS EC2',
      'AWS S3',
      'Vercel',
      'Supabase',
      'Domains & hosting',
      'Meta/WhatsApp API',
      'XLSX automation',
      'MIS reporting',
      'Python',
      'Git',
    ],
  ],
]

export const skills = groups.flatMap((g) => g[1])

export const projects = [
  {
    title: 'UCS CRM Web Panel',
    year: '2026 · Enterprise CRM',
    desc: 'An admin platform that runs a sales team end to end.',
    points: [
      'Role-based access for admins, managers and agents',
      'Lead tracking with automated workflow stages',
      'MIS analytics dashboards and exports',
    ],
    tags: 'React,Node.js,Express,PostgreSQL,RBAC',
  },
  {
    title: 'Beneficiary Registration App',
    year: 'Flutter · Android',
    desc: 'A registration app built for blind beneficiaries.',
    points: [
      'Fingerprint scanner hardware and SDK integration',
      'Accessibility-first screens and flows',
      'Secure sync with the backend over REST',
    ],
    tags: 'Flutter,Dart,Biometrics,REST',
  },
  {
    title: 'Attendance & Field Suite',
    year: 'Mobile app suite',
    desc: 'Three apps that keep field teams on track.',
    points: [
      'Employee attendance with authentication',
      'Telecaller lead management',
      'Automated payment reminders',
    ],
    tags: 'Flutter,Dart,REST,Auth',
  },
  {
    title: 'Neuberg Admin Panel',
    year: '2024 · Pharma',
    desc: 'Admin management system for a pharma business.',
    points: [
      'Secure REST APIs with role checks',
      'Redux state across complex screens',
      'Admin dashboards for daily operations',
    ],
    tags: 'React,Redux,Node.js,MongoDB',
  },
  {
    title: 'CAN Image Media Tech',
    year: '2024 · Vendor billing',
    desc: 'Billing platform that turns vendor files into cost reports.',
    points: [
      'Multi-file uploads with Multer',
      'Automated XLSX parsing on the server',
      'Cost MIS reporting',
    ],
    tags: 'Node.js,Express,Multer,Excel',
  },
  {
    title: 'TrendKart',
    year: '2026 · E-commerce',
    desc: 'Deal discovery platform with affiliate aggregation.',
    points: [
      'Affiliate API deal aggregation',
      'Admin panel to manage listings',
      'Next.js with Tailwind UI',
    ],
    tags: 'Next.js,MongoDB,Tailwind',
  },
]

export const jobs = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Being Sevak Pvt. Ltd. · Kandivali',
    period: 'May 2026 – present',
    points: [
      'Lead full stack development and maintenance of the Being Sevak platform and the MANN Project (React, Next.js, Node, Express)',
      'Built an enterprise CRM admin panel with RBAC, JWT authentication and reporting dashboards',
      'Deployed the Ashray NGO website and manage hosting, domains and deployment pipelines',
      'Built automation: server-side XLSX parsing, Flutter apps and WhatsApp Business API webhooks',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'Maventra Pvt. Ltd. · Vidyavihar',
    period: 'Dec 2024 – Jul 2025',
    points: [
      'Developed core modules for Election Ballot Link and flagship products with React, AngularJS, Node and Express',
      'Improved query performance using MongoDB aggregations and SQL stored procedures',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Vervali Systems · Vasai',
    period: 'Dec 2023 – Dec 2024',
    points: [
      'Led MERN backend development and Redux state architecture for client apps',
      'Built secure REST APIs with role-based access',
      'Automated vendor file processing',
    ],
  },
  {
    role: 'MERN Stack Developer, Intern',
    company: 'Vervali Systems · Vasai',
    period: 'Oct 2023 – Dec 2023',
    points: [
      'Built interactive React components',
      'Created supporting Node/Express REST microservices',
    ],
  },
]

export const stats = [
  { value: 3, suffix: '+', label: 'years of experience' },
  { value: 8, suffix: '+', label: 'projects shipped' },
  { value: 4, suffix: '', label: 'companies and roles' },
  { value: 8.6, suffix: '', decimals: 1, label: 'B.E. CGPA' },
]

// The terminal loop from the original portfolio, expanded a little.
export const commands = [
  ['$ ', 'whoami'],
  ['> ', 'sohan khedekar'],
  ['$ ', 'npm run build'],
  ['✓ ', 'compiled 214 modules in 3.1s'],
  ['$ ', 'git push origin main'],
  ['$ ', 'pm2 deploy aws-ec2'],
  ['✓ ', 'live on production'],
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Automation', href: '#automation' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const automations = [
  {
    id: 'sheet',
    title: 'XLSX → MIS pipeline',
    desc: 'Vendor workbooks are parsed server-side and turned into cost reports, replacing hours of manual spreadsheet work.',
    tags: 'Node.js,Multer,XLSX,MIS',
    note: 'Uploads in, clean reporting out',
  },
  {
    id: 'chat',
    title: 'WhatsApp Business automation',
    desc: 'Webhook-driven messages keep field teams and beneficiaries in the loop without manual follow-ups.',
    tags: 'Meta API,Express,Webhooks',
    note: 'Conversations on autopilot',
  },
  {
    id: 'cloud',
    title: 'AWS deploy lane',
    desc: 'EC2 + S3 hosting, domains and repeatable releases for production sites — no copy-paste deploys.',
    tags: 'AWS EC2,S3,PM2,Domains',
    note: 'Build, ship, monitor',
  },
  {
    id: 'shield',
    title: 'RBAC + JWT guard',
    desc: 'Role-aware access from route guards to UI, so admins, managers and agents each see only their lane.',
    tags: 'JWT,RBAC,PostgreSQL,Express',
    note: 'The right access for every role',
  },
]

// Objects that sit on the shelf in the "on my desk" section.
export const deskObjects = [
  {
    id: 'monitor',
    label: 'CRM admin panel',
    note: 'Role-based dashboards, live MIS exports',
    href: '#work',
    accent: 'var(--teal)',
  },
  {
    id: 'mug',
    label: 'Chai + code',
    note: 'Chai #3 — fuel for another production deploy',
    href: '#about',
    accent: 'var(--amb)',
  },
  {
    id: 'books',
    label: 'The working stack',
    note: 'React · Node · Flutter · AWS — the stack on rotation',
    href: '#about',
    accent: 'var(--red)',
  },
  {
    id: 'plant',
    label: 'Shipped & growing',
    note: '8+ projects shipped, still growing one commit at a time',
    href: '#work',
    accent: 'var(--teal)',
  },
  {
    id: 'frame',
    label: 'Mumbai, India',
    note: 'Building from home — 19.07°N, 72.87°E',
    href: '#contact',
    accent: 'var(--amb)',
  },
  {
    id: 'trophy',
    label: 'B.E. IT · 8.6',
    note: 'B.E. Information Technology, University of Mumbai',
    href: '#experience',
    accent: 'var(--amb)',
  },
]

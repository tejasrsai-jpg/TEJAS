export type ScannerLanguage = 'JavaScript' | 'HTML' | 'Python';

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  highlights: string[];
  statusLabel: 'In Development' | 'Coming Soon';
  repoUrl: string | null;
  liveUrl: string | null;
  featured?: boolean;
  graphicType: 'pulse' | 'scan' | 'cadence';
  interactiveMode: 'campus' | 'scanner' | 'subscriptions';
}

export interface SkillItem {
  id: string;
  name: string;
  group: 'Programming' | 'Web Development';
  category: string;
  accentColor: 'primary' | 'surface';
  context: string;
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution?: string;
  detail: string;
  subdetail?: string;
  accent: 'primary' | 'surface';
}

export interface ScanFinding {
  id: string;
  rule: string;
  severity: 'High' | 'Medium' | 'Low';
  line: number;
  snippet: string;
  reason: string;
}

export const NAV_ITEMS = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

export const PROFILE_INFO = {
  brand: 'TEJAS',
  kicker: 'TEJAS.',
  headline: 'DRIVEN BY CURIOSITY. BUILT FOR INNOVATION.',
  subheadline:
    'Computer Science & Engineering | Artificial Intelligence & Machine Learning',
  heroIntro:
    "I'm a computer science student interested in building meaningful technology products, exploring creative ideas, and combining technology with entrepreneurial thinking.",
  aboutParagraphs: [
    "I'm Sai Tejas R, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University.",
    "I'm fascinated by the intersection of technology, creativity, and business. I enjoy exploring ideas, developing digital experiences, and turning concepts into practical products.",
    'My long-term ambition is to build meaningful technology ventures and become an independent entrepreneur.',
  ],
  facts: [
    { label: 'Degree', value: 'B.Tech CSE (AI & ML)', primary: true },
    { label: 'Institution', value: 'REVA University', primary: false },
    { label: 'Location', value: 'Bengaluru', primary: false },
    { label: 'Graduation', value: '2029', primary: false, tabular: true },
  ],
  contact: {
    name: 'Sai Tejas R',
    email: 'tejasrsai@gmail.com',
    phone: '+91 7338537109',
    location: 'Hoskote, Bengaluru, Karnataka',
    githubUrl: 'https://github.com/tejasrsai-jpg',
    githubHandle: 'github.com/tejasrsai-jpg',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campuspulse',
    number: '01',
    category: 'Real-Time Campus Resource Intelligence Platform',
    title: 'CampusPulse',
    subtitle: 'Real-Time Campus Resource Intelligence Platform',
    description:
      'A campus-focused platform designed to help students discover campus resources and access timely information about facilities, availability, and campus services.',
    technologies: ['Architecture in Progress', 'Web Platform'],
    features: [
      'Real-time facility and lab availability discovery',
      'Campus resource directory with searchable service hours',
      'Timely campus service status & notices',
    ],
    highlights: [
      'Centralized directory of academic labs, study rooms, and campus facilities.',
      'Structured availability updates designed to minimize wasted transit across campus.',
      'Modular information architecture planned for role-based facility updates.',
    ],
    statusLabel: 'In Development',
    repoUrl: null,
    liveUrl: null,
    featured: true,
    graphicType: 'pulse',
    interactiveMode: 'campus',
  },
  {
    id: 'malicious-code-detector',
    number: '02',
    category: 'Security Analysis',
    title: 'Malicious Code Detector',
    subtitle: 'Web-Based Malicious Code Detection System',
    description:
      'A web-based malicious code detection system that scans user-submitted code and identifies potentially suspicious patterns using rule-based pattern matching.',
    technologies: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    features: [
      'Code input interface',
      'Programming language selection',
      'Suspicious pattern analysis',
      'Security result presentation',
    ],
    highlights: [
      'Multi-language rule inspection supporting JavaScript, HTML, and Python snippets.',
      'Detects dynamic code execution, DOM injection sinks, shell invocation, and obfuscation.',
      'Presents severity-ranked findings with line numbers and remediation notes.',
    ],
    statusLabel: 'In Development',
    repoUrl: null,
    liveUrl: null,
    featured: false,
    graphicType: 'scan',
    interactiveMode: 'scanner',
  },
  {
    id: 'subscribely',
    number: '03',
    category: 'Subscription Management Web Application',
    title: 'Subscribely',
    subtitle: 'Subscription Management Web Application',
    description:
      'A proposed subscription management application designed to help users organize recurring subscriptions, monitor renewal dates, and review recurring expenses through a centralized dashboard.',
    technologies: ['Proposed Concept', 'Dashboard Design'],
    features: [
      'Subscription dashboard concept',
      'Subscription tracking',
      'Renewal reminders',
      'Expense overview',
    ],
    highlights: [
      'Centralized tracking across monthly and annual software or media plans.',
      'Proactive renewal reminders ahead of upcoming billing dates.',
      'Clear monthly & annual expense overview highlighting overlapping services.',
    ],
    statusLabel: 'Coming Soon',
    repoUrl: null,
    liveUrl: null,
    featured: false,
    graphicType: 'cadence',
    interactiveMode: 'subscriptions',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'cpp',
    name: 'C++',
    group: 'Programming',
    category: 'Programming',
    accentColor: 'primary',
    context: 'Foundational problem solving, memory concepts, and algorithmic logic.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    group: 'Web Development',
    category: 'Web Development',
    accentColor: 'surface',
    context: 'Semantic document structure, accessible landmarks, and clean markup.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    group: 'Web Development',
    category: 'Web Development',
    accentColor: 'surface',
    context: 'Design-token driven interfaces, responsive grids, and editorial layouts.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    group: 'Web Development',
    category: 'Web Development',
    accentColor: 'primary',
    context: 'Interactive DOM workflows, client-side validation, and rule engines.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    period: 'Expected Graduation: 2029',
    title: 'B.Tech – Computer Science and Engineering (AI & ML)',
    institution: 'REVA University, Bengaluru',
    detail: 'REVA University, Bengaluru',
    subdetail: 'Currently in Second Year, Third Semester.',
    accent: 'primary',
  },
  {
    id: 'puc',
    period: 'Pre-University',
    title: 'PUC',
    detail: '60% – Second Year.',
    accent: 'surface',
  },
  {
    id: 'sslc',
    period: 'Secondary School',
    title: 'SSLC',
    detail: '61%.',
    accent: 'surface',
  },
  {
    id: 'dsa-cert',
    period: 'Certification · 2026',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    detail: 'Udemy, 2026.',
    accent: 'primary',
  },
];

export const SAMPLE_SNIPPETS: Record<ScannerLanguage, string> = {
  JavaScript: `const userInput = location.hash.slice(1);
document.getElementById('preview').innerHTML = userInput;
const payload = atob('YWxlcnQoMSk=');
eval(payload);`,
  HTML: `<div id="card" onclick="eval(location.hash.slice(1))">
  <script src="http://untrusted.example/payload.js"></script>
  <iframe src="javascript:alert('xss')"></iframe>
</div>`,
  Python: `import os, subprocess, pickle
cmd = input("Run command: ")
os.system(cmd)
data = pickle.loads(raw_bytes)
eval(user_expr)`,
};

const LANGUAGE_RULES: Record<
  ScannerLanguage,
  Array<{
    rule: string;
    severity: ScanFinding['severity'];
    pattern: RegExp;
    reason: string;
  }>
> = {
  JavaScript: [
    {
      rule: 'Dynamic Code Execution (eval / Function)',
      severity: 'High',
      pattern: /\b(eval|Function)\s*\(/,
      reason: 'Executes arbitrary strings as code, creating severe injection risk.',
    },
    {
      rule: 'Unsafe DOM HTML Sink',
      severity: 'High',
      pattern: /\.innerHTML\s*=|document\.write\s*\(/,
      reason: 'Injecting raw markup into the DOM enables cross-site scripting (XSS).',
    },
    {
      rule: 'Encoded / Obfuscated Payload',
      severity: 'Medium',
      pattern: /\b(atob|btoa|fromCharCode|unescape)\s*\(/,
      reason: 'Encoding helpers are commonly used to obscure malicious payloads.',
    },
    {
      rule: 'Sensitive Storage or Insecure Transport',
      severity: 'Medium',
      pattern: /document\.cookie|localStorage\.getItem|fetch\s*\(\s*['"]http:/,
      reason: 'Reads session tokens or sends data over unencrypted HTTP.',
    },
  ],
  HTML: [
    {
      rule: 'Inline Event Handler Execution',
      severity: 'High',
      pattern: /\bon\w+\s*=\s*['"][^'"]*(eval|alert|document\.|window\.)/i,
      reason: 'Inline DOM event attributes can execute untrusted JavaScript.',
    },
    {
      rule: 'JavaScript URI Scheme',
      severity: 'High',
      pattern: /javascript\s*:/i,
      reason: 'Executable javascript: URIs in links or frames enable XSS.',
    },
    {
      rule: 'Unencrypted External Script Source',
      severity: 'Medium',
      pattern: /<script[^>]+src\s*=\s*['"]http:\/\//i,
      reason: 'Loading remote scripts over plain HTTP exposes pages to tampering.',
    },
  ],
  Python: [
    {
      rule: 'OS / Subprocess Command Execution',
      severity: 'High',
      pattern: /\b(os\.system|subprocess\.(run|Popen|call))\s*\(/,
      reason: 'Invoking shell commands with external input risks command injection.',
    },
    {
      rule: 'Unsafe Deserialization (pickle.loads)',
      severity: 'High',
      pattern: /\bpickle\.loads?\s*\(/,
      reason: 'Unpickling untrusted data allows arbitrary code execution.',
    },
    {
      rule: 'Dynamic Evaluation (eval / exec)',
      severity: 'High',
      pattern: /\b(eval|exec)\s*\(/,
      reason: 'Evaluating arbitrary expressions can compromise process security.',
    },
  ],
};

export function runCodePatternScan(source: string, language: ScannerLanguage): ScanFinding[] {
  const lines = source.split('\n');
  const rules = LANGUAGE_RULES[language];
  const findings: ScanFinding[] = [];

  lines.forEach((lineText, index) => {
    const trimmed = lineText.trim();
    if (!trimmed) return;

    rules.forEach((ruleDef, ruleIndex) => {
      if (ruleDef.pattern.test(lineText)) {
        findings.push({
          id: `${language}-${index}-${ruleIndex}`,
          rule: ruleDef.rule,
          severity: ruleDef.severity,
          line: index + 1,
          snippet: trimmed.slice(0, 84),
          reason: ruleDef.reason,
        });
      }
    });
  });

  return findings;
}

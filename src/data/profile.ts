export type CredentialFilter = 'All' | 'Job Simulations' | 'AI & Data' | 'Competitions';

export interface TopSkillItem {
  name: string;
  category: string;
  code: string;
}

export interface CorePillar {
  title: string;
  code: string;
  focus: string;
}

export interface Internship {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  period: string;
  description: string;
  impact?: string;
  contributors?: string;
  techStack: string[];
  badge?: string;
}

export interface Credential {
  id: string;
  title: string;
  issuer?: string;
  type: Exclude<CredentialFilter, 'All'>;
  categories: Exclude<CredentialFilter, 'All'>[];
}

export interface ProfileData {
  name: string;
  firstName: string;
  initials: string;
  roleSubtitle: string;
  headlineFocus: string;
  location: string;
  linkedinUrl: string;
  typingPhrases: string[];
  cardBio: string;
  availabilityLabel: string;
  summaryParagraphs: string[];
  topSkillsCount: number;
  topSkills: TopSkillItem[];
  corePillars: CorePillar[];
  internships: Internship[];
  projects: Project[];
  credentials: Credential[];
  heroStripTags: string[];
  education: {
    institution: string;
    degree: string;
    dateLabel: string;
    location: string;
  };
  optionalChannels: {
    email: string;
    github: string;
    cvUrl: string;
  };
}

export const PROFILE: ProfileData = {
  name: 'Nikita Awari',
  firstName: 'Nikita',
  initials: 'NA',
  roleSubtitle: 'Aspiring Software & Cloud Engineer · B.Tech IT Student',
  headlineFocus:
    'Aspiring Software & Cloud Engineer | Web Development | Python | Database Development | IT Consulting | Software Testing | Technical Research | B.Tech Student',
  location: 'Pune Division, Maharashtra, India',
  linkedinUrl: 'https://www.linkedin.com/in/nikita-awari-a4a981332/',
  typingPhrases: [
    "Hey, I'm Nikita",
    'Software & Cloud Engineer',
    'Problem Solver',
    'Tech Researcher',
  ],
  cardBio:
    'B.Tech IT student strengthening foundations in software development, cloud technologies, and technical research, based in Pune, India.',
  availabilityLabel: 'Open to Internships',
  summaryParagraphs: [
    'I am a dedicated Engineering student at Zeal College of Engineering & Research, passionate about the intersection of technology, innovation, and business efficiency. I thrive on solving complex problems and am continuously strengthening my foundation in software development, cloud technologies, technical research, and analytical thinking.',
    'Throughout my journey, I have gained practical industry exposure through multiple internships. I worked as a Content Lead at Apna Coding, contributing to content strategy and coordination. At Greenfich, I gained experience in Technical Marketing, combining technical understanding with marketing initiatives. Additionally, I worked as a Technical Research Intern at Brixs, where I conducted technical research and supported research-driven initiatives.',
    'I also completed a Technology Job Simulation with Deloitte, gaining hands-on exposure to professional workflows and technical problem-solving. These experiences have strengthened my ability to translate theoretical knowledge into practical solutions while developing communication, research, and teamwork skills.',
    'I am continuously exploring opportunities to learn, innovate, and contribute to impactful projects. I am actively seeking opportunities in Software Engineering, Cloud Engineering, and Technology where I can apply my growing technical skills, gain industry experience, and learn from professionals.',
  ],
  topSkillsCount: 12,
  topSkills: [
    { name: 'Web Development', category: 'Software & Web', code: 'SKILL // 01' },
    { name: 'Python (Programming Language)', category: 'Software & Web', code: 'SKILL // 02' },
    { name: 'Database Development', category: 'Data & Engineering', code: 'SKILL // 03' },
    { name: 'IT Consulting', category: 'Strategy & Tech', code: 'SKILL // 04' },
    { name: 'Software Testing', category: 'Data & Engineering', code: 'SKILL // 05' },
    { name: 'Technical Support', category: 'Systems & Support', code: 'SKILL // 06' },
    { name: 'Network Support', category: 'Systems & Support', code: 'SKILL // 07' },
    { name: 'Web Design', category: 'Software & Web', code: 'SKILL // 08' },
    { name: 'n8n', category: 'Automation & Tools', code: 'SKILL // 09' },
    { name: 'GitHub', category: 'Automation & Tools', code: 'SKILL // 10' },
    { name: 'Data Visualization', category: 'Data & Engineering', code: 'SKILL // 11' },
    { name: 'Research Skills', category: 'Strategy & Tech', code: 'SKILL // 12' },
  ],
  corePillars: [
    {
      title: 'AI & Machine Learning',
      code: 'PILLAR // 01',
      focus: 'Foundational AI principles and GenAI-driven analytical workflows.',
    },
    {
      title: 'C++ & Java',
      code: 'PILLAR // 02',
      focus: 'Core programming foundations in object-oriented and systems-oriented languages.',
    },
    {
      title: 'DSA & Problem Solving',
      code: 'PILLAR // 03',
      focus: 'Analytical thinking and structured approaches to complex problem solving.',
    },
    {
      title: 'Data Technologies',
      code: 'PILLAR // 04',
      focus: 'Data analytics fundamentals, data visualization, and insight generation.',
    },
    {
      title: 'Content & Research',
      code: 'PILLAR // 05',
      focus: 'Technical research, synthesis, and content management workflows.',
    },
    {
      title: 'Web3 Research',
      code: 'PILLAR // 06',
      focus: 'Exploratory research into decentralized systems and emerging Web3 domains.',
    },
  ],
  internships: [
    {
      id: 'apna-coding',
      organization: 'Apna Coding',
      role: 'Content Lead',
      period: '2024–2025',
      summary: 'Content planning, strategy, coordination, and execution.',
    },
    {
      id: 'greenfich',
      organization: 'Greenfich',
      role: 'Technical Marketing Intern',
      period: '2025–2026',
      summary: 'Technical marketing, market research, and field-level activities.',
    },
    {
      id: 'brixs',
      organization: 'Brixs',
      role: 'Technical Research Intern',
      period: '2025–2026',
      summary: 'Technical research, information gathering, and research-driven analysis.',
    },
  ],
  projects: [
    {
      id: 'avn-movie-recommender',
      code: 'PROJECT // 01',
      title: 'AVN Movie Recommender AI chatbot',
      period: 'Nov 2025 – Jan 2026',
      description:
        'An automated movie recommendation system that interacts with users via WhatsApp, using Artificial Intelligence (AI) to understand user queries, fetch relevant data from a movie database, and respond with personalized movie suggestions in real time.',
      impact: 'Automated personalized user journeys, cutting manual search time down to zero.',
      contributors: 'Vaishnavi and Nikita',
      techStack: ['Python', 'Google Gemini API', 'WhatsApp Business API', 'n8n', 'GitHub'],
    },
    {
      id: 'vehicle-rental-system',
      code: 'PROJECT // 02',
      title: 'Vehicle Rental System',
      period: 'Academic / Software Project',
      description:
        'A structured web and database-driven vehicle rental platform designed to manage fleet inventory, customer bookings, rental duration pricing, and return tracking through clean CRUD workflows and validation.',
      impact: 'Streamlined booking management, availability checks, and billing calculations.',
      techStack: ['Java', 'Web Development', 'Database Development', 'Software Testing'],
    },
    {
      id: 'cloud-analytics-tracker',
      code: 'PROJECT // 03',
      title: 'Cloud Resource & Analytics Monitor',
      period: 'Sample Portfolio Project',
      badge: 'Sample',
      description:
        'A lightweight monitoring and reporting dashboard built to organize cloud service metrics, automated workflow logs, and interactive data visualizations for operational visibility.',
      impact: 'Demonstrates structured cloud telemetry organization and automated alert summaries.',
      techStack: ['Python', 'Data Visualization', 'n8n', 'GitHub'],
    },
  ],
  credentials: [
    {
      id: 'deloitte-tech-sim',
      issuer: 'Deloitte',
      title: 'Technology Job Simulation',
      type: 'Job Simulations',
      categories: ['Job Simulations'],
    },
    {
      id: 'tata-genai-sim',
      issuer: 'Tata',
      title: 'GenAI Powered Data Analytics Job Simulation',
      type: 'Job Simulations',
      categories: ['Job Simulations', 'AI & Data'],
    },
    {
      id: 'gemini-cup-2',
      title: 'Gemini Cup 2.0',
      type: 'Competitions',
      categories: ['Competitions'],
    },
    {
      id: 'ai-fundamentals',
      title: 'Artificial Intelligence Fundamentals',
      type: 'AI & Data',
      categories: ['AI & Data'],
    },
    {
      id: 'intro-data-analytics',
      title: 'Introduction to Data Analytics',
      type: 'AI & Data',
      categories: ['AI & Data'],
    },
    {
      id: 'intro-data-viz',
      title: 'Introduction to Data Visualization',
      type: 'AI & Data',
      categories: ['AI & Data'],
    },
  ],
  heroStripTags: [
    'Deloitte',
    'Tata',
    'Gemini Cup 2.0',
    'Zeal College of Engineering & Research',
    'Web Development',
    'Python (Programming Language)',
    'Database Development',
    'IT Consulting',
    'Software Testing',
    'Technical Support',
    'Network Support',
    'Web Design',
    'n8n',
    'GitHub',
  ],
  education: {
    institution: 'Zeal College of Engineering & Research, Pune',
    degree: 'Bachelor of Technology - BTech, Information Technology',
    dateLabel: 'October 2024',
    location: 'Pune, Maharashtra, India',
  },
  optionalChannels: {
    email: 'nikitaawari01@gmail.com',
    github: 'https://github.com/Nikiiiita73',
    cvUrl: '',
  },
};

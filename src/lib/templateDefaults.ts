import type { ResumeData, TemplateType } from './schema';

const SAMPLE_BY_TEMPLATE: Record<TemplateType, Omit<ResumeData, 'title' | 'template' | 'createdAt' | 'updatedAt'>> = {
  classic: {
    personalInfo: {
      fullName: 'Alexander Vance',
      jobTitle: 'Managing Director',
      email: 'alexander.vance@email.com',
      phone: '(212) 555-0198',
      location: 'New York, NY',
      website: '',
      linkedin: '',
      photoUrl: '',
    },
    summary:
      'Accomplished, results-driven senior executive with over fifteen years of leadership in strategic operations, corporate finance, and enterprise transformation. Proven track record of spearheading high-impact initiatives and leading cross-functional teams.',
    experience: [
      {
        id: 'sample-exp-1',
        role: 'Managing Director, Strategic Operations',
        company: 'Meridian Capital Partners',
        location: 'New York, NY',
        startDate: '2018',
        endDate: 'Present',
        current: true,
        bullets: [
          'Spearheaded operational turnaround and strategic transformation for $4.2B private equity portfolio, increasing EBITDA by 24%.',
          'Directed cross-functional post-acquisition integration teams of 45+ professionals, reducing operating expenses by $35M.',
        ],
      },
      {
        id: 'sample-exp-2',
        role: 'Vice President, Corporate Strategy',
        company: 'Northstar Advisory Group',
        location: 'New York, NY',
        startDate: '2013',
        endDate: '2018',
        current: false,
        bullets: [
          'Led enterprise growth advisory and market expansion initiatives for Fortune 500 clients across financial services and technology.',
          'Managed a team of 12 senior consultants, delivering 30+ strategic engagements generating over $15M in revenue.',
        ],
      },
    ],
    projects: [],
    education: [
      {
        id: 'sample-edu-1',
        degree: 'Master of Business Administration (MBA)',
        field: '',
        institution: 'University of Pennsylvania',
        startDate: '',
        endDate: '2009',
        gpa: 'The Wharton School',
      },
      {
        id: 'sample-edu-2',
        degree: 'Bachelor of Science in Economics',
        field: '',
        institution: 'Columbia University',
        startDate: '',
        endDate: '2006',
        gpa: 'Magna Cum Laude',
      },
    ],
    skills: [
      'Corporate Strategy',
      'Mergers & Acquisitions',
      'Operational Transformation',
      'Portfolio Value Creation',
      'Financial Modeling',
      'Executive Leadership',
    ],
    languages: [],
    references: [],
    interests: [],
  },
  executive: {
    personalInfo: {
      fullName: 'Elena Vance',
      jobTitle: 'Senior Product Designer',
      email: 'elena.vance@design.com',
      phone: '+1 (555) 019-2834',
      location: 'San Francisco, CA',
      website: 'elenavance.design',
      linkedin: 'linkedin.com/in/elenavance',
      photoUrl: '',
    },
    summary:
      'Strategic Senior Product Designer with over 8 years of experience leading cross-functional teams to design high-impact digital products, scalable design systems, and intuitive user experiences.',
    experience: [
      {
        id: 'sample-exp-1',
        role: 'Principal Product Designer',
        company: 'Apex Technologies',
        location: 'San Francisco, CA',
        startDate: '2021',
        endDate: 'Present',
        current: true,
        bullets: [
          'Led end-to-end design for core enterprise SaaS platforms, driving a 35% increase in user retention.',
          'Developed and maintained the global design system, reducing design-to-engineering handoff time by 40%.',
        ],
      },
      {
        id: 'sample-exp-2',
        role: 'Senior Product Designer',
        company: 'Vertex Labs',
        location: 'San Francisco, CA',
        startDate: '2018',
        endDate: '2021',
        current: false,
        bullets: [
          'Spearheaded redesign of mobile consumer application, achieving 4.8 stars in App Store across 2M+ users.',
          'Conducted over 50 qualitative user research sessions, translating insights into actionable roadmaps.',
        ],
      },
    ],
    projects: [],
    education: [
      {
        id: 'sample-edu-1',
        degree: 'BFA in Industrial & Interaction Design',
        field: '',
        institution: 'Carnegie Mellon University',
        startDate: '2011',
        endDate: '2015',
        gpa: 'Honors Graduate',
      },
    ],
    skills: [
      'Design Systems',
      'Figma',
      'Prototyping',
      'User Research',
      'UI Architecture',
      'Interaction Design',
      'User Testing',
      'Design Thinking',
    ],
    languages: [],
    references: [],
    interests: [],
  },
  modern: {
    personalInfo: {
      fullName: 'Maya Chen',
      jobTitle: 'Senior Software Engineer',
      email: 'maya.chen@devmail.io',
      phone: '',
      location: 'San Francisco, CA',
      website: 'github.com/mayachen',
      linkedin: 'linkedin.com/in/mayachen',
      photoUrl: '',
    },
    summary:
      'Senior Software Engineer specializing in high-throughput distributed systems, real-time web applications, and developer tooling.',
    experience: [
      {
        id: 'sample-exp-1',
        role: 'Senior Software Engineer',
        company: 'Stripe',
        location: 'San Francisco, CA',
        startDate: '2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Led architecture and scaling of high-throughput distributed payment routing pipelines processing $50M+ daily.',
          'Optimized transaction processing latency by 35% using Go, gRPC, and Redis cluster caching.',
        ],
      },
      {
        id: 'sample-exp-2',
        role: 'Software Engineer',
        company: 'Linear',
        location: 'San Francisco, CA',
        startDate: '2019',
        endDate: '2022',
        current: false,
        bullets: [
          'Built real-time collaborative synchronization engine handling concurrent WebSocket state updates.',
          'Reduced client-side initial page load time by 42% through aggressive caching and bundle optimization.',
        ],
      },
    ],
    projects: [
      {
        id: 'sample-proj-1',
        name: 'PulseQueue',
        role: 'Distributed Task Scheduler',
        url: '',
        startDate: '',
        endDate: '',
        bullets: [
          'High-throughput distributed job queue built in Go utilizing Raft consensus, scaling to 100k+ tasks/sec.',
        ],
      },
      {
        id: 'sample-proj-2',
        name: 'TraceLens',
        role: 'OpenTelemetry Latency Profiler',
        url: '',
        startDate: '',
        endDate: '',
        bullets: [
          'Open-source distributed tracing visualizer that parses OpenTelemetry spans into microservice flame graphs.',
        ],
      },
    ],
    education: [
      {
        id: 'sample-edu-1',
        degree: 'B.S. in Computer Science',
        field: '',
        institution: 'University of California, Berkeley',
        startDate: '',
        endDate: '2019',
        gpa: '',
      },
    ],
    skills: ['Go', 'Python', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Kubernetes', 'AWS'],
    languages: [],
    references: [],
    interests: [],
  },
  creative: {
    personalInfo: {
      fullName: 'Henry Madison',
      jobTitle: 'Graphic Designer',
      email: 'info@yourmail.com',
      phone: '+000 1234 5678',
      location: 'New York City – 000',
      website: '',
      linkedin: '',
      photoUrl: '',
    },
    summary:
      'Multidisciplinary graphic designer with a passion for brand identity, editorial typography, and clean visual storytelling across print and digital media.',
    experience: [
      {
        id: 'sample-exp-1',
        role: 'Senior Designer',
        company: 'Studio North',
        location: 'New York, NY',
        startDate: '2020',
        endDate: 'Present',
        current: true,
        bullets: [
          'Directed visual identity systems and digital campaigns for 20+ global consumer brands.',
        ],
      },
      {
        id: 'sample-exp-2',
        role: 'Brand Designer',
        company: 'Atelier Creative',
        location: 'New York, NY',
        startDate: '2017',
        endDate: '2020',
        current: false,
        bullets: [
          'Designed packaging, print collateral, and web layouts in close collaboration with creative directors.',
        ],
      },
    ],
    projects: [],
    education: [
      {
        id: 'sample-edu-1',
        institution: 'Asion University',
        degree: 'Bachelors in Design',
        field: '',
        startDate: '2013',
        endDate: '2017',
        gpa: '',
      },
    ],
    skills: ['Premiere Pro', 'Photoshop', 'After Effects', 'Illustrator'],
    languages: [
      { id: 'sample-lang-1', name: 'English', level: 90 },
      { id: 'sample-lang-2', name: 'Spanish', level: 70 },
    ],
    references: [],
    interests: [],
  },
  amber: {
    personalInfo: {
      fullName: 'Muhammad Musthak',
      jobTitle: 'Product & Brand Designer',
      email: 'hello@musthak.design',
      phone: '+1 555 234 5678',
      location: 'New York, United States',
      website: 'musthak.design',
      linkedin: '',
      photoUrl: '',
    },
    summary: '',
    experience: [
      {
        id: 'sample-exp-1',
        role: 'Lead Brand Designer',
        company: 'Crest Studio',
        location: 'New York',
        startDate: '2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Created engaging visual content, branding materials, and high-converting marketing assets for SaaS clients.',
        ],
      },
      {
        id: 'sample-exp-2',
        role: 'Digital Marketer',
        company: 'BrightWave Media',
        location: 'New York',
        startDate: '2020',
        endDate: '2022',
        current: false,
        bullets: [
          'Managed digital campaigns and social media creative direction, growing audience engagement by 48%.',
        ],
      },
    ],
    projects: [],
    education: [
      {
        id: 'sample-edu-1',
        degree: 'Visual Story Teller',
        field: '',
        institution: 'Toledo Institute of Excellence',
        startDate: '2018',
        endDate: '2020',
        gpa: '',
      },
    ],
    skills: ['Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Figma', 'Branding'],
    languages: [],
    references: [
      {
        id: 'sample-ref-1',
        name: 'Sarah Jenkins',
        role: 'Creative Director',
        company: 'Crest Studio',
      },
    ],
    interests: ['Photography', 'Typography', 'Travel', 'Minimalism'],
  },
};

export function mergeWithTemplatePreview(data: ResumeData): ResumeData {
  const sample = SAMPLE_BY_TEMPLATE[data.template] ?? SAMPLE_BY_TEMPLATE.modern;

  const hasExp = data.experience.some(
    (e) => e.role.trim() || e.company.trim() || e.bullets.some((b) => b.trim())
  );
  const hasProj = data.projects.some(
    (p) => p.name.trim() || p.role.trim() || p.bullets.some((b) => b.trim())
  );
  const hasEdu = data.education.some(
    (e) => e.institution.trim() || e.degree.trim() || e.field.trim()
  );
  const hasSkills = data.skills.some((s) => s.trim().length > 0);
  const hasLangs = (data.languages ?? []).some((l) => l.name.trim().length > 0);
  const hasRefs = (data.references ?? []).some((r) => r.name.trim().length > 0);
  const hasInterests = (data.interests ?? []).some((i) => i.trim().length > 0);

  return {
    ...data,
    personalInfo: {
      fullName: data.personalInfo.fullName.trim() || sample.personalInfo.fullName,
      jobTitle: data.personalInfo.jobTitle.trim() || sample.personalInfo.jobTitle,
      email: data.personalInfo.email.trim() || sample.personalInfo.email,
      phone: data.personalInfo.phone.trim() || sample.personalInfo.phone,
      location: data.personalInfo.location.trim() || sample.personalInfo.location,
      website: data.personalInfo.website.trim() || sample.personalInfo.website,
      linkedin: data.personalInfo.linkedin.trim() || sample.personalInfo.linkedin,
      photoUrl: data.personalInfo.photoUrl?.trim() || sample.personalInfo.photoUrl,
    },
    summary: data.summary.trim() || sample.summary,
    experience: hasExp ? data.experience : sample.experience,
    projects: hasProj ? data.projects : sample.projects,
    education: hasEdu ? data.education : sample.education,
    skills: hasSkills ? data.skills : sample.skills,
    languages: hasLangs ? data.languages : sample.languages,
    references: hasRefs ? data.references : sample.references,
    interests: hasInterests ? data.interests : sample.interests,
  };
}

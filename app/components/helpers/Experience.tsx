export interface Experience {
  id: string;
  company: string;
  role: string;
  /** Display range, e.g. "Feb 2026 – Present" */
  duration: string;
  startDate: string;
  endDate: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Freelance';
  summary: string;
  highlights: string[];
  technologies: string[];
}

// Sources: public/backend_dev.pdf (Mar 2026); title at The Souled Store confirmed by Pranav (Dec 2026).
export const experiences: Experience[] = [
  {
    id: 'the-souled-store-2026',
    company: 'The Souled Store',
    role: 'Associate Data Engineer',
    duration: 'Feb 2026 – Present',
    startDate: '2026-02-01',
    endDate: 'Present',
    location: 'Remote',
    type: 'Full-time',
    summary:
      'Joined the engineering team in February 2026 on the backend side, working across order, delivery and user data.',
    highlights: [
      'Built a test orchestration system that maps changed files to the suites that cover them and triggers only those runs on LambdaTest, cutting redundant CI runs',
      'Building an internal admin panel that brings delivery systems, order management and user data into one operations dashboard',
      'Wrote the technical documentation for every major engineering repository, so new hires onboard from docs instead of tribal knowledge',
    ],
    technologies: ['Python', 'Node.js', 'SQL', 'LambdaTest', 'CI'],
  },
  {
    id: 'unusual-consultants-2025',
    company: 'Unusual Consultants',
    role: 'Full-stack Developer Intern',
    duration: 'Dec 2025 – Jan 2026',
    startDate: '2025-12-01',
    endDate: '2026-01-31',
    location: 'Remote',
    type: 'Internship',
    summary: 'Early engineer on a platform that connects mentors with mentees, built from scratch.',
    highlights: [
      'Built the frontend in Next.js and the API in FastAPI',
      'Designed and managed the PostgreSQL schema',
      'Deployed and ran the infrastructure on Google Cloud',
    ],
    technologies: ['Next.js', 'FastAPI', 'PostgreSQL', 'GCP', 'TypeScript', 'Python'],
  },
  {
    id: 'gradguide-2025',
    company: 'GradGuide',
    role: 'LLM Developer Intern, Backend',
    duration: 'May 2025 – Aug 2025',
    startDate: '2025-05-01',
    endDate: '2025-08-31',
    location: 'Remote',
    type: 'Internship',
    summary: 'Backend and LLM work for a student guidance product.',
    highlights: [
      'Built a RAG chatbot API in FastAPI that answers over large document collections',
      'Built a recommendation engine that tailors output to structured user profiles',
      'Deployed end to end on GCP and built backend services for the internal CRM',
    ],
    technologies: ['Python', 'FastAPI', 'RAG', 'GCP', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
];

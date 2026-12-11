export interface Project {
  title: string;
  /** One line, shown under the title */
  tagline: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  year: string;
}

// Ordered by what best shows the work. Live links checked Dec 2026; dead ones removed.
export const projects: Project[] = [
  {
    title: 'DeepDoc',
    tagline: 'Docs that keep pace with your codebase',
    description:
      'A CLI on PyPI that reads a repository and writes a docs site, with a chatbot that cites real file paths and line ranges. `deepdoc update` diffs against the last synced commit and regenerates only the pages a change touches. Works with Anthropic, OpenAI, Azure or a local Ollama model.',
    image: '/projects/deepdoc.webp',
    techStack: ['Python', 'LiteLLM', 'Next.js', 'PyPI'],
    githubUrl: 'https://github.com/Pranav322/deepdoc',
    liveUrl: 'https://deepdoc.tech',
    liveLabel: 'deepdoc.tech',
    year: '2026',
  },
  {
    title: 'Contextly',
    tagline: 'A grounded chatbot on any website',
    description:
      'Multi-tenant RAG platform: point it at your docs, drop in one script tag, and a chatbot that answers from them goes live. Hybrid vector and keyword search over pgvector, ingestion on Dramatiq workers, strict tenant isolation, hashed API keys and rate limits.',
    image: '/projects/contextly.webp',
    techStack: ['FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Next.js', 'Docker'],
    githubUrl: 'https://github.com/Pranav322/Assistant',
    liveUrl: 'https://contextly.live',
    liveLabel: 'contextly.live',
    year: '2026',
  },
  {
    title: 'YouTube Notes',
    tagline: 'Technical videos into Markdown notes',
    description:
      'Turns a YouTube video into structured Markdown notes, keeping code blocks and formulas intact through map-reduce summarisation.',
    image: '/projects/youtube-notes.webp',
    techStack: ['FastAPI', 'Next.js', 'Azure OpenAI', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/Pranav322/youtube-notes',
    liveUrl: 'https://youtube-notes-smoky.vercel.app',
    liveLabel: 'Live',
    year: '2025',
  },
  {
    title: 'TheApix',
    tagline: 'Rent-on-demand streaming, on the Play Store',
    description:
      'Streaming backend with an FFmpeg pipeline that turns uploads into adaptive HLS, Razorpay payments for 48-hour rentals, and JWT refresh-token rotation for playback access.',
    image: '/projects/TheApix.webp',
    techStack: ['Node.js', 'MongoDB', 'FFmpeg', 'Razorpay', 'Flutter'],
    githubUrl: 'https://github.com/Pranav322/TheApix-backend',
    liveUrl:
      'https://play.google.com/store/apps/details?id=com.nomo.thea_pix_application&pcampaignid=web_share',
    liveLabel: 'Play Store',
    year: '2024',
  },
  {
    title: 'TeamFinder',
    tagline: 'Find people to build with',
    description: 'Matches students and developers to projects by skill. Won BFCET 1.0.',
    image: '/projects/TeamzFinder.webp',
    techStack: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Auth0'],
    githubUrl: 'https://github.com/Pranav322/TeamFinder',
    year: '2024',
  },
  {
    title: 'ElecTrade',
    tagline: 'Peer-to-peer electricity trading',
    description:
      'Smart-meter energy trading prototype with blockchain-backed transactions. Smart India Hackathon finalist.',
    image: '/projects/ElecTrade.webp',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Web3'],
    githubUrl: 'https://github.com/Pranav322/ElecTrade',
    year: '2023',
  },
  {
    title: 'Redact',
    tagline: 'Hide sensitive details in photos',
    description:
      'Cross-platform mobile app for blurring and masking private information in images.',
    image: '/projects/redact.webp',
    techStack: ['Flutter', 'Dart', 'Firebase'],
    githubUrl: 'https://github.com/Pranav322/redact',
    year: '2024',
  },
  {
    title: 'This portfolio',
    tagline: 'A desktop and a terminal in the browser',
    description:
      'Draggable windows, a working terminal, live Spotify stats and a résumé assistant on Azure AI Foundry.',
    image: '/projects/portfolio.webp',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/Pranav322/portfolio-v3',
    year: '2026',
  },
];

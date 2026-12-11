// Single source for who Pranav is. Used by About, the terminal and anything else that needs it.
// Sources: public/backend_dev.pdf (Mar 2026) and Pranav's own updates (Dec 2026).

export const profile = {
  name: 'Pranav Kumar',
  role: 'Associate Data Engineer',
  company: 'The Souled Store',
  location: 'Chandigarh, India',
  email: 'pranavdotdev@gmail.com',
  github: 'https://github.com/Pranav322',
  linkedin: 'https://www.linkedin.com/in/pranawww',
  bio: [
    'I build the backend side of things: APIs, retrieval systems, queues, and the data plumbing that keeps them honest. Most days that means Python and Node on top of Postgres, Redis and Docker.',
    'Outside work I ship tools I wish existed. DeepDoc writes and maintains docs for any codebase, and Contextly puts a grounded chatbot on any website. The rest of this desktop is books I keep rereading and whatever is on my Spotify.',
  ],
  education: {
    school: 'Chandigarh University',
    degree: 'B.E. in Computer Science',
    period: '2022 – 2026',
  },
  recognition: [
    {
      title: 'Smart India Hackathon finalist',
      detail: 'Built the backend for ElecTrade, a smart-meter energy trading prototype',
    },
    {
      title: 'BFCET 1.0 winner',
      detail: 'Built the backend for TeamFinder, a student project matching app',
    },
  ],
};

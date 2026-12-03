/**
 * Site-wide content. Edit this file (and Markdown under src/content/)
 * for most bio, contact, research, and project updates.
 *
 * Do not treat placeholder strings as confirmed facts until Rodrigo says so.
 */

/** Preferred surname spelling — default ASCII; set to 'Ayllón' if he chooses the accent. */
export const surname = 'Ayllon';

export const site = {
  name: `Rodrigo Vega ${surname}`,
  shortName: `Rodrigo Vega ${surname}`,
  tagline:
    'Mathematics · computation · language — building careful tools and clear ideas.',
  // Confirmed only: GitHub handle. Email / LinkedIn / affiliation await Rodrigo.
  email: null as string | null,
  emailNote: 'PLACEHOLDER — public email not confirmed yet',
  github: 'https://github.com/reva5',
  githubHandle: 'reva5',
  linkedin: null as string | null,
  linkedinNote: 'PLACEHOLDER — LinkedIn URL needed',
  location: null as string | null,
  locationNote: 'PLACEHOLDER — affiliation / role not confirmed',
  siteUrl: 'https://reva5.github.io',
};

export const nav = [
  { href: '/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
  { href: '/writings/', label: 'Writings' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const research = [
  {
    title: 'Placeholder research theme',
    blurb:
      '[PLACEHOLDER] Short description of a research interest or ongoing project. Replace with Rodrigo’s real themes, papers, or notes.',
    status: 'placeholder',
    links: [] as { label: string; href: string }[],
  },
  {
    title: 'Placeholder research theme (2)',
    blurb:
      '[PLACEHOLDER] Another research entry scaffold. Edit title and blurb, or remove.',
    status: 'placeholder',
    links: [] as { label: string; href: string }[],
  },
];

export const projects = [
  {
    title: 'Simikuna',
    blurb:
      'Wordle spinoff in Quechua, focused on an educational experience — dictionary entries, customizable word length, and Andean-inspired design goals.',
    href: 'https://reva5.github.io/simikuna/',
    repo: 'https://github.com/reva5/simikuna',
    tags: ['education', 'Quechua', 'TypeScript'],
  },
  {
    title: 'Additional project',
    blurb:
      '[PLACEHOLDER] Add another project — title, blurb, and links when ready.',
    href: null as string | null,
    repo: null as string | null,
    tags: ['placeholder'],
  },
];

export const cv = {
  pdfHref: null as string | null,
  pdfNote: 'PLACEHOLDER — drop a CV PDF in public/cv.pdf and link it here',
  sections: [
    {
      heading: 'Education',
      items: [
        {
          role: '[PLACEHOLDER role / degree]',
          org: '[PLACEHOLDER institution]',
          when: '[PLACEHOLDER years]',
          detail: '[PLACEHOLDER] Concentration or notes.',
        },
      ],
    },
    {
      heading: 'Experience',
      items: [
        {
          role: '[PLACEHOLDER role]',
          org: '[PLACEHOLDER organization]',
          when: '[PLACEHOLDER]',
          detail: 'Replace with research, teaching, or industry experience.',
        },
      ],
    },
    {
      heading: 'Skills',
      items: [
        {
          role: 'Technical',
          org: '',
          when: '',
          detail:
            '[PLACEHOLDER] Languages, frameworks, mathematical areas — edit freely.',
        },
      ],
    },
  ],
};

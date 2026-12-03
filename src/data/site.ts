/**
 * Site-wide content. Edit this file (and Markdown under src/content/)
 * for most bio, contact, research, and project updates.
 */

/** Surname spelling confirmed: Ayllon (no accent). */
export const surname = 'Ayllon';

export const site = {
  name: `Rodrigo Vega ${surname}`,
  shortName: `Rodrigo Vega ${surname}`,
  tagline:
    'Mathematics · computation · language — building careful tools and clear ideas.',
  /** Institutional — primary mailto when a single address is needed. */
  email: 'rodrigo.e.vega.ayllon.27@dartmouth.edu',
  emailPersonal: 'rodrigovayllon@hotmail.com',
  github: 'https://github.com/reva5',
  githubHandle: 'reva5',
  linkedin: 'https://www.linkedin.com/in/rodrigo-vega-ayllon/',
  location: 'Dartmouth College',
  locationLine: 'Studying at Dartmouth College.',
  siteUrl: 'https://reva5.github.io',
  /**
   * Home hero portrait (off for now). Flip `showPortrait` to true when ready.
   * Replace public/images/portrait.svg with your photo (e.g. portrait.jpg)
   * and update `portrait` to match.
   */
  showPortrait: false,
  portrait: '/images/portrait.svg',
  portraitAlt: 'Portrait of Rodrigo Vega Ayllon',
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
          role: 'Undergraduate student',
          org: 'Dartmouth College',
          when: '[PLACEHOLDER years]',
          detail: '[PLACEHOLDER] Degree / concentration.',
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

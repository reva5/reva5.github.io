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
  /** Home hero portrait shown on the Home page (`/`). */
  showPortrait: true,
  portrait: '/images/portrait.jpg',
  portraitAlt: 'Portrait of Rodrigo Vega Ayllon',
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
  { href: '/writings/', label: 'Writings' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type ResearchItem = {
  title: string;
  meta?: string;
  blurb: string;
  links?: { label: string; href: string }[];
};

export const research: ResearchItem[] = [
  {
    title: 'Geometry of Embedding Spaces in Transformer Attention',
    meta: 'Senior Honors Thesis · Fall 2026 – Present',
    blurb:
      'Advised by Prof. M. J. Latifi (Department of Mathematics, Dartmouth College). Investigating how the geometry of the embedding space (Euclidean, spherical, and hyperbolic) affects the dimension required to realize attention patterns in transformers, building on Latifi’s geometric model and extending it to weighted patterns and multiple layers.',
  },
];

export type ProjectItem = {
  title: string;
  blurb: string;
  stack: string;
  when?: string;
  href?: string;
  repo?: string;
};

export const projects: ProjectItem[] = [
  {
    title: 'Two-Phase Simplex Solver',
    stack: 'Python',
    when: 'Dec 2024 – Jan 2025',
    blurb:
      'A command-line linear programming solver implementing the two-phase simplex method in exact arithmetic, with Bland’s rule for degenerate pivots and infeasibility detection. Validated against SciPy on adversarial benchmarks including Beale cycling and Klee–Minty cubes.',
    repo: 'https://github.com/reva5/simplex',
  },
  {
    title: 'TinySearchEngine',
    stack: 'C',
    when: 'Oct – Nov 2024',
    blurb:
      'A search engine written from scratch in C comprising a web crawler, inverted-index indexer, and Boolean query processor achieving sub-millisecond queries over a 2,000-document corpus.',
    repo: 'https://github.com/reva5/tse',
  },
  {
    title: 'Simikuna',
    stack: 'TypeScript',
    blurb:
      'A Quechua Wordle spinoff designed as an educational tool, featuring integrated dictionary entries, customizable word lengths, and an Andean-inspired interface.',
    href: 'https://reva5.github.io/simikuna/',
    repo: 'https://github.com/reva5/simikuna',
  },
];

export type CvItem = {
  role: string;
  org?: string;
  when?: string;
  detail?: string;
  bullets?: string[];
};

export type CvSection = {
  heading: string;
  items: CvItem[];
};

export const cv = {
  pdfHref: '/cv.pdf' as string | null,
  sections: [
    {
      heading: 'Education',
      items: [
        {
          role: 'B.A., Mathematics; Minor in Computer Science',
          org: 'Dartmouth College · Hanover, NH',
          when: 'Expected June 2027',
          bullets: ['GPA: 3.98/4.00'],
        },
      ],
    },
    {
      heading: 'Research Experience',
      items: [
        {
          role: 'Senior Honors Thesis (Advisor: Prof. M. J. Latifi)',
          org: 'Department of Mathematics, Dartmouth College · Hanover, NH',
          when: 'Fall 2026 – Present',
          bullets: [
            'Studying how the geometry of the embedding space (Euclidean, spherical, hyperbolic) affects the dimension needed to realize attention patterns in transformers, building on Latifi’s geometric model, and extending the model to weighted patterns and multiple layers.',
          ],
        },
        {
          role:
            'Undergraduate Summer School; research theme: Knotted Surfaces in Four-Manifolds',
          org: 'IAS/Park City Mathematics Institute (PCMI) · Park City, UT',
          when: 'Jun – Jul 2026',
          bullets: [
            'Designed and ran a computational pipeline testing whether persistent homology of knot data detects concordance: KnotInfo data through 13 crossings and tightened twelve-crossing embeddings, Vietoris–Rips filtrations and persistent homology (GUDHI), Ball Mapper, and statistical tests of association with σ, s, τ, g₄.',
            'Established a negative result: after controlling for space writhe, ropelength, and crossing number, no persistent homology feature retained association with concordance invariants; validated by reproducing the Klotz–Anderson writhe–s correlation (r ≈ 0.96).',
            'Completed the accompanying graduate lecture series on knotted surfaces in four-manifolds (Mark Hughes, BYU).',
          ],
        },
        {
          role: 'Research Assistant / Data Engineer',
          org: 'Polarization Research Lab, Dartmouth College · Hanover, NH',
          when: 'Jun 2024 – Feb 2025',
          bullets: [
            'Built a Python/AWS pipeline classifying the rhetoric of 1,000+ political advertisements using large language models.',
            'Developed a queryable archive of U.S. legislators’ newsletters (Django) and a Chrome extension identifying state-level officials.',
          ],
        },
      ],
    },
    {
      heading: 'Talks',
      items: [
        {
          role: '“Knots and Datasets,” IAS/PCMI Undergraduate Summer School',
          when: 'July 2026',
        },
        {
          role: '“Introduction to Mathematical Proofs,” Dartmouth Mathematical Society',
          when: 'Winter 2025',
        },
      ],
    },
    {
      heading: 'Awards and Honors',
      items: [
        {
          role: 'Rufus Choate Scholar, Dartmouth College',
          when: '2025–2026',
          detail: 'Second Honor Group (2023–2024, 2024–2025).',
        },
        {
          role: 'Citations for Meritorious Performance',
          detail:
            'Math 22 Linear Algebra (Fall 2024); Math 54 Topology I (Fall 2025); Math 71 Algebra (Fall 2025); Math 81/111 Abstract Algebra (Winter 2026); Math 73/103 Metric Spaces & Measure Theory (Fall 2026).',
        },
        {
          role: 'Selected participant, KAUST Applied Mathematics School',
          when: 'November 2026',
          detail: 'Program cancelled.',
        },
      ],
    },
    {
      heading: 'Coursework',
      items: [
        {
          role: 'Mathematics',
          detail:
            'Linear & Multilinear Algebra (graduate, Math 101), Abstract Algebra (field and Galois theory; cross-listed with graduate Math 111), Algebra (Honors), Algebraic Topology (cross-listed with graduate Math 114), Metric Spaces & Measure Theory (cross-listed with graduate Math 103), Topology I, Real Analysis (Honors), Complex Analysis, Linear Algebra, Partial Differential Equations, Differential Equations, Probability (Math 87 reading course).',
        },
        {
          role: 'Computer Science',
          detail:
            'Algorithms, Machine Learning & Statistical Analysis, Deep Learning Robustness, Discrete Mathematics, Software Design & Implementation.',
        },
        {
          role: 'Planned (Winter 2027)',
          detail:
            'Differential Topology (graduate, Math 104), Topics in Combinatorics (graduate, Math 108; algebraic complexes), Geometry (graduate, Math 112; Riemannian geometry), Current Problems in Number Theory (graduate, Math 125; modular forms), Logic (Honors).',
        },
        {
          role: 'Independent study',
          detail:
            'Measure-theoretic probability (Williams, Probability with Martingales).',
        },
      ],
    },
    {
      heading: 'Computational Projects',
      items: [
        {
          role: 'Two-Phase Simplex Solver',
          org: 'Python',
          when: 'Dec 2024 – Jan 2025',
          bullets: [
            'Implemented the two-phase simplex method in exact arithmetic, with Bland’s rule for degenerate pivots and infeasibility detection; validated against SciPy on adversarial cases (Beale cycling, Klee–Minty cubes).',
          ],
        },
        {
          role: 'TinySearchEngine',
          org: 'C',
          when: 'Oct – Nov 2024',
          bullets: [
            'Built a crawler, inverted-index indexer, and Boolean query engine with sub-millisecond queries on a 2,000-document corpus.',
          ],
        },
      ],
    },
    {
      heading: 'Leadership and Service',
      items: [
        {
          role: 'President',
          org: 'Dartmouth Mathematical Society · Hanover, NH',
          when: 'Oct 2026 – Present',
          bullets: [
            'As president, lead a 150+ member society; authored and passed constitutional amendments formally defining membership and officer responsibilities.',
          ],
        },
        {
          role: 'Officer',
          org: 'Dartmouth Mathematical Society · Hanover, NH',
          when: 'Sep 2024 – Oct 2026',
          bullets: [
            'Created Math Talks for Undergraduates, a recurring series of accessible talks by faculty and graduate students (about 20 attendees on average).',
            'Hosted calculus competitions, ran Putnam exam preparation sessions, and gave introductory lectures on mathematical proofs.',
          ],
        },
        {
          role: 'Software Development Team Member',
          org: 'HawkHousing, Lehigh University',
          when: 'Jun 2024 – Apr 2025',
          bullets: [
            'Built a Ruby on Rails app matching 2,000+ students with off-campus housing.',
          ],
        },
      ],
    },
    {
      heading: 'Skills',
      items: [
        {
          role: 'Programming',
          detail:
            'Python (NumPy, SciPy, pandas, PyTorch, GUDHI), C, Java, SQL, LaTeX.',
        },
        {
          role: 'Languages',
          detail: 'English and Spanish (fluent), French, Quechua.',
        },
      ],
    },
  ] satisfies CvSection[],
};

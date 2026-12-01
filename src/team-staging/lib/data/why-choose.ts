// Copied from abhishekps-web/vajiram-ravi (team/staging): lib/data/why-choose.js, its words replaced with the course detail page's
// (/courses/upsc-gs-course, 30 Nov 2026); kept by scripts/copy-team-parts.py --staging (STAGING_KEEP). The shape is his.
// @ts-nocheck
// Why Vajiram & Ravi: the legacy block, its photo and the six reasons (WhyChoose.jsx). Here: why this programme works, the
// institute's building (his photo) and the six reasons.

export const LEGACY = {
  label: 'Why Vajiram & Ravi',
  title: 'Why this programme works',
  body: [
    'Most aspirants who fall short do so for a few recurring reasons: a syllabus never fully understood, Mains left until after Prelims, knowledge that never becomes an answer, and revision that never happens. The programme is built against each of them.',
    'It is taught by an institute that has prepared aspirants for this one examination since 1976, with topper ranks in the Civil Services Examination for 20 consecutive years.',
  ],
};

export const PHOTO = { src: '/assets/img/photos/institute-exterior.webp', alt: 'The Vajiram & Ravi institute building, its sign reading "Institute for IAS Exam"', w: 900, h: 1200 };

export const REASONS = [
  {
    "t": "The syllabus, understood properly",
    "d": "Many aspirants never fully understand the Prelims and Mains syllabus. The teaching takes you across both, in sequence, from basic to advanced.",
    "icon": "notes"
  },
  {
    "t": "Mains is not left until after Prelims",
    "d": "Preparing for Mains only after clearing Prelims makes for disjointed preparation. Here Mains support is built in from the start.",
    "icon": "board"
  },
  {
    "t": "Application, not just knowledge",
    "d": "Even strong students struggle to answer questions effectively. The tests and evaluation exist to fix exactly that.",
    "icon": "medal"
  },
  {
    "t": "Revision is designed in",
    "d": "Subjects covered in lectures are rarely revisited on one’s own. Revision classes and online recordings exist for that.",
    "icon": "mentor"
  },
  {
    "t": "One fee to the interview",
    "d": "The Mains Support and Interview Guidance programmes are included. Most foundation courses stop at Prelims.",
    "icon": "live"
  },
  {
    "t": "Twenty consecutive years of results",
    "d": "Our students have held topper ranks in the Civil Services Examination for 20 consecutive years, including 2025.",
    "icon": "place"
  }
];

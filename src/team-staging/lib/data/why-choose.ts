// Copied from abhishekps-web/vajiram-ravi (team/staging): lib/data/why-choose.js, its words replaced with the course detail page's
// (/courses/upsc-gs-course, 30 Nov 2026); kept by scripts/copy-team-parts.py --staging (STAGING_KEEP). The shape is his.
// @ts-nocheck
// Why Vajiram & Ravi: the legacy block, its photo and the six reasons (WhyChoose.jsx). Here: the course overview, the classroom
// photograph, and why the programme works.

export const LEGACY = {
  label: 'Course overview',
  title: "A reliable structure for Prelims, Mains and the interview.",
  body: [
    "With five decades of teaching experience, we understand what the Civil Services Examination actually asks of an aspirant. This programme provides a reliable structure of comprehensive knowledge and its application across all three stages. It takes you from basic to advanced level in sequence: it assumes no prior coaching, and it does not leave Mains until after Prelims is over.",
    'It is taught in sequence, basic to advanced: 300+ lectures over 900+ hours by experienced subject specialists, 2.5 hours a day, every day of the week. It works on applying knowledge, not only covering it, because even aspirants with strong educational backgrounds struggle to use what they know in an answer. And all three stages come for one fee: Prelims teaching and testing, a free six-month Mains Support Programme, and a free Interview Guidance Programme on qualifying Mains.',
  ],
};

export const PHOTO = { src: '/assets/img/programmes/flagship-lecture.webp', alt: 'A General Studies lecture in a Vajiram & Ravi classroom', w: 1000, h: 1506 };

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

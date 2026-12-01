// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): lib/data/navigation.js. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
// The header's links, the Study materials menu and the current-affairs headlines (navigation-bar.jsx).

export const BAR_LINKS = [
  { k: 'toppers', href: '#toppers', t: 'Toppers' },
  { k: 'batches', href: '/upcoming-batches', t: 'Upcoming batches' },
  { k: 'faq', href: '/faqs', t: 'FAQs' },
  { k: 'contact', href: '/contact', t: 'Contact us' },
];

export const DRAWER_LINKS = [
  ['/courses', 'All courses'],   // the course finder page (user 2026-11-23)
  ['#toppers', 'Toppers'],
  ['#resources', 'Study materials'],
  ['/upcoming-batches', 'Upcoming batches'],
  ['/faqs', 'FAQs'],
  ['/contact', 'Contact us'],
];

export const MORE_ORDER = ['contact', 'faq', 'batches', 'toppers'];

// each item: [title, description, cadence tag, own page]; without a page it opens the main site in a new tab
export const STUDY_MENU = [
  ['Current affairs', [['Daily current affairs', 'Prelims, Mains and Quest articles', 'Daily'],
    ['The Recitals', 'The monthly current affairs magazine', 'Monthly'],
    ['Editorial analysis', 'The day’s editorials, explained', 'Daily'],
    ['Daily quiz', 'Ten quick questions on the news', 'Daily']]],
  ['Practice', [['Previous year papers', 'Prelims and Mains, with answer keys'],
    ['Answer writing practice', 'A Mains question to write each day'],
    ['Model answers for Mains', 'Mains 2026, paper by paper'],
    ['Essay topics', 'Past and probable essay themes']]],
  ['Study material', [['Infographics', 'Topics made visual, free to download', null, '/infographics'],
    ['GS postal books', 'Printed General Studies material'],
    ['NCERT notes', 'The basics every paper builds on'],
    ['Government schemes', 'Schemes and missions, summed up'],
    ['Ethics case studies', 'GS Paper IV cases, with approaches']]],
  ['Exam guide', [['Syllabus & exam pattern', 'Each stage, and how it is marked'],
    ['UPSC Calendar 2027', 'Every date, the age limit, eligibility'],
    ['Optional subjects list', 'All optionals, and how to choose'],
    ['Interview guidance tips', 'Preparing for the Personality Test']]],
];

export const HEADLINES = [
  ['Mains', 'Supreme Court redefines the meaning of ‘industry’', 'current-affairs/upsc-mains-current-affairs/'],
  ['Mains', 'NITI Aayog flags gap between education and employment', 'current-affairs/upsc-mains-current-affairs/'],
  ['Prelims', 'Thiksey Monastery', 'current-affairs/upsc-prelims-current-affairs/'],
];

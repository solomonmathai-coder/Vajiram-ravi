// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): lib/data/faq.js, its words replaced with the course detail
// page's (/courses/upsc-gs-course, the client's reference page, 1 Dec 2026); kept by scripts/copy-team-parts.py --staging
// (STAGING_KEEP). The shape is his: the questions in topic groups (his FAQ page shows the topics as tabs).
// @ts-nocheck

export const FAQ_SECTION = {
  title: 'Frequently asked questions',
  intro: 'Still unsure? A counsellor can help, with no pressure to enrol.',
  cta: 'Talk to a counsellor',
  all: 'See all FAQs',
};

export const FAQ_PAGE = {
  tabsLabel: 'Topics',
  allTab: 'All',
};

export const FAQ_GROUPS = [
  { id: "course", tab: "The course", t: "The course", sub: "The batch, the timings and what it covers.", items: [
    { home: 1, q: "When does the UPSC GS Course 2027 batch start?", a: "The classroom batch commences 24 September 2026 and runs for 11 months. The free six-month Mains Support Programme continues beyond that, and the Interview Guidance Programme follows for students who qualify Mains, all in the same fee." },
    { home: 2, q: "What are the class timings?", a: "Classes run 11:00 AM to 1:30 PM, every day of the week, at 2.5 hours a session. The slot leaves the rest of the day for the self-study the programme assumes you will do alongside it." },
    { home: 3, q: "Does this cover both Prelims and Mains?", a: "Yes. It is a Prelims cum Mains programme: the GS syllabus is taught for both stages from day one, 30 Prelims tests run through the year, and the free Mains Support Programme carries you through Mains with sectional and full-length tests, evaluation and explanation videos." },
    { home: 4, q: "Is this suitable if I am starting from scratch?", a: "Yes. The teaching takes a student from basic to advanced level and assumes no prior coaching." },
    { home: 5, q: "Can I take this course online instead?", a: "Yes. The same programme runs as a LIVE-Online batch at ₹1,60,000, with the same faculty, the same Yellow Books and the same Mains Support Programme." },
    { home: 6, q: "Are the classes recorded?", a: "Yes. Every class lecture can also be watched online, and revision classes are included, so a missed class is never lost." },
  ] },
  { id: "material", tab: "Material & tests", t: "Material & tests", sub: "The Yellow Books, current affairs and the tests.", items: [
    { q: "What study material is included?", a: "Around 18 Yellow Books, plus The Recitals, the monthly current affairs magazine. Both are in the fee; there is no separate material to buy." },
    { q: "How many tests do I get?", a: "30 Prelims tests on General Studies and current affairs. The Mains Support Programme adds 12 sectional tests and 4 full-length tests, with evaluation, feedback and explanation videos. Qualifying Prelims unlocks 4 more full-length Main Exam tests." },
    { q: "Is current affairs covered separately?", a: "It runs inside the programme: taught through the course, delivered monthly in The Recitals, and continued as online classes until Main Exam 2027." },
  ] },
  { id: "fee", tab: "Fee & admission", t: "Fee & admission", sub: "The fee, CSAT and how to enrol.", items: [
    { q: "What is the UPSC GS Course 2027 fee?", a: "₹1,80,000 inclusive of GST for General Studies only, and ₹1,95,000 inclusive of GST with CSAT. Both cover every component on this page, including the Mains Support and Interview Guidance programmes." },
    { q: "Is CSAT included?", a: "Only in the GS + CSAT plan. CSAT is a qualifying paper, but it ends more Prelims attempts than most aspirants expect; if your background is not quantitative, take the plan that includes it." },
    { q: "What documents do I need to enrol?", a: "Complete the online admission form and upload a passport-size photograph, a government ID proof and your PAN card. The fee is paid online through the same portal." },
  ] },
];

export const faqSlug = q => q.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export const FAQ_ALL = FAQ_GROUPS.flatMap(g => g.items.map(it => ({ ...it, topic: g.id })));

export const FAQS = FAQ_ALL.filter(i => i.home).sort((a, b) => a.home - b.home);

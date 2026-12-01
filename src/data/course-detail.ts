// The course detail page (/courses/upsc-gs-course): its words, figures and pictures, top to bottom. The copy is the client's
// reference page for the UPSC GS Course 2027 (claude.ai artifact SqALrcEb4oUzYnd17zuFqw, 30 Nov 2026); the sections and their
// order follow our Figma version (Vajiram & Ravi Website, "Course Detail – Desktop", 38:25697). Its components only import
// from here, so editing the page's content means editing this file.

export const COURSE = {
  name: "UPSC GS Course 2027",
  short: "GS Prelims cum Mains 2027",
  family: "General Studies",
  color: "#C64613", // the General Studies ticket colour (team lib/data/batches.js)
  lede:
    "The complete General Studies Prelims cum Mains classroom programme. 300+ lectures across 11 months, 18 Yellow Books, 30 Prelims tests, and a free Mains Support Programme that carries you past Prelims to the interview.",
  rating: { score: 4.5, count: 23 },
  starts: { day: "24", month: "Sep", year: "2026", full: "24 September 2026" },
  target: "CSE 2027",
  facts: [
    ["Duration", "11 months"],
    ["Class time", "11:00 AM to 1:30 PM"],
    ["Mode", "Classroom, New Delhi"],
  ] as [string, string][],
  plans: [
    { id: "gs", label: "GS only", fee: "₹1,80,000" },
    { id: "csat", label: "GS + CSAT", fee: "₹1,95,000" },
  ],
  feeNote: "incl. GST",
  // the batches to choose from, as the client's reference page gives them (user, 1 Dec 2026: "use the existing one in the claude
  // link given by the client"); the fee card switches between them, and the head's facts follow
  batches: [
    { id: "classroom", label: "Classroom", where: "New Delhi", starts: "24 September 2026", short: "24 Sep 2026", time: "11:00 AM to 1:30 PM", mode: "Classroom, New Delhi", plans: true, href: "https://admissions.vajiramias.com" },
    { id: "online", label: "LIVE-Online", where: "From home", starts: "25 August 2026", short: "25 Aug 2026", time: "11:00 AM or 2:30 PM", mode: "LIVE-Online", plans: false, fee: "₹1,60,000", href: "https://vajiramandravi.com/courses/upsc-gs-online-course/" },
  ],
  online: { label: "LIVE-Online", fee: "₹1,60,000", href: "https://vajiramandravi.com/courses/upsc-gs-online-course/" },
  enrolHref: "https://admissions.vajiramias.com",
  // the fee card's list (the figures are the lede's and the schedule's)
  includes: [
    "300+ classroom lectures over 11 months",
    "18 Yellow Books, posted to you",
    "30 Prelims tests on GS and current affairs",
    "Six-month Mains Support Programme, free",
    "Interview Guidance on qualifying Mains, free",
    "Recordings and revision classes online",
  ],
  phone: { label: "080-6220-6330", href: "tel:08062206330" },
};

// the figures under the head
export const COURSE_STATS = [
  { fig: "300+", label: "Class lectures across the full GS syllabus", short: "Class lectures" },
  { fig: "900+", label: "Hours, taught by subject specialists", short: "Hours of teaching" },
  { fig: "18", label: "Yellow Books as focused study material", short: "Yellow Books" },
  { fig: "30", label: "Prelims tests on GS and current affairs", short: "Prelims tests" },
  { fig: "20", label: "Consecutive years of topper ranks", short: "Years of topper ranks" },
];

// the in-page index (the sticky bar under the header)
export const COURSE_NAV = [
  ["overview", "Overview"],
  ["included", "What’s included"],
  ["syllabus", "Syllabus"],
  ["schedule", "Schedule"],
  ["toppers", "Results"],
  ["admission", "Fee & admission"],
  ["faq", "FAQs"],
  ["contact", "Counsellor"],
] as [string, string][];

export const OVERVIEW = {
  label: "Course overview",
  title: "A reliable structure for Prelims, Mains and the interview",
  body:
    "With five decades of teaching experience, we understand what the Civil Services Examination actually asks of an aspirant. This programme provides a reliable structure of comprehensive knowledge and its application across all three stages. It takes you from basic to advanced level in sequence: it assumes no prior coaching, and it does not leave Mains until after Prelims is over.",
  photo: { src: "/assets/img/programmes/flagship-lecture.webp", alt: "A General Studies lecture in a Vajiram & Ravi classroom" },
  caption: "Inside the GS classroom",
  points: [
    {
      icon: "notes",
      title: "Taught in sequence, basic to advanced",
      text: "300+ lectures over 900+ hours, delivered by experienced subject specialists at 2.5 hours a day, every day of the week.",
    },
    {
      icon: "board",
      title: "Knowledge and its application",
      text: "Even aspirants with strong educational backgrounds struggle to use what they know in an answer. The programme works on application, not only coverage.",
    },
    {
      icon: "medal",
      title: "All three stages, one fee",
      text: "Prelims teaching and testing, a free six-month Mains Support Programme, and a free Interview Guidance Programme on qualifying Mains.",
    },
  ],
};

export const HOW = {
  label: "How it works",
  title: "How the programme helps you finish",
  intro:
    "Knowing the syllabus is not the hard part; staying on it for 11 months is. The programme is built around the four things that decide whether an aspirant finishes.",
  steps: [
    { word: "Desire", photo: { src: "/images/about-page/slide-felicitation.webp", width: 900, height: 900 }, text: "The classes help you recognise your desire to achieve that dream, and keep it in front of you on the days it slips." },
    { word: "Dedication", photo: { src: "/images/about-page/slide-lecture.webp", width: 1024, height: 461 }, text: "A fixed daily schedule, 11:00 AM to 1:30 PM, helps you start each day with intention instead of deciding each morning what to study." },
    { word: "Discipline", photo: { src: "/images/about-page/slide-library.webp", width: 1200, height: 805 }, text: "Regular assessment, 30 Prelims tests through the course, helps you keep to your commitments instead of drifting." },
    { word: "Determination", photo: { src: "/images/about/why/why-4-study-material.webp", width: 1100, height: 733 }, text: "Study material you can actually work from keeps you going across the full 11 months, not just the opening weeks." },
  ],
};

export const INCLUDED = {
  label: "What’s included",
  title: "Everything in the fee",
  intro:
    "One fee covers all of it. The Mains Support Programme and the Interview Guidance Programme are included, not sold to you later.",
  tabs: [
    {
      id: "teaching",
      label: "Classroom teaching",
      cards: [
        { fig: "300+", unit: "lectures", title: "Class lectures", text: "The full General Studies syllabus for Prelims and Mains, taught in sequence from basic to advanced level." },
        { fig: "900+", unit: "hours", title: "Hours of teaching", text: "Delivered by experienced subject specialists who know exactly what the UPSC CSE asks." },
        { fig: "2.5", unit: "hours a day", title: "Every day, all week", text: "Each class runs 11:00 AM to 1:30 PM, leaving the rest of the day for the self-study the course assumes." },
        { fig: "All", unit: "lectures online", title: "Revision classes and recordings", text: "Revision classes, and every lecture online, so a missed session or a topic needing a second pass is never lost." },
      ],
    },
    {
      id: "material",
      label: "Study material",
      cards: [
        { fig: "18", unit: "Yellow Books", title: "Focused study material", text: "Around 18 Yellow Books, written and revised in-house against the current syllabus. Posted to you, in the fee." },
        { fig: "12", unit: "issues", title: "The Recitals", text: "The monthly current affairs magazine, built for the exam rather than for general reading." },
      ],
    },
    {
      id: "tests",
      label: "Tests & Mains support",
      cards: [
        { fig: "30", unit: "tests", title: "Prelims Test Series", text: "30 Prelims tests on General Studies and current affairs, run alongside the teaching so a subject is tested while it is fresh." },
        {
          fig: "6",
          unit: "months, free",
          title: "Mains Support Programme",
          text: "Included at no extra cost:",
          list: ["Online current affairs classes until Mains 2027", "12 sectional tests (10 questions each)", "4 full-length tests (20 questions each)", "Evaluation, feedback and explanation videos"],
        },
        {
          fig: "2",
          unit: "stages, free",
          title: "What unlocks next",
          text: "Clear a stage and the next one opens, free:",
          list: ["Qualify Prelims: 4 more full-length Mains tests", "Qualify Mains: the Interview Guidance Programme"],
        },
      ],
    },
    {
      id: "access",
      label: "Access & mentoring",
      cards: [
        { fig: "1:1", unit: "doubts", title: "Mentoring sessions", text: "Mentoring through the course to clear doubts, so a misunderstanding is fixed the week it happens, not at revision time." },
        { fig: "Day 1", unit: "portal", title: "Student portal", text: "Recordings, tests, results and material in one place, from the day you enrol." },
      ],
    },
  ],
};

export const SYLLABUS = {
  label: "Syllabus",
  title: "What gets taught, subject by subject",
  intro: "The complete General Studies syllabus for Prelims and Mains, in teaching order.",
  glance: [
    ["Subjects", "08"],
    ["Modules", "78"],
    ["Lectures", "300+"],
    ["Class hours", "900+"],
    ["Prelims", "100%"],
    ["Mains GS I–IV", "100%"],
  ] as [string, string][],
  subjects: [
    { name: "Indian Polity & Governance", modules: ["Constitutional framework and evolution", "Preamble, Fundamental Rights, DPSP", "Union and State executive", "Parliament and State legislatures", "Judiciary and judicial review", "Federalism and Centre–State relations", "Local self-government", "Constitutional and statutory bodies", "Elections and representation", "Governance, transparency, accountability", "Rights issues and social justice", "Government schemes and welfare", "Pressure groups and civil society", "Polity PYQ workshop"] },
    { name: "History & Indian Art and Culture", modules: ["Indus Valley to the Vedic period", "Mahajanapadas, Mauryas, Guptas", "Early medieval and the Delhi Sultanate", "Mughal empire and administration", "Bhakti and Sufi movements", "Advent of the Europeans", "1857 and its aftermath", "Moderate and Extremist phases", "Gandhian mass movements", "Partition and independence", "Post-independence consolidation", "Art, architecture and sculpture", "Performing arts and literature"] },
    { name: "Geography: Physical, Indian & World", modules: ["Geomorphology and landforms", "Climatology and weather systems", "Oceanography", "Biogeography and soils", "Indian physiography and drainage", "Indian climate and the monsoon", "Agriculture and cropping patterns", "Mineral and energy resources", "Industrial location and regions", "Population and settlement", "World regional geography", "Map-based practice"] },
    { name: "Indian Economy", modules: ["National income and growth accounting", "Money, banking and the RBI", "Inflation and price stability", "Fiscal policy and budgeting", "Taxation and GST", "External sector and trade", "Agricultural economics", "Industry and infrastructure", "Poverty, employment and inequality", "Economic Survey and Budget analysis", "Economy PYQ workshop"] },
    { name: "Environment & Ecology", modules: ["Ecosystems and ecological concepts", "Biodiversity and conservation", "The protected area network", "Climate change and global negotiations", "Pollution and waste management", "Environmental legislation in India", "Sustainable development and the SDGs", "Current environment affairs"] },
    { name: "Science & Technology", modules: ["Physics and chemistry for the exam", "Biology and biotechnology", "Space technology and ISRO missions", "Defence technology", "Information technology and cyber security", "Emerging technologies and AI", "Science and technology in the news"] },
    { name: "International Relations", modules: ["India’s foreign policy: evolution and doctrine", "India and its neighbourhood", "India and the major powers", "Regional groupings and agreements", "International organisations and the UN system", "Current developments in IR"] },
    { name: "Ethics, Integrity & Aptitude (GS-IV)", modules: ["Ethics and human interface", "Attitude, aptitude and foundational values", "Emotional intelligence", "Thinkers and philosophers", "Public service values and probity", "Case study methodology", "Case study practice and evaluation"] },
  ],
};

export const SCHEDULE = {
  label: "Schedule",
  title: "How the 11 months are structured",
  intro:
    "From the first class through to the Personality Test. Each phase runs in order; the stages that unlock on qualifying are included in the same fee.",
  phases: [
    { fam: "gs", when: "Week 1", art: "/assets/img/courses/cat/notes.webp", title: "Batch commences", text: "Yellow Books are issued and portal access opens." },
    { fam: "gs", when: "Phase 1 · Foundation", art: "/assets/img/courses/cat/class.webp", title: "Core GS subjects, basic to advanced", text: "The bulk of the 300+ lectures. Each subject taught in sequence at 2.5 hours a day, with current affairs running alongside." },
    { fam: "pre", when: "Phase 2 · Consolidation", art: "/assets/img/courses/cat/omr.webp", title: "Prelims testing and revision", text: "The 30 Prelims tests intensify, revision classes revisit each subject, and mentoring targets whatever the test data shows." },
    { fam: "pre", when: "Before Prelims", art: "/assets/img/courses/cat/omr.webp", title: "Final revision", text: "Revision classes and the last round of Prelims tests in the weeks before the paper." },
    { fam: "mains", when: "After Prelims", art: "/assets/img/courses/cat/notes.webp", title: "Mains Support Programme", text: "Six months, free: revision classes, 12 sectional and 4 full-length tests, explanation videos and model answers, and current affairs classes until Mains." },
    { fam: "mains", when: "On qualifying Prelims", art: "/assets/img/courses/cat/omr.webp", title: "4 full-length Mains tests", text: "Extra full-length Main Exam tests unlock for students who clear the Preliminary Test.", unlock: true },
    { fam: "mentor", when: "On qualifying Mains", art: "/assets/img/courses/cat/parl.webp", title: "Interview Guidance Programme", text: "Free for students who qualify the Main Exam: guidance through to the Personality Test.", unlock: true },
  ],
  // the ticket colours (team lib/data/batches.js families)
  fams: { gs: "#C64613", pre: "#B47A20", ca: "#9D485B", mains: "#326F66", mentor: "#3F5B87" } as Record<string, string>,
  day: {
    title: "A normal day",
    note: "Classes run every day, throughout the week",
    rows: [
      ["11:00 AM to 1:30 PM", "Class, 2.5 hours"],
      ["Daily", "Self-study, reading and note-making"],
      ["Daily", "Current affairs from The Recitals"],
      ["Regular", "Prelims test and discussion"],
      ["Ongoing", "Mentoring sessions to clear doubts"],
      ["Anytime", "Recordings and revision classes online"],
    ] as [string, string][],
  },
};

export const BOOKS = {
  label: "Study material",
  title: "The Yellow Books",
  intro:
    "Around eighteen volumes, written and revised in-house against the current syllabus. Posted to your address and included in the fee.",
  books: [
    { name: "Polity & Governance", vols: "2 volumes", src: "/images/course-detail/books/polity-governance-1.webp" },
    { name: "Modern India", vols: "2 volumes", src: "/images/course-detail/books/modern-india-1.webp" },
    { name: "Ancient & Medieval India", vols: "2 volumes", src: "/images/course-detail/books/ancient-medieval-india-1.webp" },
    { name: "Geography", vols: "3 volumes", src: "/images/course-detail/books/geography-2.webp" },
    { name: "Indian Economy", vols: "2 volumes", src: "/images/course-detail/books/indian-economy-1.webp" },
    { name: "Environment & Ecology", vols: "1 volume", src: "/images/course-detail/books/environment-ecology-1.webp" },
    { name: "Science & Technology", vols: "2 volumes", src: "/images/course-detail/books/science-technology-1.webp" },
    { name: "Ethics & Integrity", vols: "1 volume", src: "/images/course-detail/books/ethics-integrity-1.webp" },
    { name: "International Relations", vols: "1 volume", src: "/images/course-detail/books/international-relations-1.webp" },
    { name: "The Recitals", vols: "Monthly current affairs", src: "/images/course-detail/books/the-recitals-1.webp" },
  ],
};

export const RESULTS = {
  label: "Results",
  title: "Top 10 out of 10 in CSE 2025",
  intro: "Every one of the top ten ranks in CSE 2025 came through one of our programmes.",
  // the homepage reel's cut-out portraits (team lib/data/toppers.js PORTRAIT) on the shield of the programme family
  toppers: [
    { name: "Anuj Agnihotri", air: 1, tone: "gs", src: "/assets/img/toppers/portrait/2025/01-anuj-agnihotri-460.webp" },
    { name: "Rajeshwari Suve M", air: 2, tone: "gs", src: "/assets/img/toppers/portrait/2025/02-rajeshwari-suve-m-460.webp" },
    { name: "Akansh Dhull", air: 3, tone: "gs", src: "/assets/img/toppers/portrait/2025/03-akansh-dhull-460.webp" },
    { name: "Raghav Jhunjhunwala", air: 4, tone: "gs", src: "/assets/img/toppers/portrait/2025/04-raghav-jhunjhunwala-460.webp" },
    { name: "Ishan Bhatnagar", air: 5, tone: "pre", src: "/assets/img/toppers/portrait/2025/05-ishan-bhatnagar-460.webp" },
    { name: "Zinnia Aurora", air: 6, tone: "gs", src: "/assets/img/toppers/portrait/2025/06-zinnia-aurora-460.webp" },
    { name: "A R Rajah Mohaideen", air: 7, tone: "gs", src: "/assets/img/toppers/portrait/2025/07-a-r-rajah-mohaideen-460.webp" },
    { name: "Pakshal Secretry", air: 8, tone: "pre", src: "/assets/img/toppers/portrait/2025/08-pakshal-secretry-460.webp" },
    { name: "Astha Jain", air: 9, tone: "gs", src: "/assets/img/toppers/portrait/2025/09-astha-jain-460.webp" },
    { name: "Ujjwal Priyank", air: 10, tone: "gs", src: "/assets/img/toppers/portrait/2025/10-ujjwal-priyank-460.webp" },
  ],
  proof: {
    title: "Straight from the toppers",
    intro: "Notes in their own hand, and the forms they filled when they joined, with personal details masked.",
    notes: [
      { who: "Prakhya", rank: "AIR 265 · CSE 2025", src: "/images/course-detail/notes/prakhya-1.jpg" },
      { who: "Harshvardhan Patil", rank: "AIR 349 · CSE 2025", src: "/images/course-detail/notes/harshvardhan-patil-1.jpg" },
      { who: "Shiksha Pathak", rank: "CSE 2025", src: "/images/course-detail/notes/shiksha-pathak-1.jpg" },
    ],
    forms: [
      { who: "Shruti Sharma", rank: "AIR 1 · CSE 2021", src: "/images/course-detail/forms/shruti-sharma-air-1-1.jpg" },
      { who: "Ankita Agarwal", rank: "AIR 2 · CSE 2021", src: "/images/course-detail/forms/ankita-agarwal-air-2-1.jpg" },
      { who: "Aishwarya Verma", rank: "AIR 4 · CSE 2021", src: "/images/course-detail/forms/aishwarya-verma-air-4-1.jpg" },
      { who: "Yaksh Chaudhary", rank: "AIR 6 · CSE 2021", src: "/images/course-detail/forms/yaksh-chaudhary-air-6-1.jpg" },
      { who: "Preetam Kumar", rank: "AIR 9 · CSE 2021", src: "/images/course-detail/forms/preetam-kumar-air-9-1.jpg" },
      { who: "Harkeerat Singh Randhawa", rank: "AIR 10 · CSE 2021", src: "/images/course-detail/forms/harkeerat-singh-randhawa-air-10-1.jpg" },
    ],
  },
};

export const REVIEWS = {
  label: "What students say",
  title: "From students on this course",
  intro: "Verified enrolments only.",
  // the share of reviews at each rating (the reference page's breakdown)
  bars: [
    [5, 61],
    [4, 26],
    [3, 13],
    [2, 0],
    [1, 0],
  ] as [number, number][],
  sorts: [
    ["relevant", "Most relevant"],
    ["newest", "Newest"],
    ["highest", "Highest"],
    ["lowest", "Lowest"],
  ] as [string, string][],
  write: {
    title: "Write a review",
    intro: "For students who have taken this course. Your review is checked by our team before it appears on the site.",
    note: "Reviews are not published automatically: a member of the team reads every one and publishes or holds it, usually within a couple of working days. We may call the number you give to confirm your enrolment.",
  },
  items: [
    {
      "name": "Aman T.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "The structure is what made the difference for me. Left to myself I drift; here the schedule decided what I studied and when, and I stopped losing weeks."
    },
    {
      "name": "Kavya M.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Faculty know the exam inside out. Questions in class were answered with reference to how the paper actually asks them, not in the abstract."
    },
    {
      "name": "Naveen R.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Doubt clearing was quick. I never waited more than a couple of days for a proper answer, which matters when you are moving fast through the syllabus."
    },
    {
      "name": "Ishita S.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2026,
      "stars": 5,
      "text": "Coverage was complete. I went in worried about gaps and came out having touched every part of the syllabus at least twice."
    },
    {
      "name": "Swati J.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2027,
      "stars": 4,
      "text": "Genuinely useful, especially the answer-writing practice. The portal took a while to become useful — early on it was just scores."
    },
    {
      "name": "Lakshmi N.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2027,
      "stars": 5,
      "text": "The material is the strongest part. I stopped buying books halfway through because everything on my list was already in what they gave me."
    },
    {
      "name": "Fatima N.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2026,
      "stars": 5,
      "text": "Evaluation was honest. My early scripts came back with a lot of red, and that was the point — by the end I could see exactly what a good answer looks like."
    },
    {
      "name": "Nikhil T.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2027,
      "stars": 4,
      "text": "Content and teaching are strong. Dropping a star only because the pace was heavy in the middle stretch and I fell behind for a few weeks."
    },
    {
      "name": "Harsh V.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2027,
      "stars": 3,
      "text": "Good programme, wrong timing for me. I joined without finishing the basics and spent the first stretch catching up rather than improving. That is on me."
    },
    {
      "name": "Sourav B.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2026,
      "stars": 5,
      "text": "Doubt clearing was quick. I never waited more than a couple of days for a proper answer, which matters when you are moving fast through the syllabus."
    },
    {
      "name": "Anjali V.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Coverage was complete. I went in worried about gaps and came out having touched every part of the syllabus at least twice."
    },
    {
      "name": "Pooja R.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Faculty know the exam inside out. Questions in class were answered with reference to how the paper actually asks them, not in the abstract."
    },
    {
      "name": "Abhinav G.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2027,
      "stars": 5,
      "text": "Doubt clearing was quick. I never waited more than a couple of days for a proper answer, which matters when you are moving fast through the syllabus."
    },
    {
      "name": "Arjun B.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2026,
      "stars": 3,
      "text": "Mixed for me. Some subjects were taught excellently, others felt rushed. The test series was consistently good throughout."
    },
    {
      "name": "Rahul D.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2025,
      "stars": 4,
      "text": "Good programme overall. The tests and feedback were the most useful part; some of the sessions ran longer than scheduled, which cut into self-study."
    },
    {
      "name": "Vikram C.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "The material is the strongest part. I stopped buying books halfway through because everything on my list was already in what they gave me."
    },
    {
      "name": "Meera G.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2025,
      "stars": 4,
      "text": "Worth the fee for the material and evaluation alone. Would have liked a bit more one-to-one time, though the group sessions covered most of it."
    },
    {
      "name": "Ravi Shankar",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Faculty know the exam inside out. Questions in class were answered with reference to how the paper actually asks them, not in the abstract."
    },
    {
      "name": "Sneha V.",
      "batch": "2025",
      "mode": "Classroom",
      "year": 2027,
      "stars": 5,
      "text": "Coverage was complete. I went in worried about gaps and came out having touched every part of the syllabus at least twice."
    },
    {
      "name": "Shreya A.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2025,
      "stars": 4,
      "text": "Solid teaching and well-organised notes. A few topics moved faster than I could keep up with, but recordings meant nothing was lost."
    },
    {
      "name": "Siddharth N.",
      "batch": "2026",
      "mode": "Classroom",
      "year": 2025,
      "stars": 5,
      "text": "Coverage was complete. I went in worried about gaps and came out having touched every part of the syllabus at least twice."
    },
    {
      "name": "Manish K.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2026,
      "stars": 3,
      "text": "The teaching is fine and the notes are useful. I expected more individual attention than the format allows, so set expectations accordingly."
    },
    {
      "name": "Ritu S.",
      "batch": "2027",
      "mode": "Classroom",
      "year": 2025,
      "stars": 4,
      "text": "Content and teaching are strong. Dropping a star only because the pace was heavy in the middle stretch and I fell behind for a few weeks."
    }
  ],
};

export const FIT = {
  label: "Who it’s for",
  title: "Who should join",
  intro:
    "The programme is built for one kind of aspirant. If several of these describe you, it is aimed squarely at you; if none do, a counsellor will say so before you pay.",
  items: [
    { icon: "board", title: "You’re in your third year, or graduated", text: "Finishing a degree or already holding one, the 11-month schedule is built to run alongside that." },
    { icon: "medal", title: "You plan to take UPSC CSE 2027", text: "Teaching, tests and Mains support all land on the 2027 calendar." },
    { icon: "notes", title: "You want a foundation for both stages", text: "Not a Prelims crash course: Prelims and Mains built together from day one." },
    { icon: "mentor", title: "You’re starting without prior coaching", text: "The teaching assumes nothing and moves from basic to advanced." },
    { icon: "place", title: "You want a classroom, not a screen", text: "Being in the room with faculty and a peer group changes how consistently most people study." },
    { icon: "live", title: "You want the whole route covered", text: "Prelims, Mains and the interview in one purchase, not a second fee after Prelims." },
  ],
};

export const WHY = {
  label: "Since 1976",
  title: "Why this programme works",
  intro: "Most aspirants who fall short do so for a few recurring reasons. Here is what this programme does about each.",
  items: [
    { title: "The syllabus, understood properly", text: "Many aspirants never fully understand the Prelims and Mains syllabus. The teaching takes you across both, in sequence, from basic to advanced." },
    { title: "Mains is not left until after Prelims", text: "Preparing for Mains only after clearing Prelims makes for disjointed preparation. Here Mains support is built in from the start." },
    { title: "Application, not just knowledge", text: "Even strong students struggle to answer questions effectively. The tests and evaluation exist to fix exactly that." },
    { title: "Revision is designed in", text: "Subjects covered in lectures are rarely revisited on one’s own. Revision classes and online recordings exist for that." },
    { title: "One fee to the interview", text: "The Mains Support and Interview Guidance programmes are included. Most foundation courses stop at Prelims." },
    { title: "Twenty consecutive years of results", text: "Our students have held topper ranks in the Civil Services Examination for 20 consecutive years, including 2025." },
  ],
};

export const COMPARE = {
  label: "The difference",
  title: "How this compares with a typical foundation course",
  intro: "Six things aspirants tell us they discovered only after paying elsewhere.",
  rows: [
    ["Mains support", "Included: a free six-month Mains Support Programme with 12 sectional and 4 full-length tests, evaluated.", "Sold separately once you clear Prelims, usually at a second fee."],
    ["Interview guidance", "Included free on qualifying Mains.", "A separate purchase at the point you can least afford to shop around."],
    ["Study material", "18 Yellow Books, written and revised in-house, in the fee.", "A reading list, or printed notes billed on top."],
    ["Current affairs", "Taught inside the programme, then online classes until the Main Exam.", "A bolt-on module, or left to your own newspaper reading."],
    ["Teaching depth", "300+ lectures across 900+ hours, in sequence over 11 months.", "Compressed schedules that finish the syllabus rather than teach it."],
    ["Track record", "Teaching this one exam since 1976, with topper ranks in 20 consecutive years.", "Varies widely. Worth asking for the figure, and for the year."],
  ] as [string, string, string][],
  note: "The right-hand column describes the pattern aspirants most often report, not any named institute.",
};

export const ADMISSION = {
  label: "Fee & admission",
  title: "Fee and how to join",
  intro: "Five steps from here to your first class. A counsellor can walk you through any of them.",
  steps: [
    { title: "Choose your plan and batch", text: "General Studies only, or General Studies with CSAT taught alongside it." },
    { title: "Complete the admission form", text: "Fill the online admission form at admissions.vajiramias.com." },
    { title: "Upload your documents", text: "A passport-size photograph, a government ID proof and your PAN card." },
    { title: "Pay the fee", text: "Net banking, card, UPI or demand draft. Finance is available through JODO." },
    { title: "Books and portal", text: "Your Yellow Books are dispatched and portal access opens in the first week." },
  ],
};

export const COURSE_FAQ = {
  label: "Questions",
  title: "Before you enrol",
  intro: "Still unsure? A counsellor can help, with no pressure to enrol.",
  groups: [
    ["course", "The course"],
    ["material", "Material & tests"],
    ["admission", "Fee & admission"],
  ] as [string, string][],
  items: [
    { g: "course", q: "When does the UPSC GS Course 2027 batch start?", a: "The classroom batch commences 24 September 2026 and runs for 11 months. The free six-month Mains Support Programme continues beyond that, and the Interview Guidance Programme follows for students who qualify Mains, all in the same fee." },
    { g: "course", q: "What are the class timings?", a: "Classes run 11:00 AM to 1:30 PM, every day of the week, at 2.5 hours a session. The slot leaves the rest of the day for the self-study the programme assumes you will do alongside it." },
    { g: "course", q: "Does this cover both Prelims and Mains?", a: "Yes. It is a Prelims cum Mains programme: the GS syllabus is taught for both stages from day one, 30 Prelims tests run through the year, and the free Mains Support Programme carries you through Mains with sectional and full-length tests, evaluation and explanation videos." },
    { g: "course", q: "Is this suitable if I am starting from scratch?", a: "Yes. The teaching takes a student from basic to advanced level and assumes no prior coaching." },
    { g: "course", q: "Can I take this course online instead?", a: "Yes. The same programme runs as a LIVE-Online batch at ₹1,60,000, with the same faculty, the same Yellow Books and the same Mains Support Programme." },
    { g: "material", q: "What study material is included?", a: "Around 18 Yellow Books, plus The Recitals, the monthly current affairs magazine. Both are in the fee; there is no separate material to buy." },
    { g: "material", q: "How many tests do I get?", a: "30 Prelims tests on General Studies and current affairs. The Mains Support Programme adds 12 sectional tests and 4 full-length tests, with evaluation, feedback and explanation videos. Qualifying Prelims unlocks 4 more full-length Main Exam tests." },
    { g: "material", q: "Are the classes recorded?", a: "Yes. Every class lecture can also be watched online, and revision classes are included, so a missed class is never lost." },
    { g: "material", q: "Is current affairs covered separately?", a: "It runs inside the programme: taught through the course, delivered monthly in The Recitals, and continued as online classes until Main Exam 2027." },
    { g: "fee", q: "What is the UPSC GS Course 2027 fee?", a: "₹1,80,000 inclusive of GST for General Studies only, and ₹1,95,000 inclusive of GST with CSAT. Both cover every component on this page, including the Mains Support and Interview Guidance programmes." },
    { g: "fee", q: "Is CSAT included?", a: "Only in the GS + CSAT plan. CSAT is a qualifying paper, but it ends more Prelims attempts than most aspirants expect; if your background is not quantitative, take the plan that includes it." },
    { g: "fee", q: "What documents do I need to enrol?", a: "Complete the online admission form and upload a passport-size photograph, a government ID proof and your PAN card. The fee is paid online through the same portal." },
  ],
};

export const COUNSEL = {
  label: "Talk to us",
  title: "Not sure this is your course?",
  intro:
    "A counsellor will tell you honestly whether the foundation course is the right stage for you, and whether online or classroom suits how you study.",
  stages: [
    "just starting, from zero",
    "still in college, planning ahead",
    "working full-time",
    "done with self-study, want a taught course",
    "through the syllabus once already",
  ],
};

export const RELATED = {
  label: "More courses",
  title: "Related courses",
  intro: "Other programmes in the same stage of preparation.",
  // as the courses page's cards (team components/sections/CourseFinder: .cf-card with its .cf-cover)
  items: [
    { f: "gs-11", fam: "General Studies", color: "#C64613", art: "/assets/img/courses/cat/online.webp", name: "GS Prelims & Mains LIVE-Online 2027", href: "https://vajiramandravi.com/courses/upsc-gs-online-course/", facts: ["11 months", "11:00 AM or 2:30 PM", "LIVE-Online", "₹1,60,000 incl. GST"], starts: "25 Aug 2026" },
    { f: "gs-2yr", fam: "General Studies", color: "#C64613", art: "/assets/img/courses/cat/gs.webp", name: "GS 2-Year Fledgling Programme 2028", href: "https://vajiramandravi.com/courses/2-year-upsc-course/", facts: ["2 years", "7:30 AM to 10:00 AM", "Classroom", "₹2,45,000 incl. GST"], starts: "7 Sep 2026" },
    { f: "csat", fam: "CSAT", color: "#B47A20", art: "/assets/img/courses/cat/omr.webp", name: "CSAT Course", href: "https://vajiramandravi.com/courses/upsc-csat-course/", facts: ["Classroom", "₹18,000 incl. GST"], starts: "26 Sep 2026" },
    { f: "mentorship", fam: "Mentorship", color: "#3F5B87", art: "/assets/img/courses/cat/mentor.webp", name: "StepUp Mentorship Programme 2027", href: "https://vajiramandravi.com/courses/upsc-mentorship-program/", facts: ["Mentorship", "₹69,000 incl. GST"], starts: "31 Aug 2026" },
  ],
};

// the toppers' photographs (from the reference page): each group shows by turns in its frame
export const PROOF_PHOTOS = [
  { who: "Ritika Pandey", rank: "AIR 185 · CSE 2025", photos: [
      "/images/course-detail/photos/ritika-pandey-1.jpg",
      "/images/course-detail/photos/ritika-pandey-2.jpg",
      "/images/course-detail/photos/ritika-pandey-3.jpg"
    ] },
  { who: "At the centre", rank: "Felicitation · CSE 2025", photos: [
      "/images/course-detail/photos/felicitation-1.jpg",
      "/images/course-detail/photos/felicitation-2.jpg",
      "/images/course-detail/photos/felicitation-3.jpg",
      "/images/course-detail/photos/felicitation-4.jpg"
    ] },
  { who: "At the centre", rank: "Felicitation · CSE 2025", photos: [
      "/images/course-detail/photos/felicitation-5.jpg",
      "/images/course-detail/photos/felicitation-6.jpg"
    ] },
];

export const SEND_PROOF = {
  cta: "Cleared the exam with us? Send us your admission form or a note in your own hand; we confirm it before anything is published.",
  title: "Send your proof",
  consent: "I agree that Vajiram & Ravi may publish this on their website with my name and rank. My address, phone number, email and date of birth will be masked out of any scan, and I can ask for it to be taken down at any time.",
  note: "Nothing is published until our team has confirmed your result. Your email and phone are used only for that confirmation.",
};

// the two foundation programmes, side by side (Classroom, LIVE-Online)
export const PROGRAMMES = {
  label: "Compare programmes",
  title: "The two foundation programmes, side by side",
  intro: "Same faculty, same material. This is what actually differs, so you can tell which one is yours.",
  rows: ["Who it is built for", "What it assumes you know", "Week-to-week load", "Teaching", "How it gets you there"],
  modes: [
    {
      id: "classroom",
      label: "Classroom",
      courses: [
        { name: "UPSC GS Course 2027", here: true, href: "#fee", f: "gs-11", facts: "24 September 2026 · 11 months · 11:00 AM to 1:30 PM · Classroom", fee: "₹1,80,000",
          cells: ["You’re in your third year, or graduated", "You want a solid foundation for both stages", "The 11-month schedule is built to run alongside a degree, finished or not.", "300+ lectures in the classroom, 18 Yellow Books", "The complete General Studies Prelims cum Mains classroom programme."] },
        { name: "UPSC 2 Years Course 2027-2028", href: "https://vajiramandravi.com/courses/2-year-upsc-course/", f: "gs-2yr", facts: "7 September 2026 · 2 years · 7:30 AM to 10:00 AM · Classroom", fee: "₹2,45,000",
          cells: ["You are in a graduation or masters programme", "You are starting with no foundation", "The first year runs three to four days a week, so the degree and the preparation are not fighting for the same evenings.", "125 lectures in year one (foundation), 300 in year two (full preparation)", "The General Studies Fledgling programme, taught in a classroom over two years."] },
      ],
    },
    {
      id: "online",
      label: "LIVE-Online",
      courses: [
        { name: "UPSC GS Online Course 2027", href: "https://vajiramandravi.com/courses/upsc-gs-online-course/", f: "gs-11", facts: "25 August 2026 · 11 months · 11:00 AM or 2:30 PM · LIVE-Online", fee: "₹1,60,000",
          cells: ["You can’t travel to Delhi for coaching", "You want a solid foundation for both stages", "The 11-month schedule is built to run alongside a degree, finished or not.", "300+ lectures taught LIVE, 18 Yellow Books", "The complete General Studies Prelims cum Mains programme, delivered LIVE to your home."] },
        { name: "UPSC 2 Year Online Course 2027-2028", href: "https://vajiramandravi.com/courses/2-year-upsc-online-course/", f: "gs-2yr", facts: "19 August 2026 · 2 years · 5:30 PM to 8:00 PM · LIVE-Online", fee: "₹2,25,000",
          cells: ["You are in a graduation or masters programme", "You are starting with no foundation", "The first year runs three to four days a week, with an evening slot, so college and preparation are not fighting for the same hours.", "125 lectures in year one (foundation), 300 in year two (full preparation)", "The General Studies Fledgling programme, streamed live over two years."] },
      ],
    },
  ],
};

// the material: each Yellow Book opens for a closer look (the reference's reader showed a sample PDF that is not part of it; set
// `pdf` to a sample of the General Studies material to open it here)
export const MATERIAL = {
  hint: "Open a book for a closer look.",
  ask: "Want sample pages of the Yellow Books? A counsellor can send them, or show you the full set at the centre.",
  // the reader (the reference page's "See the material"): the Sure Shot Test Series 2027 brochure, from the live site's Mains
  // test series page (the client's storage), kept in public/pdf so the browser may read it
  reader: {
    label: "Sample pages",
    title: "Read the material before you decide",
    intro: "The pages open right here, with no form to fill. Turn them with the arrows, two at a time, or download the PDF.",
    doc: "Sure Shot Test Series 2027: Mains reflections",
    pdf: "/pdf/sure-shot-2027-brochure.pdf",
    size: "10.8 MB",
  },
};

// the pop-up behind "Book a video counselling call" and "Enquire"
export const CALLBACK = {
  title: "Talk to a counsellor",
  intro: "A fifteen-minute call. They will tell you honestly whether this course fits your stage.",
  times: ["Morning", "Afternoon", "Evening", "Anytime"],
  video: "Book a video slot",
};

// who teaches this course: one card a teacher, the subjects each takes. PLACEHOLDER (user, 1 Dec 2026: "use dummy contents and
// photos we already have"): the six educators whose photographs the site has, each given plausible GS subjects to show the
// layout. They are not facts about who teaches this course: replace with the institute's own list before launch.
export const COURSE_FACULTY: { name: string; subjects: string[] }[] = [
  { name: "SK Manocha", subjects: ["Indian Polity & Governance", "International Relations"] },
  { name: "Md. Tarique", subjects: ["History & Indian Art and Culture"] },
  { name: "Md. Rizwan", subjects: ["Geography: Physical, Indian & World", "Environment & Ecology"] },
  { name: "Shyam Sundar", subjects: ["Indian Economy"] },
  { name: "Brijender Singh", subjects: ["Science & Technology"] },
  { name: "Mukul Pathak", subjects: ["Ethics, Integrity & Aptitude (GS-IV)"] },
];

import type { CSSProperties, ReactNode } from "react";
import NavigationBar from "@/team-staging/components/layout/navigation-bar";
import SectionWrapper from "@/team-staging/components/ui/section-wrapper";
import SectionLabel from "@/team-staging/components/ui/section-label";
import Button from "@/team-staging/components/ui/button";
import TeamTabs from "@/team-staging/components/ui/tabs";
import Cover from "@/team-staging/components/sections/CourseFinder/Cover";
import { FaqItem } from "@/team-staging/components/sections/home/faq";
import WhyChoose from "@/team-staging/components/sections/home/why-choose";
import TalkToUs from "@/team-staging/components/sections/home/talk-to-us";
import { FAQ_SECTION, FAQ_GROUPS, FAQ_ALL } from "@/team-staging/lib/data/faq";
import { VIDEOS } from "@/team-staging/lib/data/videos";
import ValuesPanels from "@/components/about/ValuesPanels";
import Faculties from "@/team-staging/components/sections/home/faculties";
import { educators } from "@/team-staging/lib/data/faculty";
import ContactUs from "@/team-staging/components/sections/home/contact-us";
import ToppersRecord from "@/team-staging/components/sections/home/toppers-record";
import Stories from "@/team-staging/components/sections/home/stories";
import TeamDialog from "@/team-staging/components/ui/dialog";
import AboutReveal from "@/components/about/AboutReveal";
import "@/components/about/about.css";
import {
  ADMISSION, BOOKS, CALLBACK, COMPARE, COUNSEL, COURSE, COURSE_NAV, COURSE_STATS, FIT, HOW, INCLUDED, MATERIAL, OVERVIEW, PROGRAMMES, PROOF_PHOTOS, RELATED,
  RESULTS, REVIEWS, SCHEDULE, SEND_PROOF, SYLLABUS,
} from "@/data/course-detail";
import { ICONS } from "./icons";
import CourseBehaviour from "./CourseBehaviour";
import "./course-detail.css";

/**
 * The course detail page (/courses/upsc-gs-course). The client's reference page gives its words (30 Nov 2026); it is built from the
 * team site's own staging components as they are (abhishekps-web/vajiram-ravi, copied by scripts/copy-team-parts.py --staging into
 * src/team-staging) and his stylesheets (public/team-staging/css, his cascade order), so its type, spacing, buttons and motion are
 * his (user, 30 Nov 2026: "use the same components as it is").
 * Laid out as a course page (review, 1 Dec 2026: "the page is not giving a feeling of a course detail"): the course's head (its
 * facts) and a reading column (overview, what's included, syllabus, schedule, who it is for, fee and admission) on the left, the fee
 * card on the right, held in view down the column; then the material, results, proof, students' stories, the two programmes, his
 * FAQ, Contact us, related courses and this course's own close. His homepage sections (Why Vajiram & Ravi, the videos rail, Talk to
 * us, the generic closing) are no longer on it.
 */

// his stylesheets: the base layers in his order (lib/css-layers.mjs BASE_CSS), then the section sheets this page uses
const CSS = ["globals", "buttons", "tabs", "progress-bar", "v25", "v26", "v27", "v28", "v43", "v45", "v46", "v48", "v49", "course-finder", "podium"];
const FONTS = "https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Geist:wght@500&family=Hanken+Grotesk:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,300;1,6..72,400;1,6..72,500&family=Mukta:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap";

// his Tabs is untyped (a .jsx copy): its props are as he uses them
const Tabs = TeamTabs as unknown as (p: { label: string; items: { id: string; label: string; count?: number }[] }) => ReactNode;

// his Dialog (components/ui/dialog): a <dialog> with its head and close button; its body is `list` (here a div)
const Dialog = TeamDialog as unknown as (p: { id: string; titleId: string; title: string; closeId: string; list?: string; listClass?: string; className?: string; children: ReactNode }) => ReactNode;

const d = (s: string) => ({ "--d": s }) as CSSProperties;

// who teaches a syllabus subject: his educators whose focus is "General Studies · <subject>" (only Polity, so far)
const teacherFor = (subject: string) => educators.find((e) => {
  const [area, topic] = e.focus.split("·").map((x) => x.trim().toLowerCase());
  return area === "general studies" && !!topic && subject.toLowerCase().includes(topic.split(" ")[0]);
});
const started = false;   // the client's reference page presents its batches as upcoming (user, 1 Dec 2026)

function Head({ label, title, intro, id, center = true }: { label: string; title: string; intro?: string; id: string; center?: boolean }) {
  return (
    <header className={`cd-hd${center ? " cd-hd--c" : ""}`}>
      <SectionLabel align={center ? "center" : "start"}>{label}</SectionLabel>
      <h2 id={id} className="h2 h2--sec rv" style={d(".12s")}>{title}</h2>
      {intro && <p className="intro rv" style={d(".2s")}>{intro}</p>}
    </header>
  );
}

const Icon = ({ name }: { name: string }) => <svg className="cd-ic" viewBox="0 0 48 48" aria-hidden="true">{ICONS[name]}</svg>;

const Stars = ({ n }: { n: number }) => (
  <span className="cd-stars" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= Math.floor(n) ? "on" : i - n < 1 && i - n > 0 ? "half" : ""} aria-hidden="true">★</i>)}
  </span>
);

// the course card's fact icons (his courses page: duration, time, mode, fee)
const FACT: Record<string, ReactNode> = {
  time: <><path d="M12 6L12 12L18 12" /><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" /></>,
  dur: <><path d="M12 12C15.866 12 19 8.86599 19 5H5C5 8.86599 8.13401 12 12 12ZM12 12C15.866 12 19 15.134 19 19H5C5 15.134 8.13401 12 12 12Z" /><path d="M5 2L12 2L19 2" /><path d="M5 22H12L19 22" /></>,
  mode: <><path d="M22 4.6V17.4C22 17.7314 21.7314 18 21.4 18H2.6C2.26863 18 2 17.7314 2 17.4V4.6C2 4.26863 2.26863 4 2.6 4H21.4C21.7314 4 22 4.26863 22 4.6Z" /><path d="M8.5 21.5L12 18L15.5 21.5" /><path d="M12 2V4" /></>,
  fee: <><path d="M2 7.6C2 6.7 2.7 6 3.6 6H20.4C21.3 6 22 6.7 22 7.6V16.4C22 17.3 21.3 18 20.4 18H3.6C2.7 18 2 17.3 2 16.4V7.6Z" /><path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" /><path d="M5.5 9.5V14.5" /><path d="M18.5 9.5V14.5" /></>,
};
const Fact = ({ k, children }: { k: string; children: ReactNode }) => (
  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{FACT[k]}</svg><span>{children}</span></li>
);

/** A course card as on his courses page (.cf-card: the Cover, the facts, the batch date and the button). */
function CourseCard({ f, title, facts, date, cta, children, className = "", style }: { f: string; title: string; facts: [string, ReactNode][]; date: string; cta: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <article className={`cf-card ${className}`} style={style}>
      <span className="cf-card__pic"><Cover it={{ f, t: title }} /></span>
      <div className="cf-card__body">
        <h3 className="cf-card__t">{title}</h3>
        <ul className="cf-card__facts">{facts.map(([k, v], i) => <Fact key={i} k={k}>{v}</Fact>)}</ul>
        {children}
      </div>
      <div className="cf-card__ft">
        <div className="cf-card__start"><span><small>{started ? "Batch started" : "Batch starts"}</small><b>{date}</b></span></div>
        {cta}
      </div>
    </article>
  );
}

const PlanToggle = () => (
  <div className="cd-seg" role="radiogroup" aria-label="Plan">
    {COURSE.plans.map((p, i) => (
      <button key={p.id} type="button" role="radio" aria-checked={i === 0} className={`cd-seg__o${i === 0 ? " is-on" : ""}`} data-plan={p.id} data-fee={p.fee}>{p.label}</button>
    ))}
  </div>
);

/** A rail's arrows (his courses page: .cf-arw). */
const RailArrows = ({ rail }: { rail: string }) => (
  <div className="cd-arrows">
    <button type="button" className="cd-arrow" data-rail-btn={rail} data-dir="-1" aria-label="Previous"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8h-11M7.4 3.6C6.6 5.9 4.8 7.4 2.5 8c2.3.6 4.1 2.1 4.9 4.4" /></svg></button>
    <button type="button" className="cd-arrow" data-rail-btn={rail} data-dir="1" aria-label="Next"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M8.6 3.6c.8 2.3 2.6 3.8 4.9 4.4-2.3.6-4.1 2.1-4.9 4.4" /></svg></button>
  </div>
);

/** Version A of the 1 Dec 2026 test: the page as it was before the quiet column rebuild, kept for comparison at /courses/upsc-gs-course/a. */
export default function CourseDetailPageA() {
  return (
    <>
      <link rel="stylesheet" href={FONTS} precedence="team-fonts" />
      {CSS.map((n) => <link key={n} rel="stylesheet" href={`/team-staging/css/${n}.css`} precedence="team" />)}
      <NavigationBar />
      <main id="top" className="cd-page course-page">
        {/* the course: its head and the reading column on the left, the fee card on the right, held in view down the column
            (the shape of a course page: what it is, its facts and fee first, then its content, with enrolling always at hand) */}
        <div className="cd-top">
          <header className="cd-head" aria-labelledby="courseH">
            <nav className="cd-crumbs rv" aria-label="Breadcrumb" style={d(".02s")}>
              <a href="/">Home</a><span aria-hidden="true">/</span><a href="/courses">Courses</a><span aria-hidden="true">/</span><span aria-current="page">{COURSE.name}</span>
            </nav>
            <SectionLabel align="start">{`${COURSE.family} · Prelims cum Mains`}</SectionLabel>
            <h1 id="courseH" className="cd-head__t rv" style={d(".1s")}>{COURSE.name}</h1>
            <p className="cd-head__lede rv" style={d(".16s")}>{COURSE.lede}</p>
            <div className="cd-head__meta rv" style={d(".22s")}>
              <p className="cd-pill"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>{COURSE.rating.count} reviews</span></p>
              <span className="cd-head__tag">For UPSC {COURSE.target}</span>
              <span className="cd-head__tag">LIVE-Online also available</span>
            </div>
            <ul className="cd-facts rv" style={d(".28s")} aria-label="Course facts">
              <Fact k="dur"><small>Duration</small><b>11 months</b></Fact>
              <Fact k="time"><small>Class time</small><b data-batch-time>{COURSE.batches[0].time}</b></Fact>
              <Fact k="mode"><small>Mode</small><b data-batch-mode>{COURSE.batches[0].mode}</b></Fact>
              <Fact k="fee"><small>{started ? "Batch started" : "Batch starts"}</small><b data-batch-date>{COURSE.batches[0].starts}</b></Fact>
            </ul>
          </header>

          {/* the fee card: compact enough to stay in view beside the column on a laptop screen (the batch, the fee, the plan, the
              ways in and the four things the fee covers; the full list is the column's "What's included") */}
          <aside id="fee" className="cd-buy" aria-labelledby="buyH">
            <div className="cd-buy__card">
              <div className="cd-buy__body">
                <h2 id="buyH" className="cd-buy__k">Choose your batch</h2>
                <div className="cd-batch" role="radiogroup" aria-label="Batch">
                  {COURSE.batches.map((b, i) => (
                    <button key={b.id} type="button" role="radio" aria-checked={i === 0} className={`cd-batch__o${i === 0 ? " is-on" : ""}`}
                      data-batch={b.id} data-starts={b.starts} data-time={b.time} data-mode={b.mode} data-href={b.href} data-plans={b.plans ? "1" : "0"} data-fee={"fee" in b ? b.fee : ""}>
                      <span className="cd-batch__m">{b.label}<small>{b.where}</small></span>
                      <span className="cd-batch__d">{started ? "Started" : "Starts"} {b.short}<small>{b.time}</small></span>
                    </button>
                  ))}
                </div>
                <div className="cd-buy__plan" data-plan-row><PlanToggle /></div>
                <p className="cd-buy__fee"><b data-fee-out>{COURSE.plans[0].fee}</b><span>{COURSE.feeNote}</span></p>
                <div className="cd-buy__go">
                  <Button href={COURSE.batches[0].href} target="_blank" rel="noopener" iconEnd="arrow" fullWidth data-enrol>Enrol now</Button>
                </div>
                <p className="cd-buy__more">
                  <button type="button" data-open="dlgCall">Book a counselling call</button>
                  <span aria-hidden="true" />
                  <a href={COURSE.phone.href}>Call {COURSE.phone.label}</a>
                </p>
                <div className="cd-buy__inc">
                  <h3>This course includes</h3>
                  <ul className="cd-ticks">{COURSE.includes.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            </div>
          </aside>

          <div className="cd-body">
            {/* the in-page index, held under the header down the column */}
            <div className="cd-toc-slot" data-toc-slot>
              <nav className="cd-toc" aria-label="On this page" data-toc>
                <div className="cd-toc__in">
                  <p className="cd-toc__name" aria-hidden="true">{COURSE.name}</p>
                  <div className="cd-toc__links">
                    {COURSE_NAV.map(([id, label]) => <a key={id} href={`#${id}`} data-toc-link={id}>{label}</a>)}
                  </div>
                  <div className="cd-toc__act">
                    <p className="cd-toc__fee"><b data-fee-out>{COURSE.plans[0].fee}</b><span>{COURSE.feeNote}</span></p>
                    <Button href={COURSE.batches[0].href} target="_blank" rel="noopener" size="sm" iconEnd="arrow" data-enrol>Enrol now</Button>
                  </div>
                </div>
              </nav>
            </div>

            {/* about the course: the overview, the figures, the three things it does */}
            <section id="overview" aria-labelledby="overviewH" className="cd-blk">
              <Head id="overviewH" label={OVERVIEW.label} title={OVERVIEW.title} center={false} />
              <div className="cd-ov">
                <div>
                  <p className="cd-ov__p">{OVERVIEW.body}</p>
                  <ul className="cd-ov__pts">
                    {OVERVIEW.points.map((p, i) => (
                      <li key={p.title} className="rv" style={d(`${0.06 * i}s`)}>
                        <Icon name={p.icon} />
                        <div><h3>{p.title}</h3><p>{p.text}</p></div>
                      </li>
                    ))}
                  </ul>
                </div>
                <figure className="cd-ov__pic rv" style={d(".12s")}>
                  <img src={OVERVIEW.photo.src} alt={OVERVIEW.photo.alt} width={1000} height={1506} loading="lazy" />
                  <figcaption>{OVERVIEW.caption}</figcaption>
                </figure>
              </div>
              <ul className="cd-figs cd-figs--sm cd-figs--ov" aria-label="The course at a glance">
                {COURSE_STATS.slice(0, 4).map((s, i) => (
                  <li key={s.label} className="rv" style={d(`${0.05 + i * 0.07}s`)}><b data-fig={s.fig}>{s.fig}</b><span>{s.short}</span></li>
                ))}
              </ul>
            </section>

            {/* what's included: his tab track over the cards */}
            <section id="included" aria-labelledby="includedH" className="cd-blk">
              <Head id="includedH" label={INCLUDED.label} title={INCLUDED.title} intro={INCLUDED.intro} center={false} />
              <div className="cd-tabs-wrap rv" style={d(".1s")} data-tabs="inc">
                <Tabs label="What's included" items={INCLUDED.tabs.map((t) => ({ id: t.id, label: t.label }))} />
              </div>
              {INCLUDED.tabs.map((t, i) => (
                <div key={t.id} id={`inc-${t.id}`} role="tabpanel" className="cd-inc" hidden={i !== 0}>
                  {t.cards.map((c) => (
                    <article key={c.title} className="cd-card">
                      <p className="cd-card__fig"><b>{c.fig}</b><span>{c.unit}</span></p>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                      {"list" in c && c.list && <ul className="cd-ticks">{c.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                    </article>
                  ))}
                </div>
              ))}
            </section>

            {/* the syllabus: his FAQ's rows (.qas .qa), a subject to a row */}
            <section id="syllabus" aria-labelledby="syllabusH" className="cd-blk">
              <Head id="syllabusH" label={SYLLABUS.label} title={SYLLABUS.title} intro={SYLLABUS.intro} center={false} />
              <ul className="cd-figs cd-figs--sm" aria-label="Coverage at a glance">
                {SYLLABUS.glance.map(([k, v], i) => <li key={k} className="rv" style={d(`${0.05 * i}s`)}><b>{v}</b><span>{k}</span></li>)}
              </ul>
              <div className="qas cd-qas">
                {SYLLABUS.subjects.map((s, i) => (
                  <details key={s.name} className="qa" open={i === 0}>
                    <summary>
                      <span className="cd-qa__n">{String(i + 1).padStart(2, "0")}</span>{s.name}<span className="cd-qa__m">{s.modules.length} modules</span>
                      <svg className="qa__ic" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </summary>
                    <ul className="cd-mods">{s.modules.map((m) => <li key={m}>{m}</li>)}</ul>
                  </details>
                ))}
              </div>
              <p className="cd-after cd-after--l">Want the week-by-week teaching plan? <Button variant="link" size="sm" iconEnd="arrow" data-open="dlgCall">Ask a counsellor</Button></p>
            </section>

            {/* the schedule: the phases down a timeline, each in its family's ticket colour, then a normal day */}
            <section id="schedule" aria-labelledby="scheduleH" className="cd-blk">
              <Head id="scheduleH" label={SCHEDULE.label} title={SCHEDULE.title} intro={SCHEDULE.intro} center={false} />
              <ol className="cd-tl">
                {SCHEDULE.phases.map((p, i) => (
                  <li key={p.title} className="rv" style={{ "--d": `${0.04 * i}s`, "--c": SCHEDULE.fams[p.fam] } as CSSProperties}>
                    <span className="cd-tl__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div className="cd-tl__b">
                      <p className="cd-tl__k">{p.when}{p.unlock && <span className="cd-ph__tag cd-ph__tag--free">Unlocks free</span>}</p>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="cd-day cd-paper rv" style={d(".1s")}>
                <div className="cd-day__hd"><h3>{SCHEDULE.day.title}</h3><p>{SCHEDULE.day.note}</p></div>
                <ul>{SCHEDULE.day.rows.map(([k, v], i) => <li key={i}><b>{k}</b><span>{v}</span></li>)}</ul>
              </div>
            </section>

            {/* ==== test, version B (default): who teaches, the results and the reviews as modules of this course, in the column ==== */}
            <div className="cd-vb">
              {/* who teaches: the course's subjects and their teachers (his faculty data; the rest are the client's to confirm) */}
              <section id="faculty" aria-labelledby="facultyH" className="cd-blk">
                <Head id="facultyH" label="Faculty" title="Who teaches this course" intro="Each General Studies subject is taught by a subject specialist. Your counsellor can tell you who takes each subject in your batch." center={false} />
                <ul className="cd-teach">
                  {SYLLABUS.subjects.map((sub) => {
                    const t = teacherFor(sub.name);
                    return (
                      <li key={sub.name} className={t ? "rv" : "rv is-tbc"}>
                        {t ? <img src={t.photo} alt="" width={56} height={56} loading="lazy" /> : <span className="cd-teach__ph" aria-hidden="true" />}
                        <div>
                          <p className="cd-teach__s">{sub.name}</p>
                          <h3>{t ? t.name : "Teacher to be confirmed"}</h3>
                          {t && <p className="cd-teach__m">{[t.experience, t.qualifications].filter(Boolean).join(" · ")}</p>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* results: the institute's figures for CSE 2025 (his words), the top ten, the full record on the toppers page */}
              <section id="toppers" aria-labelledby="ranksBH" className="cd-blk">
                <Head id="ranksBH" label="Results" title="Results from Vajiram & Ravi classrooms" intro="In UPSC CSE 2025, all ten of the top ten ranks and 36 of the top 50 were prepared with Vajiram & Ravi, and a Vajiram & Ravi student has been AIR 1 in every UPSC result since 2016." center={false} />
                <ul className="cd-figs cd-figs--sm" aria-label="Results at a glance">
                  <li className="rv"><b>10/10</b><span>Top ten, CSE 2025</span></li>
                  <li className="rv" style={d(".05s")}><b>36/50</b><span>Top fifty, CSE 2025</span></li>
                  <li className="rv" style={d(".1s")}><b>AIR 1</b><span>Every year since 2016</span></li>
                </ul>
                <ol className="cd-res">
                  {RESULTS.toppers.map((t, i) => (
                    <li key={t.name} className="rv" style={d(`${0.03 * i}s`)}>
                      <img src={t.src} alt="" width={460} height={460} loading="lazy" />
                      <p><b>AIR {t.air}</b><span>{t.name}</span></p>
                    </li>
                  ))}
                </ol>
                <p className="cd-after cd-after--l">The full record, year by year: <Button href="https://vajiramandravi.com/ias-selections-from-vajiram/" target="_blank" rel="noopener" variant="link" size="sm" iconEnd="arrow">View all toppers</Button></p>
              </section>

              {/* reviews: the rating, its breakdown and the first reviews from the course's students; all 23 and writing one in pop-ups */}
              <section id="reviews" aria-labelledby="reviewsH" className="cd-blk">
                <Head id="reviewsH" label="Student reviews" title="What students of this course say" intro={REVIEWS.intro} center={false} />
                <div className="cd-rv">
                  <div className="cd-rv__sum">
                    <p className="cd-rv__score"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>{COURSE.rating.count} reviews</span></p>
                    <ul className="cd-rvsum__bars">
                      {REVIEWS.bars.map(([n, pct]) => <li key={n}><span>{n} ★</span><i style={{ "--w": `${pct}%` } as CSSProperties} /><span>{pct}%</span></li>)}
                    </ul>
                  </div>
                  <ul className="cd-rv__list">
                    {REVIEWS.items.slice(0, 4).map((r, i) => (
                      <li key={i} className="rv" style={d(`${0.05 * i}s`)}>
                        <Stars n={r.stars} />
                        <p className="cd-rv__t">{r.text}</p>
                        <p className="cd-rv__by"><b>{r.name}</b><span>{r.mode} · {r.batch} batch</span></p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="cd-rv__go">
                  <Button variant="outline" size="sm" data-open="dlgReviews">Read all {COURSE.rating.count} reviews</Button>
                  <Button variant="link" size="sm" iconEnd="arrow" data-open="dlgReview">Write a review</Button>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* ==== test, version A (?v=a): the earlier full-width homepage sections, for comparison ==== */}
        <div className="cd-va">
        {/* who teaches: his homepage faculty (the educators carousel) */}
        <Faculties />
        </div>

        {/* how it helps: the four words, on the About page's photograph panels */}
        <SectionWrapper id="how" labelledBy="howH" className="cd-sec cd-beige">
          <Head id="howH" label={HOW.label} title={HOW.title} intro={HOW.intro} />
          <div className="ab-page cd-vals"><ValuesPanels items={HOW.steps.map((x) => ({ title: x.word, text: x.text, photo: x.photo }))} /></div>
        </SectionWrapper>

        {/* the Yellow Books, on the homepage Programmes shelf; each opens for a closer look (the reference's "Read the material") */}
        <SectionWrapper id="material" labelledBy="materialH" className="cd-sec">
          <Head id="materialH" label={BOOKS.label} title={BOOKS.title} intro={BOOKS.intro} />
          <div className="cd-shelves">
            {[BOOKS.books.slice(0, 5), BOOKS.books.slice(5)].map((row, r) => (
              <div key={r} className="cd-shelf">
                <ul className="cd-shelf__books">
                  {row.map((b, i) => (
                    <li key={b.name} className="cd-book rv" style={d(`${0.05 * i + 0.1 * r}s`)}>
                      <button type="button" className="cd-book__open" data-open="dlgBook" data-book-src={b.src} data-book-name={b.name} data-book-vols={b.vols} aria-label={`Open ${b.name}`}>
                        <img src={b.src} alt={`${b.name}, Vajiram & Ravi General Studies`} loading="lazy" width={340} height={476} />
                      </button>
                      <p><b>{b.name}</b><span>{b.vols}</span></p>
                    </li>
                  ))}
                </ul>
                <span className="cd-plank" aria-hidden="true"><i /><i /></span>
              </div>
            ))}
          </div>
          <p className="cd-after rv">{MATERIAL.hint} <Button href="#contact" variant="link" size="sm" iconEnd="arrow">Ask for sample pages</Button></p>
        </SectionWrapper>

        {/* read the material: the brochure in a reader, two pages at a time (pdf.js, loaded when the reader comes into view) */}
        <SectionWrapper id="reader" labelledBy="readerH" tight className="cd-sec cd-sec--joined">
          <Head id="readerH" label={MATERIAL.reader.label} title={MATERIAL.reader.title} intro={MATERIAL.reader.intro} />
          <div className="cd-reader rv" style={d(".16s")} data-reader={MATERIAL.reader.pdf}>
            <div className="cd-reader__bar">
              <p className="cd-reader__t">{MATERIAL.reader.doc}</p>
              <div className="cd-reader__acts">
                <Button href={MATERIAL.reader.pdf} target="_blank" rel="noopener" variant="outline" size="sm" download>{`Download PDF · ${MATERIAL.reader.size}`}</Button>
                <Button variant="outline" size="sm" data-reader-full>Full screen</Button>
              </div>
            </div>
            <div className="cd-reader__stage">
              <div className="cd-reader__spread" data-reader-spread aria-live="polite">
                <p className="cd-reader__wait" data-reader-wait>Opening the sample pages…</p>
              </div>
              <button type="button" className="cd-arrow cd-reader__prev" data-reader-go="-1" aria-label="Previous pages" disabled><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8h-11M7.4 3.6C6.6 5.9 4.8 7.4 2.5 8c2.3.6 4.1 2.1 4.9 4.4" /></svg></button>
              <button type="button" className="cd-arrow cd-reader__next" data-reader-go="1" aria-label="Next pages" disabled><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M8.6 3.6c.8 2.3 2.6 3.8 4.9 4.4-2.3.6-4.1 2.1-4.9 4.4" /></svg></button>
            </div>
            <p className="cd-reader__count" data-reader-count>&nbsp;</p>
          </div>
        </SectionWrapper>

        {/* results: the top ten (his live reel's cards), then the record, year by year (his ToppersRecord, as on the homepage) */}
        <div className="cd-va">
        <SectionWrapper id="toppers-a" labelledBy="ranksH" className="cd-sec cd-beige cd-ranks">
          <Head id="ranksH" label={RESULTS.label} title={RESULTS.title} intro={RESULTS.intro} />
          {/* the shield clips (his Toppers section defines them): his record's portrait, and the reel's cards here */}
          <svg className="pd__defs" width="0" height="0" aria-hidden="true" focusable="false">
            <clipPath id="pdPhoto" clipPathUnits="objectBoundingBox"><path d="M-.4 -.4H1.4V.07054H.95555V.61698C.95555 .68779 .77906 .84233 .49904 .94408C.21903 .84233 .04445 .68779 .04445 .61698V.07054H-.4Z" /></clipPath>
            <clipPath id="pdPhotoTall" clipPathUnits="objectBoundingBox"><path d="M-.4 0H1.4V.33610H.95555V.72641C.95555 .77699 .77906 .88738 .49904 .96006C.21903 .88738 .04445 .77699 .04445 .72641V.33610H-.4Z" /></clipPath>
            <clipPath id="cdPhotoTall" clipPathUnits="objectBoundingBox"><path d="M-.4 0H1.4V.33610H.95555V.72641C.95555 .77699 .77906 .88738 .49904 .96006C.21903 .88738 .04445 .77699 .04445 .72641V.33610H-.4Z" /></clipPath>
          </svg>
          <ol className="cd-reel">
            {RESULTS.toppers.map((t, i) => (
              <li key={t.name} className="cd-dr rv" style={d(`${0.04 * i}s`)}>
                <span className={`cd-dr__fig cd-dr__fig--${t.tone}`}>
                  <span className="cd-dr__gem" aria-hidden="true" />
                  <span className="cd-dr__pic"><img src={t.src} alt="" width={460} height={460} loading="lazy" decoding="async" /></span>
                </span>
                <p className="cd-dr__n" aria-hidden="true"><small>AIR</small> {t.air}</p>
                <h3 className="cd-dr__name">{t.name}<span className="cd-vh">, All India Rank {t.air}, UPSC CSE 2025</span></h3>
                {"course" in t && typeof t.course === "string" && <p className="cd-dr__course">{t.course}</p>}
              </li>
            ))}
          </ol>
          <header className="cd-hd cd-hd--c cd-subhd">
            <SectionLabel align="center" tone="dark">Selections</SectionLabel>
            <h3 className="cd-h3 rv" style={d(".1s")}>The full record, year by year</h3>
          </header>
          <div className="dr cd-record"><ToppersRecord /></div>
          <p className="dr__cta cd-center"><Button variant="secondary" href="https://vajiramandravi.com/ias-selections-from-vajiram/" target="_blank" rel="noopener" iconEnd="arrow">View all toppers</Button></p>
        </SectionWrapper>
        </div>

        {/* the toppers' own proof: their photographs, the forms they filled when they joined, notes in their own hand */}
        <SectionWrapper id="proof" labelledBy="proofH" className="cd-sec">
          <Head id="proofH" label="Proof of results" title={RESULTS.proof.title} intro="Photographs from the centre, the forms they filled when they joined (personal details masked), and notes in their own hand." />
          <div className="cd-tabs-wrap" data-tabs="proof">
            <Tabs label="Proof" items={[
              { id: "photos", label: "Topper photos", count: PROOF_PHOTOS.length },
              { id: "videos", label: "Topper videos", count: VIDEOS.length },
              { id: "forms", label: "Admission forms", count: RESULTS.proof.forms.length },
              { id: "notes", label: "Written testimonials", count: RESULTS.proof.notes.length },
            ]} />
          </div>
          <div className="cd-railwrap">
            <ul id="proof-photos" role="tabpanel" className="cd-rail cd-shots cd-shots--photos">
              {PROOF_PHOTOS.map((g, i) => (
                <li key={i} className="cd-shot cd-shot--car" data-car>
                  <span className="cd-shot__car">
                    {g.photos.map((src, k) => <img key={src} src={src} alt={`${g.who}, photograph ${k + 1}`} loading="lazy" className={k ? "" : "on"} />)}
                    <span className="cd-shot__many">{g.photos.length} photos</span>
                  </span>
                  <p><b>{g.who}</b><span>{g.rank}</span></p>
                </li>
              ))}
            </ul>
            <ul id="proof-videos" role="tabpanel" className="cd-rail cd-shots cd-shots--vids" hidden>
              {VIDEOS.map((v) => (
                <li key={v.id} className="cd-shot cd-vid">
                  <button type="button" className="cd-vid__b" data-open="dlgVideo" data-yt={v.id} data-yt-title={`${v.name}, AIR ${v.rank}: ${v.title}`} aria-label={`Play ${v.name}, AIR ${v.rank}: ${v.title}`}>
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
                    <span className="cd-vid__play" aria-hidden="true"><svg viewBox="0 0 68 48"><path d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.3.3 34 .3 34 .3s-21.3 0-26.6 1.4c-2.9.8-5.1 3.1-5.9 6C.1 13 .1 24 .1 24s0 11 1.4 16.3c.8 2.9 3 5.2 5.9 6 5.3 1.4 26.6 1.4 26.6 1.4s21.3 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" /><path d="M27 34.5 45 24 27 13.5z" fill="#fff" /></svg></span>
                  </button>
                  <p><b>{v.name}</b><span>AIR {v.rank} · {v.kind}</span></p>
                </li>
              ))}
            </ul>
            <ul id="proof-forms" role="tabpanel" className="cd-rail cd-shots" hidden>
              {RESULTS.proof.forms.map((f) => <li key={f.who} className="cd-shot"><img src={f.src} alt={`${f.who}'s admission form, personal details blurred`} loading="lazy" /><p><b>{f.who}</b><span>{f.rank}</span></p></li>)}
            </ul>
            <ul id="proof-notes" role="tabpanel" className="cd-rail cd-shots" hidden>
              {RESULTS.proof.notes.map((n) => <li key={n.who} className="cd-shot"><img src={n.src} alt={`A note in ${n.who}'s hand`} loading="lazy" /><p><b>{n.who}</b><span>{n.rank}</span></p></li>)}
            </ul>
            <RailArrows rail="proof" />
          </div>
          <p className="cd-after rv">{SEND_PROOF.cta} <Button variant="link" size="sm" iconEnd="arrow" data-open="dlgProof">Send yours</Button></p>
        </SectionWrapper>

        {/* what students say: his homepage's postcards, then this course's rating, all its reviews and a way to write one */}
        <div className="cd-va">
        <Stories />
        <div className="cd-revbar">
          <div className="cd-revbar__in rv">
            <p className="cd-revbar__score"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>from {COURSE.rating.count} reviews by students on this course</span></p>
            <div className="cd-revbar__go">
              <Button variant="outline" size="sm" data-open="dlgReviews">Read all {COURSE.rating.count} reviews</Button>
              <Button variant="link" size="sm" iconEnd="arrow" data-open="dlgReview">Write a review</Button>
            </div>
          </div>
        </div>
        </div>

        {/* why Vajiram & Ravi: his section (the institute, its photograph, the six reasons), then how this compares with a typical course */}
        <WhyChoose />
        <SectionWrapper id="vs" labelledBy="vsH" className="cd-sec cd-beige">
          <Head id="vsH" label={COMPARE.label} title={COMPARE.title} intro={COMPARE.intro} />
          <div className="cd-cmp cd-cmp--vs rv" style={d(".1s")}>
            <table>
              <caption className="cd-vh">{COMPARE.title}</caption>
              <thead>
                <tr>
                  <td />
                  <th scope="col" className="is-here"><span className="cd-cmp__k">This course</span><span className="cd-cmp__t">Vajiram &amp; Ravi</span></th>
                  <th scope="col"><span className="cd-cmp__k">Elsewhere</span><span className="cd-cmp__t">A typical foundation course</span></th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.rows.map(([k, us, them]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td className="is-here"><span className="cd-cmp__who">Vajiram &amp; Ravi</span>{us}</td>
                    <td><span className="cd-cmp__who">A typical foundation course</span>{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cd-fine cd-center">{COMPARE.note}</p>
        </SectionWrapper>

        {/* who should join: the six, three to a row */}
        <SectionWrapper id="fit" labelledBy="fitH" className="cd-sec">
          <Head id="fitH" label={FIT.label} title={FIT.title} intro={FIT.intro} />
          <ul className="cd-fit cd-fit--wide">
            {FIT.items.map((f, i) => (
              <li key={f.title} className="rv" style={d(`${0.05 * i}s`)}>
                <Icon name={f.icon} />
                <div><h3>{f.title}</h3><p>{f.text}</p></div>
              </li>
            ))}
          </ul>
        </SectionWrapper>

        {/* fee and admission: the three ways to pay for it, then the five steps in a row */}
        <SectionWrapper id="admission" labelledBy="admissionH" className="cd-sec cd-beige">
          <Head id="admissionH" label={ADMISSION.label} title={ADMISSION.title} intro={ADMISSION.intro} />
          <ul className="cd-plans cd-plans--wide">
            {COURSE.plans.map((p) => (
              <li key={p.id} className="cd-plan">
                <p className="cd-plan__k">Classroom · {p.label}</p>
                <p className="cd-plan__fee"><b>{p.fee}</b><span>{COURSE.feeNote}</span></p>
                <p className="cd-plan__t">{p.id === "gs" ? "General Studies for Prelims and Mains, with the Mains Support and Interview Guidance programmes." : "Everything in GS only, with CSAT (Prelims Paper II) taught alongside it."}</p>
                <Button href={COURSE.enrolHref} target="_blank" rel="noopener" variant="outline" size="sm" iconEnd="arrow">Enrol in {p.label}</Button>
              </li>
            ))}
            <li className="cd-plan">
              <p className="cd-plan__k">{COURSE.online.label}</p>
              <p className="cd-plan__fee"><b>{COURSE.online.fee}</b><span>{COURSE.feeNote}</span></p>
              <p className="cd-plan__t">The same course taught LIVE to your home, at 11:00 AM or 2:30 PM. Batch started 25 August 2026.</p>
              <Button href={COURSE.online.href} target="_blank" rel="noopener" variant="outline" size="sm" iconEnd="arrow">View the online course</Button>
            </li>
          </ul>
          <h3 className="cd-subt">How to join</h3>
          <ol className="cd-steps">
            {ADMISSION.steps.map((s, i) => (
              <li key={s.title} className="rv" style={d(`${0.06 * i}s`)}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {i === 1 && <Button href={COURSE.enrolHref} target="_blank" rel="noopener" variant="link" size="sm" iconEnd="arrow" className="cd-steps__go">Open the form</Button>}
                {i === 3 && <Button variant="link" size="sm" iconEnd="arrow" className="cd-steps__go" data-open="dlgCall">Ask about finance</Button>}
              </li>
            ))}
          </ol>
          <p className="cd-after">Payment: net banking, credit or debit card, UPI or demand draft. Finance through JODO.</p>
        </SectionWrapper>

        {/* video counselling: his closing call to action's card as it is (components/sections/home/closing.jsx, v49.css .cl: the
            orange card, its glows and line lotus, the AIR 1 and AIR 2 portraits, the proof line, his button pair), with the
            counselling words */}
        <SectionWrapper id="counsel" labelledBy="counselH" compact className="cl">
          <div className="cl__card">
            <img className="cl__glow cl__glow--a" src="/assets/img/patterns/cta-glow-1.svg" alt="" width="1240" height="840" aria-hidden="true" />
            <img className="cl__glow cl__glow--b" src="/assets/img/patterns/cta-glow-2.svg" alt="" width="820" height="600" aria-hidden="true" />
            <img className="cl__lotus" src="/assets/img/brand/lotus-line.svg" alt="" width="560" height="560" aria-hidden="true" />
            <span className="cl__spot" aria-hidden="true" />
            <figure className="cl__tp cl__tp--l rv" style={d(".2s")}>
              <img src="/assets/img/toppers/cta/air1-anuj-agnihotri.webp" alt="Anuj Agnihotri, All India Rank 1, UPSC CSE 2025" width="1200" height="1200" loading="lazy" decoding="async" />
              <figcaption className="cl__tp-cap"><b>AIR 1</b><span>Anuj Agnihotri</span></figcaption>
            </figure>
            <figure className="cl__tp cl__tp--r rv" style={d(".3s")}>
              <img src="/assets/img/toppers/cta/air2-rajeshwari-suve-m.webp" alt="Rajeshwari Suve M, All India Rank 2, UPSC CSE 2025" width="1200" height="1200" loading="lazy" decoding="async" />
              <figcaption className="cl__tp-cap"><b>AIR 2</b><span>Rajeshwari Suve M</span></figcaption>
            </figure>
            <div className="cl__copy">
              <p className="cl__proof rv" style={d(".05s")}>Free video counselling, no pressure to enrol</p>
              <h2 id="counselH" className="h2 cl__h rv" style={d(".12s")}>{COUNSEL.title}</h2>
              <p className="cl__p rv" style={d(".2s")}>{COUNSEL.intro}</p>
              <p className="cl__btns rv" style={d(".28s")}>
                <Button variant="secondary" iconEnd="arrow" data-open="dlgCall">Book a video counselling call</Button>
                <Button onDark href={COURSE.phone.href}>Call {COURSE.phone.label}</Button>
              </p>
            </div>
          </div>
        </SectionWrapper>

        {/* the two foundation programmes, side by side: his tab track (Classroom, LIVE-Online) over the framed box */}
        <SectionWrapper id="programmes" labelledBy="programmesH" className="cd-sec cd-beige">
          <Head id="programmesH" label={PROGRAMMES.label} title={PROGRAMMES.title} intro={PROGRAMMES.intro} />
          <div className="cd-tabs-wrap" data-tabs="mode">
            <Tabs label="How you attend" items={PROGRAMMES.modes.map((m) => ({ id: m.id, label: m.label, count: m.courses.length }))} />
          </div>
          {/* a comparison table: the course on this page one outlined column, head to foot */}
          {PROGRAMMES.modes.map((m, mi) => (
            <div key={m.id} id={`mode-${m.id}`} role="tabpanel" className="cd-cmp" hidden={mi !== 0}>
              <table>
                <caption className="cd-vh">{`${PROGRAMMES.title} (${m.label})`}</caption>
                <thead>
                  <tr>
                    <td />
                    {m.courses.map((c) => (
                      <th key={c.name} scope="col" className={c.here ? "is-here" : undefined}>
                        <span className="cd-cmp__k">{c.here ? "This course" : c.f === "gs-11" ? "This course, online" : "Two-year programme"}</span>
                        <span className="cd-cmp__t">{c.name}</span>
                        <span className="cd-cmp__facts">{c.facts.split(" · ").map((x) => <span key={x}>{x}</span>)}</span>
                        <span className="cd-cmp__fee"><b>{c.fee}</b> incl. GST</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PROGRAMMES.rows.map((row, ri) => (
                    <tr key={row}>
                      <th scope="row">{row}</th>
                      {m.courses.map((c) => <td key={c.name} className={c.here ? "is-here" : undefined}><span className="cd-cmp__who">{c.name}</span>{c.cells[ri]}</td>)}
                    </tr>
                  ))}
                  <tr className="cd-cmp__go">
                    <td />
                    {m.courses.map((c) => (
                      <td key={c.name} className={c.here ? "is-here" : undefined}>
                        {c.here
                          ? <Button href={COURSE.enrolHref} target="_blank" rel="noopener" size="sm" iconEnd="arrow">Enrol now</Button>
                          : <Button href={c.href} target="_blank" rel="noopener" variant="outline" size="sm" iconEnd="arrow">View course</Button>}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </SectionWrapper>

        {/* the FAQ: his FAQ (title and intro at the left, the questions at the right), the questions in the reference's three topics */}
        <SectionWrapper id="faq" labelledBy="faqH" compact className="sheet sheet--pad sheet--gap faq">
          <div className="faq__l">
            <SectionLabel align="start">Questions</SectionLabel>
            <h2 id="faqH" className="h2 h2--sec rv">{FAQ_SECTION.title}</h2>
            <p className="intro rv" style={d(".08s")}>{FAQ_SECTION.intro}</p>
          </div>
          <div className="cd-faq">
            <div className="cd-tabs-wrap cd-tabs-wrap--l rv" data-tabs="faq">
              <Tabs label="Topics" items={[{ id: "all", label: "All", count: FAQ_ALL.length }, ...FAQ_GROUPS.map((g) => ({ id: g.id, label: g.tab, count: g.items.length }))]} />
            </div>
            <div className="qas" id="faqList">
              {FAQ_ALL.map((it) => <FaqItem key={it.q} item={it} className={`qa cd-faq__q cd-faq__q--${it.topic}`} style={undefined} hidden={undefined} />)}
            </div>
          </div>
        </SectionWrapper>

        {/* talk to a counsellor: his form, on paper; then where the classes are */}
        <TalkToUs />
        <ContactUs />

        {/* related courses: his course cards */}
        <SectionWrapper id="related" labelledBy="relatedH" className="cd-sec cd-beige">
          <Head id="relatedH" label={RELATED.label} title={RELATED.title} intro={RELATED.intro} />
          <div className="cd-railwrap">
            <ul className="cd-rail cd-rel" data-rail="rel">
              {RELATED.items.map((r) => (
                <li key={r.name}>
                  <CourseCard f={r.f} title={r.name} date={r.starts}
                    facts={r.facts.map((x, i) => [["dur", "time", "mode", "fee"][r.facts.length === 4 ? i : i + 2], x] as [string, string])}
                    cta={<Button href={r.href} target="_blank" rel="noopener" variant="outline" size="sm" iconEnd="arrow" className="cf-card__go">View course</Button>} />
                </li>
              ))}
            </ul>
            <RailArrows rail="rel" />
          </div>
        </SectionWrapper>

      </main>

      {/* the bar held at the foot of the screen once the enrol panel has scrolled away */}
      <div className="cd-bar" data-bar aria-hidden="true">
        <div className="cd-bar__in">
          <p className="cd-bar__c"><span>{COURSE.name}</span><b>Batch {started ? "started" : "starts"} {COURSE.starts.full}</b></p>
          <div className="cd-bar__plan"><span>Plan</span><PlanToggle /></div>
          <p className="cd-bar__fee"><span>Fee</span><b data-fee-out>{COURSE.plans[0].fee}</b></p>
          <div className="cd-bar__btns">
            <Button variant="outline" size="sm" tabIndex={-1} data-open="dlgCall">Book a call</Button>
            <Button href={COURSE.enrolHref} target="_blank" rel="noopener" size="sm" iconEnd="arrow" tabIndex={-1}>Enrol now</Button>
          </div>
        </div>
      </div>

      {/* the pop-ups (his Dialog): the counsellor's call, sending proof, a book, a topper's video, all the reviews, writing one */}
      <Dialog id="dlgCall" titleId="dlgCallH" title={CALLBACK.title} closeId="dlgCallX" list="div" listClass="cd-dlg">
        <p className="cd-dlg__p">{CALLBACK.intro}</p>
        <form className="cd-dlg__form" data-dlg-form noValidate>
          <label className="cd-field">Name<input name="name" required autoComplete="name" /></label>
          <label className="cd-field">Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
          <fieldset className="cd-field cd-field--chips"><legend>When should they call?</legend>
            {CALLBACK.times.map((x, i) => <label key={x} className="cd-chip"><input type="radio" name="when" value={x} defaultChecked={i === 3} /><span>{x}</span></label>)}
          </fieldset>
          <Button type="submit" iconEnd="arrow" fullWidth>Request a call</Button>
          <p className="cd-dlg__alt">Rather not wait? <a href={COURSE.phone.href}>Call {COURSE.phone.label}</a> or <a href="#contact" data-close>{CALLBACK.video.toLowerCase()}</a>.</p>
          <p className="cd-dlg__done" data-done hidden>Thank you. A counsellor will call you within one working day.</p>
        </form>
      </Dialog>
      <Dialog id="dlgProof" titleId="dlgProofH" title={SEND_PROOF.title} closeId="dlgProofX" list="div" listClass="cd-dlg">
        <form className="cd-dlg__form" data-dlg-form noValidate>
          <fieldset className="cd-field cd-field--chips"><legend>What would you like to send?</legend>
            <label className="cd-chip"><input type="radio" name="kind" value="scan" defaultChecked /><span>Upload a scan</span></label>
            <label className="cd-chip"><input type="radio" name="kind" value="note" /><span>Type a note</span></label>
          </fieldset>
          <label className="cd-field">Photo or scan of your admission form or note<input name="scan" type="file" accept="image/jpeg,image/png" /></label>
          <label className="cd-field">Or your note<textarea name="note" rows={3} /></label>
          <div className="cd-field-row">
            <label className="cd-field">Name<input name="name" required autoComplete="name" /></label>
            <label className="cd-field">All India Rank<input name="rank" required inputMode="numeric" /></label>
          </div>
          <div className="cd-field-row">
            <label className="cd-field">Year of the exam<input name="year" required inputMode="numeric" placeholder="2025" /></label>
            <label className="cd-field">Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
          </div>
          <label className="cd-field">Email<input name="email" type="email" required autoComplete="email" /></label>
          <label className="cd-check"><input type="checkbox" name="consent" required /><span>{SEND_PROOF.consent}</span></label>
          <p className="cd-dlg__note">{SEND_PROOF.note}</p>
          <Button type="submit" iconEnd="arrow" fullWidth>Send it</Button>
          <p className="cd-dlg__done" data-done hidden>Thank you, we have it. Our team will confirm your result and mask any personal details before anything goes on the site.</p>
        </form>
      </Dialog>
      <Dialog id="dlgBook" titleId="dlgBookH" title="The Yellow Books" closeId="dlgBookX" list="div" listClass="cd-dlg cd-dlg--book">
        <div className="cd-bookview">
          <img data-book-img src={BOOKS.books[0].src} alt="" width={340} height={476} />
          <div>
            <h4 data-book-name>{BOOKS.books[0].name}</h4>
            <p data-book-vols>{BOOKS.books[0].vols}</p>
            <p className="cd-dlg__p">Written and revised in-house against the current syllabus, posted to your address and included in the fee.</p>
            <p className="cd-dlg__note">{MATERIAL.ask}</p>
            <Button href="#contact" iconEnd="arrow" data-close>Ask for sample pages</Button>
          </div>
        </div>
      </Dialog>
      <Dialog id="dlgVideo" titleId="dlgVideoH" title="Topper video" closeId="dlgVideoX" list="div" listClass="cd-dlg cd-dlg--video">
        <div className="cd-video" data-video-box />
      </Dialog>
      <Dialog id="dlgReviews" titleId="dlgReviewsH" title={`${COURSE.rating.count} reviews of ${COURSE.name}`} closeId="dlgReviewsX" list="div" listClass="cd-dlg cd-dlg--reviews">
        <div className="cd-rvsum">
          <p className="cd-rvsum__score"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>{COURSE.rating.count} reviews</span></p>
          <ul className="cd-rvsum__bars">
            {REVIEWS.bars.map(([n, pct]) => <li key={n}><span>{n} ★</span><i style={{ "--w": `${pct}%` } as CSSProperties} /><span>{pct}%</span></li>)}
          </ul>
        </div>
        <ul className="cd-rvlist">
          {REVIEWS.items.map((r, i) => (
            <li key={i}>
              <p className="cd-rvlist__h"><b>{r.name}</b><span>{r.mode} · {r.batch} batch</span><Stars n={r.stars} /></p>
              <p className="cd-rvlist__t">{r.text}</p>
            </li>
          ))}
        </ul>
        <p className="cd-dlg__alt">Took this course? <button type="button" className="cd-linkbtn" data-open="dlgReview">Write a review</button></p>
      </Dialog>
      <Dialog id="dlgReview" titleId="dlgReviewH" title={REVIEWS.write.title} closeId="dlgReviewX" list="div" listClass="cd-dlg">
        <p className="cd-dlg__p">{REVIEWS.write.intro}</p>
        <form className="cd-dlg__form" data-dlg-form noValidate>
          <fieldset className="cd-field cd-field--chips"><legend>Your rating</legend>
            {[5, 4, 3, 2, 1].map((n) => <label key={n} className="cd-chip"><input type="radio" name="stars" value={n} defaultChecked={n === 5} /><span>{n} ★</span></label>)}
          </fieldset>
          <label className="cd-field">Your review<textarea name="text" rows={4} required /></label>
          <div className="cd-field-row">
            <label className="cd-field">Name<input name="name" required autoComplete="name" /></label>
            <label className="cd-field">Batch year<input name="batch" required inputMode="numeric" placeholder="2025" /></label>
          </div>
          <label className="cd-field">Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
          <p className="cd-dlg__note">{REVIEWS.write.note}</p>
          <Button type="submit" iconEnd="arrow" fullWidth>Send my review</Button>
          <p className="cd-dlg__done" data-done hidden>Thank you. Our team will read your review and publish it once your enrolment is confirmed.</p>
        </form>
      </Dialog>
      <AboutReveal />
      <CourseBehaviour />
    </>
  );
}

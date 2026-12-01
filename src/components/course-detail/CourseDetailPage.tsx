import type { CSSProperties, ReactNode } from "react";
import NavigationBar from "@/team-staging/components/layout/navigation-bar";
import SectionWrapper from "@/team-staging/components/ui/section-wrapper";
import SectionLabel from "@/team-staging/components/ui/section-label";
import Button from "@/team-staging/components/ui/button";
import TeamTabs from "@/team-staging/components/ui/tabs";
import Cover from "@/team-staging/components/sections/CourseFinder/Cover";
import { FaqItem } from "@/team-staging/components/sections/home/faq";
import { FAQ_SECTION, FAQ_GROUPS, FAQ_ALL } from "@/team-staging/lib/data/faq";
import { VIDEOS } from "@/team-staging/lib/data/videos";
import { educators } from "@/team-staging/lib/data/faculty";
import TalkForm from "@/team-staging/components/ui/talk-form";
import { REASONS } from "@/team-staging/lib/data/why-choose";
import { TOPPERS } from "@/team-staging/lib/data/toppers";
import ContactUs from "@/team-staging/components/sections/home/contact-us";
import TeamDialog from "@/team-staging/components/ui/dialog";
import AboutReveal from "@/components/about/AboutReveal";
import "@/components/about/about.css";
import {
  ADMISSION, BOOKS, CALLBACK, COMPARE, COUNSEL, COURSE, COURSE_FACULTY, COURSE_NAV, COURSE_STATS, FIT, HOW, INCLUDED, WHY, MATERIAL, OVERVIEW, PROGRAMMES, PROOF_PHOTOS, RELATED,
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

// the four reviews on the page: a fair sample of the 23 (two 5-star, one 4-star, one 3-star, as the breakdown runs), only from
// batches that have begun (the 2027 batch starts 24 Sep 2026), not the four best
const BEGUN = REVIEWS.items.filter((r) => r.batch !== "2027");
const SHOWN_REVIEWS = [...BEGUN.filter((r) => r.stars === 5).slice(0, 2), BEGUN.find((r) => r.stars === 4)!, BEGUN.find((r) => r.stars === 3)!];

// a topper's programmes from his record (lib/data/toppers: "c", comma separated), named as his record names them
const programmesOf = (c?: string) => (c || "").split(/,\s*|\s+&\s+/).map((x) => x.trim()).filter(Boolean)
  .map((x) => x.replace(/^IGP$/i, "Interview Guidance Programme").replace(/\bIGP\b/g, "Interview Guidance Programme").replace(/Prelims Cum Mains/g, "Prelims-cum-Mains"));

// the index's anchors on this page: his homepage sheets style #toppers and #faq, so the sections here take other ids
const NAV_ID: Record<string, string> = { toppers: "results", faq: "questions" };

const started = false;   // the client's reference page presents its batches as upcoming (user, 1 Dec 2026)

function Head({ label, title, intro, id, center = true, action, em }: { label: string; title: string; intro?: string; id: string; center?: boolean; action?: ReactNode; em?: string }) {
  const at = em ? title.indexOf(em) : -1;
  const t = at < 0 ? title : <>{title.slice(0, at)}<em>{em}</em>{title.slice(at + em!.length)}</>;
  // in the column: his listing pages' group heading (courses, upcoming batches), quiet, no cartouche label; a section's own action
  // (his text link, as "View all batches") sits at the heading's right, not left as a line under the content
  if (!center) return (
    <header className={`cf-group__head cd-gh rv${action ? " cd-gh--act" : ""}`}>
      <div>
        <h2 id={id} className="cf-group__t">{t}</h2>
        {intro && <p className="cf-group__sub">{intro}</p>}
      </div>
      {action && <div className="cd-gh__act">{action}</div>}
    </header>
  );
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

export default function CourseDetailPage() {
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
            {/* his motifs, quiet: a faint mandala ring behind the title */}
            <span className="cd-head__mandala" aria-hidden="true" />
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
          <aside className="cd-buy" aria-labelledby="buyH">
            <div className="cd-buy__stick">
            <div id="fee" className="cd-buy__card">
              <div className="cd-buy__body">
                <p className="cd-buy__k">{COURSE.family} · Prelims cum Mains</p>
                <h2 id="buyH" className="cd-buy__t">{COURSE.name}</h2>
                <ul className="cd-ticks cd-buy__inc">{COURSE.includes.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="cd-buy__choose">
                  <h3 className="cd-buy__lab">Choose your batch</h3>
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
                </div>
                <p className="cd-buy__fee"><b data-fee-out>{COURSE.plans[0].fee}</b><span>{COURSE.feeNote}</span></p>
                <div className="cd-buy__go">
                  <Button href={COURSE.batches[0].href} target="_blank" rel="noopener" iconEnd="arrow" fullWidth data-enrol>Enrol now</Button>
                </div>
                <div className="cd-buy__more">
                  <Button variant="link" size="xs" iconEnd="arrow" data-open="dlgCall">Book a counselling call</Button>
                  <a className="cd-buy__tel" href={COURSE.phone.href}>or call {COURSE.phone.label}</a>
                </div>
              </div>
            </div>
            </div>
            {/* his courses page's help card (.cf-help, in his sidebar under the index): here in the sidebar under the fee card, where
                the fee card stops holding at the column's end (phones show it in the column, #counsel) */}
            <div className="cf-help cd-railhelp">
              <p className="cf-help__k">Talk to us</p>
              <p className="cf-help__t">{COUNSEL.title}</p>
              <p className="cf-help__p">{COUNSEL.intro}</p>
              <Button iconEnd="arrow" fullWidth data-open="dlgCall">Book a video counselling call</Button>
            </div>
          </aside>

          <div className="cd-body">
            {/* the in-page index, held under the header down the column */}
            <div className="cd-toc-slot" data-toc-slot>
              <nav className="cd-toc" aria-label="On this page" data-toc>
                <div className="cd-toc__in">
                  <p className="cd-toc__name" aria-hidden="true">{COURSE.name}</p>
                  <div className="cd-toc__links">
                    {COURSE_NAV.map(([id, label]) => <a key={id} href={`#${NAV_ID[id] ?? id}`} data-toc-link={NAV_ID[id] ?? id}>{label}</a>)}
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
              <Head id="overviewH" label={OVERVIEW.label} title={OVERVIEW.title} em="Mains and the interview" center={false} />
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
              <Head id="syllabusH" label={SYLLABUS.label} title={SYLLABUS.title} intro={SYLLABUS.intro} center={false} action={<Button variant="link" size="sm" iconEnd="arrow" data-open="dlgCall">Ask for the teaching plan</Button>} />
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
            </section>

            {/* the schedule: the phases down a timeline, each in its family's ticket colour, then a normal day */}
            <section id="schedule" aria-labelledby="scheduleH" className="cd-blk">
              <Head id="scheduleH" label={SCHEDULE.label} title={SCHEDULE.title} intro={SCHEDULE.intro} center={false} />
              <ol className="cd-tl">
                {SCHEDULE.phases.map((p, i) => (
                  <li key={p.title} className="rv" style={{ "--d": `${0.04 * i}s`, "--c": SCHEDULE.fams[p.fam] } as CSSProperties}>
                    <span className="cd-tl__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div className="cd-tl__b">
                      {p.unlock
                        ? <p className="cd-tl__free"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 7.7-1.5" /></svg><span><b>Free</b> {p.when.replace(/^On /, "on ")}</span></p>
                        : <p className="cd-tl__k">{p.when}</p>}
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {/* a normal day, read as a day: the class at its time, the daily work after it, then what comes along the way
                  (the same rows, grouped by how often they happen, not six boxes under caps labels) */}
              <div className="cd-day2 rv" style={d(".1s")}>
                <div className="cd-day2__hd"><h3>{SCHEDULE.day.title}</h3><p>{SCHEDULE.day.note}</p></div>
                <div className="cd-day2__cols">
                  <div>
                    <p className="cd-day2__t">Every day</p>
                    <p className="cd-day2__time"><b>{SCHEDULE.day.rows[0][0]}</b><span>{SCHEDULE.day.rows[0][1]}</span></p>
                    <ul>{SCHEDULE.day.rows.slice(1).filter(([k]) => k === "Daily").map(([, v]) => <li key={v}>{v}</li>)}</ul>
                  </div>
                  <div>
                    <p className="cd-day2__t">Along the way</p>
                    <ul>{SCHEDULE.day.rows.slice(1).filter(([k]) => k !== "Daily").map(([k, v]) => <li key={v}>{v}<small>{k}</small></li>)}</ul>
                  </div>
                </div>
              </div>
            </section>


            {/* ==== the course, continued in the column beside the fee card (1 Dec 2026: every section about this course reads as
                 part of one document, quiet modules in his tokens; the loud homepage showpieces are left out of it) ==== */}
            {/* who teaches: the course's subjects and their teachers (his faculty data; the rest are the client's to confirm) */}
            <section id="teachers" aria-labelledby="facultyH" className="cd-blk">
              <Head id="facultyH" label="Faculty" title="Who teaches this course" intro="Each General Studies subject is taught by a subject specialist. Your counsellor can tell you who takes each subject in your batch." center={false} />
              <ul className="cd-teach">
                {COURSE_FACULTY.map((f, i) => {
                  const t = educators.find((e) => e.name === f.name);
                  return (
                    <li key={f.name} className="rv" style={d(`${0.04 * i}s`)}>
                      {/* his faculty card: the portrait first, the name in the serif, the subject, his gold hairline, the facts as a sentence */}
                      {t && <span className="cd-teach__pic"><img src={t.photo} alt="" width={300} height={300} loading="lazy" /></span>}
                      <div className="cd-teach__b">
                        <h3>{f.name}</h3>
                        <p className="cd-teach__s">{f.subjects.join(", ")}</p>
                        {t && <p className="cd-teach__m">{[t.experience, t.qualifications?.replace(/^([^,]+),\s*(.+)$/, "$1 in $2")].filter(Boolean).join(". ")}.</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>


            {/* how it helps: the four words, each with its line */}
            <section id="how" aria-labelledby="howH" className="cd-blk">
              <Head id="howH" label={HOW.label} title={HOW.title} intro={HOW.intro} center={false} />
              <ol className="cd-how">
                {HOW.steps.map((x, i) => (
                  <li key={x.word} className="rv" style={d(`${0.05 * i}s`)}>
                    <span className="cd-how__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{x.word}</h3><p>{x.text}</p></div>
                  </li>
                ))}
              </ol>
            </section>

            {/* study material: the Yellow Books (each opens for a closer look), then the sample pages in the reader */}
            <section id="material" aria-labelledby="materialH" className="cd-blk">
              <Head id="materialH" label={BOOKS.label} title={BOOKS.title} intro={BOOKS.intro} center={false} />
              <ul className="cd-books">
                {BOOKS.books.map((b, i) => (
                  <li key={b.name} className="rv" style={d(`${0.03 * i}s`)}>
                    <button type="button" className="cd-books__open" data-open="dlgBook" data-book-src={b.src} data-book-name={b.name} data-book-vols={b.vols} aria-label={`Open ${b.name}`}>
                      <img src={b.src} alt={`${b.name}, Vajiram & Ravi General Studies`} loading="lazy" width={340} height={476} />
                    </button>
                    <p><b>{b.name}</b><span>{b.vols}</span></p>
                  </li>
                ))}
              </ul>
              <h3 className="cd-subt cd-subt--l" id="readerH">{MATERIAL.reader.title}</h3>
              <p className="cd-subp">{MATERIAL.reader.intro}</p>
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
            </section>

            {/* results: the institute's figures for CSE 2025 (his words), the top ten, the full record on the toppers page */}
            <div className="cd-chap rv" aria-hidden="true"><SectionLabel align="center" reveal={false}>The results</SectionLabel></div>
            <section id="results" aria-labelledby="ranksBH" className="cd-blk">
              <Head id="ranksBH" label="Results" title="Results from Vajiram & Ravi classrooms" em="Vajiram & Ravi classrooms" intro="In UPSC CSE 2025, all ten of the top ten ranks and 36 of the top 50 were prepared with Vajiram & Ravi, and a Vajiram & Ravi student has been AIR 1 in every UPSC result since 2016." center={false} action={<Button href="https://vajiramandravi.com/ias-selections-from-vajiram/" target="_blank" rel="noopener" variant="link" size="sm" iconEnd="arrow">View all toppers</Button>} />
              <ul className="cd-figs cd-figs--sm" aria-label="Results at a glance">
                <li className="rv"><b>10/10</b><span>Top ten, CSE 2025</span></li>
                <li className="rv" style={d(".05s")}><b>36/50</b><span>Top fifty, CSE 2025</span></li>
                <li className="rv" style={d(".1s")}><b>AIR 1</b><span>Every year since 2016</span></li>
              </ul>
              {/* the shield clips (his Toppers section defines them) for the cards' portraits */}
              <svg className="pd__defs" width="0" height="0" aria-hidden="true" focusable="false">
                <clipPath id="cdPhotoTall" clipPathUnits="objectBoundingBox"><path d="M-.4 0H1.4V.33610H.95555V.72641C.95555 .77699 .77906 .88738 .49904 .96006C.21903 .88738 .04445 .77699 .04445 .72641V.33610H-.4Z" /></clipPath>
              </svg>
              {/* the top ten as his toppers cards (the shield, the cut-out portrait, AIR, the name, and the programmes each took,
                  from his record); those who took this course are marked */}
              <ol className="cd-shields">
                {RESULTS.toppers.map((t, i) => {
                  const rec = TOPPERS.find((x: { y: number; r: number }) => x.y === 2025 && x.r === t.air) as { c?: string } | undefined;
                  const progs = programmesOf(rec?.c);
                  const mine = progs.some((x) => /general studies/i.test(x));
                  return (
                    <li key={t.name} className={`cd-dr rv${mine ? " is-course" : ""}`} style={d(`${0.04 * i}s`)}>
                      <span className={`cd-dr__fig cd-dr__fig--${i % 2 ? "pre" : "gs"}`}>
                        <span className="cd-dr__gem" aria-hidden="true" />
                        <span className="cd-dr__pic"><img src={t.src} alt="" width={460} height={460} loading="lazy" decoding="async" /></span>
                      </span>
                      <p className="cd-dr__n" aria-hidden="true"><small>AIR</small> {t.air}</p>
                      <h3 className="cd-dr__name">{t.name}<span className="cd-vh">, All India Rank {t.air}, UPSC CSE 2025</span></h3>
                      {progs.length > 0 && <p className="cd-dr__prog">{progs[0]}{progs.length > 1 ? ` +${progs.length - 1} more` : ""}</p>}
                      {mine && <p className="cd-dr__this cd-hand"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M37 21C27 21 13 17 6 5M6 5l-1 8M6 5l8 2" /></svg>took this very course</p>}
                    </li>
                  );
                })}
              </ol>
            </section>


            {/* proof: the toppers' photographs, videos, admission forms and notes */}
            <section id="proof" aria-labelledby="proofH" className="cd-blk">
              <Head id="proofH" label="Proof of results" title={RESULTS.proof.title} intro="Photographs from the centre, the forms they filled when they joined (personal details masked), and notes in their own hand." center={false} action={<Button variant="link" size="sm" iconEnd="arrow" data-open="dlgProof">Send your result</Button>} />
              <div className="cd-tabs-wrap" data-tabs="proof">
                <Tabs label="Proof" items={[
                  { id: "photos", label: "Photos", count: PROOF_PHOTOS.length },
                  { id: "videos", label: "Videos", count: VIDEOS.length },
                  { id: "forms", label: "Admission forms", count: RESULTS.proof.forms.length },
                  { id: "notes", label: "Notes", count: RESULTS.proof.notes.length },
                ]} />
              </div>
              <ul id="proof-photos" role="tabpanel" className="cd-tiles cd-tiles--photo">
                {PROOF_PHOTOS.map((g, i) => (
                  <li key={`${g.who}-${i}`}>
                    {/* a photograph is seen at this size; no pop-up (user 1 Dec 2026, "no need to click and view") */}
                    <span className="cd-tile cd-tile--still">
                      <span className="cd-tile__f"><img src={g.photos[0]} alt={`${g.who}, ${g.rank}`} loading="lazy" /></span>
                    </span>
                    <p className="cd-tile__c"><b>{g.who}</b><span>{g.rank}</span></p>
                  </li>
                ))}
              </ul>
              <ul id="proof-videos" role="tabpanel" className="cd-tiles cd-tiles--video" hidden>
                {VIDEOS.map((v) => (
                  <li key={v.id}>
                    <button type="button" className="cd-tile" data-open="dlgVideo" data-yt={v.id} data-yt-title={`${v.name}, AIR ${v.rank}: ${v.title}`} aria-label={`Play ${v.name}, AIR ${v.rank}: ${v.title}`}>
                      <span className="cd-tile__f"><img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} /></span>
                      <span className="cd-tile__go" aria-hidden="true">Play</span>
                    </button>
                    <p className="cd-tile__c"><b>{v.name}</b><span>AIR {v.rank} · {v.kind}</span></p>
                  </li>
                ))}
              </ul>
              <ul id="proof-forms" role="tabpanel" className="cd-tiles cd-tiles--doc" hidden>
                {RESULTS.proof.forms.map((f, i) => (
                  <li key={`${f.who}-${i}`}>
                    <button type="button" className="cd-tile" data-open="dlgImage" data-img={f.src} data-img-cap={`${f.who}'s admission form, ${f.rank} (personal details masked)`} aria-label={`View ${f.who}'s admission form`}>
                      <span className="cd-tile__f"><img src={f.src} alt="" loading="lazy" /></span>
                      <span className="cd-tile__go" aria-hidden="true">View</span>
                    </button>
                    <p className="cd-tile__c"><b>{f.who}</b><span>{f.rank}</span></p>
                  </li>
                ))}
              </ul>
              <ul id="proof-notes" role="tabpanel" className="cd-tiles cd-tiles--doc" hidden>
                {RESULTS.proof.notes.map((n, i) => (
                  <li key={`${n.who}-${i}`}>
                    <button type="button" className="cd-tile" data-open="dlgImage" data-img={n.src} data-img-cap={`A note in ${n.who}'s hand, ${n.rank}`} aria-label={`View ${n.who}'s note`}>
                      <span className="cd-tile__f"><img src={n.src} alt="" loading="lazy" /></span>
                      <span className="cd-tile__go" aria-hidden="true">View</span>
                    </button>
                    <p className="cd-tile__c"><b>{n.who}</b><span>{n.rank}</span></p>
                  </li>
                ))}
              </ul>
            </section>

            {/* reviews: the rating, its breakdown and the first reviews from the course's students; all 23 and writing one in pop-ups */}
            <section id="reviews" aria-labelledby="reviewsH" className="cd-blk">
              <Head id="reviewsH" label="Student reviews" title="What students of this course say" em="of this course" intro={REVIEWS.intro} center={false} />
              <div className="cd-rv">
                <div className="cd-rv__sum">
                  <p className="cd-rv__score"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>{COURSE.rating.count} reviews</span></p>
                  <ul className="cd-rvsum__bars">
                    {REVIEWS.bars.map(([n, pct]) => <li key={n}><span>{n} ★</span><i style={{ "--w": `${pct}%` } as CSSProperties} /><span>{Math.round((pct * COURSE.rating.count) / 100)}</span></li>)}
                  </ul>
                  <div className="cd-rv__acts">
                    <Button variant="outline" size="sm" fullWidth data-open="dlgReviews">Read all {COURSE.rating.count} reviews</Button>
                    <Button variant="link" size="xs" iconEnd="arrow" data-open="dlgReview">Write a review</Button>
                  </div>
                </div>
                <ul className="cd-rv__list">
                  {SHOWN_REVIEWS.map((r, i) => (
                    <li key={i} className="rv" style={d(`${0.05 * i}s`)}>
                      <Stars n={r.stars} />
                      <p className="cd-rv__t"><span className="cd-rv__q" aria-hidden="true">“</span>{r.text}</p>
                      <p className="cd-rv__by"><b>{r.name}</b><span>{r.mode} · {r.batch} batch</span></p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* why Vajiram & Ravi: the six reasons, each with its drawn icon */}
            <div className="cd-chap rv" aria-hidden="true"><SectionLabel align="center" reveal={false}>Why Vajiram &amp; Ravi</SectionLabel></div>
            <section id="why-us" aria-labelledby="whyH" className="cd-blk">
              <Head id="whyH" label="Why Vajiram & Ravi" title={WHY.title} em="works" intro={WHY.intro} center={false} />
              <ul className="cd-fit">
                {REASONS.map((r, i) => (
                  <li key={r.t} className="rv" style={d(`${0.05 * i}s`)}>
                    <Icon name={r.icon in ICONS ? r.icon : "notes"} />
                    <div><h3>{r.t}</h3><p>{r.d}</p></div>
                  </li>
                ))}
              </ul>
            </section>

            {/* how this compares with a typical foundation course */}
            <section id="vs" aria-labelledby="vsH" className="cd-blk">
              <Head id="vsH" label={COMPARE.label} title={COMPARE.title} intro={COMPARE.intro} center={false} />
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
              <p className="cd-fine">{COMPARE.note}</p>
            </section>

            {/* who should join */}
            <section id="fit" aria-labelledby="fitH" className="cd-blk">
              <Head id="fitH" label={FIT.label} title={FIT.title} intro={FIT.intro} center={false} />
              {/* the student this is built for: the six statements in one warm panel, each with its drawn icon; to read, not to tick
                  (empty rings read as checkboxes, user 1 Dec 2026) */}
              <div className="cd-who2 rv">
                <ul>
                  {FIT.items.map((f) => (
                    <li key={f.title}>
                      <Icon name={f.icon} />
                      <div><h3>{f.title}</h3><p>{f.text}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* fee and how to join: the fee options, then the five steps */}
            <div className="cd-chap rv" aria-hidden="true"><SectionLabel align="center" reveal={false}>Joining</SectionLabel></div>
            <section id="admission" aria-labelledby="admissionH" className="cd-blk">
              <Head id="admissionH" label={ADMISSION.label} title={ADMISSION.title} em="how to join" intro={ADMISSION.intro} center={false} />
              <ul className="cd-plans">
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
              <h3 className="cd-subt cd-subt--l">How to join</h3>
              <ol className="cd-steps cd-steps--col">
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
            </section>

            {/* video counselling: a quiet panel in the column (the reference's banner, without the homepage's closing card) */}
            <section id="counsel" aria-labelledby="counselH" className="cd-blk">
              <div className="cf-help cd-cfhelp rv">
                <p className="cf-help__k">Talk to us</p>
                <h2 id="counselH" className="cf-help__t">{COUNSEL.title}</h2>
                <p className="cf-help__p">{COUNSEL.intro}</p>
                <Button iconEnd="arrow" fullWidth data-open="dlgCall">Book a video counselling call</Button>
              </div>
            </section>

            {/* the two foundation programmes, side by side */}
            <section id="programmes" aria-labelledby="programmesH" className="cd-blk">
              <Head id="programmesH" label={PROGRAMMES.label} title={PROGRAMMES.title} intro={PROGRAMMES.intro} center={false} />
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
            </section>

            {/* the FAQ: the questions in the reference's three topics (his tab track filters them; his FAQ rows) */}
            <section id="questions" aria-labelledby="faqH" className="cd-blk">
              <Head id="faqH" label="Questions" title={FAQ_SECTION.title} intro={FAQ_SECTION.intro} center={false} />
              <div className="cd-tabs-wrap rv" data-tabs="faq">
                <Tabs label="Topics" items={[{ id: "all", label: "All", count: FAQ_ALL.length }, ...FAQ_GROUPS.map((g) => ({ id: g.id, label: g.tab, count: g.items.length }))]} />
              </div>
              <div className="qas cd-qas" id="courseFaqList">
                {FAQ_ALL.map((it) => <FaqItem key={it.q} item={it} className={`qa cd-faq__q cd-faq__q--${it.topic}`} style={undefined} hidden={undefined} />)}
              </div>
            </section>

            {/* talk to a counsellor: his form, on its paper, as the column's last part */}
            <section id="contact" aria-labelledby="counH" className="cd-blk">
              {/* his /contact page: the heading beside the form (no empty half beside a narrow form); no phone line here,
                  the fee card beside it already carries the number */}
              <div className="cd-talkwrap">
                <div className="cd-talkwrap__side">
                  <Head id="counH" label="Talk to us" title="Talk to a counsellor" em="counsellor" intro="Schedule a free call with a counsellor to answer your questions, with no pressure to enrol." center={false} />
                </div>
                <TalkForm className="rv cd-talk" style={undefined} />
              </div>
            </section>
          </div>
        </div>

        {/* the centre, and the other programmes: full width at the page's end */}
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
      <Dialog id="dlgImage" titleId="dlgImageH" title="Proof of results" closeId="dlgImageX" list="div" listClass="cd-dlg cd-dlg--image">
        <figure className="cd-imgview"><img data-img-out src={PROOF_PHOTOS[0].photos[0]} alt="" /><figcaption data-img-cap-out /></figure>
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

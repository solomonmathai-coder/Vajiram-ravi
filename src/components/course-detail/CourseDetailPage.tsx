import type { CSSProperties, ReactNode } from "react";
import NavigationBar from "@/team-staging/components/layout/navigation-bar";
import PageHero from "@/team-staging/components/ui/page-hero";
import SectionWrapper from "@/team-staging/components/ui/section-wrapper";
import SectionLabel from "@/team-staging/components/ui/section-label";
import Button from "@/team-staging/components/ui/button";
import TeamTabs from "@/team-staging/components/ui/tabs";
import Cover from "@/team-staging/components/sections/CourseFinder/Cover";
import WhyChoose from "@/team-staging/components/sections/home/why-choose";
import Faq from "@/team-staging/components/sections/home/faq";
import TalkToUs from "@/team-staging/components/sections/home/talk-to-us";
import ContactUs from "@/team-staging/components/sections/home/contact-us";
import Closing from "@/team-staging/components/sections/home/closing";
import ToppersRecord from "@/team-staging/components/sections/home/toppers-record";
import VideoStories from "@/team-staging/components/sections/home/video-stories";
import Stories from "@/team-staging/components/sections/home/stories";
import TeamDialog from "@/team-staging/components/ui/dialog";
import AboutReveal from "@/components/about/AboutReveal";
import ValuesPanels from "@/components/about/ValuesPanels";
import "@/components/about/about.css";
import {
  ADMISSION, BOOKS, CALLBACK, COMPARE, COURSE, COURSE_NAV, COURSE_STATS, FIT, HOW, INCLUDED, MATERIAL, PROGRAMMES, PROOF_PHOTOS, RELATED,
  RESULTS, REVIEWS, SCHEDULE, SEND_PROOF, SYLLABUS,
} from "@/data/course-detail";
import { ICONS } from "./icons";
import CourseBehaviour from "./CourseBehaviour";
import "./course-detail.css";

/**
 * The course detail page (/courses/upsc-gs-course). The client's reference page gives its words (30 Nov 2026); it is built from the
 * team site's own staging components as they are (abhishekps-web/vajiram-ravi, copied by scripts/copy-team-parts.py --staging into
 * src/team-staging) and his stylesheets (public/team-staging/css, his cascade order), so its type, spacing, buttons and motion are
 * his (user, 30 Nov 2026: "use the same components as it is"):
 *   - his header, page head (PageHero, as the courses page), "Why Vajiram & Ravi" (the overview and six reasons, in its data copy),
 *     toppers reel, FAQ (the course's questions, in its data copy), Talk to us, Contact us, closing call to action and footer
 *   - his courses page's featured panel and course cards (.cf-feat, .cf-card with its Cover) for enrolling, the schedule and related
 *     courses; his tab track (Tabs); his FAQ rows (.qas .qa) for the syllabus
 *   - the About page's photograph panels for the four words
 *   - a few parts drawn here in his tokens (the figures row, the shelf, the proof, the reviews' postcards, who should join, the
 *     comparison's framed box, the admission steps): course-detail.css
 * The batch ticket is kept for upcoming batches only (user, 30 Nov 2026); this batch has started, so its card is a course card.
 */

// his stylesheets: the base layers in his order (lib/css-layers.mjs BASE_CSS), then the section sheets this page uses
const CSS = ["buttons", "tabs", "progress-bar", "v25", "v26", "v27", "v28", "v43", "v45", "v46", "v48", "v49", "course-finder", "podium"];
const FONTS = "https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Geist:wght@500&family=Hanken+Grotesk:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,300;1,6..72,400;1,6..72,500&family=Mukta:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap";

// his Tabs is untyped (a .jsx copy): its props are as he uses them
const Tabs = TeamTabs as unknown as (p: { label: string; items: { id: string; label: string; count?: number }[] }) => ReactNode;

// his Dialog (components/ui/dialog): a <dialog> with its head and close button; its body is `list` (here a div)
const Dialog = TeamDialog as unknown as (p: { id: string; titleId: string; title: string; closeId: string; list?: string; listClass?: string; className?: string; children: ReactNode }) => ReactNode;

const d = (s: string) => ({ "--d": s }) as CSSProperties;
const started = new Date(2026, 8, 24) <= new Date();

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
    {[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= Math.round(n) ? "on" : ""} aria-hidden="true">★</i>)}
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
        {/* the head: his PageHero, as on the courses page */}
        <PageHero id="courseHero" crumbs={[["/", "Home"], ["/courses", "Courses"], [null, COURSE.name]]} eyebrow={`${COURSE.family} · Prelims cum Mains`} title={COURSE.name}>
          {COURSE.lede}
        </PageHero>

        {/* enrol: the courses page's featured panel, the classroom and LIVE-Online batches as its course cards */}
        <SectionWrapper id="fee" labelledBy="enrolH" tight className="cd-enrol">
          <div className="cf-feat">
            <div className="cd-enrol__hd">
              <h2 id="enrolH" className="cf-feat__t">Join the 2027 batch</h2>
              <a className="cd-pill cd-pill--dark" href="#stories"><b>{COURSE.rating.score}</b><Stars n={COURSE.rating.score} /><span>{COURSE.rating.count} reviews</span></a>
            </div>
            <div className="cf-feat__car">
              <div className="cf-feat__grid cd-enrol__grid">
                <CourseCard f="gs-11" title="GS Prelims & Mains Classroom Programme" date={COURSE.starts.full} className="cd-enrol__main"
                  facts={[["dur", "11 Months"], ["time", "11:00 AM to 1:30 PM"], ["mode", "Classroom, New Delhi"], ["fee", <><b data-fee-out>{COURSE.plans[0].fee}</b> incl. GST</>]]}
                  cta={<Button href={COURSE.enrolHref} target="_blank" rel="noopener" variant="primary" size="sm" iconEnd="arrow" className="cf-card__go">Enrol now</Button>}>
                  <PlanToggle />
                </CourseCard>
                <CourseCard f="gs-11" title="GS Prelims & Mains LIVE-Online Programme" date="25 August 2026"
                  facts={[["dur", "11 Months"], ["time", "11:00 AM or 2:30 PM"], ["mode", "LIVE-Online"], ["fee", "₹1,60,000 incl. GST"]]}
                  cta={<Button href={COURSE.online.href} variant="outline" size="sm" iconEnd="arrow" className="cf-card__go">View course</Button>} />
                <aside className="cd-enrol__help">
                  <p className="cd-enrol__k">Talk to us</p>
                  <h3>Not sure which batch fits?</h3>
                  <p>A counsellor will tell you honestly whether this is the right stage for you, and whether online or classroom suits how you study.</p>
                  <ul className="cd-enrol__list">
                    <li>Which plan fits: GS only, or GS with CSAT</li>
                    <li>Classroom in New Delhi, or LIVE-Online</li>
                    <li>The fee, finance through JODO and documents</li>
                  </ul>
                  <Button iconEnd="arrow" fullWidth data-open="dlgCall">Book a video counselling call</Button>
                  <a className="cd-enrol__call" href={COURSE.phone.href}>or call {COURSE.phone.label}</a>
                </aside>
              </div>
            </div>
          </div>
          {/* the figures: the homepage intro's row */}
          <ul className="cd-figs" aria-label="The course at a glance">
            {COURSE_STATS.map((s, i) => (
              <li key={s.label} className="rv" style={d(`${0.05 + i * 0.07}s`)}><b data-fig={s.fig}>{s.fig}</b><span>{s.label}</span></li>
            ))}
          </ul>
        </SectionWrapper>

        {/* the in-page index: the courses page's filter bar */}
        <nav className="cd-toc" aria-label="On this page" data-toc>
          <div className="cd-toc__in">
            {COURSE_NAV.map(([id, label]) => <a key={id} href={`#${id}`} data-toc-link={id}>{label}</a>)}
          </div>
        </nav>

        {/* overview and why it works: his "Why Vajiram & Ravi" (its data copy holds the course's words) */}
        <div id="overview" className="cd-anchor"><WhyChoose /></div>

        {/* the four words: the About page's photograph panels */}
        <SectionWrapper id="how" labelledBy="howH" className="cd-sec cd-beige">
          <Head id="howH" label={HOW.label} title={HOW.title} intro={HOW.intro} />
          <div className="ab-page cd-vals"><ValuesPanels items={HOW.steps.map((s) => ({ title: s.word, text: s.text, photo: s.photo }))} /></div>
        </SectionWrapper>

        {/* what's included: his tab track over the cards */}
        <SectionWrapper id="included" labelledBy="includedH" className="cd-sec">
          <Head id="includedH" label={INCLUDED.label} title={INCLUDED.title} intro={INCLUDED.intro} />
          <div className="cd-tabs-wrap rv" style={d(".24s")} data-tabs="inc">
            <Tabs label="What's included" items={INCLUDED.tabs.map((t) => ({ id: t.id, label: t.label }))} />
          </div>
          {INCLUDED.tabs.map((t, i) => (
            <div key={t.id} id={`inc-${t.id}`} role="tabpanel" className={`cd-inc cd-inc--${t.cards.length}`} hidden={i !== 0}>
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
        </SectionWrapper>

        {/* the syllabus: his FAQ's rows (.qas .qa, components/ui/accordion) */}
        <SectionWrapper id="syllabus" labelledBy="syllabusH" className="cd-sec cd-beige">
          <Head id="syllabusH" label={SYLLABUS.label} title={SYLLABUS.title} intro={SYLLABUS.intro} />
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
          <p className="cd-after rv">Want the week-by-week teaching plan? <Button href="#contact" variant="link" size="sm" iconEnd="arrow">Ask a counsellor</Button></p>
        </SectionWrapper>

        {/* the schedule: the phases as his course cards, in a rail */}
        <SectionWrapper id="schedule" labelledBy="scheduleH" className="cd-sec">
          <Head id="scheduleH" label={SCHEDULE.label} title={SCHEDULE.title} intro={SCHEDULE.intro} />
          <div className="cd-railwrap">
            <ol className="cd-rail cd-phases" data-rail="phases">
              {SCHEDULE.phases.map((p, i) => (
                <li key={p.title} className="cf-card cd-ph">
                  <span className="cf-card__pic">
                    <span className="cf-cover" style={{ "--ticket": SCHEDULE.fams[p.fam] } as CSSProperties}>
                      <span className="cf-cover__art"><img src={p.art} alt="" loading="lazy" /></span>
                      <span className="cf-cover__k">{p.when}</span>
                      <span className="cf-cover__t">{p.title}</span>
                    </span>
                  </span>
                  <div className="cf-card__body"><p className="cd-ph__p">{p.text}</p></div>
                  <div className="cf-card__ft">
                    <div className="cf-card__start"><span><small>Phase</small><b>{String(i + 1).padStart(2, "0")} of {String(SCHEDULE.phases.length).padStart(2, "0")}</b></span></div>
                    <span className={`cd-ph__tag${p.unlock ? " cd-ph__tag--free" : ""}`}>{p.unlock ? "Unlocks free" : "In the course"}</span>
                  </div>
                </li>
              ))}
            </ol>
            <RailArrows rail="phases" />
          </div>
          <div className="cd-day cd-paper rv" style={d(".1s")}>
            <div className="cd-day__hd"><h3>{SCHEDULE.day.title}</h3><p>{SCHEDULE.day.note}</p></div>
            <ul>{SCHEDULE.day.rows.map(([k, v], i) => <li key={i}><b>{k}</b><span>{v}</span></li>)}</ul>
          </div>
        </SectionWrapper>

        {/* the Yellow Books, on the homepage Programmes shelf; each opens for a closer look (the reference's "Read the material") */}
        <SectionWrapper id="material" labelledBy="materialH" className="cd-sec cd-beige">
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
        <SectionWrapper id="reader" labelledBy="readerH" className="cd-sec">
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
        <SectionWrapper id="toppers" labelledBy="ranksH" className="cd-sec cd-beige cd-ranks">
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
              </li>
            ))}
          </ol>
          <header className="cd-hd cd-hd--c cd-subhd">
            <SectionLabel align="center" tone="dark">Selections</SectionLabel>
            <h3 className="cd-h3 rv" style={d(".1s")}>The full record, year by year.</h3>
          </header>
          <div className="dr cd-record"><ToppersRecord /></div>
          <p className="dr__cta cd-center"><Button variant="secondary" href="https://vajiramandravi.com/ias-selections-from-vajiram/" target="_blank" rel="noopener" iconEnd="arrow">View all toppers</Button></p>
        </SectionWrapper>

        {/* the toppers' own proof: their photographs, the forms they filled when they joined, notes in their own hand */}
        <SectionWrapper id="proof" labelledBy="proofH" className="cd-sec">
          <Head id="proofH" label="Proof" title={RESULTS.proof.title} intro="Photographs from the centre, the forms they filled when they joined (personal details masked), and notes in their own hand." />
          <div className="cd-tabs-wrap" data-tabs="proof">
            <Tabs label="Proof" items={[
              { id: "photos", label: "Topper photos", count: PROOF_PHOTOS.length },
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

        {/* the toppers on camera: his homepage's videos rail (each plays in his dialog) */}
        <VideoStories />

        {/* what students say: his homepage's "Hear it from our students" postcards, as they are */}
        <Stories />

        {/* who should join: the homepage's paper cards with the drawn icons */}
        <SectionWrapper id="fit" labelledBy="fitH" className="cd-sec cd-beige">
          <Head id="fitH" label={FIT.label} title={FIT.title} intro={FIT.intro} />
          <ul className="cd-cards3">
            {FIT.items.map((f, i) => (
              <li key={f.title} className="cd-paper cd-pcard rv" style={d(`${0.05 * i}s`)}>
                <span className="cd-pcard__ic"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </SectionWrapper>

        {/* the comparison: the toppers record's framed box */}
        <SectionWrapper id="compare" labelledBy="compareH" className="cd-sec">
          <Head id="compareH" label={COMPARE.label} title={COMPARE.title} intro={COMPARE.intro} />
          <div className="cd-frame rv" style={d(".18s")}>
            <div className="cd-frame__hd" aria-hidden="true"><span /><b className="cd-frame__us">Vajiram &amp; Ravi</b><b>Typical elsewhere</b></div>
            <ul className="cd-frame__rows">
              {COMPARE.rows.map(([k, us, them]) => (
                <li key={k}>
                  <span className="cd-frame__k">{k}</span>
                  <p className="cd-frame__us"><span className="cd-vh">Vajiram &amp; Ravi: </span>{us}</p>
                  <p className="cd-frame__them"><span className="cd-vh">Typical elsewhere: </span>{them}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="cd-fine cd-center">{COMPARE.note}</p>
        </SectionWrapper>

        {/* the two foundation programmes, side by side: his tab track (Classroom, LIVE-Online) over the framed box */}
        <SectionWrapper id="programmes" labelledBy="programmesH" className="cd-sec cd-beige">
          <Head id="programmesH" label={PROGRAMMES.label} title={PROGRAMMES.title} intro={PROGRAMMES.intro} />
          <div className="cd-tabs-wrap" data-tabs="mode">
            <Tabs label="How you attend" items={PROGRAMMES.modes.map((m) => ({ id: m.id, label: m.label, count: m.courses.length }))} />
          </div>
          {PROGRAMMES.modes.map((m, mi) => (
            <div key={m.id} id={`mode-${m.id}`} role="tabpanel" className="cd-frame cd-two" hidden={mi !== 0}>
              <div className="cd-two__hd">
                <span />
                {m.courses.map((c) => (
                  <div key={c.name} className={`cd-two__c${c.here ? " is-here" : ""}`}>
                    {c.here && <span className="cd-two__here">You are here</span>}
                    <h3>{c.name}</h3>
                    <p>{c.facts}</p>
                    <b>{c.fee}</b>
                  </div>
                ))}
              </div>
              <ul className="cd-frame__rows">
                {PROGRAMMES.rows.map((row, ri) => (
                  <li key={row}>
                    <span className="cd-frame__k">{row}</span>
                    {m.courses.map((c) => <p key={c.name} className={c.here ? "cd-frame__us" : ""}><span className="cd-vh">{c.name}: </span>{c.cells[ri]}</p>)}
                  </li>
                ))}
                <li className="cd-two__go">
                  <span />
                  {m.courses.map((c) => <div key={c.name}>{c.here ? null : <Button href="/courses" variant="outline" size="sm" iconEnd="arrow">View course</Button>}</div>)}
                </li>
              </ul>
            </div>
          ))}
        </SectionWrapper>

        {/* how to join: the five steps */}
        <SectionWrapper id="admission" labelledBy="admissionH" className="cd-sec">
          <Head id="admissionH" label={ADMISSION.label} title="How to join." intro={ADMISSION.intro} />
          {/* each step carries its own action, where the reader needs it (his text link, as "View all batches") */}
          <ol className="cd-steps">
            {ADMISSION.steps.map((s, i) => (
              <li key={s.title} className="rv" style={d(`${0.06 * i}s`)}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {i === 0 && <Button href="#fee" variant="link" size="sm" iconEnd="arrow" className="cd-steps__go">See the fees</Button>}
                {i === 1 && <Button href={COURSE.enrolHref} target="_blank" rel="noopener" variant="link" size="sm" iconEnd="arrow" className="cd-steps__go">Open the admission form</Button>}
                {i === 3 && <Button href="#contact" variant="link" size="sm" iconEnd="arrow" className="cd-steps__go">Ask about finance</Button>}
              </li>
            ))}
          </ol>
        </SectionWrapper>

        {/* his FAQ (its data copy holds the course's questions), Talk to us, Contact us */}
        <Faq />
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
                    cta={<Button href="/courses" variant="outline" size="sm" iconEnd="arrow" className="cf-card__go">View course</Button>} />
                </li>
              ))}
            </ul>
            <RailArrows rail="rel" />
          </div>
        </SectionWrapper>

        {/* his closing call to action */}
        <Closing />
      </main>

      {/* the bar held at the foot of the screen once the enrol panel has scrolled away */}
      <div className="cd-bar" data-bar aria-hidden="true">
        <div className="cd-bar__in">
          <p className="cd-bar__c"><span>2027 batch</span><b>{started ? "Started" : "Starts"} {COURSE.starts.full}</b></p>
          <div className="cd-bar__plan"><span>Plan</span><PlanToggle /></div>
          <p className="cd-bar__fee"><span>Fee</span><b data-fee-out>{COURSE.plans[0].fee}</b></p>
          <div className="cd-bar__btns">
            <Button variant="outline" size="sm" tabIndex={-1} data-open="dlgCall">Enquire</Button>
            <Button href={COURSE.enrolHref} target="_blank" rel="noopener" size="sm" iconEnd="arrow" tabIndex={-1}>Enrol now</Button>
          </div>
        </div>
      </div>

      {/* the pop-ups (his Dialog): the counsellor's call, writing a review, sending proof, a book */}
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
      <AboutReveal />
      <CourseBehaviour />
    </>
  );
}

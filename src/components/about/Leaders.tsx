import type { CSSProperties } from "react";
import { aboutLeaders } from "@/data/about-page";
import SectionLabel from "@/team/components/ui/SectionLabel";

/** A part that rises in as it comes into view, after `d` seconds (AboutReveal). */
const rv = (d = 0) => ({ className: "ab-rv", style: { "--d": `${d}s` } as CSSProperties });

/**
 * The people who lead Vajiram & Ravi, as portraits (Option C of the three compared on 26 Nov 2026; kept on 30 Nov 2026, the
 * user: "keep Option C · portraits and remove all other options"): three tall portraits side by side, each with its name and
 * role over the foot of the photograph, as the homepage's faculty cards (CircularCarousel) have them; under the pointer (or
 * the keyboard) the card lifts and, as on those cards, the photograph blurs under a manila wash rising from its foot, with
 * the name, role, a gold rule and the person's story on it (26 Nov 2026, the user: "use the same pattern as the homepage for
 * the hover card"). The words and photographs: data/about-page, aboutLeaders. Styles: about.css (.ab-lp).
 */
export default function Leaders() {
  return (
    <section className="ab-sec ab-lp" aria-labelledby="abLeaders">
      <div className="ab-head--c">
        <SectionLabel>{aboutLeaders.label}</SectionLabel>
        <h2 id="abLeaders" className="h2 h2--sec rv" style={{ "--d": ".12s" } as CSSProperties}>
          {aboutLeaders.heading}
        </h2>
      </div>
      <ul className="ab-lp__row">
        {aboutLeaders.leaders.map((l, i) => (
          <li key={l.name} {...rv(0.08 + i * 0.08)} className="ab-lp__item ab-rv">
            <article className="ab-lp__card" tabIndex={0} aria-label={`${l.name}, ${l.role}`}>
              <img src={l.photo.src} alt={l.photo.alt} width={l.photo.width} height={l.photo.height} loading="lazy" />
              <div className="ab-lp__plate" aria-hidden="true">
                <span className="ab-lp__n">{l.name}</span>
                <span className="ab-lp__role">{l.role}</span>
              </div>
              <div className="ab-lp__info">
                <img className="ab-lp__blur" src={l.photo.src} alt="" aria-hidden="true" width={l.photo.width} height={l.photo.height} loading="lazy" />
                <span className="ab-lp__wash" aria-hidden="true" />
                <div className="ab-lp__body">
                  <h3 className="ab-lp__in">{l.name}</h3>
                  <span className="ab-lp__sub">{l.role}</span>
                  <span className="ab-lp__rule" aria-hidden="true" />
                  <p className="ab-lp__d">{l.bio}</p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

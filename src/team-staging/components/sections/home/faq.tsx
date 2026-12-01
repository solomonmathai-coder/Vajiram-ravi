// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): components/sections/home/faq.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import Button from '@/team-staging/components/ui/button';
import SectionWrapper from '@/team-staging/components/ui/section-wrapper';
import { FAQS, FAQ_SECTION as S, faqSlug } from '@/team-staging/lib/data/faq';

const ANSWER_LINK = [
  'cu:inline-flex cu:items-center cu:gap-1.5 cu:ml-0.5 cu:font-semibold cu:text-(--brand) cu:no-underline',
  'cu:bg-[linear-gradient(currentColor,currentColor)] cu:bg-no-repeat cu:bg-[position:0_100%] cu:bg-[length:0_1.5px] cu:[transition:background-size_.35s_cubic-bezier(.7,0,.2,1)] cu:fine:hover:bg-[length:100%_1.5px]',
  "cu:after:content-['→'] cu:after:transition-transform cu:after:duration-300 cu:after:ease-(--ease) cu:fine:hover:after:translate-x-[3px]",
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-3 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]',
  'cu:motion-reduce:transition-none cu:motion-reduce:after:transition-none',
].join(' ');

export function FaqItem({ item, className = 'qa', style, hidden }) {
  return (
    <details id={`q-${faqSlug(item.q)}`} className={className} style={style} hidden={hidden}>
      <summary>
        {item.q}
        <svg className="qa__ic" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <p>
        {item.a}
        {item.link && (
          <>
            {' '}
            <a className={ANSWER_LINK} href={item.link.href} {...(item.link.href.endsWith('#contact') ? { 'data-talk': '' } : {})} {...(item.link.external ? { target: '_blank', rel: 'noopener' } : {})}>{item.link.label}</a>
          </>
        )}
      </p>
    </details>
  );
}

export function FaqCta({ contact = '#contact', more = false, className = '', d = '.28s' }) {
  return (
    <div className={`rv-btn rv cu:flex-wrap cu:gap-3 ${className}`.trim()} style={{ '--d': d }}>
      <Button href={contact} iconEnd="arrow" data-talk="">{S.cta}</Button>
      {more && <Button variant="outline" href="/faqs" iconEnd="arrow">{S.all}</Button>}
    </div>
  );
}

export default function Faq() {
  return (
    <SectionWrapper id="faq" labelledBy="faqH" compact className="sheet sheet--pad sheet--gap faq">
      <div className="faq__l">
        <h2 id="faqH" className="h2 h2--sec rv cu:mt-0!" style={{ '--d': '.12s' }}>{S.title}</h2>
        <p className="intro rv" style={{ '--d': '.2s' }}>{S.intro}</p>
        <FaqCta more />
      </div>
      <div className="qas" id="faqList">
        {FAQS.map(it => <FaqItem key={it.q} item={it} />)}
      </div>
    </SectionWrapper>
  );
}

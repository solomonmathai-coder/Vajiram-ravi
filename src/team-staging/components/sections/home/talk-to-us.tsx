// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): components/sections/home/talk-to-us.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import SectionWrapper from '@/team-staging/components/ui/section-wrapper';
import SectionLabel from '@/team-staging/components/ui/section-label';
import TalkForm, { bindTalkForm } from '@/team-staging/components/ui/talk-form';
import { $, esc } from '@/team-staging/lib/site';
import '@/team-staging/tailwind-sections.css';

const delay = s => ({ '--d': `${s}s` });

const SECTION = [
  'cu:relative cu:isolate cu:overflow-hidden cu:text-white',
  'cu:[background:radial-gradient(48%_60%_at_85%_20%,rgba(255,190,130,.3),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(170,70,30,.25),transparent_70%),linear-gradient(135deg,#E8683A_0%,#D45A2A_55%,#C24E22_100%)]',
  'cu:before:absolute cu:before:inset-[-44px] cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.14]',
  'cu:before:[background:url(/assets/img/patterns/jaali.svg)_0_0/44px_44px_repeat] cu:max-[640px]:before:[background-size:32px_32px]',
  'cu:before:[mask:radial-gradient(78%_70%_at_50%_55%,transparent_40%,#000_100%)]',
  'cu:before:[transition:opacity_.9s_var(--ease),transform_1.2s_var(--ease)]',
  'cu:[.fx-on_&:not(:has(h2.in))]:before:opacity-0 cu:[.fx-on_&:not(:has(h2.in))]:before:[transform:translateY(18px)]',
  'cu:fine:hover:before:[transform:translate(22px,-22px)] cu:motion-reduce:before:transition-none cu:motion-reduce:before:[transform:none]',
].join(' ');

const INNER = [
  'cu:relative cu:grid cu:grid-cols-[minmax(0,1fr)_minmax(0,600px)] cu:gap-x-[56px] cu:gap-y-(--hd-gap) cu:*:min-w-0',
  'cu:min-[901px]:items-center',
  'cu:min-[1101px]:max-[1279px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] cu:min-[1101px]:max-[1279px]:gap-x-[48px]',
  'cu:max-[1100px]:grid-cols-[minmax(0,1fr)]',
].join(' ');

const HEAD = 'cu:relative cu:flex cu:flex-col';

export default function TalkToUs() {
  return (
    <SectionWrapper id="contact" labelledBy="counH" compact className={SECTION}>
      <div className={INNER}>
        <div className={HEAD}>
          <SectionLabel tone="dark">Talk to us</SectionLabel>
          <h2 id="counH" className="h2 h2--sec rv cu:text-white!" style={delay(.12)}>Need assistance? Talk to our expert counsellor.</h2>
          <p className="intro rv cu:max-w-[520px]! cu:text-[rgba(255,255,255,.92)]!" style={delay(.2)}>Schedule a free call with a Vajiram & Ravi counsellor to answer your questions, with no pressure to enrol.</p>
        </div>
        <TalkForm className="rv" style={delay(.28)} />
      </div>
    </SectionWrapper>
  );
}

export function initTalkToUs() {
  const form = bindTalkForm();
  if (!form) return;
  const fProg = $('#fProg');
  document.addEventListener('click', e => {
    const prog = e.target.closest('[data-prog]')?.dataset.prog;
    if (!prog) return;
    if (![...fProg.options].some(o => o.value === prog)) fProg.insertAdjacentHTML('beforeend', `<option>${esc(prog)}</option>`);
    fProg.value = prog;
    fProg.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

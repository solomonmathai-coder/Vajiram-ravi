// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): components/layout/talk-modal.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import '@/team-staging/tailwind-sections.css';
import Button from '@/team-staging/components/ui/button';
import TalkForm, { bindTalkForm } from '@/team-staging/components/ui/talk-form';
import { TALK_MODAL as M } from '@/team-staging/lib/data/talk-to-us';

const P = 'm-';
const EASE = 'cubic-bezier(.2, .7, .2, 1)';

const DIALOG = [
  'cu:w-[min(600px,calc(100vw-32px))] cu:max-w-none cu:max-h-[calc(100dvh-32px)] cu:m-auto cu:p-0 cu:border-0 cu:bg-transparent cu:overflow-y-auto cu:overscroll-contain',
  'cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden',
  'cu:backdrop:bg-[rgba(26,10,2,.42)] cu:backdrop:backdrop-blur-[6px]',
].join(' ');

const CLOSE = 'cu:absolute! cu:z-2 cu:top-[calc(51px-var(--btn-h)/2)] cu:right-[40px] cu:max-[600px]:right-[28px]';

export default function TalkModal() {
  return (
    <dialog className={DIALOG} id="talkDlg" aria-labelledby={`${P}formH`} data-lenis-prevent="">
      <TalkForm p={P} source="talk-modal" className="cu:pt-[44px]! cu:[&>h3:first-of-type]:pr-12" close={<Button variant="outline" size="xs" className={CLOSE} id="talkX" iconOnly iconStart="close" label={M.close} />} />
    </dialog>
  );
}

export function initTalkModal() {
  const dlg = document.getElementById('talkDlg');
  if (!dlg) return;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false, opener = null;

  const open = () => {
    if (dlg.open) return;
    bindTalkForm(P);
    opener = document.activeElement;
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    if (reduce()) return;
    dlg.animate({ opacity: [0, 1], transform: ['translateY(24px) scale(.97)', 'none'] }, { duration: 420, easing: EASE });
    dlg.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out', pseudoElement: '::backdrop' });
  };

  const done = () => {
    closing = false;
    dlg.close();
    document.documentElement.style.overflow = '';
    window.__lenis?.start();
    opener?.focus?.({ preventScroll: true });
  };

  const close = () => {
    if (!dlg.open || closing) return;
    closing = true;
    if (reduce()) { done(); return; }
    const a = dlg.animate({ opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.98)'] }, { duration: 220, easing: 'ease-in', fill: 'forwards' });
    const b = dlg.animate({ opacity: [1, 0] }, { duration: 220, easing: 'ease-in', fill: 'forwards', pseudoElement: '::backdrop' });
    a.onfinish = () => { done(); a.cancel(); b.cancel(); };
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-talk]');
    if (!t) return;
    e.preventDefault();
    const burger = document.getElementById('burger');
    if (burger?.getAttribute('aria-expanded') === 'true') burger.click();
    open();
  });
  document.getElementById('talkX')?.addEventListener('click', close);
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
}

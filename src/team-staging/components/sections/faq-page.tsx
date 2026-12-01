// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): components/sections/faq-page.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import SectionWrapper from '@/team-staging/components/ui/section-wrapper';
import { ControlledTabs } from '@/team-staging/components/ui/tabs';
import { FaqItem, FaqCta } from '@/team-staging/components/sections/home/faq';
import { FAQ_PAGE as P, FAQ_SECTION as S, FAQ_GROUPS, FAQ_ALL } from '@/team-staging/lib/data/faq';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const TABS = [{ id: 'all', label: P.allTab }, ...FAQ_GROUPS.map(g => ({ id: g.id, label: g.tab }))].map(t => ({ ...t, domId: `fqt-${t.id}` }));

let accordionBound = false;

export default function FaqPage() {
  const [topic, setTopic] = useState('all');
  const list = useRef(null);
  const before = useRef(null);

  const choose = id => {
    const el = list.current;
    if (el) before.current = { h: el.offsetHeight, shown: new Set(el.querySelectorAll('details.qa:not([hidden])')) };
    setTopic(id);
  };

  useLayoutEffect(() => {
    const el = list.current, prev = before.current;
    before.current = null;
    if (!el || !prev) return;
    el.querySelectorAll('details.qa[hidden][open]').forEach(d => { d.open = false; });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('details.qa:not([hidden])').forEach(d => d.classList.add('in'));
      return;
    }
    const h = el.offsetHeight;
    if (h !== prev.h) {
      el.getAnimations().forEach(a => a.cancel());
      el.style.overflow = 'clip';
      const a = el.animate({ height: [`${prev.h}px`, `${h}px`] }, { duration: 420, easing: EASE });
      a.onfinish = a.oncancel = () => { el.style.overflow = ''; };
    }
    let i = 0;
    el.querySelectorAll('details.qa:not([hidden])').forEach(d => {
      if (!d.classList.contains('in')) { d.style.setProperty('--d', `${Math.min(i++, 6) * 0.04}s`); d.classList.add('in'); return; }
      if (prev.shown.has(d)) return;
      d.animate({ opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, { duration: 380, delay: Math.min(i++, 6) * 40, easing: EASE, fill: 'backwards' });
    });
  }, [topic]);

  useEffect(() => {
    if (!accordionBound) {
      accordionBound = true;
      import('@/components/ui/accordion').then(m => m.default());
    }
    const id = decodeURIComponent(location.hash.slice(1));
    const d = id.startsWith('q-') ? document.getElementById(id) : null;
    if (d && d.tagName === 'DETAILS') {
      d.open = true;
      let tries = 0;
      const go = () => {
        if (document.documentElement.classList.contains('vrv-lock') && tries++ < 50) { setTimeout(go, 200); return; }
        const off = -Math.max(0, (innerHeight - d.offsetHeight) / 2);
        if (window.__lenis) window.__lenis.scrollTo(d, { offset: off });
        else d.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      setTimeout(go, 120);
    }
  }, []);

  return (
    <SectionWrapper id="faq" labelledBy="faqHeroH" compact className="sheet sheet--pad sheet--gap faq cu:[&_[hidden]]:hidden!">
      <div className="rv cu:flex cu:justify-center cu:max-[760px]:justify-start" style={{ '--d': '.1s' }}>
        <ControlledTabs items={TABS} value={topic} onChange={choose} label={P.tabsLabel} controls="faqList" />
      </div>
      <div className="qas cu:[#faq_&]:mt-8! cu:max-[760px]:[#faq_&]:mt-6!" id="faqList" role="tabpanel" aria-labelledby={`fqt-${topic}`} ref={list}>
        {FAQ_ALL.map((it, i) => (
          <FaqItem key={it.q} item={it} className="qa rv cu:scroll-mt-[calc(var(--hdr-h,76px)+24px)]" style={{ '--d': `${Math.min(i, 6) * 0.06 + 0.15}s` }} hidden={topic !== 'all' && it.topic !== topic} />
        ))}
      </div>
      <div className="faq__l cu:mt-12! cu:max-[760px]:mt-9! cu:[&_.intro]:mt-0!">
        <p className="intro rv" style={{ '--d': '.05s' }}>{S.intro}</p>
        <FaqCta contact="/#contact" d=".12s" />
      </div>
    </SectionWrapper>
  );
}

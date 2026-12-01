"use client";

import { useEffect } from "react";

/**
 * The course detail page's behaviour. First the team site's own behaviours for the components it uses, in his order (staging
 * lib/behaviour.js SEQUENCE): the form's dropdowns, the header's menus, the story's photo dots, Talk to us, word fill, the header's
 * scrolled state, rails, card rises, his reveals (.rv -> .in; his scroll module starts no Lenis here, ours runs), the toppers reel,
 * the accordion (his FAQ and the syllabus rows), the footer's curtain and the language switch. In-page links whose section is not
 * on this page lead to the homepage's (as his site does off the homepage).
 * Then the page's own: his tab tracks (initTabs) switching their panels, the plan toggle (every fee on the page follows it), the
 * rails' arrows, the in-page index, the enrol bar at the screen's foot, and the figures rolling up.
 */
export default function CourseBehaviour() {
  useEffect(() => {
    let off = false;
    Promise.all([
      import("@/team-staging/components/ui/custom-select"),
      import("@/team-staging/components/layout/navigation-bar"),
      import("@/team-staging/components/sections/home/why-choose"),
      import("@/team-staging/components/sections/home/talk-to-us"),
      import("@/team-staging/lib/motion/word-fill"),
      import("@/team-staging/components/ui/rail"),
      import("@/team-staging/lib/motion/rise"),
      import("@/team-staging/lib/motion/scroll"),
      import("@/team-staging/components/sections/home/toppers-record"),
      import("@/team-staging/components/ui/accordion"),
      import("@/team-staging/components/layout/footer"),
      import("@/team-staging/components/ui/tabs"),
      import("@/team-staging/components/sections/home/stories"),
      import("@/team-staging/components/layout/talk-modal"),
    ]).then(([select, nav, why, talk, fill, rail, rise, scroll, record, acc, foot, tabs, stories, modal]) => {
      if (off) return;
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        const h = a.getAttribute("href") || "";
        if (h.length > 1 && !document.getElementById(h.slice(1))) a.setAttribute("href", "/" + h);
      });
      const seq = [select.default, nav.initNavMenus, nav.initNavMore, nav.initNavCurrent, stories.initStories, why.initWhyDots, talk.initTalkToUs, modal.initTalkModal, fill.default, nav.initNavScrolled,
        rail.default, rise.default, scroll.default, record.initToppersRecord, acc.default, foot.initFooterCurtain, nav.initLangSwitch];
      for (const init of seq) {
        try { init(); } catch (e) { console.error("[course] a team behaviour failed", e); }
      }
      // his tab tracks: each switches the panels named `${track}-${tab}`
      document.querySelectorAll<HTMLElement>(".cd-page [data-tabs]").forEach((wrap) => {
        const name = wrap.dataset.tabs!;
        (tabs.initTabs as (bar: Element | null, o: { onSelect: (id: string) => void }) => unknown)(wrap.querySelector(".tabs"), {
          onSelect: (id: string) => {
            if (name === "faq") {
              document.querySelectorAll<HTMLDetailsElement>(".cd-faq__q").forEach((q) => {
                const show = id === "all" || q.classList.contains(`cd-faq__q--${id}`);
                if (!show) q.open = false;
                q.hidden = !show;
              });
              window.dispatchEvent(new Event("resize"));
              return;
            }
            document.querySelectorAll<HTMLElement>(`[id^="${name}-"][role=tabpanel]`).forEach((p) => {
              const show = p.id === `${name}-${id}`;
              p.hidden = !show;
              if (show && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
                p.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
              }
            });
            window.dispatchEvent(new Event("resize"));
          },
        });
      });
    });
    return () => { off = true; };
  }, []);

  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".cd-page");
    if (!page) return;
    // the test (1 Dec 2026): ?v=a shows version A (the faculty, results and reviews as full-width homepage sections) for comparison
    document.documentElement.classList.toggle("cd-v-a", /\/a\/?$/.test(location.pathname) || new URLSearchParams(location.search).get("v") === "a");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offs: (() => void)[] = [];
    const on = (el: EventTarget, ev: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts);
      offs.push(() => el.removeEventListener(ev, fn, opts));
    };

    // the plan: GS only or GS + CSAT; every fee on the page follows it
    // every fee on the page shows the chosen batch's fee (the classroom batch's follows its plan)
    const showFee = (fee: string) => document.querySelectorAll<HTMLElement>("[data-fee-out]").forEach((f) => {
      if (f.textContent === fee) return;
      f.textContent = fee;
      if (!reduce) f.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
    let plans = true;   // the chosen batch has the GS only / GS + CSAT plans (the classroom batch)
    const planBtns = [...document.querySelectorAll<HTMLButtonElement>("[data-plan]")];
    const planFee = () => planBtns.find((o) => o.classList.contains("is-on"))?.dataset.fee || "";
    planBtns.forEach((b) =>
      on(b, "click", () => {
        planBtns.forEach((o) => { const sel = o.dataset.plan === b.dataset.plan; o.classList.toggle("is-on", sel); o.setAttribute("aria-checked", String(sel)); });
        if (plans) showFee(b.dataset.fee || "");
      }),
    );

    // the batch: the classroom or the LIVE-Online batch (the client's two); the head's facts, the fee and every Enrol follow it
    const batchBtns = [...document.querySelectorAll<HTMLButtonElement>("[data-batch]")];
    batchBtns.forEach((b) =>
      on(b, "click", () => {
        batchBtns.forEach((o) => { const sel = o === b; o.classList.toggle("is-on", sel); o.setAttribute("aria-checked", String(sel)); });
        plans = b.dataset.plans === "1";
        document.querySelectorAll<HTMLElement>("[data-plan-row], .cd-bar__plan").forEach((r) => { r.hidden = !plans; });
        showFee(plans ? planFee() : b.dataset.fee || "");
        const set = (sel: string, v?: string) => document.querySelectorAll<HTMLElement>(sel).forEach((x) => { if (v) x.textContent = v; });
        set("[data-batch-date]", b.dataset.starts);
        set("[data-batch-time]", b.dataset.time);
        set("[data-batch-mode]", b.dataset.mode);
        document.querySelectorAll<HTMLAnchorElement>("a[data-enrol]").forEach((a) => { if (b.dataset.href) a.href = b.dataset.href; });
      }),
    );

    // rails: the arrows step a card's worth and fade at either end
    page.querySelectorAll<HTMLElement>(".cd-railwrap").forEach((wrap) => {
      const rails = () => [...wrap.querySelectorAll<HTMLElement>(".cd-rail")].filter((r) => !r.hidden);
      const sync = () => rails().forEach((r) => {
        const max = r.scrollWidth - r.clientWidth - 2;
        wrap.querySelectorAll<HTMLButtonElement>("[data-rail-btn]").forEach((x) => { x.disabled = x.dataset.dir === "-1" ? r.scrollLeft <= 2 : r.scrollLeft >= max; });
        wrap.classList.toggle("is-static", max <= 0);
      });
      wrap.querySelectorAll<HTMLButtonElement>("[data-rail-btn]").forEach((b) => on(b, "click", () => rails().forEach((r) => {
        const card = r.firstElementChild as HTMLElement | null;
        const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(r).columnGap || "0") : r.clientWidth * 0.8;
        r.scrollBy({ left: step * Number(b.dataset.dir), behavior: reduce ? "auto" : "smooth" });
      })));
      wrap.querySelectorAll<HTMLElement>(".cd-rail").forEach((r) => on(r, "scroll", sync, { passive: true }));
      on(window, "resize", sync);
      requestAnimationFrame(sync);
    });

    // the in-page index (the current section marked, kept in view) and the enrol bar
    const links = [...page.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")];
    const secs = links.map((a) => document.getElementById(a.dataset.tocLink!)).filter(Boolean) as HTMLElement[];
    const toc = page.querySelector<HTMLElement>("[data-toc]");
    const slot = page.querySelector<HTMLElement>("[data-toc-slot]");
    const bar = document.querySelector<HTMLElement>("[data-bar]");
    const enrol = document.getElementById("fee");
    const head = page.querySelector<HTMLElement>(".cd-head");
    let raf = 0;
    const tick = () => {
      raf = 0;
      const line = innerHeight * 0.3;
      let cur = "";
      for (const s of secs) if (s.getBoundingClientRect().top <= line) cur = s.id;
      links.forEach((a) => {
        const sel = a.dataset.tocLink === cur;
        if (sel && !a.classList.contains("is-on") && toc) {
          const r = a.getBoundingClientRect(), tr = toc.getBoundingClientRect();
          if (r.left < tr.left || r.right > tr.right) a.parentElement!.scrollTo({ left: a.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
        }
        a.classList.toggle("is-on", sel);
        if (sel) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      if (toc && slot) {
        const dock = document.querySelector<HTMLElement>(".nav-band")?.getBoundingClientRect().bottom || 96;
        const fixed = slot.getBoundingClientRect().top <= dock;
        toc.classList.toggle("is-stuck", fixed);
        toc.classList.toggle("is-fixed", fixed);
        toc.classList.toggle("is-gone", fixed && page.getBoundingClientRect().bottom < dock + toc.offsetHeight + 120);
        // the fee and Enrol join the bar once the fee card is no longer beside the reader
        toc.classList.toggle("is-act", fixed && !!enrol && enrol.getBoundingClientRect().bottom < dock + toc.offsetHeight);
      }
      fitBuy();
      // his nav band takes the head's beige while the head (or, on narrow screens, the beige behind the fee card) is under it
      const band = document.querySelector<HTMLElement>(".nav-band");
      if (band && head) {
        const end = innerWidth > 1100 || !enrol ? head.getBoundingClientRect().bottom : enrol.getBoundingClientRect().top + enrol.offsetHeight * 0.45;
        document.documentElement.classList.toggle("cd-docked", end <= band.getBoundingClientRect().bottom);
      }
      if (bar && enrol) {
        // held at the foot of the screen from the moment the enrol panel has scrolled away (it carries the same choices) until the
        // footer comes up, so it never sits over the footer's links (user, 30 Nov 2026: keep it fixed; it used to hide over the
        // steps and from Talk to us down)
        // (his footer waits fixed under the page behind its curtain, so "the footer comes up" is the page's own end reaching the screen)
        const show = enrol.getBoundingClientRect().bottom < 0 && page.getBoundingClientRect().bottom > innerHeight - 40;
        bar.classList.toggle("is-on", show);
        bar.setAttribute("aria-hidden", String(!show));
        bar.querySelectorAll<HTMLElement>("a,button").forEach((b) => (b.tabIndex = show ? 0 : -1));
        document.documentElement.classList.toggle("cd-bar-on", show);
      }
    };
    // the fee card is held under the header as the column scrolls; on a screen too short for all of it, it is held by its foot
    // instead (its top runs up under the header), so the buttons and the list are never cut off and the card never changes shape
    // where it is held: on the head's first line (the breadcrumb), which is also 24px under the docked index, so it never moves;
    // a screen too short for the whole card holds it by its foot instead
    let buyTop = -1;
    const fitBuy = () => {
      if (!enrol || !head) return;
      if (getComputedStyle(enrol).position !== "sticky") { enrol.style.removeProperty("--buy-top"); buyTop = -1; return; }
      const band = document.querySelector<HTMLElement>(".nav-band")?.getBoundingClientRect().bottom || 96;
      const want = band + parseFloat(getComputedStyle(head).paddingTop);   // the head's first line, which is 24px under the docked index
      const top = Math.round(Math.min(want, innerHeight - enrol.offsetHeight - 16));
      if (top !== buyTop) { buyTop = top; enrol.style.setProperty("--buy-top", `${top}px`); }
    };
    on(window, "resize", () => { buyTop = -1; fitBuy(); });
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll);
    tick();

    // the figures roll up once, as the homepage intro's do
    const figs = [...page.querySelectorAll<HTMLElement>(".cd-figs [data-fig]")];
    if (!reduce && figs.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        figs.forEach((f, i) => {
          const m = f.dataset.fig!.match(/^(\D*)(\d+)(.*)$/);
          if (!m) return;
          const [, pre, num, post] = m;
          const to = +num, t0 = performance.now() + i * 90;
          f.textContent = `${pre}0${post}`;
          const step = (now: number) => {
            const p = Math.max(0, Math.min(1, (now - t0) / 1100));
            f.textContent = pre + Math.round(to * (1 - (1 - p) ** 3)) + post;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }), { threshold: 0.4 });
      io.observe(figs[0].closest("ul")!);
      offs.push(() => io.disconnect());
    }

    // the pop-ups (his Dialog): opened by [data-open], closed by its own button, the backdrop or a [data-close] link
    document.querySelectorAll<HTMLElement>("[data-open]").forEach((b) => on(b, "click", (e: MouseEvent) => {
      const dlg = document.getElementById(b.dataset.open!) as HTMLDialogElement | null;
      if (!dlg) return;
      e.preventDefault();
      if (b.dataset.bookSrc) {
        const img = dlg.querySelector<HTMLImageElement>("[data-book-img]");
        if (img) { img.src = b.dataset.bookSrc; img.alt = `${b.dataset.bookName}, Vajiram & Ravi General Studies`; }
        dlg.querySelector("[data-book-name]")!.textContent = b.dataset.bookName || "";
        dlg.querySelector("[data-book-vols]")!.textContent = b.dataset.bookVols || "";
      }
      if (b.dataset.img) {
        const img = dlg.querySelector<HTMLImageElement>("[data-img-out]");
        if (img) { img.src = b.dataset.img; img.alt = b.dataset.imgCap || ""; }
        const cap = dlg.querySelector("[data-img-cap-out]");
        if (cap) cap.textContent = b.dataset.imgCap || "";
      }
      if (b.dataset.yt) {
        const box = dlg.querySelector<HTMLElement>("[data-video-box]");
        const t = dlg.querySelector(".dlg__t, h2, h3");
        if (t) t.textContent = b.dataset.ytTitle || "Topper video";
        if (box) box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" title="${(b.dataset.ytTitle || "Topper video").replace(/"/g, "&quot;")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }
      document.querySelectorAll<HTMLDialogElement>("dialog.dlg[open]").forEach((o) => { if (o !== dlg) o.close(); });
      if (!dlg.open) dlg.showModal();
    }));
    document.querySelectorAll<HTMLDialogElement>("dialog.dlg").forEach((dlg) => {
      const x = dlg.querySelector(".dlg__x");
      if (x) on(x, "click", () => dlg.close());
      on(dlg, "click", (e: MouseEvent) => { if (e.target === dlg) dlg.close(); });
      dlg.querySelectorAll("[data-close]").forEach((a) => on(a, "click", () => dlg.close()));
      on(dlg, "close", () => { const box = dlg.querySelector<HTMLElement>("[data-video-box]"); if (box) box.innerHTML = ""; });
    });
    // their forms: checked here; not yet sent anywhere (to be wired to the CRM before publishing)
    document.querySelectorAll<HTMLFormElement>("[data-dlg-form]").forEach((f) => on(f, "submit", (e: SubmitEvent) => {
      e.preventDefault();
      const bad = [...f.querySelectorAll<HTMLInputElement>("[required]")].filter((i) => !i.checkValidity());
      f.querySelectorAll(".is-bad").forEach((x) => x.classList.remove("is-bad"));
      bad.forEach((i) => i.closest(".cd-field, .cd-check, fieldset")?.classList.add("is-bad"));
      if (bad.length) { bad[0].focus(); return; }
      f.classList.add("is-sent");
      const done = f.querySelector<HTMLElement>("[data-done]");
      if (done) done.hidden = false;
    }));

    // reviews: filter by rating (his tab track) and sort
    const row = page.querySelector<HTMLElement>("[data-reviews]");
    if (row) {
      const cards = [...row.querySelectorAll<HTMLElement>(".cd-pc")];
      const sortSel = page.querySelector<HTMLSelectElement>("[data-sort]");
      let rating = "all";
      const apply = () => {
        const by = sortSel?.value || "relevant";
        const key = (c: HTMLElement) => {
          const i = +c.dataset.i!, y = +c.dataset.year!, s = +c.dataset.stars!;
          return by === "newest" ? -y * 100 + i : by === "highest" ? -s * 100 + i : by === "lowest" ? s * 100 + i : i;
        };
        cards.slice().sort((a, b) => key(a) - key(b)).forEach((c) => row.appendChild(c));
        cards.forEach((c) => { c.hidden = rating !== "all" && c.dataset.stars !== rating; });
        row.scrollTo({ left: 0 });
        if (!reduce) cards.filter((c) => !c.hidden).sort((a, b) => key(a) - key(b)).slice(0, 4).forEach((c, i) => c.animate([{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 450, delay: i * 60, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
      };
      on(window, "cd:rating", (e: CustomEvent) => { rating = e.detail; apply(); });
      if (sortSel) on(sortSel, "change", apply);
    }

    // the toppers' photographs take turns in each frame
    const cars = [...page.querySelectorAll<HTMLElement>("[data-car]")];
    const carT = reduce ? 0 : window.setInterval(() => cars.forEach((c) => {
      const imgs = [...c.querySelectorAll("img")];
      const i = imgs.findIndex((x) => x.classList.contains("on"));
      imgs[i]?.classList.remove("on");
      imgs[(i + 1) % imgs.length]?.classList.add("on");
    }), 3200);
    offs.push(() => clearInterval(carT));

    // the reader: pdf.js (cdnjs, loaded when the reader comes into view) draws two pages at a time (one on phones). Turning is a
    // book's: the page lifts and turns over on the spine, the old page on its front and the new one on its back, a shadow sweeping
    // across it and over the page beneath (one page on phones turns about its left edge). Arrows, the keyboard and Full screen.
    const reader = page.querySelector<HTMLElement>("[data-reader]");
    if (reader) {
      const spread = reader.querySelector<HTMLElement>("[data-reader-spread]")!;
      const count = reader.querySelector<HTMLElement>("[data-reader-count]")!;
      const goBtns = [...reader.querySelectorAll<HTMLButtonElement>("[data-reader-go]")];
      const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
      const dpr = () => window.devicePixelRatio || 1;
      let doc: any = null, at = 1, busy = false, sizeKey = "";
      const cache = new Map<number, HTMLCanvasElement>();
      const per = () => (matchMedia("(max-width: 640px)").matches ? 1 : 2);
      const pagesAt = (p: number) => [p, p + 1].slice(0, per()).filter((x) => x <= doc.numPages);
      const box = () => {
        const stage = spread.parentElement!, cs = getComputedStyle(stage);
        const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const h = document.fullscreenElement === reader ? innerHeight - 160 : Math.min(innerHeight * 0.7, 640);
        return { w: w / per(), h };
      };
      const render = async (p: number) => {
        const { w, h } = box();
        const key = `${Math.round(w)}x${Math.round(h)}x${per()}`;
        if (key !== sizeKey) { cache.clear(); sizeKey = key; }
        if (cache.has(p)) return cache.get(p)!;
        const pg = await doc.getPage(p);
        const v1 = pg.getViewport({ scale: 1 });
        const scale = Math.min(w / v1.width, h / v1.height);
        const v = pg.getViewport({ scale: scale * dpr() });
        const cv = document.createElement("canvas");
        cv.width = v.width; cv.height = v.height;
        await pg.render({ canvasContext: cv.getContext("2d"), viewport: v }).promise;
        cache.set(p, cv);
        return cv;
      };
      // a page as shown: a copy of its drawn canvas, at its CSS size
      const sheet = (src: HTMLCanvasElement, p: number) => {
        const cv = document.createElement("canvas");
        cv.width = src.width; cv.height = src.height;
        cv.getContext("2d")!.drawImage(src, 0, 0);
        cv.style.width = `${Math.floor(src.width / dpr())}px`;
        cv.setAttribute("aria-label", `Page ${p}`);
        return cv;
      };
      const label = (pages: number[]) => {
        const last = pages[pages.length - 1];
        count.textContent = pages.length > 1 ? `Pages ${pages[0]}–${last} of ${doc.numPages}` : `Page ${pages[0]} of ${doc.numPages}`;
        goBtns[0].disabled = at <= 1;
        goBtns[1].disabled = last >= doc.numPages;
      };
      const show = async () => {
        if (!doc) return;
        const pages = pagesAt(at);
        const cvs = await Promise.all(pages.map(render));
        spread.replaceChildren(...cvs.map((c, i) => sheet(c, pages[i])));
        label(pages);
      };
      // the turning leaf over `over` (the page it lifts from), hinged on `side` ("left" or "right"), front = the old page, back = the new
      const leaf = (over: HTMLElement, front: HTMLCanvasElement, back: HTMLCanvasElement, side: "left" | "right") => {
        const el = document.createElement("div");
        el.className = "cd-leaf";
        el.style.cssText = `left:${over.offsetLeft}px;top:${over.offsetTop}px;width:${over.offsetWidth}px;height:${over.offsetHeight}px;transform-origin:${side} center`;
        const f = document.createElement("div"), k = document.createElement("div");
        f.className = "cd-leaf__face"; k.className = "cd-leaf__face cd-leaf__face--back";
        f.append(front); k.append(back);
        const sf = document.createElement("i"), sk = document.createElement("i");
        sf.className = "cd-leaf__shade"; sk.className = "cd-leaf__shade";
        f.append(sf); k.append(sk);
        el.append(f, k);
        spread.append(el);
        return { el, sf, sk };
      };
      const EASE = "cubic-bezier(.45,.05,.25,1)", DUR = 820;
      const turn = async (dir: number) => {
        if (!doc || busy) return;
        const n = per();
        const to = Math.min(Math.max(1, at + dir * n), Math.max(1, doc.numPages - n + 1));
        if (to === at) return;
        busy = true;
        const oldPages = pagesAt(at), newPages = pagesAt(to);
        const oldC = await Promise.all(oldPages.map(render)), newC = await Promise.all(newPages.map(render));
        const shown = [...spread.querySelectorAll<HTMLCanvasElement>("canvas")];
        at = to;
        if (reduce || shown.length !== oldPages.length) {
          spread.replaceChildren(...newC.map((c, i) => sheet(c, newPages[i])));
          label(newPages); busy = false; return;
        }
        let anim: Animation;
        if (n === 2 && oldPages.length === 2 && newPages.length === 2) {
          if (dir > 0) {
            // the right page turns over to the left: the next right page lies under it; its back is the next left page
            const under = sheet(newC[1], newPages[1]);
            spread.replaceChildren(shown[0], under);
            const lf = leaf(under, sheet(oldC[1], oldPages[1]), sheet(newC[0], newPages[0]), "left");
            anim = lf.el.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }], { duration: DUR, easing: EASE });
            lf.sf.animate([{ opacity: 0 }, { opacity: .55, offset: .5 }, { opacity: .55 }], { duration: DUR, easing: EASE, fill: "forwards" });
            lf.sk.animate([{ opacity: .55 }, { opacity: .55, offset: .5 }, { opacity: 0 }], { duration: DUR, easing: EASE, fill: "forwards" });
          } else {
            // the left page turns back over to the right: the previous left page lies under it; its back is the previous right page
            const under = sheet(newC[0], newPages[0]);
            spread.replaceChildren(under, shown[1]);
            const lf = leaf(under, sheet(oldC[0], oldPages[0]), sheet(newC[1], newPages[1]), "right");
            anim = lf.el.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }], { duration: DUR, easing: EASE });
            lf.sf.animate([{ opacity: 0 }, { opacity: .55, offset: .5 }, { opacity: .55 }], { duration: DUR, easing: EASE, fill: "forwards" });
            lf.sk.animate([{ opacity: .55 }, { opacity: .55, offset: .5 }, { opacity: 0 }], { duration: DUR, easing: EASE, fill: "forwards" });
          }
        } else {
          // one page (phones, or the last odd page): it turns away about its left edge and the next turns in
          const old = shown[0];
          old.style.transformOrigin = dir > 0 ? "left center" : "right center";
          await old.animate([{ transform: "perspective(1400px) rotateY(0deg)", opacity: 1 }, { transform: `perspective(1400px) rotateY(${dir > 0 ? -88 : 88}deg)`, opacity: .4 }], { duration: DUR / 2, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished;
          const nw = newC.map((c, i) => sheet(c, newPages[i]));
          spread.replaceChildren(...nw);
          nw[0].style.transformOrigin = dir > 0 ? "right center" : "left center";
          anim = nw[0].animate([{ transform: `perspective(1400px) rotateY(${dir > 0 ? 88 : -88}deg)`, opacity: .4 }, { transform: "perspective(1400px) rotateY(0deg)", opacity: 1 }], { duration: DUR / 2, easing: "cubic-bezier(.25,1,.5,1)" });
        }
        label(newPages);
        await anim.finished.catch(() => {});
        spread.replaceChildren(...newC.map((c, i) => sheet(c, newPages[i])));
        busy = false;
      };
      goBtns.forEach((b) => on(b, "click", () => turn(Number(b.dataset.readerGo))));
      on(reader, "keydown", (e: KeyboardEvent) => { if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); });
      reader.tabIndex = 0;
      // a swipe turns the page on touch screens
      let sx = 0;
      on(spread, "touchstart", (e: TouchEvent) => { sx = e.touches[0].clientX; }, { passive: true });
      on(spread, "touchend", (e: TouchEvent) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1); }, { passive: true });
      const full = reader.querySelector<HTMLElement>("[data-reader-full]");
      if (full) on(full, "click", () => { if (document.fullscreenElement) document.exitFullscreen(); else reader.requestFullscreen?.(); });
      on(document, "fullscreenchange", () => { full?.querySelectorAll(".btn__t").forEach((x) => (x.textContent = document.fullscreenElement ? "Exit full screen" : "Full screen")); show(); });
      let rt = 0;
      on(window, "resize", () => { clearTimeout(rt); rt = window.setTimeout(() => { if (!busy) show(); }, 200); });
      const load = () => new Promise<any>((res, rej) => {
        const w = window as any;
        if (w.pdfjsLib) return res(w.pdfjsLib);
        const s = document.createElement("script");
        s.src = PDFJS + "pdf.min.js";
        s.onload = () => res(w.pdfjsLib);
        s.onerror = rej;
        document.head.appendChild(s);
      });
      const io = new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load().then(async (lib) => {
          lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
          doc = await lib.getDocument(reader.dataset.reader).promise;
          await show();
          // the next spread is drawn ahead, so the first turn is instant
          pagesAt(at + per()).forEach((p) => render(p));
        }).catch(() => { spread.innerHTML = '<p class="cd-reader__wait">The sample could not be opened here. Use Download PDF above.</p>'; });
      }, { rootMargin: "600px 0px" });
      io.observe(reader);
      offs.push(() => io.disconnect());
    }

    // the WhatsApp button slides in after a moment (his lib/motion/page-motion.js does this on his pages)
    const wa = window.setTimeout(() => document.getElementById("waBtn")?.classList.add("in"), 600);
    offs.push(() => clearTimeout(wa));

    return () => { offs.forEach((f) => f()); if (raf) cancelAnimationFrame(raf); document.documentElement.classList.remove("cd-bar-on", "cd-docked", "cd-v-a"); };
  }, []);
  return null;
}

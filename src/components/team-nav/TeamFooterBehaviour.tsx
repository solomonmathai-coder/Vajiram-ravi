"use client";

import { useEffect } from "react";

/** Starts the team footer's curtain after hydration, as its own pages do (lib/behaviour: initFooterCurtain). */
export default function TeamFooterBehaviour() {
  useEffect(() => {
    let off = false;
    import("@/team/components/layout/Footer").then((m) => {
      if (off) return;
      try {
        m.initFooterCurtain();
      } catch (e) {
        console.error("[footer] the team footer's curtain failed", e);
      }
    });
    return () => {
      off = true;
    };
  }, []);
  return null;
}

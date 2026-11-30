"use client";

import { useEffect } from "react";
import WhatsAppButton from "@/team/components/layout/WhatsAppButton/WhatsAppButton";
import "@/team/team-globals.css";

/**
 * The team site's floating WhatsApp button (abhishekps-web/vajiram-ravi, components/layout/WhatsAppButton, copied as it is into
 * src/team) on our pages (30 Nov 2026, the user: the header, the floating WhatsApp and the footer as on the team's pages): his
 * Button's "fab", a green circle bottom right (52px, 16px from the edges on phones) whose label slides out on hover. On his
 * homepage his page-motion script shows it (.in); here it is shown once the page is up. In the team's scope, as its styles are.
 */
export default function TeamWhatsApp() {
  useEffect(() => {
    const t = window.setTimeout(() => document.getElementById("waBtn")?.classList.add("in"), 600);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="team-scope">
      <WhatsAppButton />
    </div>
  );
}

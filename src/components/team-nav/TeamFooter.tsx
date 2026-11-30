import Footer from "@/team/components/layout/Footer";
import TeamFooterBehaviour from "./TeamFooterBehaviour";
import "@/team/team-globals.css";

/**
 * The team site's footer (abhishekps-web/vajiram-ravi, components/layout/Footer, copied as it is into src/team) for our pages
 * (30 Nov 2026, the user: the header, the floating WhatsApp and the footer as on the team's pages), in the team's scope, with
 * its curtain (the page lifts off it as it scrolls, wider than phones; TeamFooterBehaviour). The About page has it through its
 * own AboutBehaviour.
 */
export default function TeamFooter() {
  return (
    <>
      {/* (display: contents, so the footer sticks under the page as a whole, not inside a wrapper of its own height) */}
      <div className="team-scope" style={{ display: "contents" }}>
        <Footer />
      </div>
      <TeamFooterBehaviour />
    </>
  );
}

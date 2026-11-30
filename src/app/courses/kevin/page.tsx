import type { Metadata } from "next";
import CourseFinderPage from "@/components/course-finder/CourseFinderPage";
import TeamFooter from "@/components/team-nav/TeamFooter";
import TeamWhatsApp from "@/components/team-nav/TeamWhatsApp";

export const metadata: Metadata = {
  title: "UPSC courses (Kevin's course finder) · Vajiram & Ravi",
  description:
    "Find your UPSC course at Vajiram & Ravi: GS Foundation, optional subjects, CSAT, mentorship, Prelims and Mains test series and interview guidance, in Classroom and LIVE-Online, English and Hindi.",
};

/**
 * Kevin's course finder (/courses/kevin; it was /courses until 30 Nov 2026, when the user made the team site's own courses page
 * the one at /courses: public/courses/index.html, scripts/pull-team-page.py): his course finder v2 from the `kevin` branch (commit 58f580a), ported to
 * React in components/course-finder: the team's header over a paper head with the figures, the sticky search and
 * Category / Mode / Medium / Target year dropdowns, the category rail, Our Top Picks and a section per category (its
 * book, chips and a sideways row of course cards), and the counsellor banner; then the team site's own footer and floating
 * WhatsApp button (TeamFooter, TeamWhatsApp; 30 Nov 2026, the user: the header, the WhatsApp button and the footer as on the
 * team's pages; was Kevin's port of the footer, footer-ref/RefFooter, and our own button). Our earlier version (the books and
 * their strips) is at /courses/books.
 */
export default function CoursesPage() {
  return (
    <>
      <CourseFinderPage />
      <TeamFooter />
      <TeamWhatsApp />
    </>
  );
}

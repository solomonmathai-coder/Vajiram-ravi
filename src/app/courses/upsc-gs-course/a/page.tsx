import type { Metadata } from "next";
import CourseDetailPageA from "@/components/course-detail/CourseDetailPageA";
import Footer from "@/team-staging/components/layout/footer";
import WhatsAppButton from "@/team-staging/components/layout/whatsapp-button";

export const metadata: Metadata = {
  title: "UPSC GS Course 2027 (version A) | Vajiram & Ravi IAS Institute",
  robots: { index: false, follow: false },
};

/** The 1 Dec 2026 test: version A of the course page (its homepage-style sections), to compare with /courses/upsc-gs-course. */
export default function CourseDetailRouteA() {
  return (
    <>
      <CourseDetailPageA />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

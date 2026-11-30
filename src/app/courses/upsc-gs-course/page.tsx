import type { Metadata } from "next";
import CourseDetailPage from "@/components/course-detail/CourseDetailPage";
import Footer from "@/team-staging/components/layout/footer";
import WhatsAppButton from "@/team-staging/components/layout/whatsapp-button";

export const metadata: Metadata = {
  title: "UPSC GS Course 2027 | Vajiram & Ravi IAS Institute",
  description:
    "The complete General Studies Prelims cum Mains classroom programme: 300+ lectures across 11 months, 18 Yellow Books, 30 Prelims tests and a free Mains Support Programme.",
};

/**
 * A course detail page (/courses/upsc-gs-course, the live site's address for this course), built from the team site's staging
 * components and stylesheets (components/course-detail/CourseDetailPage), with his footer and floating WhatsApp button.
 */
export default function CourseDetailRoute() {
  return (
    <>
      <CourseDetailPage />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

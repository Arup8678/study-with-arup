import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { PSC_SCHOOL_SI_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "WBPSC Sub-Inspector of Schools (School SI) course for just ₹499: live + recorded classes, Prelims + Mains syllabus, answer-writing practice, previous-year questions, mock tests, interview guidance, doubt clearing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/psc-school-si",
  keywords: ["PSC School SI course", "WBPSC Sub-Inspector of Schools course", "WBPSC School SI preparation", "School SI mock test", "স্কুল এসআই কোর্স"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

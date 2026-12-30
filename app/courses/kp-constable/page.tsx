import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { KP_CONSTABLE_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "Kolkata Police Constable course on the new syllabus: live classes, recorded classes, chapter-wise and full mock tests (Prelims + Final), PET/PMT guidance and doubt clearing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/kp-constable",
  keywords: ["KP Constable course", "Kolkata Police Constable new syllabus", "Kolkata Police mock test", "KP Constable preparation Bengali"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

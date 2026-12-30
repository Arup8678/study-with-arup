import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { PANCHAYAT_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "WB Gram Panchayat recruitment course: live classes, recorded classes, chapter-wise and full mock tests, and doubt clearing. Full syllabus: English, Bengali, Arithmetic, GK & Panchayati Raj.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/wb-panchayat",
  keywords: ["WB Panchayat course", "WBPSC Panchayat", "Gram Panchayat exam preparation", "Panchayat mock test Bengali", "Executive Assistant Panchayat course"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

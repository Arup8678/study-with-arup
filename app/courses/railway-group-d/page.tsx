import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { RAILWAY_GROUP_D_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "Railway Group D (RRB Level 1) course for just ₹499: live + recorded classes in Bengali, Maths, Reasoning, General Science and GK, chapter-wise and full CBT mock tests, previous-year questions, PET guidance, doubt clearing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/railway-group-d",
  keywords: ["Railway Group D course 2026", "RRB Group D online course", "RRB Group D course Bengali", "RRB Group D mock test", "রেলওয়ে গ্রুপ ডি কোর্স"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

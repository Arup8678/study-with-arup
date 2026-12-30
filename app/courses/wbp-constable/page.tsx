import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { WBP_CONSTABLE_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "West Bengal's best WBP Constable course for just ₹299: live + recorded classes in Bengali, chapter-wise and full mock tests (Prelims + Final), WBP previous-year questions, WB GK capsule, PET/PMT and interview guidance, doubt clearing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/wbp-constable",
  keywords: ["WBP Constable course 2026", "WBP Constable online course", "West Bengal Police Constable preparation", "WBP Constable mock test", "WBP Constable course Bengali", "পশ্চিমবঙ্গ পুলিশ কনস্টেবল কোর্স"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

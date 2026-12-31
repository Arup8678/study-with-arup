import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { WBP_LADY_CONSTABLE_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "WBP Lady Constable course for just ₹499: live + recorded classes in Bengali, chapter-wise and full mock tests (Prelims + Final), previous-year questions, WB GK capsule, PET/PMT and interview guidance, doubt clearing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/wbp-lady-constable",
  keywords: ["WBP Lady Constable course 2026", "WBP Lady Constable online course", "West Bengal Police Lady Constable preparation", "WBP Lady Constable mock test", "পশ্চিমবঙ্গ পুলিশ লেডি কনস্টেবল কোর্স"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

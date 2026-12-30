import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { IDO_COURSE } from "@/lib/course";

const TITLE = `WBPSC IDO Course: Notes, 925+ MCQs & Mock Tests — ₹${IDO_COURSE.offerPrice} | Study With RootX`;
const DESCRIPTION = `Enroll in the WBPSC Industrial Development Officer complete course: notes, 925+ MCQs and 10 full mock tests. Enroll for ₹${IDO_COURSE.offerPrice} and join the course WhatsApp group.`;

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/psc-ido",
  keywords: ["WBPSC IDO course", "PSC IDO course", "Industrial Development Officer course", "IDO online coaching", "IDO mock test", "IDO notes in Bengali"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: IDO_COURSE.title, description: DESCRIPTION, slug: IDO_COURSE.slug, price: IDO_COURSE.offerPrice })} />
      <CourseEnrollClient courseId={IDO_COURSE.id} />
    </>
  );
}

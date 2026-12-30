import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import { KP_CONSTABLE_COURSE as C } from "@/lib/course";

export const metadata: Metadata = {
  title: `${C.title} — ₹${C.offerPrice} | Study With RootX`,
  description:
    "Kolkata Police Constable course on the new syllabus: live classes, recorded classes, chapter-wise and full mock tests (Prelims + Final), PET/PMT guidance and doubt clearing.",
  keywords: ["KP Constable course", "Kolkata Police Constable new syllabus", "Kolkata Police mock test", "KP Constable preparation Bengali"],
};

export default function Page() {
  return <CourseEnrollClient courseId={C.id} />;
}

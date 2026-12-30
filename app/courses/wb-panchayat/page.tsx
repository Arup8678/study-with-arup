import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import { PANCHAYAT_COURSE as C } from "@/lib/course";

export const metadata: Metadata = {
  title: `${C.title} — ₹${C.offerPrice} | Study With RootX`,
  description:
    "WB Gram Panchayat recruitment course: live classes, recorded classes, chapter-wise and full mock tests, and doubt clearing. Full syllabus: English, Bengali, Arithmetic, GK & Panchayati Raj.",
  keywords: ["WB Panchayat course", "WBPSC Panchayat", "Gram Panchayat exam preparation", "Panchayat mock test Bengali", "Executive Assistant Panchayat course"],
};

export default function Page() {
  return <CourseEnrollClient courseId={C.id} />;
}

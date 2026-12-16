import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import { IDO_COURSE } from "@/lib/course";

export const metadata: Metadata = {
  title: "PSC IDO Complete Course — ₹499 | Study With RootX",
  description: "Enroll in the WBPSC Industrial Development Officer complete course: notes, 925+ MCQs and 10 full mock tests. Enroll for ₹499 and join the course WhatsApp group.",
};

export default function Page() {
  return <CourseEnrollClient courseId={IDO_COURSE.id} />;
}

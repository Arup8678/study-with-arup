import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "All West Bengal & Central Govt Exams: Syllabus, PYQ, Mock Tests | Study With RootX",
  description: "Complete guide to WBPSC IDO, WBP Constable, Kolkata Police, SSC GD, Agniveer Army, WB Panchayat and PSC Miscellaneous exams: syllabus, exam pattern, previous year questions, notifications and free mock tests.",
  path: "/exams",
  keywords: ["govt exam list West Bengal", "WB govt exams", "competitive exams in West Bengal", "SSC exams", "WBPSC exams"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

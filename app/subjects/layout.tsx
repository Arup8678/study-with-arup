import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Subject-wise Preparation: GK, Maths, Reasoning, English, Science | Study With RootX",
  description: "Prepare every subject for competitive exams chapter by chapter with notes and practice MCQs: GK, History, Geography, Polity, Economics, Maths, Reasoning, English, Bengali and Science.",
  path: "/subjects",
  keywords: ["subject wise preparation", "GK chapters", "reasoning chapters", "maths for competitive exams"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

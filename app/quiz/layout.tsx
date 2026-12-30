import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Daily GK Quiz, Maths & Reasoning Practice MCQ | Study With RootX",
  description: "Daily practice quizzes for competitive exams: General Knowledge, West Bengal GK, Maths, Reasoning, English and Science MCQs with answers.",
  path: "/quiz",
  keywords: ["GK quiz", "daily quiz", "Bengali GK quiz", "MCQ practice", "reasoning quiz", "maths quiz"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

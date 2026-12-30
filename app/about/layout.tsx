import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Study With RootX: West Bengal Exam Preparation Platform",
  description: "Study With RootX helps West Bengal students prepare for government job exams with notes, previous year questions, mock tests, courses and an AI tutor.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

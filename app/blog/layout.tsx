import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Exam Strategy, Tips & Preparation Guides | Study With RootX Blog",
  description: "Preparation strategies, toppers' tips and study plans for WBP Constable, SSC GD, WBPSC IDO, Agniveer and WB Panchayat exams.",
  path: "/blog",
  keywords: ["exam preparation tips", "study plan", "exam strategy", "how to crack WBP Constable"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

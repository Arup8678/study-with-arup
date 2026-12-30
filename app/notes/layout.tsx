import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free Study Notes for WB Competitive Exams (PDF-style) | Study With RootX",
  description: "Subject-wise free study notes for West Bengal competitive exams: History, Geography, Polity, Economics, Science, Maths, Reasoning, English and IDO special subjects.",
  path: "/notes",
  keywords: ["free notes", "study notes in Bengali", "GK notes", "WBPSC notes", "IDO notes"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

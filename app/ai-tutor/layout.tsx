import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free AI Tutor for Competitive Exam Doubts (Bengali & English) | Study With RootX",
  description: "Ask any GK, Maths, Reasoning, Science or exam doubt to the free Study With RootX AI tutor and get instant answers in Bengali or English.",
  path: "/ai-tutor",
  keywords: ["AI tutor", "doubt solving", "AI for exam preparation", "Bengali AI tutor"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

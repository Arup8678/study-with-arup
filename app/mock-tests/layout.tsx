import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Free Online Mock Test for WB Govt Exams in English & Bengali | Study With RootX",
  description: "Attempt free full-length online mock tests for WBPSC IDO, WBP Constable, SSC GD, Agniveer and WB Panchayat with instant result, answers and negative marking just like the real exam.",
  path: "/mock-tests",
  keywords: ["free mock test", "online mock test", "mock test in Bengali", "WBP Constable mock test", "SSC GD mock test", "WBPSC mock test", "মক টেস্ট"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

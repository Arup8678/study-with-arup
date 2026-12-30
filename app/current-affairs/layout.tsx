import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Current Affairs in Bengali & English for WB Competitive Exams | Study With RootX",
  description: "Daily and monthly current affairs for WBPSC, WBCS, WBP Constable, SSC GD and Panchayat exams, in Bengali and English, with important MCQs.",
  path: "/current-affairs",
  keywords: ["current affairs", "current affairs in Bengali", "daily current affairs", "monthly current affairs", "কারেন্ট অ্যাফেয়ার্স"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

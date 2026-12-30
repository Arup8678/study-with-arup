import type { Metadata } from "next";
import { EXAMS_DATA } from "@/services/mockData";
import { examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  if (!exam) return {};
  return pageMeta({
    title: `${s.short} Previous Year Question Paper with Answers (PYQ) | Study With RootX`,
    description: `${s.full} previous year question papers with answers and explanations. Practice ${s.short} PYQs year-wise to understand the real exam standard. ${s.bn} পুরনো প্রশ্নপত্র উত্তর সহ।`,
    path: `/exams/${exam.id}/pyq`,
    keywords: [...s.keywords, `${s.short} previous year question paper`, `${s.short} PYQ`, `${s.short} question paper with answer`, `${s.bn} প্রশ্নপত্র`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

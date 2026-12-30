import type { Metadata } from "next";
import { EXAMS_DATA } from "@/services/mockData";
import { examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  if (!exam) return {};
  return pageMeta({
    title: `${s.short} Preparation: Subject-wise Notes & Free Mock Tests | Study With RootX`,
    description: `Start ${s.full} preparation with subject-wise chapters, notes, practice MCQs and free chapter-wise mock tests in English & Bengali. ${s.bn} প্রস্তুতি ও মক টেস্ট।`,
    path: `/exams/${exam.id}/prepare`,
    keywords: [...s.keywords, `${s.short} notes`, `${s.short} mock test`, `${s.short} free mock test`, `${s.short} preparation`, `${s.bn} মক টেস্ট`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

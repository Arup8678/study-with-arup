import type { Metadata } from "next";
import { EXAMS_DATA } from "@/services/mockData";
import { EXAM_YEAR, examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  if (!exam) return {};
  return pageMeta({
    title: `${s.short} Notification ${EXAM_YEAR}, Admit Card, Exam Date & Result | Study With RootX`,
    description: `Latest ${s.full} news: recruitment notification, vacancy, apply online dates, admit card, exam date and result updates. ${s.bn} পরীক্ষার সর্বশেষ খবর।`,
    path: `/exams/${exam.id}/news`,
    keywords: [...s.keywords, `${s.short} notification`, `${s.short} admit card`, `${s.short} exam date`, `${s.short} result`, `${s.short} vacancy`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

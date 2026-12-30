import type { Metadata } from "next";
import { EXAMS_DATA } from "@/services/mockData";
import { EXAM_YEAR, examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  if (!exam) return {};
  return pageMeta({
    title: `${s.short} Syllabus ${EXAM_YEAR} & Exam Pattern (Subject-wise, Marks, Negative Marking) | Study With RootX`,
    description: `${s.full} (${s.bn}) syllabus ${EXAM_YEAR}: subject-wise topics, number of questions, marks, time, negative marking and selection process. Official syllabus explained topic by topic.`,
    path: `/exams/${exam.id}/syllabus`,
    keywords: [...s.keywords, `${s.short} syllabus`, `${s.short} syllabus ${EXAM_YEAR}`, `${s.short} exam pattern`, `${s.bn} সিলেবাস`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { SUBJECTS_DATA } from "@/services/mockData";
import { examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string; subId: string } }): Metadata {
  const e = examSeo(params.id);
  const s = SUBJECTS_DATA.find(x => x.id === params.subId);
  const name = s?.name ?? "Subject";
  return pageMeta({
    title: `${e.short} ${name}: Chapter-wise Notes & Mock Tests | Study With RootX`,
    description: `${name} for ${e.full} exam: chapter-wise notes, important MCQs and free chapter mock tests. ${s?.description ?? ""}`.trim(),
    path: `/exams/${params.id}/prepare/${params.subId}`,
    keywords: [`${e.short} ${name}`, `${e.short} ${name} notes`, `${e.short} ${name} MCQ`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

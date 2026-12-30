import type { Metadata } from "next";
import { TOPICS_DATA } from "@/services/mockData";
import { examSeo, pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string; subId: string; topicId: string } }): Metadata {
  const e = examSeo(params.id);
  const t = TOPICS_DATA.find(x => x.id === params.topicId);
  const name = t?.name ?? "Chapter";
  return pageMeta({
    title: `${name} — ${e.short} Notes & MCQ Mock Test | Study With RootX`,
    description: `${name} notes for ${e.full} exam with important MCQs and a free chapter-wise mock test. ${t?.description ?? ""}`.trim(),
    path: `/exams/${params.id}/prepare/${params.subId}/${params.topicId}`,
    keywords: [`${e.short} ${name}`, `${name} MCQ`, `${name} notes`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

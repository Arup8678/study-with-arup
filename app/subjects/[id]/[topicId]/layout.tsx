import type { Metadata } from "next";
import { SUBJECTS_DATA, TOPICS_DATA } from "@/services/mockData";
import { pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string; topicId: string } }): Metadata {
  const t = TOPICS_DATA.find(x => x.id === params.topicId);
  const s = SUBJECTS_DATA.find(x => x.id === params.id);
  const name = t?.name ?? "Chapter";
  return pageMeta({
    title: `${name}${s ? ` (${s.name})` : ""} Notes & MCQ | Study With RootX`,
    description: t?.description || `${name} notes and practice MCQs with answers for competitive exams.`,
    path: `/subjects/${params.id}/${params.topicId}`,
    keywords: [`${name} notes`, `${name} MCQ`, `${name} question answer`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

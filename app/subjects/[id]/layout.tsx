import type { Metadata } from "next";
import { SUBJECTS_DATA } from "@/services/mockData";
import { pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const s = SUBJECTS_DATA.find(x => x.id === params.id);
  const name = s?.name ?? "Subject";
  return pageMeta({
    title: `${name}: Chapter-wise Notes & MCQs for Competitive Exams | Study With RootX`,
    description: s?.description || `Chapter-wise ${name} notes and practice MCQs for West Bengal competitive exams.`,
    path: `/subjects/${params.id}`,
    keywords: [`${name} notes`, `${name} MCQ`, `${name} for competitive exams`],
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

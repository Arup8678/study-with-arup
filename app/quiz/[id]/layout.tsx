import type { Metadata } from "next";
import { MOCK_QUIZZES, TOPICS_DATA } from "@/services/mockData";
import { pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const q = MOCK_QUIZZES.find(x => x.id === params.id);
  const t = TOPICS_DATA.find(x => x.id === params.id);
  const name = q?.title ?? (t ? `${t.name} Mock Test` : "Practice Quiz");
  return pageMeta({
    title: `${name}: Free MCQ Quiz with Answers | Study With RootX`,
    description: `Attempt the free ${name} online with instant score, correct answers and explanations. Practice for West Bengal competitive exams.`,
    path: `/quiz/${params.id}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

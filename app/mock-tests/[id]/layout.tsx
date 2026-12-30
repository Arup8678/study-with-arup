import type { Metadata } from "next";
import { MOCK_TESTS } from "@/services/mockData";
import { pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const m = MOCK_TESTS.find(x => x.id === params.id);
  const name = m?.title ?? "Online Mock Test";
  return pageMeta({
    title: `${name} — Free Online Mock Test | Study With RootX`,
    description: m
      ? `Free ${m.examName} online mock test: ${m.totalQuestions} questions, ${m.totalMarks} marks, ${m.durationMinutes} minutes, real exam pattern with instant result.`
      : "Free online mock test with real exam pattern and instant result.",
    path: `/mock-tests/${params.id}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

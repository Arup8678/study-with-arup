import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Leaderboard: Top Scorers in Mock Tests | Study With RootX",
  description: "See the top scorers in Study With RootX quizzes and mock tests.",
  path: "/leaderboard",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

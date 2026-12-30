import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Dashboard | Study With RootX",
  description: "Study With RootX account page.",
  path: "/dashboard",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

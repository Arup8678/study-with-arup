import type { Metadata } from "next";
import Link from "next/link";
import HomePageClient from "@/components/HomePageClient";
import JsonLd from "@/components/JsonLd";
import { EXAMS_DATA } from "@/services/mockData";
import { EXAM_YEAR, EXAM_SEO, GLOBAL_KEYWORDS, SITE_URL, examSeo, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: `Study With RootX: WBPSC IDO, WBP Constable, SSC GD, Panchayat Exam Prep ${EXAM_YEAR}`,
  description:
    "Free syllabus, previous year questions, notes and online mock tests in Bengali & English for West Bengal competitive exams: WBPSC IDO, WBP & Kolkata Police Constable, SSC GD, Agniveer Army, WB Panchayat and PSC Miscellaneous.",
  path: "",
  keywords: [...GLOBAL_KEYWORDS, ...Object.values(EXAM_SEO).flatMap(s => s.keywords.slice(0, 3))],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Competitive exams covered by Study With RootX",
          itemListElement: EXAMS_DATA.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: examSeo(e.id).full,
            url: `${SITE_URL}/exams/${e.id}`,
          })),
        }}
      />
      <HomePageClient />
      {/* Crawlable summary of every exam with keyword-rich internal links. */}
      <section aria-labelledby="exam-guide" className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <h2 id="exam-guide" className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
            West Bengal Competitive Exam Preparation {EXAM_YEAR}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            Study With RootX (studywithrootx.in) gives you the latest syllabus, exam pattern, previous year question papers,
            notes and free online mock tests in Bengali and English for every major West Bengal and central government exam.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXAMS_DATA.map(e => {
              const s = examSeo(e.id);
              return (
                <div key={e.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    <Link href={`/exams/${e.id}`} className="hover:underline">{s.full} {s.bn && `(${s.bn})`}</Link>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3">{e.description}</p>
                  <nav className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <Link href={`/exams/${e.id}/syllabus`} className="hover:underline">{s.short} Syllabus</Link>
                    <Link href={`/exams/${e.id}/pyq`} className="hover:underline">{s.short} PYQ</Link>
                    <Link href={`/exams/${e.id}/prepare`} className="hover:underline">{s.short} Mock Test</Link>
                    <Link href={`/exams/${e.id}/news`} className="hover:underline">{s.short} Notification</Link>
                  </nav>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

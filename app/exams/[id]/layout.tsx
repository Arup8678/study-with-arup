import type { Metadata } from "next";
import { EXAMS_DATA } from "@/services/mockData";
import { EXAM_YEAR, examSeo, pageMeta, breadcrumbLd, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return EXAMS_DATA.map(e => ({ id: e.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  if (!exam) return pageMeta({ title: "Exam not found | Study With RootX", description: "", path: `/exams/${params.id}`, noindex: true });
  return pageMeta({
    title: `${s.short} Exam ${EXAM_YEAR}: Syllabus, Pattern, PYQ & Free Mock Test | Study With RootX`,
    description: `${s.full} (${s.bn}) exam preparation: latest syllabus, exam pattern, previous year questions, notifications, notes and free mock tests in English & Bengali. ${exam.description}`.slice(0, 300),
    path: `/exams/${exam.id}`,
    keywords: [...s.keywords, `${s.short} exam`, `${s.short} preparation`, `${s.short} notification`],
  });
}

export default function ExamLayout({ children, params }: { children: React.ReactNode; params: { id: string } }) {
  const exam = EXAMS_DATA.find(e => e.id === params.id);
  const s = examSeo(params.id);
  return (
    <>
      {exam && (
        <JsonLd
          data={[
            breadcrumbLd([
              { name: "Home", path: "" },
              { name: "Exams", path: "/exams" },
              { name: s.short, path: `/exams/${exam.id}` },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: `${s.full} exam preparation`,
              url: `${SITE_URL}/exams/${exam.id}`,
              about: { "@type": "Thing", name: s.full, alternateName: [s.short, s.bn].filter(Boolean) },
              inLanguage: ["en", "bn"],
              isPartOf: { "@type": "WebSite", name: "Study With RootX", url: SITE_URL },
            },
          ]}
        />
      )}
      {children}
    </>
  );
}

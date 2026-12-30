import type { Metadata } from "next";
import { BLOGS_DATA } from "@/services/mockData";
import { pageMeta, SITE_URL, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const b = BLOGS_DATA.find(x => x.slug === params.slug);
  if (!b) return pageMeta({ title: "Blog | Study With RootX", description: "Exam preparation articles.", path: `/blog/${params.slug}` });
  return pageMeta({ title: `${b.title} | Study With RootX`, description: b.description, path: `/blog/${b.slug}`, keywords: b.tags });
}

export default function Layout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const b = BLOGS_DATA.find(x => x.slug === params.slug);
  return (
    <>
      {b && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: b.title,
            description: b.description,
            author: { "@type": "Person", name: b.author },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}/blog/${b.slug}`,
            keywords: b.tags.join(", "),
          }}
        />
      )}
      {children}
    </>
  );
}

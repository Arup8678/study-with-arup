import { MetadataRoute } from "next";
import { EXAMS_DATA, SUBJECTS_DATA, TOPICS_DATA, BLOGS_DATA, MOCK_TESTS } from "@/services/mockData";
import { PAID_COURSES } from "@/lib/course";
import { TECH_COURSES } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  const seen = new Set<string>();
  const out: MetadataRoute.Sitemap = [];
  const add = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "weekly") => {
    if (seen.has(path)) return;
    seen.add(path);
    out.push({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });
  };

  add("", 1.0, "daily");
  add("/exams", 0.95, "daily");

  // Exam hubs are the pages people search for ("<exam> syllabus", "<exam> mock test").
  for (const e of EXAMS_DATA) {
    add(`/exams/${e.id}`, 0.95, "daily");
    add(`/exams/${e.id}/syllabus`, 0.9);
    add(`/exams/${e.id}/pyq`, 0.9);
    add(`/exams/${e.id}/prepare`, 0.9);
    add(`/exams/${e.id}/news`, 0.85, "daily");
    for (const subId of e.subjectIds ?? []) {
      add(`/exams/${e.id}/prepare/${subId}`, 0.75);
      for (const t of TOPICS_DATA.filter(t => t.subjectId === subId)) {
        add(`/exams/${e.id}/prepare/${subId}/${t.id}`, 0.6);
      }
    }
  }

  add("/courses", 0.9);
  for (const c of PAID_COURSES) add(`/courses/${c.slug}`, 0.9);
  for (const c of TECH_COURSES) add(`/courses/${c.slug}`, 0.6);

  add("/mock-tests", 0.9, "daily");
  for (const m of MOCK_TESTS) add(`/mock-tests/${m.id}`, 0.7);
  add("/quiz", 0.8, "daily");
  add("/current-affairs", 0.85, "daily");
  add("/notes", 0.8);
  add("/subjects", 0.8);
  for (const s of SUBJECTS_DATA) add(`/subjects/${s.id}`, 0.6);
  add("/blog", 0.7);
  for (const b of BLOGS_DATA) add(`/blog/${b.slug}`, 0.6, "monthly");
  add("/ai-tutor", 0.6);

  for (const p of ["/spiritual", "/spiritual/meditation", "/spiritual/yoga", "/spiritual/books", "/spiritual/osho"]) add(p, 0.5, "monthly");
  for (const p of ["/about", "/contact", "/privacy", "/terms"]) add(p, 0.3, "yearly");

  return out;
}

import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import JsonLd from "@/components/JsonLd";
import { courseLd, pageMeta } from "@/lib/seo";
import { ETHICAL_HACKING_COURSE as C } from "@/lib/course";

const TITLE = `${C.title} Course — ₹${C.offerPrice} | Study With RootX`;
const DESCRIPTION = "Learn ethical hacking the legal way, with AI tools: networking, Linux, Nmap, Wireshark, OWASP Top 10, AI-assisted recon and log analysis, and a capstone pentest report. Practice only in safe labs.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/courses/ethical-hacking-ai",
  keywords: ["ethical hacking course", "AI cybersecurity course", "ethical hacking in Bengali", "Kali Linux course", "cyber security course Kolkata"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd({ title: C.title, description: DESCRIPTION, slug: C.slug, price: C.offerPrice })} />
      <CourseEnrollClient courseId={C.id} />
    </>
  );
}

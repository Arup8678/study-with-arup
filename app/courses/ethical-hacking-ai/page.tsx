import type { Metadata } from "next";
import CourseEnrollClient from "@/components/CourseEnrollClient";
import { ETHICAL_HACKING_COURSE as C } from "@/lib/course";

export const metadata: Metadata = {
  title: `${C.title} Course — ₹${C.offerPrice} ${C.offerLabel.toLowerCase()} | Study With RootX`,
  description:
    "Learn ethical hacking the legal way, with AI tools: networking, Linux, Nmap, Wireshark, OWASP Top 10, AI-assisted recon and log analysis, and a capstone pentest report. Practice only in safe labs.",
  keywords: ["ethical hacking course", "AI cybersecurity course", "ethical hacking in Bengali", "Kali Linux course", "cyber security course Kolkata"],
};

export default function Page() {
  return <CourseEnrollClient courseId={C.id} />;
}

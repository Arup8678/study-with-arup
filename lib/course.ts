// Shared config for the paid courses (used by client and server code).
// Every paid course uses the same UPI QR + UTR enrollment flow (components/CourseEnrollClient.tsx,
// app/api/enroll). To add a course: add a PaidCourse below, register it in PAID_COURSES and give
// it a page under app/courses/<slug>/page.tsx that renders <CourseEnrollClient courseId=... />.

export type CourseModule = { title: string; topics: string[] };

export type PaidCourse = {
  id: string;               // stored in course_enrollments.course_id; never change after launch
  slug: string;             // URL: /courses/<slug>
  title: string;
  subtitle: string;
  shortName: string;        // used in headings, WhatsApp text and the UPI note
  regularPrice: number;
  offerPrice: number;
  offerLabel: string;
  whatsappGroup: string;    // students are sent here right after submitting their UTR
  enrollmentOpen: boolean;  // false = show syllabus + "Notify me" instead of the payment steps
  startDate?: string;
  duration?: string;
  mode?: string;
  qrImagePath: string;
  upiId: string;
  payeeName: string;
  supportPhone: string;
  storageKey: string;       // localStorage key for the student's own enrollment receipt
  features: readonly string[];
  afterEnroll?: { href: string; label: string };
  // Optional long-form content shown below the enroll card.
  audience?: readonly string[];
  outcomes?: readonly string[];
  modules?: readonly CourseModule[];
  tools?: readonly string[];
  notice?: { title: string; points: readonly string[] };
  // Full Tailwind class strings (kept literal so Tailwind can see them).
  theme: {
    hero: string;     // gradient of the course card
    button: string;   // gradient of the main buttons
    step: string;     // active step bubble
    ring: string;     // input focus ring
    price: string;    // price text on white
  };
};

export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/KwPP0OZcyOTDAy315VYuea";

const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID || "amitsahu9083-2@oksbi";
const UPI_PAYEE = process.env.NEXT_PUBLIC_UPI_PAYEE || "AMIT SAHU";

export const IDO_COURSE = {
  slug: "psc-ido",
  subtitle: "WBPSC Industrial Development Officer • by Study With RootX",
  shortName: "PSC IDO course",
  offerLabel: "Course fee",
  enrollmentOpen: true,
  whatsappGroup: WHATSAPP_GROUP_URL,
  storageKey: "rootx_ido_enrollment",
  afterEnroll: { href: "/exams/psc-ido/prepare", label: "Start Preparing →" },
  theme: {
    hero: "from-orange-500 via-rose-500 to-fuchsia-600",
    button: "from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700",
    step: "bg-rose-500",
    ring: "focus:ring-rose-500",
    price: "text-rose-600",
  },
  id: "psc-ido-2026",
  title: "WBPSC IDO Complete Course 2026",
  regularPrice: 499, // same as offerPrice = no discount shown
  offerPrice: 499,
  // To change the QR, replace public/payment-qr.png (keep the same file name) and update upiId/payeeName.
  qrImagePath: "/payment-qr.png",
  upiId: UPI_ID,
  payeeName: UPI_PAYEE,
  supportPhone: "8944907578",
  features: [
    "Chapter-wise notes for all 7 IDO subjects",
    "925+ MCQs with explanations",
    "10 full-length mock tests with answer keys & OMR",
    "WB Industrial Scenario special capsule",
    "3-month study plan + doubt support on WhatsApp",
  ],
} satisfies PaidCourse;

// ── Ethical Hacking (AI Powered) ─────────────────────────────
// PLACEHOLDERS: startDate, duration and mode are draft values.
// Change them here before launch; every page reads from this object.
export const ETHICAL_HACKING_COURSE = {
  id: "ethical-hacking-ai-2027",
  slug: "ethical-hacking-ai",
  title: "Ethical Hacking (AI Powered)",
  subtitle: "Learn to find and fix security flaws, legally, with AI as your lab partner • by Study With RootX",
  shortName: "Ethical Hacking (AI Powered) course",
  regularPrice: 499, // flat ₹499 (set regularPrice above offerPrice to show a discount)
  offerPrice: 499,
  offerLabel: "Course fee",
  enrollmentOpen: true,
  whatsappGroup: WHATSAPP_GROUP_URL,
  startDate: "New batch: date to be announced", // PLACEHOLDER
  duration: "10 weeks • 2–3 classes a week",    // PLACEHOLDER
  mode: "Online (live + recorded), English & Bengali", // PLACEHOLDER
  qrImagePath: "/payment-qr.png",
  upiId: UPI_ID,
  payeeName: UPI_PAYEE,
  supportPhone: "8944907578",
  storageKey: "rootx_ethical_hacking_enrollment",
  features: [
    "10 modules from networking basics to web-app security",
    "AI-assisted recon, log analysis and report writing",
    "Hands-on practice only in legal labs (your own VMs, TryHackMe, Hack The Box, OWASP Juice Shop)",
    "Capstone: a full security assessment report of a practice target",
    "Certificate of completion + doubt support on WhatsApp",
  ],
  audience: [
    "Students and graduates (BCA, B.Tech, B.Sc, diploma) who want a cybersecurity career",
    "IT / helpdesk staff who want to move into security",
    "Government-job aspirants who need cyber awareness (IT Act, cyber crime)",
    "Complete beginners: we start from networking and Linux basics",
  ],
  outcomes: [
    "Set up your own safe hacking lab with Kali Linux and vulnerable practice machines",
    "Scan networks and identify services with Nmap, and read traffic in Wireshark",
    "Find and explain the OWASP Top 10 web vulnerabilities on practice apps",
    "Use AI assistants to speed up recon, explain exploits, analyse logs and write reports",
    "Defend against AI-powered phishing, deepfakes and prompt-injection attacks",
    "Write a professional penetration-test report and know the legal rules (IT Act 2000)",
  ],
  modules: [
    { title: "Ethics, Law & Lab Setup", topics: ["What ethical hackers do", "IT Act 2000 (Sec 43, 66) & written permission", "Install VirtualBox + Kali Linux", "Practice targets: Metasploitable, DVWA, Juice Shop"] },
    { title: "Networking & Linux for Hackers", topics: ["OSI / TCP-IP, ports, DNS", "Linux command line", "Bash basics", "Wireshark packet reading"] },
    { title: "AI for Cybersecurity", topics: ["How LLMs work (simply)", "Prompting AI for security tasks", "AI limits, hallucinations & privacy", "Building a small Python + AI helper"] },
    { title: "Reconnaissance & OSINT", topics: ["Passive vs active recon", "Google dorking (on authorised targets)", "AI-assisted OSINT summaries", "Protecting your own digital footprint"] },
    { title: "Scanning & Enumeration", topics: ["Nmap scans & scripts", "Service / version detection", "Vulnerability scanning concepts", "AI to read and prioritise scan output"] },
    { title: "Web Application Security", topics: ["OWASP Top 10", "SQL injection & XSS in DVWA / Juice Shop", "Burp Suite Community & OWASP ZAP", "Secure-coding fixes"] },
    { title: "System Security & Exploitation (Lab Only)", topics: ["Password security & hashing", "Metasploit basics on Metasploitable", "Privilege escalation concepts", "Patching & hardening"] },
    { title: "Social Engineering & AI Threats", topics: ["Phishing, UPI & OTP frauds", "Deepfakes & voice-clone scams", "Prompt injection & LLM security", "Awareness training"] },
    { title: "Defence, Logs & Incident Response", topics: ["Firewalls & IDS basics", "Log analysis with AI", "Incident response steps", "Reporting to CERT-In / cybercrime.gov.in"] },
    { title: "Capstone & Career", topics: ["Full assessment of a practice machine", "Writing the pentest report", "CTFs, bug bounty & certifications (CEH, eJPT, CompTIA Security+)", "Resume & interview tips"] },
  ],
  tools: ["Kali Linux", "VirtualBox", "Nmap", "Wireshark", "Burp Suite Community", "OWASP ZAP", "Metasploit (lab)", "Python", "ChatGPT / Gemini / Claude", "CyberChef"],
  notice: {
    title: "Our ethics promise",
    points: [
      "Everything is taught for defence and authorised testing only.",
      "You practise only on your own lab machines or legal platforms built for training.",
      "Testing any system without written permission is a crime under the IT Act 2000. Students who misuse the skills are removed without refund.",
    ],
  },
  theme: {
    hero: "from-slate-900 via-emerald-900 to-cyan-800",
    button: "from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700",
    step: "bg-emerald-500",
    ring: "focus:ring-emerald-500",
    price: "text-emerald-600",
  },
} satisfies PaidCourse;

// ── Shared "all support" features of the ₹399 exam courses ──
const EXAM_SUPPORT_FEATURES = [
  "Live classes with the teacher (Bengali + English)",
  "Recorded classes: watch any missed class again, any time",
  "Chapter-wise mock tests after every topic",
  "Full-length mock tests in the real exam pattern",
  "Doubt clearing: live doubt sessions + WhatsApp doubt support",
] as const;

// ── WB Panchayat (Gram Panchayat recruitment) ───────────────
// PLACEHOLDERS: startDate, duration and mode are draft values.
export const PANCHAYAT_COURSE = {
  id: "wb-panchayat-2026",
  slug: "wb-panchayat",
  title: "WBPSC Panchayat Complete Course 2026",
  subtitle: "WB Gram Panchayat recruitment (Executive Assistant, Secretary, Sahayak, DEO & more) • by Study With RootX",
  shortName: "WB Panchayat course",
  regularPrice: 399, // flat ₹399 (set regularPrice above offerPrice to show a discount)
  offerPrice: 399,
  offerLabel: "Course fee",
  enrollmentOpen: true,
  whatsappGroup: WHATSAPP_GROUP_URL,
  startDate: "New batch: date to be announced",          // PLACEHOLDER
  duration: "3 months • 5 live classes a week",          // PLACEHOLDER
  mode: "Online (live + recorded), Bengali & English",   // PLACEHOLDER
  qrImagePath: "/payment-qr.png",
  upiId: UPI_ID,
  payeeName: UPI_PAYEE,
  supportPhone: "8944907578",
  storageKey: "rootx_panchayat_enrollment",
  afterEnroll: { href: "/exams/wb-panchayat/prepare", label: "Start Preparing →" },
  features: [...EXAM_SUPPORT_FEATURES, "Full syllabus: English, Bengali, Arithmetic, GK & Panchayati Raj"],
  audience: [
    "Madhyamik / HS / graduate candidates applying for WB Gram Panchayat posts",
    "Candidates for Executive Assistant, Secretary, Nirman Sahayak, Sahayak, DEO and Accounts Clerk posts",
    "Beginners who need the full syllabus from the basics, in Bengali",
  ],
  outcomes: [
    "Cover the full written-exam syllabus (85 marks) subject by subject",
    "Master Panchayati Raj, the 73rd Amendment and WB rural schemes",
    "Practise every chapter with a chapter-wise mock test",
    "Take full mock tests in the real OMR pattern with negative-marking practice",
    "Get ready for the 15-mark interview",
  ],
  modules: [
    { title: "English (25 marks)", topics: ["Grammar: tense, article, preposition, voice, narration", "Synonyms & antonyms", "One-word substitution, idioms & phrases", "Sentence correction & comprehension"] },
    { title: "Bengali / বাংলা (25 marks)", topics: ["ব্যাকরণ: সন্ধি, সমাস, কারক, প্রত্যয়", "সমার্থক ও বিপরীতার্থক শব্দ", "বাগধারা ও প্রবাদ", "বাংলা সাহিত্য ও অনুচ্ছেদ"] },
    { title: "Arithmetic (25 marks)", topics: ["Number system, HCF & LCM, simplification", "Percentage, ratio, average, ages", "Profit & loss, simple & compound interest", "Time & work, speed, distance & time"] },
    { title: "General Knowledge & Rural Development", topics: ["Panchayati Raj, 73rd Amendment, WB Panchayat Act 1973", "WB & central rural schemes (MGNREGA, PMAY-G, Lakshmir Bhandar, Karmashree…)", "Indian & WB history, geography, polity", "Current affairs"] },
    { title: "Mock Tests & Interview", topics: ["Chapter-wise tests for every topic", "Full-length mock tests (OMR pattern)", "Previous-year question practice", "Interview guidance (15 marks)"] },
  ],
  theme: {
    hero: "from-green-600 via-emerald-600 to-teal-600",
    button: "from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700",
    step: "bg-emerald-600",
    ring: "focus:ring-emerald-500",
    price: "text-emerald-700",
  },
} satisfies PaidCourse;

// ── Kolkata Police Constable (new syllabus) ─────────────────
// PLACEHOLDERS: startDate, duration and mode are draft values.
export const KP_CONSTABLE_COURSE = {
  id: "kp-constable-2026",
  slug: "kp-constable",
  title: "KP Constable Complete Course 2026 (New Syllabus)",
  subtitle: "Kolkata Police Constable • Prelims + Final + PET/PMT guidance • by Study With RootX",
  shortName: "KP Constable course",
  regularPrice: 399, // flat ₹399 (set regularPrice above offerPrice to show a discount)
  offerPrice: 399,
  offerLabel: "Course fee",
  enrollmentOpen: true,
  whatsappGroup: WHATSAPP_GROUP_URL,
  startDate: "New batch: date to be announced",          // PLACEHOLDER
  duration: "3 months • 5 live classes a week",          // PLACEHOLDER
  mode: "Online (live + recorded), Bengali & English",   // PLACEHOLDER
  qrImagePath: "/payment-qr.png",
  upiId: UPI_ID,
  payeeName: UPI_PAYEE,
  supportPhone: "8944907578",
  storageKey: "rootx_kp_constable_enrollment",
  features: [...EXAM_SUPPORT_FEATURES, "New syllabus: Prelims (GK, Maths, Reasoning) + Final (with English)"],
  audience: [
    "Madhyamik-pass candidates applying for Kolkata Police Constable / Lady Constable",
    "Candidates preparing for both the Prelims and the Final written exam",
    "Beginners who need Maths and Reasoning from the basics, in Bengali",
  ],
  outcomes: [
    "Clear the qualifying Prelims (100 Qs: GK 40, Maths 30, Reasoning 30)",
    "Score high in the Final written exam (85 marks: GK 25, English 10, Maths 25, Reasoning 25)",
    "Practise every chapter with a chapter-wise mock test",
    "Take full mock tests in the real OMR pattern with 0.25 negative marking",
    "Prepare for the PET/PMT and the 15-mark interview",
  ],
  modules: [
    { title: "General Awareness & GK", topics: ["Indian & WB history, geography, polity", "Science basics", "Kolkata & West Bengal special GK", "Current affairs"] },
    { title: "Elementary Mathematics", topics: ["Number system, simplification, HCF & LCM", "Percentage, ratio, average", "Profit & loss, interest", "Time & work, speed & distance, mensuration"] },
    { title: "Reasoning & Logical Analysis", topics: ["Series, analogy, coding-decoding", "Blood relation, direction, ranking", "Syllogism, Venn diagram", "Non-verbal reasoning"] },
    { title: "English (Final exam)", topics: ["Grammar basics", "Vocabulary: synonyms & antonyms", "Fill in the blanks, error spotting", "Comprehension"] },
    { title: "Mock Tests, PET/PMT & Interview", topics: ["Chapter-wise tests for every topic", "Full Prelims + Final mock tests (OMR pattern)", "PET running plan (1600 m / 800 m) & PMT standards", "Interview guidance (15 marks)"] },
  ],
  notice: {
    title: "Exam pattern note",
    points: [
      "Pattern shown is the latest (new) Kolkata Police Constable pattern as published. Always check the official WBPRB notice for your recruitment year.",
    ],
  },
  theme: {
    hero: "from-blue-900 via-indigo-800 to-sky-700",
    button: "from-blue-700 to-sky-600 hover:from-blue-800 hover:to-sky-700",
    step: "bg-blue-700",
    ring: "focus:ring-blue-600",
    price: "text-blue-700",
  },
} satisfies PaidCourse;

// ── WBP Constable 2026 (West Bengal Police) ─────────────────
// Flagship constable course. PLACEHOLDERS: startDate, duration and mode are draft values.
export const WBP_CONSTABLE_COURSE = {
  id: "wbp-constable-2026",
  slug: "wbp-constable",
  title: "WBP Constable Complete Course 2026",
  subtitle: "West Bengal's best WBP Constable course • Prelims + Final + PET/PMT + Interview • by Study With RootX",
  shortName: "WBP Constable course",
  regularPrice: 299, // flat ₹299 (set regularPrice above offerPrice to show a discount)
  offerPrice: 299,
  offerLabel: "Course fee",
  enrollmentOpen: true,
  whatsappGroup: WHATSAPP_GROUP_URL,
  startDate: "New batch: date to be announced",          // PLACEHOLDER
  duration: "4 months • 6 live classes a week",          // PLACEHOLDER
  mode: "Online (live + recorded), Bengali & English",   // PLACEHOLDER
  qrImagePath: "/payment-qr.png",
  upiId: UPI_ID,
  payeeName: UPI_PAYEE,
  supportPhone: "8944907578",
  storageKey: "rootx_wbp_constable_enrollment",
  afterEnroll: { href: "/exams/wbp-constable/prepare", label: "Start Preparing →" },
  features: [
    ...EXAM_SUPPORT_FEATURES,
    "Complete Prelims + Final syllabus: GK, Maths, Reasoning & English",
    "WBP previous-year questions solved chapter-wise",
    "West Bengal special GK capsule + monthly current affairs",
    "PET/PMT training plan and interview (15 marks) guidance",
  ],
  audience: [
    "Madhyamik-pass candidates applying for WBP Constable / Lady Constable",
    "Candidates preparing for both the Prelims and the Final written exam",
    "Beginners who need Maths and Reasoning from the basics, in Bengali",
    "Repeaters who want more mock tests and PYQ practice",
  ],
  outcomes: [
    "Clear the Prelims (100 marks: GK, Maths, Reasoning) with a safe score",
    "Score high in the Final written exam (85 marks: GK 25, Maths 25, Reasoning 25, English 10)",
    "Practise every chapter with a chapter-wise mock test and previous-year questions",
    "Take full mock tests in the real OMR pattern with 0.25 negative marking",
    "Be ready for the PET/PMT, interview and medical",
  ],
  modules: [
    { title: "General Awareness & GK", topics: ["Indian & WB history, geography, polity, economy", "General science", "West Bengal special GK (districts, rivers, schemes, culture)", "Current affairs: monthly capsules"] },
    { title: "Elementary Mathematics (Madhyamik level)", topics: ["Number system, simplification, HCF & LCM", "Percentage, ratio, average, ages", "Profit & loss, simple & compound interest", "Time & work, speed & distance, mensuration"] },
    { title: "Reasoning & Logical Analysis", topics: ["Series, analogy, coding-decoding", "Blood relation, direction, ranking", "Syllogism, Venn diagram, visual memory", "Non-verbal reasoning"] },
    { title: "English (Final exam)", topics: ["Grammar basics", "Vocabulary: synonyms & antonyms", "Fill in the blanks, error spotting", "Comprehension"] },
    { title: "PYQ, Mock Tests & Revision", topics: ["WBP previous-year papers solved", "Chapter-wise tests for every topic", "Full Prelims + Final mock tests (OMR pattern) with all-WB rank", "Short revision notes before the exam"] },
    { title: "PET/PMT, Interview & Medical", topics: ["PET running plan (male 1600 m, female 800 m)", "PMT height & chest standards", "Interview guidance (15 marks)", "Document & medical checklist"] },
  ],
  notice: {
    title: "Exam pattern note",
    points: [
      "Pattern shown is the latest WBP Constable pattern as published. Always check the official WBPRB notice (prb.wb.gov.in) for your recruitment year.",
    ],
  },
  theme: {
    hero: "from-indigo-900 via-blue-800 to-amber-600",
    button: "from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700",
    step: "bg-amber-500",
    ring: "focus:ring-amber-500",
    price: "text-amber-600",
  },
} satisfies PaidCourse;

export const PAID_COURSES: PaidCourse[] = [IDO_COURSE, WBP_CONSTABLE_COURSE, ETHICAL_HACKING_COURSE, PANCHAYAT_COURSE, KP_CONSTABLE_COURSE];

export function getPaidCourse(id: string | undefined | null): PaidCourse | undefined {
  return PAID_COURSES.find(c => c.id === id);
}

export function courseTitle(id: string) {
  return getPaidCourse(id)?.title ?? id;
}

/** Kept for older imports. */
export const ENROLL_STORAGE_KEY = IDO_COURSE.storageKey;

export type EnrollmentStatus = "pending" | "approved" | "rejected";

export type Enrollment = {
  id?: string;
  course_id: string;
  name: string;
  phone: string;
  utr: string;
  amount: number;
  coupon?: string | null;   // shown to the student and in the WhatsApp text; not a DB column
  status: EnrollmentStatus;
  created_at: string;
  reviewed_at?: string | null;
};

/** UPI UTR / RRN is exactly 12 digits. */
export const UTR_REGEX = /^\d{12}$/;
/** Indian mobile: 10 digits starting 6-9. */
export const PHONE_REGEX = /^[6-9]\d{9}$/;

export function normaliseUtr(v: string) {
  return v.replace(/\s+/g, "");
}

export function normalisePhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}

export function validateEnrollment(input: { name?: string; phone?: string; utr?: string }) {
  const name = (input.name || "").trim();
  const phone = normalisePhone(input.phone || "");
  const utr = normaliseUtr(input.utr || "");
  if (name.length < 2 || name.length > 80) return { error: "Please enter your full name." } as const;
  if (!PHONE_REGEX.test(phone)) return { error: "Please enter a valid 10-digit mobile number." } as const;
  if (!UTR_REGEX.test(utr)) return { error: "UTR must be exactly 12 digits. You can find it in your UPI app under the payment details." } as const;
  if (/^(\d)\1{11}$/.test(utr) || utr === "123456789012") return { error: "That UTR doesn't look real. Please copy it from your UPI app." } as const;
  return { name, phone, utr } as const;
}

// ── Coupon codes ─────────────────────────────────────────────
// Code (UPPERCASE) → percent off the course fee. Works on every paid course.
// To add a code, add a line here; to stop one, delete its line.
export const COUPONS: Record<string, number> = {
  ROOTX50: 50,
};

export function normaliseCoupon(v: string | undefined | null) {
  return (v || "").trim().toUpperCase().replace(/\s+/g, "");
}

/** Returns the coupon's percent off, or null when the code is not valid. */
export function couponPercent(code: string | undefined | null): number | null {
  const c = normaliseCoupon(code);
  return c && Object.prototype.hasOwnProperty.call(COUPONS, c) ? COUPONS[c] : null;
}

/** Price the student pays, in whole rupees, after an optional coupon. */
export function priceWithCoupon(course: PaidCourse, code?: string | null) {
  const pct = couponPercent(code);
  if (pct === null) return course.offerPrice;
  return Math.max(1, Math.round(course.offerPrice * (100 - pct) / 100));
}

export function upiDeepLink(course: PaidCourse = IDO_COURSE, amount: number = course.offerPrice) {
  // pa is left unencoded ("@" must stay literal for some UPI apps).
  return `upi://pay?pa=${course.upiId}&pn=${encodeURIComponent(course.payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent("RootX " + course.shortName)}`;
}

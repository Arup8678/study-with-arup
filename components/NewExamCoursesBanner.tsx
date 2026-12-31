import Link from "next/link";
import { WBP_CONSTABLE_COURSE, WBP_LADY_CONSTABLE_COURSE, RAILWAY_GROUP_D_COURSE, PSC_SCHOOL_SI_COURSE, PANCHAYAT_COURSE, KP_CONSTABLE_COURSE } from "@/lib/course";

const CARDS = [
  { c: WBP_CONSTABLE_COURSE, emoji: "🛡️", tag: "Best in WB", blurb: "West Bengal's best WBP Constable course: Prelims + Final, PYQs, full mocks, PET/PMT and interview guidance." },
  { c: WBP_LADY_CONSTABLE_COURSE, emoji: "👮‍♀️", tag: "Women only", blurb: "WBP Lady Constable: Prelims + Final, PYQs, full mocks, PET/PMT and interview guidance." },
  { c: RAILWAY_GROUP_D_COURSE, emoji: "🚆", tag: "RRB Level 1", blurb: "Maths, Reasoning, General Science and GK for the CBT, with full mocks and a PET plan." },
  { c: PSC_SCHOOL_SI_COURSE, emoji: "🏫", tag: "WBPSC", blurb: "Sub-Inspector of Schools: Prelims, Mains answer writing and interview guidance." },
  { c: PANCHAYAT_COURSE, emoji: "🏡", tag: "WBPSC Panchayat", blurb: "English, Bengali, Arithmetic, GK & Panchayati Raj: full syllabus for Gram Panchayat posts." },
  { c: KP_CONSTABLE_COURSE, emoji: "👮", tag: "New syllabus", blurb: "Prelims + Final (GK, Maths, Reasoning, English) with PET/PMT and interview guidance." },
];

const SUPPORT = ["🎥 Live classes", "📼 Recorded classes", "📝 Chapter-wise mocks", "🧾 Full mock tests", "💬 Doubt clearing"];

export default function NewExamCoursesBanner() {
  return (
    <section className="px-4 sm:px-6 pt-6 sm:pt-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CARDS.map(({ c, emoji, tag, blurb }) => (
          <Link
            key={c.id}
            href={`/courses/${c.slug}`}
            aria-label={`Enroll in ${c.title} for ₹${c.offerPrice}`}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-r ${c.theme.hero} text-white shadow-2xl transition-transform hover:scale-[1.01] flex flex-col`}
          >
            <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-white/15 blur-3xl" />
            <div className="relative flex-grow flex flex-col gap-3 px-6 sm:px-8 py-7">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] font-black tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" /> New course
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-black tracking-widest uppercase">{tag}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading leading-tight">{emoji} {c.title}</h2>
              <p className="text-white/85 text-sm">{blurb}</p>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                {SUPPORT.map(s => <span key={s} className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">{s}</span>)}
              </div>
              <div className="mt-auto pt-2 flex items-center justify-between gap-4">
                <div>
                  {c.regularPrice > c.offerPrice && <div className="text-white/70 line-through text-sm">₹{c.regularPrice}</div>}
                  <div className="text-4xl font-black leading-none">₹{c.offerPrice}</div>
                </div>
                <span className="inline-flex items-center px-5 py-3 rounded-2xl bg-white text-slate-900 font-extrabold shadow-xl group-hover:bg-yellow-300 transition-colors">
                  {c.enrollmentOpen ? "Enroll Now →" : "View Course →"}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { ETHICAL_HACKING_COURSE as C } from "@/lib/course";

const hasDiscount = C.regularPrice > C.offerPrice;
const discount = hasDiscount ? Math.round((1 - C.offerPrice / C.regularPrice) * 100) : 0;

export default function EthicalHackingBanner() {
  return (
    <section className="px-4 sm:px-6 pt-6 sm:pt-8">
      <Link
        href={`/courses/${C.slug}`}
        aria-label={`Enroll in ${C.title} for ₹${C.offerPrice}`}
        className={`group block max-w-6xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r ${C.theme.hero} text-white shadow-2xl shadow-emerald-900/30 transition-transform hover:scale-[1.01]`}
      >
        {/* decorative glows + grid */}
        <div className="absolute -top-16 -right-10 w-64 h-64 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:28px_28px]" />

        <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6 px-6 sm:px-10 py-8 sm:py-10">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400 text-slate-900 text-[11px] font-black tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-ping" /> New course
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-black tracking-widest uppercase">
                AI Powered
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading leading-tight">🕵️ {C.title}</h2>
            <p className="text-white/85 text-sm sm:text-base max-w-2xl">
              Learn to think like a hacker and defend like a pro. Kali Linux, Nmap, web security and AI tools, practised only in safe, legal labs.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">🧪 Legal practice labs</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">🤖 AI-assisted recon &amp; reports</span>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">📜 Certificate</span>
            </div>
          </div>
          <div className="flex md:flex-col items-center md:items-end gap-4">
            <div className="text-left md:text-right">
              {hasDiscount && <div className="text-white/70 line-through text-sm">₹{C.regularPrice}</div>}
              <div className="text-4xl font-black">₹{C.offerPrice}</div>
              <div className="text-xs font-bold text-emerald-300">{hasDiscount ? `${discount}% off • ` : ""}{C.offerLabel}</div>
            </div>
            <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-400 text-slate-900 font-extrabold shadow-xl group-hover:bg-white transition-colors">
              {C.enrollmentOpen ? "Enroll Now →" : "View Course →"}
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}

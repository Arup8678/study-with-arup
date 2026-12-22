import Image from "next/image";
import Link from "next/link";

/**
 * Modern image showcase for the home page (sits right below the hero).
 * To use a different picture, put it in /public and change SHOWCASE below.
 */
const SHOWCASE = {
  src: "/rootx-founder.webp",
  alt: "Arup Garai, Educator & Founder of RootX — Learn, Grow, Evolve",
  width: 1280,
  height: 1024,
  eyebrow: "Meet your educator",
  title: "Learn • Grow • Evolve with RootX",
  text: "RootX is an institute of Science, Technology and Spirituality, founded by Arup Garai. Physics, Mathematics, AI & Cybersecurity, Computer Hardware, Competitive Exams and Life Skills — all in one place.",
  cta: { href: "/exams", label: "Start learning →" },
  secondary: { href: "/about", label: "About RootX" },
  chips: ["⚛️ Physics", "🛡️ AI & Cybersecurity", "📈 Competitive Exams", "🧘 Spiritual Growth"],
};

export default function LandingImageShowcase() {
  return (
    <section className="relative px-4 sm:px-6 pt-10 sm:pt-14 pb-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] items-center gap-10 lg:gap-14">

        {/* Image */}
        <div className="relative w-full [perspective:1400px]">
          {/* soft gradient glow behind the image */}
          <div className="absolute -inset-4 sm:-inset-6 rounded-[2.5rem] bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 opacity-40 blur-3xl" aria-hidden />

          {/* gradient border + card */}
          <div className="group relative rounded-[2rem] p-[2px] bg-gradient-to-br from-white/90 via-blue-400/70 to-amber-300/90 shadow-2xl shadow-blue-900/30 transition-transform duration-700 ease-out lg:[transform:rotateY(6deg)_rotateX(2deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.015)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-slate-900">
              <Image
                src={SHOWCASE.src}
                alt={SHOWCASE.alt}
                width={SHOWCASE.width}
                height={SHOWCASE.height}
                sizes="(min-width: 1024px) 40rem, 95vw"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                priority
              />
              {/* glossy shine on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden />
            </div>
          </div>

          {/* floating glass badges */}
          <div className="hidden sm:flex absolute -left-5 -bottom-5 items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-white/70 dark:border-slate-700 shadow-xl text-xs font-bold text-slate-800 dark:text-white animate-float">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Founder • RootX
          </div>
          <div className="hidden sm:block absolute -right-4 -top-4 px-4 py-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-white/70 dark:border-slate-700 shadow-xl text-xs font-bold text-slate-800 dark:text-white animate-float [animation-delay:3s]">
            ✨ Dream Big. Achieve More.
          </div>
        </div>

        {/* Text */}
        <div className="space-y-5 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-300 text-[11px] font-black tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            {SHOWCASE.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading leading-tight text-slate-900 dark:text-white">
            {SHOWCASE.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed">
            {SHOWCASE.text}
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {SHOWCASE.chips.map(c => (
              <span key={c} className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
                {c}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
            <Link
              href={SHOWCASE.cta.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold shadow-xl hover:scale-105 active:scale-100 transition-transform"
            >
              {SHOWCASE.cta.label}
            </Link>
            <Link
              href={SHOWCASE.secondary.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {SHOWCASE.secondary.label}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

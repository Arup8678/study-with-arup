"use client";

import React from "react";
import Link from "next/link";
import IdoCourseBanner from "@/components/IdoCourseBanner";
import EthicalHackingBanner from "@/components/EthicalHackingBanner";
import NewExamCoursesBanner from "@/components/NewExamCoursesBanner";
import LandingImageShowcase from "@/components/LandingImageShowcase";
import { IDO_COURSE, WBP_CONSTABLE_COURSE, WBP_LADY_CONSTABLE_COURSE, RAILWAY_GROUP_D_COURSE, PSC_SCHOOL_SI_COURSE, PANCHAYAT_COURSE, KP_CONSTABLE_COURSE } from "@/lib/course";
import { TECH_COURSES, SPIRITUAL_SECTIONS } from "@/lib/catalog";

const EXAM_PILLS = [
  { id: "wbp-constable",  label: "WBP Constable",  emoji: "🛡️" },
  { id: "ssc-gd",         label: "SSC GD",          emoji: "⭐" },
  { id: "agniveer-army",  label: "Agniveer Army",   emoji: "🪖" },
  { id: "wb-panchayat",   label: "WB Panchayat",    emoji: "🏛️" },
  { id: "psc-miscellaneous", label: "PSC Miscellaneous", emoji: "💼" },
  { id: "psc-ido",        label: "PSC IDO",         emoji: "🏭" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ── CINEMATIC HERO ─────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/army-hero.png')" }}
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />

        {/* Subtle animated grain texture */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")" }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            পশ্চিমবঙ্গ • West Bengal
          </div>

          {/* Title */}
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold font-heading text-white leading-none tracking-tight drop-shadow-2xl">
              Study With RootX
            </h1>
            <p className="text-lg sm:text-xl text-white/75 font-light tracking-wide">
              Prepare Smart. Serve India.
            </p>
          </div>

          {/* Tagline */}
          <p className="text-white/55 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Topic-wise notes, previous year questions and practice tests — focused on what actually comes in the exam.
          </p>

          {/* CTA */}
          <Link
            href="/exams"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 hover:bg-slate-100 rounded-2xl text-sm font-bold shadow-2xl transition-all hover:scale-105 active:scale-100"
          >
            Choose Your Exam →
          </Link>

          {/* Course offer pill */}
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/courses/psc-ido"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              🔥 New: PSC IDO Course ₹{IDO_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${WBP_CONSTABLE_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              🛡️ New: WBP Constable ₹{WBP_CONSTABLE_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${WBP_LADY_CONSTABLE_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              👮‍♀️ New: WBP Lady Constable ₹{WBP_LADY_CONSTABLE_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${RAILWAY_GROUP_D_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-orange-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              🚆 New: Railway Group D ₹{RAILWAY_GROUP_D_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${PSC_SCHOOL_SI_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              🏫 New: PSC School SI ₹{PSC_SCHOOL_SI_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${PANCHAYAT_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-600 to-teal-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              🏡 New: WBPSC Panchayat ₹{PANCHAYAT_COURSE.offerPrice} →
            </Link>
            <Link
              href={`/courses/${KP_CONSTABLE_COURSE.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-700 to-sky-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              👮 New: KP Constable ₹{KP_CONSTABLE_COURSE.offerPrice} →
            </Link>
          </div>

          {/* Exam Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {EXAM_PILLS.map(exam => (
              <Link
                key={exam.id}
                href={`/exams/${exam.id}`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold backdrop-blur-sm transition-all hover:scale-105"
              >
                <span>{exam.emoji}</span> {exam.label}
              </Link>
            ))}
          </div>

        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8FAFC] dark:from-[#0f172a] to-transparent" />
      </section>

      {/* ── FOUNDER / BRAND IMAGE ─────────────────── */}
      <LandingImageShowcase />

      {/* ── PAID COURSE AD ─────────────────────────── */}
      <IdoCourseBanner />
      <NewExamCoursesBanner />
      <EthicalHackingBanner />

      {/* ── TECH COURSES ─────────────────────────── */}
      <section id="tech-courses" className="px-4 sm:px-6 pt-12 pb-16">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">💻 Tech Skill Courses</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">AI, Cybersecurity &amp; Web Development • চাকরির জন্য প্রযুক্তি দক্ষতা</p>
            </div>
            <Link href="/courses" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">All courses →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TECH_COURSES.map(c => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.gradient} text-white p-6 shadow-lg hover:-translate-y-1 transition-all`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-4xl">{c.emoji}</span>
                  {c.status === "coming-soon" && (
                    <span className="px-2.5 py-1 rounded-full bg-yellow-300 text-slate-900 text-[10px] font-black uppercase tracking-widest">Coming soon</span>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-extrabold font-heading leading-snug">{c.title}</h3>
                <p className="text-white/80 text-sm">{c.tagline}</p>
                <span className="mt-4 inline-block text-sm font-bold group-hover:underline">View syllabus →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPIRITUAL ─────────────────────────── */}
      <section id="spiritual" className="px-4 sm:px-6 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
          <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 px-6 sm:px-10 py-8 text-white">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">🕉️ Spiritual Path</h2>
            <p className="text-white/85 text-sm sm:text-base">আধ্যাত্মিক পথ — Meditation, Yoga and a free library of the world&apos;s great scriptures</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8">
            {SPIRITUAL_SECTIONS.map(s => (
              <Link
                key={s.href}
                href={s.href}
                className={`group rounded-2xl bg-gradient-to-br ${s.gradient} border border-slate-200/80 dark:border-slate-700/60 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all`}
              >
                <div className="text-3xl">{s.emoji}</div>
                <h3 className="mt-2 font-bold text-slate-900 dark:text-white">{s.title} <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">· {s.titleBn}</span></h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

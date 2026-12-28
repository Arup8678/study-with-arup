"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, Check, Clock, XCircle, Smartphone, ShieldCheck, ArrowLeft, Sparkles, CalendarDays, MonitorPlay, Users, AlertTriangle, BellRing, Ticket, X } from "lucide-react";
import {
  IDO_COURSE, Enrollment, PaidCourse, UTR_REGEX, PHONE_REGEX, getPaidCourse,
  normalisePhone, normaliseUtr, upiDeepLink, couponPercent, normaliseCoupon, priceWithCoupon,
} from "@/lib/course";

type Step = "details" | "pay" | "utr" | "done";

function loadEnrollment(key: string): Enrollment | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Enrollment) : null;
  } catch { return null; }
}
function saveEnrollment(key: string, e: Enrollment) {
  try { localStorage.setItem(key, JSON.stringify(e)); } catch { /* private mode */ }
}

export default function CourseEnrollClient({ courseId }: { courseId: string }) {
  const course: PaidCourse = getPaidCourse(courseId) ?? IDO_COURSE;
  const t = course.theme;
  const hasDiscount = course.regularPrice > course.offerPrice;
  const discount = hasDiscount ? Math.round((1 - course.offerPrice / course.regularPrice) * 100) : 0;
  const [redirecting, setRedirecting] = useState(false);
  // true when the server could not save the enrollment: the student must send the UTR on WhatsApp.
  const [unsaved, setUnsaved] = useState(false);

  const [step, setStep] = useState<Step>("details");
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // Coupon: couponInput is what the student types, coupon is the applied (valid) code.
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const couponPct = couponPercent(coupon);
  const payPrice = priceWithCoupon(course, coupon);

  const applyCoupon = () => {
    const code = normaliseCoupon(couponInput);
    if (!code) { setCouponMsg("Please enter a coupon code."); return; }
    if (couponPercent(code) === null) { setCoupon(null); setCouponMsg("Invalid coupon code."); return; }
    setCoupon(code);
    setCouponMsg("");
  };
  const removeCoupon = () => { setCoupon(null); setCouponInput(""); setCouponMsg(""); };

  // Restore a previous enrollment and refresh its status from the server.
  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    const saved = loadEnrollment(course.storageKey);
    if (!saved) return;
    setEnrollment(saved);
    setStep("done");
    fetch(`/api/enroll/status?utr=${encodeURIComponent(saved.utr)}&phone=${encodeURIComponent(saved.phone)}`)
      .then(r => r.json())
      .then(d => {
        if (d?.status && d.status !== saved.status) {
          const next = { ...saved, status: d.status, reviewed_at: d.reviewed_at };
          saveEnrollment(course.storageKey, next);
          setEnrollment(next);
        }
      })
      .catch(() => {});
  }, [course.storageKey]);

  // On phones the steps sit below the course card, so bring them into view.
  useEffect(() => {
    if (step === "pay" || step === "utr") {
      document.getElementById("enroll-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step]);

  const copyUpi = async () => {
    try { await navigator.clipboard.writeText(course.upiId); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };

  const utrClean = normaliseUtr(utr);
  const phoneClean = normalisePhone(phone);
  const formValid = name.trim().length >= 2 && PHONE_REGEX.test(phoneClean) && UTR_REGEX.test(utrClean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formValid) { setError("Please check your name, 10-digit mobile number and 12-digit UTR."); return; }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id, name, phone: phoneClean, utr: utrClean, coupon }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong. Please try again."); return; }
      saveEnrollment(course.storageKey, data.enrollment);
      setEnrollment(data.enrollment);
      setStep("done");
      // Send the student to the course WhatsApp group right after they submit the UTR.
      const notSaved = data.stored === "local";
      setUnsaved(notSaved);
      // If it was not saved on our server, don't whisk them away before they send their UTR to us.
      if (course.whatsappGroup && !notSaved) {
        setRedirecting(true);
        setTimeout(() => { window.location.assign(course.whatsappGroup); }, 2500);
      }
      document.getElementById("enroll-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const waText = enrollment
    ? `Hi Study With RootX, I enrolled in the ${encodeURIComponent(course.shortName)}.%0AName: ${encodeURIComponent(enrollment.name)}%0APhone: ${enrollment.phone}%0AUTR: ${enrollment.utr}%0AAmount: Rs ${enrollment.amount}${enrollment.coupon ? `%0ACoupon: ${encodeURIComponent(enrollment.coupon)}` : ""}`
    : "";

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 mb-6">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* ── Course summary ── */}
          <aside className={`lg:col-span-2 rounded-3xl overflow-hidden bg-gradient-to-br ${t.hero} text-white shadow-xl self-start`}>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[11px] font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" /> {course.offerLabel}{hasDiscount ? ` • ${discount}% off` : ""}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-heading leading-tight">{course.title}</h1>
                <p className="text-white/80 text-sm mt-1">{course.subtitle}</p>
              </div>
              <div className="flex items-end gap-3">
                <span className="text-5xl font-black">₹{payPrice}</span>
                {(hasDiscount || coupon) && <span className="text-xl text-white/70 line-through mb-1">₹{coupon ? course.offerPrice : course.regularPrice}</span>}
              </div>
              {(course.startDate || course.duration || course.mode) && (
                <ul className="space-y-1.5 text-xs font-semibold text-white/90">
                  {course.startDate && <li className="flex gap-2"><CalendarDays className="w-4 h-4 flex-shrink-0" />{course.startDate}</li>}
                  {course.duration && <li className="flex gap-2"><Clock className="w-4 h-4 flex-shrink-0" />{course.duration}</li>}
                  {course.mode && <li className="flex gap-2"><MonitorPlay className="w-4 h-4 flex-shrink-0" />{course.mode}</li>}
                </ul>
              )}
              <ul className="space-y-2.5">
                {course.features.map(f => (
                  <li key={f} className="flex gap-2 text-sm"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />{f}</li>
                ))}
              </ul>
            </div>
            <div className="px-6 sm:px-8 py-4 bg-black/15 text-xs text-white/80">
              Questions? Call / WhatsApp <a className="font-bold underline" href={`tel:+91${course.supportPhone}`}>{course.supportPhone}</a>
            </div>
          </aside>

          {/* ── Steps ── */}
          <section id="enroll-steps" className="scroll-mt-24 lg:col-span-3 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8">
            {!course.enrollmentOpen && !enrollment ? (
              <div className="space-y-5 text-center py-6">
                <BellRing className="w-12 h-12 mx-auto text-emerald-500" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Enrollment opens soon</h2>
                <p className="text-sm text-slate-500">Message us on WhatsApp and we will tell you the batch date and fee first.</p>
                <a href={`https://wa.me/91${course.supportPhone}?text=${encodeURIComponent(`Hi, I am interested in the ${course.title} course on Study With RootX. Please notify me when enrollment opens.`)}`} target="_blank" rel="noopener noreferrer" className={`block w-full py-4 rounded-2xl bg-gradient-to-r ${t.button} text-white font-extrabold shadow-lg`}>
                  Notify me on WhatsApp
                </a>
              </div>
            ) : (<>
            {step !== "done" && (
              <ol className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-6">
                {(["details", "pay", "utr"] as Step[]).map((s, i) => {
                  const idx = ["details", "pay", "utr"].indexOf(step);
                  const active = i <= idx;
                  return (
                    <li key={s} className="flex items-center gap-2 flex-1">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center ${active ? `${t.step} text-white` : "bg-slate-200 dark:bg-slate-800 text-slate-500"}`}>{i + 1}</span>
                      <span className={active ? "text-slate-800 dark:text-slate-100" : "text-slate-400"}>{["Course", "Pay", "Confirm"][i]}</span>
                      {i < 2 && <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />}
                    </li>
                  );
                })}
              </ol>
            )}

            {step === "details" && (
              <div className="space-y-5">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Enroll in the {course.shortName}</h2>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {hasDiscount ? (<>
                    <div className="flex justify-between px-4 py-3"><span className="text-slate-500">Course fee</span><span className="line-through text-slate-500">₹{course.regularPrice}</span></div>
                    <div className="flex justify-between px-4 py-3"><span className="text-slate-500">Discount</span><span className="text-emerald-600 font-semibold">− ₹{course.regularPrice - course.offerPrice}</span></div>
                  </>) : (
                    <div className="flex justify-between px-4 py-3"><span className="text-slate-500">Course fee</span><span className="text-slate-500">₹{course.regularPrice}</span></div>
                  )}
                  {coupon && couponPct !== null && (
                    <div className="flex justify-between px-4 py-3"><span className="text-slate-500">Coupon <b className="font-mono">{coupon}</b> ({couponPct}% off)</span><span className="text-emerald-600 font-semibold">− ₹{course.offerPrice - payPrice}</span></div>
                  )}
                  <div className="flex justify-between px-4 py-3 font-bold text-base"><span className="text-slate-900 dark:text-white">You pay</span><span className={t.price}>₹{payPrice}</span></div>
                </div>
                {coupon ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-sm">
                    <span className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold"><Ticket className="w-4 h-4" /> {coupon} applied. You save ₹{course.offerPrice - payPrice}!</span>
                    <button type="button" onClick={removeCoupon} aria-label="Remove coupon" className="p-1 rounded-md text-slate-500 hover:bg-emerald-100 dark:hover:bg-emerald-900"><X className="w-4 h-4" /></button>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="coupon" className="text-xs font-bold uppercase tracking-wider text-slate-500">Have a coupon code?</label>
                    <div className="mt-1 flex gap-2">
                      <input id="coupon" value={couponInput} onChange={e => { setCouponInput(e.target.value.toUpperCase()); setCouponMsg(""); }} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); applyCoupon(); } }} placeholder="Enter coupon code" autoComplete="off" className={`flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 font-mono uppercase tracking-wider text-slate-900 dark:text-white outline-none focus:ring-2 ${t.ring}`} />
                      <button type="button" onClick={applyCoupon} className="px-5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm">Apply</button>
                    </div>
                    {couponMsg && <p className="mt-1.5 text-xs text-rose-600">{couponMsg}</p>}
                  </div>
                )}
                <button onClick={() => setStep("pay")} className={`w-full py-4 rounded-2xl bg-gradient-to-r ${t.button} text-white font-extrabold text-base shadow-lg transition-transform hover:scale-[1.01]`}>
                  Pay ₹{payPrice} →
                </button>
                <p className="text-xs text-slate-500 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Pay by any UPI app: Google Pay, PhonePe, Paytm, BHIM.</p>
              </div>
            )}

            {step === "pay" && (
              <div className="space-y-5 text-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Scan &amp; pay ₹{payPrice}</h2>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={course.qrImagePath} alt={`UPI QR code for ${course.payeeName}`} className="mx-auto w-64 sm:w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white" />
                <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm">
                  <span className="text-slate-500">UPI ID:</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">{course.upiId}</span>
                  <button onClick={copyUpi} aria-label="Copy UPI ID" className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700">
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
                  </button>
                </div>
                <p className="text-xs text-slate-500">Payee name: <b>{course.payeeName}</b>. Enter exactly ₹{payPrice}.</p>
                <a href={upiDeepLink(course, payPrice)} className={`${isMobile ? "flex" : "hidden"} items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold`}>
                  <Smartphone className="w-4 h-4" /> Pay with UPI app
                </a>
                <button onClick={() => setStep("utr")} className={`w-full py-4 rounded-2xl bg-gradient-to-r ${t.button} text-white font-extrabold shadow-lg`}>
                  I have paid → Enter UTR
                </button>
                <button onClick={() => setStep("details")} className="text-xs font-semibold text-slate-500 hover:underline">Back</button>
              </div>
            )}

            {step === "utr" && (
              <form onSubmit={submit} className="space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Confirm your payment</h2>
                <p className="text-sm text-slate-500">Open your UPI app → the ₹{payPrice} payment → copy the <b>12-digit UTR / UPI Ref. No.</b></p>
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Full name</span>
                  <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" required className={`mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-slate-900 dark:text-white outline-none focus:ring-2 ${t.ring}`} />
                </label>
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Mobile number</span>
                  <input value={phone} onChange={e => setPhone(e.target.value)} inputMode="numeric" autoComplete="tel" placeholder="10-digit number" required className={`mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-slate-900 dark:text-white outline-none focus:ring-2 ${t.ring}`} />
                </label>
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">UTR / UPI reference number</span>
                  <input value={utr} onChange={e => setUtr(e.target.value.replace(/[^\d\s]/g, "").slice(0, 14))} inputMode="numeric" placeholder="e.g. 4321 0987 6543" required className={`mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 font-mono tracking-widest text-slate-900 dark:text-white outline-none focus:ring-2 ${t.ring}`} />
                  <span className={`text-xs ${utrClean.length === 0 ? "text-slate-400" : UTR_REGEX.test(utrClean) ? "text-emerald-600" : "text-rose-600"}`}>{utrClean.length}/12 digits</span>
                </label>
                {error && <p className="text-sm text-rose-600 bg-rose-50 dark:bg-rose-950/40 rounded-xl px-4 py-3">{error}</p>}
                <button type="submit" disabled={!formValid || submitting} className={`w-full py-4 rounded-2xl bg-gradient-to-r ${t.button} disabled:opacity-50 text-white font-extrabold shadow-lg`}>
                  {submitting ? "Submitting…" : "Submit & Enroll"}
                </button>
                <button type="button" onClick={() => setStep("pay")} className="block mx-auto text-xs font-semibold text-slate-500 hover:underline">Show QR again</button>
              </form>
            )}

            {step === "done" && enrollment && (
              <div className="text-center space-y-5">
                {enrollment.status === "rejected" ? (
                  <>
                    <XCircle className="w-16 h-16 mx-auto text-rose-500" />
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Payment could not be verified</h2>
                    <p className="text-sm text-slate-500">We couldn&apos;t find UTR <b className="font-mono">{enrollment.utr}</b> in our account. Please contact us on WhatsApp with your payment screenshot.</p>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Enrolled successfully! 🎉</h2>
                    <p className="text-slate-600 dark:text-slate-300">Welcome, <b>{enrollment.name}</b>. You&apos;re enrolled in the {course.title}.</p>
                    {enrollment.status === "approved" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold"><ShieldCheck className="w-4 h-4" /> Payment verified</span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-bold"><Clock className="w-4 h-4" /> Payment verification in progress (usually within a few hours)</span>
                    )}
                  </>
                )}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 text-sm text-left divide-y divide-slate-200 dark:divide-slate-800">
                  <div className="flex justify-between px-4 py-2.5"><span className="text-slate-500">UTR</span><span className="font-mono">{enrollment.utr}</span></div>
                  <div className="flex justify-between px-4 py-2.5"><span className="text-slate-500">Mobile</span><span>{enrollment.phone}</span></div>
                  <div className="flex justify-between px-4 py-2.5"><span className="text-slate-500">Amount</span><span>₹{enrollment.amount}</span></div>
                  {enrollment.coupon && <div className="flex justify-between px-4 py-2.5"><span className="text-slate-500">Coupon</span><span className="font-mono">{enrollment.coupon}</span></div>}
                </div>
                {unsaved && enrollment.status !== "rejected" && (
                  <a href={`https://wa.me/91${course.supportPhone}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="block py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold shadow-lg">
                    Step 1: Send your payment details to us on WhatsApp
                  </a>
                )}
                {enrollment.status !== "rejected" && course.whatsappGroup && (
                  <a href={course.whatsappGroup} target="_blank" rel="noopener noreferrer" className="block py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow-lg">
                    {redirecting ? "Opening WhatsApp group… tap here if it does not open" : unsaved ? "Step 2: Join the course WhatsApp group →" : "Join the course WhatsApp group →"}
                  </a>
                )}
                <div className={`grid gap-3 ${course.afterEnroll ? "sm:grid-cols-2" : ""}`}>
                  {course.afterEnroll && <Link href={course.afterEnroll.href} className="py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold">{course.afterEnroll.label}</Link>}
                  <a href={`https://wa.me/91${course.supportPhone}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold">Send details on WhatsApp</a>
                </div>
              </div>
            )}
            </>)}
          </section>
        </div>

        {/* ── Course details (optional per course) ── */}
        {(course.audience || course.outcomes || course.modules) && (
          <div className="mt-10 grid lg:grid-cols-5 gap-6">
            {course.modules && (
              <section id="syllabus" className="scroll-mt-24 lg:col-span-3 space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Syllabus • {course.modules.length} modules</h2>
                <ol className="space-y-3">
                  {course.modules.map((m, i) => (
                    <li key={m.title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg ${t.step} text-white flex items-center justify-center text-sm font-black`}>{i + 1}</span>
                        <h3 className="font-bold text-slate-900 dark:text-white">{m.title}</h3>
                      </div>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {m.topics.map(tp => (
                          <li key={tp} className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">{tp}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            <aside className="lg:col-span-2 space-y-6">
              {course.outcomes && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <h2 className="font-extrabold font-heading text-slate-900 dark:text-white">What you will learn</h2>
                  <ul className="space-y-2.5">
                    {course.outcomes.map(o => (
                      <li key={o} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />{o}</li>
                    ))}
                  </ul>
                </div>
              )}
              {course.audience && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <h2 className="font-extrabold font-heading text-slate-900 dark:text-white flex items-center gap-2"><Users className="w-4 h-4" /> Who this course is for</h2>
                  <ul className="space-y-2 list-disc pl-5 text-sm text-slate-700 dark:text-slate-300">
                    {course.audience.map(a => <li key={a}>{a}</li>)}
                  </ul>
                </div>
              )}
              {course.tools && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tools you will use</h2>
                  <div className="flex flex-wrap gap-2">
                    {course.tools.map(tl => (
                      <span key={tl} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">{tl}</span>
                    ))}
                  </div>
                </div>
              )}
              {course.notice && (
                <div className="rounded-2xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 p-5 space-y-2">
                  <h2 className="font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {course.notice.title}</h2>
                  <ul className="space-y-1.5 list-disc pl-5 text-sm text-amber-900/90 dark:text-amber-100/90">
                    {course.notice.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

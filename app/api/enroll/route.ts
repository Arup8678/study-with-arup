import { NextResponse } from "next/server";
import { IDO_COURSE, couponPercent, getPaidCourse, normaliseCoupon, priceWithCoupon, validateEnrollment } from "@/lib/course";
import { supabaseAdmin, isEnrollmentDbConfigured, ENROLLMENTS_TABLE } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

type DbErr = { code?: string; message?: string; details?: string; hint?: string } | null;

// Logs the real Supabase error (Vercel > Logs, "[enroll] ... failed") and classifies it.
// The student is never blocked: the caller falls back to "stored: local" so they still get
// their receipt and the WhatsApp group, and send their UTR to the owner on WhatsApp.
function dbFailureReason(step: string, err: DbErr) {
  console.error(`[enroll] ${step} failed`, { code: err?.code, message: err?.message, details: err?.details, hint: err?.hint });
  const code = err?.code || "";
  const msg = (err?.message || "").toLowerCase();
  if (code === "42P01" || code === "PGRST205" || msg.includes("does not exist") || msg.includes("schema cache")) return "TABLE_MISSING";
  if (code === "PGRST301" || code === "PGRST303" || msg.includes("invalid api key") || msg.includes("jwt")) return "BAD_SERVICE_KEY";
  if (code === "42501" || msg.includes("permission denied")) return "PERMISSION_DENIED";
  if (code === "23514" || code === "23502") return "CONSTRAINT_REJECTED";
  if (msg.includes("fetch failed")) return "SUPABASE_UNREACHABLE";
  return "DB_ERROR";
}

export async function POST(req: Request) {
  let body: Record<string, string> = {};
  try { body = await req.json(); } catch { /* ignore */ }

  // Older clients send no courseId: they are the PSC IDO page.
  const course = body.courseId ? getPaidCourse(body.courseId) : IDO_COURSE;
  if (!course) return NextResponse.json({ error: "Unknown course." }, { status: 400 });
  if (!course.enrollmentOpen) return NextResponse.json({ error: "Enrollment for this course is not open yet." }, { status: 400 });

  const v = validateEnrollment(body);
  if ("error" in v) return NextResponse.json({ error: v.error }, { status: 400 });

  // Coupon is re-checked here so the stored amount can't be faked from the browser.
  const couponCode = normaliseCoupon(body.coupon);
  if (couponCode && couponPercent(couponCode) === null) {
    return NextResponse.json({ error: "That coupon code is not valid." }, { status: 400 });
  }
  const coupon = couponCode || null;

  const record = {
    course_id: course.id,
    name: v.name,
    phone: v.phone,
    utr: v.utr,
    amount: priceWithCoupon(course, coupon),
    status: "pending" as const,
  };
  if (coupon) console.log("[enroll] coupon used", { course: course.id, coupon, amount: record.amount, utr: record.utr });

  if (!isEnrollmentDbConfigured || !supabaseAdmin) {
    console.error("[enroll] FALLBACK, Supabase not configured:", { course: record.course_id, name: record.name, phone: record.phone, utr: record.utr });
    // No database yet: accept so the student isn't blocked, but nothing is stored server-side.
    return NextResponse.json({
      enrollment: { ...record, coupon, created_at: new Date().toISOString() },
      stored: "local",
    });
  }

  const { data: existing, error: findErr } = await supabaseAdmin
    .from(ENROLLMENTS_TABLE).select("id, phone, status").eq("utr", v.utr).maybeSingle();
  if (findErr) {
    const reason = dbFailureReason("lookup", findErr);
    console.error("[enroll] FALLBACK, not stored in DB:", { course: record.course_id, name: record.name, phone: record.phone, utr: record.utr });
    return NextResponse.json({ enrollment: { ...record, coupon, created_at: new Date().toISOString() }, stored: "local", reason });
  }
  if (existing) {
    return NextResponse.json(
      { error: existing.phone === v.phone
          ? "This UTR is already submitted from your number. Your enrollment is " + existing.status + "."
          : "This UTR has already been used for another enrollment." },
      { status: 409 },
    );
  }

  const { data, error } = await supabaseAdmin.from(ENROLLMENTS_TABLE).insert(record).select().single();
  if (error) {
    if (error.code === "23505") return NextResponse.json({ error: "This UTR has already been used for another enrollment." }, { status: 409 });
    const reason = dbFailureReason("insert", error);
    console.error("[enroll] FALLBACK, not stored in DB:", { course: record.course_id, name: record.name, phone: record.phone, utr: record.utr });
    return NextResponse.json({ enrollment: { ...record, coupon, created_at: new Date().toISOString() }, stored: "local", reason });
  }
  return NextResponse.json({ enrollment: { ...data, coupon }, stored: "server" });
}

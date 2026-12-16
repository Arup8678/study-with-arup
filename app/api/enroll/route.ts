import { NextResponse } from "next/server";
import { IDO_COURSE, getPaidCourse, validateEnrollment } from "@/lib/course";
import { supabaseAdmin, isEnrollmentDbConfigured, ENROLLMENTS_TABLE } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

type DbErr = { code?: string; message?: string; details?: string; hint?: string } | null;

// Logs the real Supabase error (visible in Vercel > Logs) and returns a short code the
// site owner can match to a fix. The student only sees a friendly message plus the code.
function saveFailure(step: string, err: DbErr) {
  console.error(`[enroll] ${step} failed`, { code: err?.code, message: err?.message, details: err?.details, hint: err?.hint });
  const code = err?.code || "";
  const msg = (err?.message || "").toLowerCase();
  let reason = "DB_ERROR";
  if (code === "42P01" || code === "PGRST205" || msg.includes("does not exist") || msg.includes("schema cache")) reason = "TABLE_MISSING";
  else if (code === "PGRST301" || code === "PGRST303" || msg.includes("invalid api key") || msg.includes("jwt")) reason = "BAD_SERVICE_KEY";
  else if (code === "42501" || msg.includes("permission denied")) reason = "PERMISSION_DENIED";
  else if (code === "23514" || code === "23502") reason = "CONSTRAINT_REJECTED";
  else if (msg.includes("fetch failed")) reason = "SUPABASE_UNREACHABLE";
  return NextResponse.json(
    { error: `Could not save right now. Please try again, or send your UTR on WhatsApp (${IDO_COURSE.supportPhone}). Error code: ${reason}`, reason },
    { status: 500 },
  );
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

  const record = {
    course_id: course.id,
    name: v.name,
    phone: v.phone,
    utr: v.utr,
    amount: course.offerPrice,
    status: "pending" as const,
  };

  if (!isEnrollmentDbConfigured || !supabaseAdmin) {
    // No database yet: accept so the student isn't blocked, but nothing is stored server-side.
    return NextResponse.json({
      enrollment: { ...record, created_at: new Date().toISOString() },
      stored: "local",
    });
  }

  const { data: existing, error: findErr } = await supabaseAdmin
    .from(ENROLLMENTS_TABLE).select("id, phone, status").eq("utr", v.utr).maybeSingle();
  if (findErr) return saveFailure("lookup", findErr);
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
    return saveFailure("insert", error);
  }
  return NextResponse.json({ enrollment: data, stored: "server" });
}

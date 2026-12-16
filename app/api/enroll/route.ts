import { NextResponse } from "next/server";
import { IDO_COURSE, getPaidCourse, validateEnrollment } from "@/lib/course";
import { supabaseAdmin, isEnrollmentDbConfigured, ENROLLMENTS_TABLE } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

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
  if (findErr) return NextResponse.json({ error: "Could not save right now. Please try again." }, { status: 500 });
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
    return NextResponse.json({ error: "Could not save right now. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ enrollment: data, stored: "server" });
}

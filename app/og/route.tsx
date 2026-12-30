import { ImageResponse } from "next/og";

export const runtime = "edge";
const size = { width: 1200, height: 630 };

// Social share image used by every page (see OG_IMAGE in lib/seo.ts).
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "70px", background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #db2777 100%)", color: "white",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.9, display: "flex" }}>studywithrootx.in</div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 16, display: "flex" }}>Study With RootX</div>
        <div style={{ fontSize: 40, marginTop: 20, display: "flex" }}>West Bengal Competitive Exam Preparation</div>
        <div style={{ fontSize: 30, marginTop: 36, opacity: 0.95, display: "flex" }}>
          WBPSC IDO • WBP & KP Constable • SSC GD • Agniveer • WB Panchayat • PSC Misc
        </div>
        <div style={{ fontSize: 28, marginTop: 14, opacity: 0.85, display: "flex" }}>
          Syllabus • Previous Year Questions • Free Mock Tests • Notes
        </div>
      </div>
    ),
    { ...size, headers: { "Cache-Control": "public, max-age=86400, immutable" } },
  );
}

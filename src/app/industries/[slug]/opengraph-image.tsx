import { ImageResponse } from "next/og";

export const dynamic = "force-static";
import { getIndustryBySlug, industries } from "@/data/industries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export default async function IndustryOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0b0c10",
        color: "#f3f4f7",
        padding: "64px",
        fontFamily: "system-ui, sans-serif",
        borderBottom: "10px solid #ff7a00",
      }}
    >
      <div style={{ display: "flex", gap: "8px", fontSize: "26px", fontWeight: 800 }}>
        <span>SETU</span>
        <span style={{ color: "#ff7a00" }}>SOLUTION</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
        <div style={{ fontSize: "54px", fontWeight: 800, lineHeight: 1.1 }}>
          {industry?.h1 ?? "Custom Industry Software"}
        </div>
        <div style={{ fontSize: "25px", color: "#9499aa", lineHeight: 1.4 }}>
          {industry?.bentoSummary ?? "Tailored operational software built in Nagpur."}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "20px",
          color: "#c5c9d6",
        }}
      >
        <span>Wadi, Nagpur, Maharashtra</span>
        <span style={{ color: "#ff7a00", fontWeight: 700 }}>setusolution.in/industries/{slug}</span>
      </div>
    </div>,
    { ...size }
  );
}

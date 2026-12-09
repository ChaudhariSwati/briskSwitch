import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Setu Solar EPC CRM — Lead, Survey, DCR/WCR, Subsidy & AMC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SolarCrmOgImage() {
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
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "8px", fontSize: "26px", fontWeight: 800 }}>
          <span>SETU</span>
          <span style={{ color: "#ff7a00" }}>SOLUTION</span>
        </div>
        <div
          style={{
            borderRadius: "999px",
            border: "1px solid #ff7a00",
            color: "#ff9838",
            padding: "8px 18px",
            fontSize: "18px",
            fontWeight: 700,
          }}
        >
          FLAGSHIP PRODUCT
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "940px" }}>
        <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.08 }}>
          Solar EPC CRM for Indian Rooftop Teams
        </div>
        <div style={{ fontSize: "26px", color: "#9499aa", lineHeight: 1.4 }}>
          Lead - Site Survey - Shadow Check - BOM Quote - DCR / WCR - PM Surya Ghar - Install - AMC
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
        <span>Built in Wadi, Nagpur</span>
        <span style={{ color: "#ff7a00", fontWeight: 700 }}>
          setusolution.in/solutions/solar-crm
        </span>
      </div>
    </div>,
    { ...size }
  );
}

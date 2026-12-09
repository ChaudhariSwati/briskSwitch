import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Setu Solution — Custom Software & Solar EPC CRM in Nagpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "10px",
            backgroundColor: "#ff7a00",
            color: "#0b0c10",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "26px",
            fontWeight: 800,
          }}
        >
          S
        </div>
        <div
          style={{
            display: "flex",
            gap: "8px",
            fontSize: "28px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
          }}
        >
          <span>SETU</span>
          <span style={{ color: "#ff7a00" }}>SOLUTION</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
        <div
          style={{
            fontSize: "56px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          Software your team will actually use.
        </div>
        <div style={{ fontSize: "26px", color: "#9499aa", lineHeight: 1.4 }}>
          Solar EPC CRM, custom business ERPs, websites, and AI automation built in Nagpur.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "20px",
          color: "#c5c9d6",
        }}
      >
        <span>Wadi, Nagpur, Maharashtra</span>
        <span style={{ color: "#ff7a00", fontWeight: 700 }}>setusolution.in</span>
      </div>
    </div>,
    { ...size }
  );
}

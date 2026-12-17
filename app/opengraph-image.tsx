export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(125deg, #060608, #27152f)",
          padding: "96px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(125deg, #ffb079, #b49bff)",
              color: "#060608",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: "32px", fontWeight: 600, color: "#faf9fb" }}>
            Aks
          </div>
        </div>
        <div
          style={{
            fontSize: "84px",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            fontWeight: 600,
            color: "#faf9fb",
          }}
        >
          Understand yourself.
        </div>
        <div style={{ marginTop: "24px", fontSize: "30px", color: "#b8b6c0" }}>
          A personal companion for what&apos;s on your mind.
        </div>
      </div>
    ),
    { ...size }
  );
}

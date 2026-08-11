import { ImageResponse } from "next/og";

export const alt = "Abhinav — Cybersecurity Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050505",
          color: "#f5f5f5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#38d9a9",
            marginBottom: 24,
          }}
        >
          Abhinav // Cybersecurity
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          Securing the Digital Future
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 26,
            color: "#8a8a8a",
            maxWidth: 760,
            lineHeight: 1.4,
          }}
        >
          B.Tech Cybersecurity · AI/ML · Linux · Systems
        </div>
      </div>
    ),
    { ...size },
  );
}

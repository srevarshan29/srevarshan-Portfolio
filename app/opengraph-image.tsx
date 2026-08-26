import { ImageResponse } from "next/og";

export const alt = "Srevarshan P | Cybersecurity Graduate";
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
          justifyContent: "space-between",
          background: "#050505",
          padding: 72,
          color: "#F3F4F1",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#B6FF00",
            fontSize: 18,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          B.Tech CSE · Cybersecurity
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>Srevarshan P</div>
          <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.05 }}>
            Building with
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.05,
              color: "#B6FF00",
            }}
          >
            Security & Technology
          </div>
        </div>
        <div style={{ display: "flex", color: "#9AA09A", fontSize: 22 }}>
          Fresh graduate · Cybersecurity · AI/ML · Software Engineering
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1c1915",
          color: "#f6f1e8",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: "#1e3d32",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#e4d2b0",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            K
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#e4d2b0" }}>
            KYDEVO
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.02, letterSpacing: -2, maxWidth: 920, fontWeight: 600 }}>
            Your product, shipped end to end.
          </div>
          <div style={{ display: "flex", fontSize: 28, lineHeight: 1.35, color: "#d9d0c3", maxWidth: 820 }}>
            Web, mobile, AI, and backend for founders. Kyle Solis, Alicante.
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}

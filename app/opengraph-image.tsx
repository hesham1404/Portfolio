import { ImageResponse } from "next/og";
import { profileData } from "@/data/profile";

export const alt = `${profileData.name} — ${profileData.title}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #050711 0%, #0f172a 55%, #081b2d 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "999px",
                background:
                  "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              {profileData.monogram}
            </div>
            <span style={{ fontSize: "22px", color: "#94a3b8" }}>
              {profileData.location}
            </span>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(52,211,153,0.45)",
              background: "rgba(16,185,129,0.14)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {profileData.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
            {profileData.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#67e8f9",
            }}
          >
            {profileData.title}
          </div>
          <div style={{ fontSize: "22px", color: "#cbd5e1", maxWidth: "960px" }}>
            {profileData.rotatingStack.join("  •  ")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#94a3b8",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "24px",
          }}
        >
          <span>{profileData.email}</span>
          <span>{profileData.phone}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

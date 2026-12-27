import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export const alt = `${profile.displayName} — ${profile.role}`;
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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 76px",
          background: "#FFFFFF",
          color: "#09090B",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "740px"
          }}
        >
          <div
            style={{
              fontSize: "22px",
              color: "#2563EB",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase"
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06
            }}
          >
            {profile.displayName}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#52525B",
              lineHeight: 1.4
            }}
          >
            Django · DRF · PostgreSQL · MySQL · Redis · Celery · PaddleOCR
          </div>
        </div>

        <div
          style={{
            width: "240px",
            height: "240px",
            borderRadius: "48% 52% 45% 55% / 53% 44% 56% 47%",
            background:
              "radial-gradient(circle at 32% 28%, #DBEAFE 0%, #60A5FA 55%, #2563EB 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 50px rgba(37, 99, 235, 0.2)"
          }}
        >
          <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
            <div
              style={{
                width: "16px",
                height: "28px",
                borderRadius: "9999px",
                background: "#09090B"
              }}
            />
            <div
              style={{
                width: "16px",
                height: "28px",
                borderRadius: "9999px",
                background: "#09090B"
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

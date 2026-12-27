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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: "#09090B",
          color: "#F4F4F5",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div
            style={{
              fontSize: "20px",
              color: "#3B82F6",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase"
            }}
          >
            {`${profile.role} · ${profile.location}`}
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#A1A1AA",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: "9999px",
              padding: "8px 18px"
            }}
          >
            Python · Django · DRF · Redis
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em"
            }}
          >
            {profile.displayName}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A1A1AA",
              lineHeight: 1.4,
              maxWidth: "920px"
            }}
          >
            Python backend developer · Django APIs, real-time messaging, and request-level systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#3B82F6"
          }}
        >
          <span>nikhil-portfolio-b7i.pages.dev</span>
          <span style={{ color: "#A1A1AA" }}>github.com/nikhilchandurkar</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

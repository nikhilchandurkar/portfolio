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
          background: "#0F172A",
          color: "#E2E8F0",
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
              color: "#2DD4BF",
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
              color: "#94A3B8",
              border: "1px solid rgba(148, 163, 184, 0.25)",
              borderRadius: "9999px",
              padding: "8px 18px"
            }}
          >
            Python · Django · Web Systems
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
              color: "#94A3B8",
              lineHeight: 1.4,
              maxWidth: "920px"
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#2DD4BF"
          }}
        >
          <span>{profile.email}</span>
          <span style={{ color: "#94A3B8" }}>github.com/nikhilchandurkar</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

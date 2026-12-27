import React from "react";
import type { CoreSkillItem } from "@/content/types";

type IconKey = CoreSkillItem["iconKey"];

const STACK_LABEL_TO_ICON: [RegExp, IconKey][] = [
  [/python/i, "python"],
  [/channels|websocket/i, "websockets"],
  [/drf|rest/i, "drf"],
  [/django/i, "django"],
  [/fastapi/i, "fastapi"],
  [/postgres/i, "postgresql"],
  [/mysql/i, "mysql"],
  [/redis/i, "redis"],
  [/celery/i, "celery"],
  [/mongo/i, "mongodb"],
  [/paddle|ocr|pymupdf/i, "paddleocr"],
  [/pytorch|resnet|cnn/i, "pytorch"],
  [/docker/i, "docker"],
  [/github/i, "github-actions"],
  [/linux|nginx/i, "linux"],
  [/react/i, "react"]
];

export function matchTechIconKey(label: string): IconKey | null {
  for (const [pattern, key] of STACK_LABEL_TO_ICON) {
    if (pattern.test(label)) return key;
  }
  return null;
}

/**
 * Full-color, recognizable developer brand logos for portfolio showcase.
 */
export function TechBrandIcon({
  icon,
  size = 28
}: {
  icon: IconKey;
  size?: number;
}) {
  const base = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    "aria-hidden": true as const,
    style: { flexShrink: 0, display: "block" }
  };

  switch (icon) {
    case "python":
      return (
        <svg {...base}>
          <path
            d="M15.9 3.5c-5.8 0-5.4 2.5-5.4 2.5l.01 2.6h5.5v.8H8.3S4.5 9 4.5 14.9s3.3 5.7 3.3 5.7h2v-2.7s-.1-3.3 3.3-3.3h5.4s3.1.05 3.1-3V6.9s.47-3.4-5.7-3.4Zm-3 1.95a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
            fill="#3776AB"
          />
          <path
            d="M16.1 28.5c5.8 0 5.4-2.5 5.4-2.5l-.01-2.6h-5.5v-.8h7.7s3.8.4 3.8-5.5-3.3-5.7-3.3-5.7h-2v2.7s.1 3.3-3.3 3.3h-5.4s-3.1-.05-3.1 3v4.7s-.47 3.4 5.7 3.4Zm3-1.95a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "django":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#092E20" />
          <path
            d="M14.5 7.5h3v13.8c-1.54.3-2.67.42-3.9.42-3.66 0-5.58-1.65-5.58-4.82 0-3.05 2.02-5.04 5.15-5.04.48 0 .85.04 1.33.17V7.5Zm0 7.05c-.38-.12-.7-.17-1.1-.17-1.65 0-2.6 1.01-2.6 2.78 0 1.73.9 2.68 2.57 2.68.36 0 .67-.02 1.13-.09v-5.2ZM22.2 12.1v6.95c0 2.4-.18 3.55-.71 4.55-.49.96-1.15 1.56-2.5 2.24l-2.78-1.32c1.35-.63 2-1.18 2.42-2.02.43-.86.57-1.86.57-4.46V12.1h3Zm-3-4.6h3v3.08h-3V7.5Z"
            fill="#44B78B"
          />
        </svg>
      );

    case "drf":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#A30000" />
          <path
            d="M7 11.5h2.4c2 0 3.2 1.2 3.2 4.5s-1.2 4.5-3.2 4.5H7v-9Zm2.3 7.2c1 0 1.4-.65 1.4-2.7s-.4-2.7-1.4-2.7H8.8v5.4h.5Zm5-7.2h3.1c1.7 0 2.7.9 2.7 2.6 0 1.2-.55 2-1.45 2.35l1.65 4.05h-2l-1.4-3.7h-.8v3.7h-1.8v-9Zm2.8 4c.75 0 1.15-.45 1.15-1.25s-.4-1.2-1.15-1.2h-1.05v2.45h1.05Zm4.7-4h4.7v1.6h-2.9v2.05h2.5v1.6h-2.5v3.75h-1.8v-9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "fastapi":
      return (
        <svg {...base}>
          <circle cx="16" cy="16" r="13.5" fill="#009688" />
          <path
            d="M17.2 6.8 9.8 17.3h5.4L14 25.2l8.2-10.7h-5.3l.3-7.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "websockets":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <path
            d="M8.5 13 13 8.5 17.5 13M13 9v10.5"
            stroke="#38BDF8"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 19 19 23.5 14.5 19M19 23V12.5"
            stroke="#34D399"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg {...base}>
          <path
            d="M22.2 6.4c-1.5-.8-3.4-.6-5 .2-.8-.3-1.8-.4-2.7-.2-1.8-.8-3.8-.9-5.3.1-2.1 1.4-2.9 4.5-2.1 7.6.6 2.5 2 4.6 3.7 5.5.4 1.6 1 3.7 2.2 4.4.9.5 1.8.1 2.2-.8.3-.7.2-1.7.1-2.6.8.1 1.6 0 2.3-.3.2 1.8.7 3.8 1.9 4.8.9.7 2 .4 2.5-.5.5-.9.3-2.3-.2-3.4 1.5-1.1 2.8-3.2 3.3-5.9.7-3.4-.2-7.4-2.9-8.9Z"
            fill="#336791"
          />
          <circle cx="12.5" cy="12" r="1.25" fill="#FFFFFF" />
          <circle cx="19" cy="12" r="1.25" fill="#FFFFFF" />
          <path
            d="M15.8 15.2c-.3 2.7-.3 5.7 1.1 7.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#00546B" />
          <path
            d="M7 20.5c2.2-5 5.4-8.2 9.4-9.1 2.2-.5 4.3.2 6.1 1.7-1.5-.2-2.7.2-3.8 1.1 1.6.7 2.6 1.8 3.1 3.5-1.7-1-3.3-1.1-5-.4-2.3 1-4.3 2.6-6.2 4.3-.9.8-2.2.4-3.6-1.1Z"
            fill="#F29111"
          />
          <circle cx="17.8" cy="13.4" r="1" fill="#FFFFFF" />
        </svg>
      );

    case "redis":
      return (
        <svg {...base}>
          <path d="m16 20.5 11.5-4.3-11.5-4.3L4.5 16.2 16 20.5Z" fill="#A41E11" />
          <path d="m16 24.8 11.5-4.3-11.5-4.3-11.5 4.3 11.5 4.3Z" fill="#DC382D" />
          <path d="m16 16.2 11.5-4.3L16 7.6 4.5 11.9 16 16.2Z" fill="#DC382D" />
          <circle cx="16" cy="11.6" r="1.5" fill="#FFFFFF" />
          <path d="m11 11.7 2.5-1 .9 1.6-2.5.9L11 11.7Z" fill="#FFFFFF" />
          <path d="M18.6 12.1 20.8 11l.7 1.7-2.2 1-.7-1.6Z" fill="#FFFFFF" />
        </svg>
      );

    case "celery":
      return (
        <svg {...base}>
          <circle cx="16" cy="16" r="13.5" fill="#37814A" />
          <path
            d="M16 7.5c3.2 0 5.5 2.2 5.5 5 0 1.4-.6 2.7-1.6 3.6l1.7 6.4h-3l-1.1-4.8h-3l-1.1 4.8h-3l1.7-6.4A5 5 0 0 1 10.5 12.5c0-2.8 2.3-5 5.5-5Z"
            fill="#B5E48C"
          />
          <circle cx="16" cy="12.4" r="2.2" fill="#1B4332" />
        </svg>
      );

    case "mongodb":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#001E2B" />
          <path
            d="M16.2 5.2c2.8 3.6 4.4 7.2 4.4 10.8 0 3.7-2 6.5-4.4 8-2.4-1.5-4.4-4.3-4.4-8 0-3.6 1.6-7.2 4.4-10.8Z"
            fill="#00ED64"
          />
          <path d="M16.2 10.2v16.4" stroke="#00684A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "paddleocr":
      return (
        <svg {...base}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#1E293B" />
          <path d="M7 10.5V7h3.5M21.5 7H25v3.5M25 21.5V25h-3.5M10.5 25H7v-3.5" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M10.5 12.5h11M10.5 16h8M10.5 19.5h10" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "pytorch":
      return (
        <svg {...base}>
          <path
            d="M21.8 10.8a8.2 8.2 0 1 1-11.6 0l4.3-4.3v3.3l-2.3 2.3a5.5 5.5 0 1 0 7.7 0l1.9-1.3Z"
            fill="#EE4C2C"
          />
          <circle cx="19.6" cy="8.2" r="1.8" fill="#EE4C2C" />
        </svg>
      );

    case "docker":
      return (
        <svg {...base}>
          <path
            d="M27.4 15.2c-.8-.6-2.5-.8-3.8-.5-.2-1.4-1.1-2.6-2.2-3.4l-.4-.3-.3.4c-.6.9-.8 2.2-.3 3.3-.5.3-1.3.5-2.1.5H4.2l-.1.7c-.2 2.4.5 4.9 2.1 6.7 1.8 2 4.5 3 8 3 6.3 0 10.8-2.9 12.9-8.2.9 0 2.7 0 3.6-1.8.1-.1.3-.5.4-.7l-.3-.2-.4-.5Z"
            fill="#2496ED"
          />
          <rect x="7" y="11.5" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
          <rect x="10.4" y="11.5" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
          <rect x="13.8" y="11.5" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
          <rect x="10.4" y="8.3" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
          <rect x="13.8" y="8.3" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
          <rect x="13.8" y="5.1" width="2.8" height="2.6" rx="0.3" fill="#2496ED" />
        </svg>
      );

    case "github-actions":
      return (
        <svg {...base}>
          <circle cx="16" cy="16" r="13.5" fill="#2088FF" />
          <circle cx="11" cy="11" r="2.3" fill="#FFFFFF" />
          <circle cx="21" cy="11" r="2.3" fill="#FFFFFF" />
          <circle cx="16" cy="21" r="2.3" fill="#FFFFFF" />
          <path d="M13.2 11h5.6M12.2 13l2.7 6M19.8 13l-2.7 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "linux":
      return (
        <svg {...base}>
          <path d="M16 4 26.5 10v12L16 28 5.5 22V10L16 4Z" fill="#009639" />
          <path
            d="M11.5 20.5V11.5h2.2l4.8 5.8v-5.8h2.1v9h-2.1l-4.9-5.9v5.9h-2.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
      return (
        <svg {...base}>
          <circle cx="16" cy="16" r="2.3" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(30 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(-30 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(90 16 16)" />
        </svg>
      );
  }
}

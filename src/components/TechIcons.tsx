import React from "react";
import type { CoreSkillItem } from "@/content/types";

type IconKey = CoreSkillItem["iconKey"];

/**
 * Clean inline vector technology icons tailored for a Python backend,
 * databases, OCR/ML, and DevOps showcase.
 */
export function TechBrandIcon({
  icon,
  size = 20
}: {
  icon: IconKey;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };

  switch (icon) {
    case "python":
      return (
        <svg {...common}>
          <path d="M12 3c-3.5 0-4 1.5-4 3.5V9h4v1H6.5C4.5 10 3 11.4 3 14s1.4 4 3.5 4H8v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.2 0 2-1 2-2.2V6.5C17 4.5 15.5 3 12 3Z" />
          <path d="M12 21c3.5 0 4-1.5 4-3.5V15h-4v-1h5.5c2 0 3.5-1.4 3.5-4s-1.4-4-3.5-4H16v2.2c0 1.6-1.3 2.8-3 2.8H9c-1.2 0-2 1-2 2.2v4.3C7 19.5 8.5 21 12 21Z" />
          <circle cx="9.5" cy="6.2" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="17.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "django":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <path d="M10.5 7v8.2c0 1.5-.8 2.3-2.4 2.3-.7 0-1.3-.15-1.7-.4" />
          <path d="M10.5 10.2c-.5-.35-1.1-.5-1.8-.5-1.4 0-2.3.95-2.3 2.4s.9 2.4 2.3 2.4c.7 0 1.3-.2 1.8-.55" />
          <path d="M14.5 10.2v5.1c0 1.4-.5 2.2-1.5 2.7" />
          <circle cx="14.5" cy="7.3" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "drf":
      return (
        <svg {...common}>
          <path d="M7 8l-4 4 4 4" />
          <path d="M17 8l4 4-4 4" />
          <path d="M10 12h4" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      );
    case "fastapi":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M13 6.5L8.5 13h3.8L11 17.5l4.5-6.5h-3.8L13 6.5Z" />
        </svg>
      );
    case "websockets":
      return (
        <svg {...common}>
          <path d="M5 10l4-4 4 4" />
          <path d="M9 6v10" />
          <path d="M19 14l-4 4-4-4" />
          <path d="M15 18V8" />
        </svg>
      );
    case "postgresql":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "mysql":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.5" rx="6.5" ry="2.5" />
          <path d="M5.5 5.5v13c0 1.38 2.9 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-13" />
          <path d="M9 11l3 3 3-3" />
        </svg>
      );
    case "redis":
      return (
        <svg {...common}>
          <path d="M12 3l8 4-8 4-8-4 8-4Z" />
          <path d="M4 12l8 4 8-4" />
          <path d="M4 17l8 4 8-4" />
        </svg>
      );
    case "celery":
      return (
        <svg {...common}>
          <circle cx="7" cy="12" r="2.5" />
          <circle cx="17" cy="7" r="2.5" />
          <circle cx="17" cy="17" r="2.5" />
          <path d="M9.3 10.9l5.4-2.8" />
          <path d="M9.3 13.1l5.4 2.8" />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...common}>
          <path d="M12 3c3.5 3.5 5 6.7 5 9.5A5 5 0 0 1 7 12.5C7 9.7 8.5 6.5 12 3Z" />
          <path d="M12 9v12" />
        </svg>
      );
    case "paddleocr":
      return (
        <svg {...common}>
          <path d="M4 7V5a2 2 0 0 1 2-2h2" />
          <path d="M16 3h2a2 2 0 0 1 2 2v2" />
          <path d="M20 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M8 21H6a2 2 0 0 1-2-2v-2" />
          <path d="M7 10h10M7 14h6" />
        </svg>
      );
    case "pytorch":
      return (
        <svg {...common}>
          <path d="M15.8 7.5A6.5 6.5 0 1 0 18 14.5" />
          <path d="M12 3.5l2.5 2.5-2.5 2.5" />
          <circle cx="16.5" cy="6.2" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "docker":
      return (
        <svg {...common}>
          <path d="M3 13h14c2.2 0 3.5-1.2 4-3-1.2-.5-2.5-.2-3 .5-.3-1.2-1.2-2-2-2-.5 1-.2 2 .3 2.5H3v2Z" />
          <path d="M5 10h2.5v2.5H5zM8.5 10H11v2.5H8.5zM12 10h2.5v2.5H12zM8.5 6.5H11V9H8.5z" />
          <path d="M3 13c.5 4 3.5 6 8 6 5.5 0 8.5-2.5 9.5-6" />
        </svg>
      );
    case "github-actions":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="17.5" cy="6.5" r="2.2" />
          <circle cx="12" cy="17.5" r="2.2" />
          <path d="M8.7 6.5h6.6M7.6 8.4l3.3 7.1M16.4 8.4l-3.3 7.1" />
        </svg>
      );
    case "linux":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M7.5 10l2.8 2.5-2.8 2.5" />
          <path d="M12.5 15h4" />
        </svg>
      );
    case "react":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(28 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-28 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" />
        </svg>
      );
  }
}

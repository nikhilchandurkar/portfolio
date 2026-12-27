import type { ProfileContent } from "./types";

/**
 * Primary profile and contact configuration.
 * All claims reflect verified resume, production experience, and public repos.
 */
export const profile: ProfileContent = {
  displayName: "Nikhil Chandurkar",
  shortName: "Nikhil",
  avatarUrl: "/nikhil-avatar.webp",
  role: "Associate Backend Engineer",
  headline: "Engineering banking analytics, API gateways & intelligent backends.",
  subheadline:
    "Nikhil Chandurkar — Associate Backend Engineer building 161+ Python/Django financial APIs, 30-sheet BSA pipelines, and real-time systems.",
  githubBio:
    "Systems feel simple on the surface only when retries, caching, indexes, and failure modes are handled properly underneath.",
  summary: [
    "Associate Backend Engineer (B.Tech in AI & Data Science) specializing in Python, Django, DRF, PostgreSQL, MySQL, Redis, and Celery.",
    "Building 161+ financial gateway APIs, 30-sheet Bank Statement Analyzer pipelines, and real-time WebSocket architectures."
  ],
  location: "Pune, Maharashtra, India",
  email: "nikhilchandurkar24@gmail.com",
  phone: null,
  availability: {
    openToWork: true,
    openToFreelance: true,
    badgeText: "Available for Software Engineering & Systems Builds",
    engagementTypes: [
      "Python / Django backend roles",
      "Banking & financial analytics APIs",
      "Document & OCR pipelines",
      "WebSocket & web systems"
    ]
  },
  highlights: [
    {
      value: "161+",
      label: "Production APIs",
      context: "33 Django modules: KYC, MCA, Litigation, BGV & Credit Bureau"
    },
    {
      value: "100%",
      label: "BSA Reconciliation",
      context: "18/18 PDFs (13,801 txns) into 30-sheet Excel + JSON"
    },
    {
      value: "20–40%",
      label: "API Cost Saved",
      context: "Multi-provider failover & primary-identifier caching"
    },
    {
      value: "3–7",
      label: "Banks Per API",
      context: "Isolated per-bank billing, error tracking & weekly reports"
    }
  ],
  links: {
    github: "https://github.com/nikhilchandurkar",
    linkedin: "https://www.linkedin.com/in/nikhil-chandurkar",
    leetcode: "https://leetcode.com/u/nikhilchandurkar24",
    kaggle: "https://www.kaggle.com/nikhilchandurkar25",
    resume: "/Nikhil_Chandurkar_Resume.pdf",
    other: [
      {
        label: "Medium",
        href: "https://medium.com/@nikhilchandurkar24",
        kind: "other"
      }
    ]
  },
  contactFormEndpoint: null
};

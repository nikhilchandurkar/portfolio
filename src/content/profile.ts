import type { ProfileContent } from "./types";

/**
 * Primary profile and contact configuration.
 * All claims reflect verified resume, production experience, and public repos.
 */
export const profile: ProfileContent = {
  displayName: "Nikhil Chandurkar",
  shortName: "Nikhil",
  avatarUrl: "/nikhil-avatar.webp",
  role: "Backend & Systems Engineer",
  headline: "Engineering calm, reliable systems.",
  subheadline:
    "Nikhil Chandurkar — Python & Django engineer crafting financial APIs, document pipelines & real-time web apps.",
  githubBio:
    "Systems feel simple on the surface only when retries, caching, indexes, and failure modes are handled properly underneath.",
  summary: [
    "Backend & Systems Engineer building high-reliability financial gateways, automated document analyzers, and real-time WebSocket apps.",
    "Focused on clean API design, predictable performance under load, and shipping production web products."
  ],
  location: "Pune, India",
  email: "nikhilchandurkar24@gmail.com",
  phone: null,
  availability: {
    openToWork: true,
    openToFreelance: true,
    badgeText: "Open to Backend Roles & Select Builds",
    engagementTypes: [
      "Python / Django Backends",
      "Fintech & Data Pipelines",
      "Real-Time Web Systems"
    ]
  },
  highlights: [
    {
      value: "161+",
      label: "Banking APIs",
      context: "KYC, credit & verification gateways"
    },
    {
      value: "100%",
      label: "Statement Accuracy",
      context: "Automated PDF-to-Excel financial parsing"
    },
    {
      value: "20–40%",
      label: "Lower API Spend",
      context: "Smart caching & multi-provider failover"
    },
    {
      value: "6",
      label: "Shipped Products",
      context: "Real-time chat, fintech & client web"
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

import type { ProfileContent } from "./types";

/**
 * Primary profile and contact configuration.
 * Focuses on verified engineering domains without speculative or ATS-style counters.
 */
export const profile: ProfileContent = {
  displayName: "Nikhil Chandurkar",
  shortName: "Nikhil",
  avatarUrl: "/nikhil-avatar.webp",
  role: "Python Backend Developer",
  headline: "I build Django APIs and tools that show what happens after a request is sent.",
  subheadline:
    "Nikhil Chandurkar — Python backend developer in Pune building Django APIs, real-time systems, and cost-attribution tools.",
  githubBio:
    "Systems feel simple on the surface only when retries, caching, indexes, and failure modes are handled properly underneath.",
  summary: [
    "Backend & Systems Engineer building high-reliability banking and KYC API gateways, financial statement pipelines, and real-time WebSocket applications.",
    "Focused on clean API contracts, predictable performance under load, and shipping production web software."
  ],
  location: "Pune, India",
  email: "nikhilchandurkar24@gmail.com",
  phone: null,
  availability: {
    openToWork: true,
    openToFreelance: true,
    badgeText: "Available for Backend Roles & Select Builds",
    engagementTypes: [
      "Python / Django Backends",
      "Banking & Verification APIs",
      "Real-Time Web Systems"
    ]
  },
  highlights: [
    {
      value: "Banking APIs",
      label: "KYC, credit & compliance gateways",
      context: "Multi-provider routing, failover & canonical schemas"
    },
    {
      value: "Data Pipelines",
      label: "Statement OCR & risk workflows",
      context: "Async Celery workers, Redis & structured Excel/JSON"
    },
    {
      value: "ChitChat WS",
      label: "Open-source real-time messaging",
      context: "Django Channels, MySQL outbox & Redis Streams"
    },
    {
      value: "Client Web",
      label: "Live production deployments",
      context: "AWS, Cloudflare Pages & Vercel web builds"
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

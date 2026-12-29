import type { ProfileContent } from "./types";

/**
 * Primary profile and contact configuration.
 * Positioned accurately for Python/Django Software Engineering & Freelance Web Builds.
 */
export const profile: ProfileContent = {
  displayName: "Nikhil Chandurkar",
  shortName: "Nikhil",
  avatarUrl: "/nikhil-avatar.webp",
  role: "Software Engineer · Python & Django",
  headline: "I build fast websites for businesses and reliable Python backends that don't break under load.",
  subheadline:
    "Nikhil Chandurkar — Software Engineer in Pune building Python/Django APIs, real-time WebSocket systems, and production freelance websites.",
  githubBio:
    "Python & Django Software Engineer in Pune. Building resilient APIs, real-time systems, and production client websites.",
  summary: [
    "Software Engineer specializing in Python, Django, DRF, PostgreSQL, MySQL, Redis, and Celery—building high-reliability APIs, real-time WebSocket platforms, and complete freelance web launches.",
    "Focused on clean architecture, predictable performance under load, and shipping production software."
  ],
  location: "Pune, India",
  email: "nikhilchandurkar24@gmail.com",
  phone: "+91 9373634824",
  availability: {
    openToWork: true,
    openToFreelance: true,
    badgeText: "Available for Software Engineering Roles & Freelance Builds",
    engagementTypes: [
      "Python / Django Backends",
      "Real-Time & Async APIs",
      "Freelance Client Websites"
    ]
  },
  highlights: [
    {
      value: "Python & Django",
      label: "REST APIs & backend systems",
      context: "Clean schemas, auth & rate limiting"
    },
    {
      value: "Real-Time",
      label: "Django Channels & Redis",
      context: "WebSockets, outbox & Celery workers"
    },
    {
      value: "Freelance",
      label: "4+ live web launches",
      context: "Asha Infinity Global, Grace Ville & more"
    },
    {
      value: "Docker/AWS",
      label: "Production deployments",
      context: "Linux, Nginx, CI/CD & Vercel"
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

import type { ExperienceItem } from "./types";

export const experienceItems: ExperienceItem[] = [
  {
    id: "startup-backend",
    role: "Associate Backend Engineer",
    organization: "Fintech Startup (Confidential)",
    location: "Pune, Maharashtra",
    period: "Feb 2026 – Present",
    type: "full-time",
    confidentialityNote:
      "Employer name, client identities, internal repos, and proprietary workflows are kept private.",
    summary:
      "Building a centralized multi-vendor API gateway connecting multiple client applications to external verification and data providers.",
    workstreams: [
      {
        title: "Multi-Vendor API Gateway",
        stack: ["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"],
        bullets: [
          "Built 161+ REST APIs in Django/DRF connecting multiple client apps through one unified multi-vendor routing layer.",
          "Implemented automatic provider failover, reference-ID retries, and primary-identifier caching to cut external API spend by 20–40%.",
          "Built per-client and per-vendor billing tracking, centralized error logging, and a unified Dev/UAT/Prod testing platform."
        ]
      }
    ]
  },
  {
    id: "priyadarshini-btech",
    role: "B.Tech in Artificial Intelligence & Data Science",
    organization: "Priyadarshini College of Engineering",
    location: "Nagpur, Maharashtra",
    period: "2021 – 2025",
    type: "education",
    summary:
      "CGPA: 6.74 / 10 — Focused on software engineering, database internals, computer vision, and distributed web backends.",
    workstreams: []
  }
];

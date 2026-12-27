import type { ExperienceItem } from "./types";

export const experienceItems: ExperienceItem[] = [
  {
    id: "kalolytic-backend",
    role: "Associate Backend Engineer",
    organization: "Kalolytic Solution Pvt. Ltd.",
    location: "Pune, Maharashtra",
    period: "Feb 2026 – Present",
    type: "full-time",
    confidentialityNote:
      "Bank client identities, vendor brands, internal repos, and proprietary rules remain confidential.",
    summary:
      "Engineering a 161+ API financial data gateway (33 Django modules), in-house 30-sheet Bank Statement Analyzer pipelines, and SQL-based Early Warning System rules.",
    workstreams: [
      {
        title: "Central Financial Data & KYC API Gateway (Data Marketplace)",
        stack: ["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"],
        bullets: [
          "Built 161+ REST APIs across 33 modules (KYC, MCA/GST/EPF, AML/PEP, Litigation & BGV with PDF/Excel reports, Credit Bureau, OCR masking, eSign, and async analyzers).",
          "Architected multi-tenant client/bank header routing with automatic vendor failover and DB response caching, cutting external API spend by 20–40%.",
          "Built isolated billing across 3–7 banks per API, centralized error logging, automated weekly usage email reports, and a unified Dev/UAT/Prod testing platform."
        ]
      },
      {
        title: "Working Capital, In-House BSA & Risk Intelligence",
        stack: ["Python", "Django", "DRF", "Celery", "Redis", "PostgreSQL", "SQL"],
        bullets: [
          "Built an in-house Bank Statement Analyzer (BSA), balance sheet, and P&L OCR pipeline generating 30-sheet Excel + JSON analytics—achieving 100% balance reconciliation across 18 benchmark PDFs (13,801 transactions).",
          "Integrated Celery async workers and Redis caching for fast report retrieval, and authored SQL SELECT/INSERT queries for 3–4 Early Warning System (EWS) risk rules."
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

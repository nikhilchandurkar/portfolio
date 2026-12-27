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
      "Designing and operating banking, KYC, and financial data APIs, multi-vendor failover routing, and asynchronous document-processing pipelines.",
    workstreams: [
      {
        title: "Banking & Financial Data API Gateway",
        stack: ["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"],
        bullets: [
          "Built and maintained banking, identity/KYC, compliance, credit bureau, and verification REST APIs in Django and DRF behind a unified multi-tenant gateway.",
          "Implemented automatic secondary-provider failover, reference-ID timeout retries, and primary-identifier caching to cut redundant external vendor calls.",
          "Built isolated per-client/per-vendor billing tracking, centralized error logging, automated weekly usage reports, and a unified Dev/UAT/Prod testing console."
        ]
      },
      {
        title: "Banking Analytics & Risk Intelligence (EWS)",
        stack: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "PaddleOCR", "PyMuPDF"],
        bullets: [
          "Built backend APIs for borrower assessment covering bank statements, stock statements, balance sheets, and GST workflows integrated with document OCR extraction.",
          "Developed an in-house bank statement, balance sheet, and P&L parsing pipeline outputting reconciled JSON analytics and multi-sheet Excel workbooks.",
          "Implemented asynchronous Celery task execution, Redis report caching, and PostgreSQL risk-rule queries for Early Warning System (EWS) monitoring."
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
      "Focused on software engineering, database internals, computer vision, and distributed web backends.",
    workstreams: []
  }
];

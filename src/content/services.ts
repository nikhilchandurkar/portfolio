import type { ServiceItem } from "./types";

export const services: ServiceItem[] = [
  {
    id: "python-django-apis",
    title: "Banking & Analytical API Systems",
    problemSolved:
      "High-volume Django REST platforms turning complex financial statements, transactions, and multi-filter queries into sub-second dashboard APIs.",
    deliverables: [
      "50+ filter analytical & reporting endpoints",
      "Multi-provider API failover, retries & response reuse",
      "Tuned PostgreSQL, MySQL & Redis read-through caching"
    ],
    evidenceLabel: "Working Capital Analytics & 208 API routes",
    evidenceProjectId: "working-capital-risk-ews",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Redis"]
  },
  {
    id: "ocr-async-pipelines",
    title: "Document AI, OCR & Async Workers",
    problemSolved:
      "Convert scanned PDFs, bank statements, and KYC records into structured, PII-masked data without blocking request threads.",
    deliverables: [
      "Parallel PaddleOCR & PyMuPDF worker pools (~10x faster)",
      "PyTorch image classification & REST inference services",
      "Celery + Redis job queues & threshold alerting"
    ],
    evidenceLabel: "Central KYC Gateway & PyTorch CNN API",
    evidenceProjectId: "central-kyc-data-platform",
    stack: ["PaddleOCR", "PyTorch", "Celery", "Redis", "Multiprocessing"]
  },
  {
    id: "realtime-docker-web",
    title: "Real-Time WebSockets & Full-Stack Builds",
    problemSolved:
      "Event-driven interactive interfaces connected cleanly to Django Channels WebSockets, persistent databases, and rapid deploys.",
    deliverables: [
      "Django Channels ASGI WebSockets & Redis Streams",
      "Interactive React clients & responsive storefronts",
      "Containerized Docker setups & live Vercel launches"
    ],
    evidenceLabel: "ChitChat WebSockets & Grace Ville Platform",
    evidenceProjectId: "realtime-chat-app",
    stack: ["WebSockets", "Django Channels", "React", "MySQL", "Docker"]
  },
  {
    id: "vendor-integrations",
    title: "Security, CI/CD & Production Reliability",
    problemSolved:
      "Hardened production delivery with automated testing, encryption, PII redaction, and predictable Linux rollouts.",
    deliverables: [
      "GitHub Actions CI gates & security workflows",
      "JWT auth, AES payload security & file-URL isolation",
      "Air-gapped UAT & containerized Linux deployments"
    ],
    evidenceLabel: "Automated CI/CD & UAT delivery pipelines",
    evidenceProjectId: "oroshine-healthcare",
    stack: ["Docker", "Linux", "GitHub Actions", "JWT", "AES"]
  }
];

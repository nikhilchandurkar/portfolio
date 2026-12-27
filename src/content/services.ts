import type { ServiceItem } from "./types";

export const services: ServiceItem[] = [
  {
    id: "python-django-apis",
    title: "Python & Django Backend APIs",
    problemSolved:
      "Structured Django REST Framework services with clean validation, idempotent patterns, and multi-provider integration.",
    deliverables: [
      "RESTful APIs with canonical request/response schemas",
      "Multi-provider routing, retries & response caching",
      "PostgreSQL & MySQL schema design and query tuning"
    ],
    evidenceLabel: "ChitChat & Multi-Provider Gateway",
    evidenceProjectId: "realtime-chat-app",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "MySQL"]
  },
  {
    id: "realtime-docker-web",
    title: "Real-Time WebSockets & Async Workers",
    problemSolved:
      "Event-driven messaging and background processing built with Django Channels, Redis Streams, and Celery.",
    deliverables: [
      "Daphne ASGI WebSockets with membership checks",
      "Redis Streams fan-out & Celery background tasks",
      "Dockerized services & automated CI workflows"
    ],
    evidenceLabel: "ChitChat Real-Time Infrastructure",
    evidenceProjectId: "realtime-chat-app",
    stack: ["Django Channels", "Redis", "Celery", "WebSockets", "Docker"]
  },
  {
    id: "client-websites-seo",
    title: "Client Websites, Deployment & SEO",
    problemSolved:
      "Fast, responsive business websites with custom domain DNS/SSL, contact/booking email forms, and technical SEO.",
    deliverables: [
      "Production deployments on Cloudflare Pages & Vercel",
      "Custom domain DNS, SSL & technical SEO metadata",
      "Serverless email & WhatsApp inquiry routing"
    ],
    evidenceLabel: "Asha Infinity Global & OroShine",
    evidenceProjectId: "asha-infinity-global",
    stack: ["Next.js", "HTML/CSS", "Cloudflare Pages", "Technical SEO"]
  }
];

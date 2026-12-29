import type { ServiceItem } from "./types";

export const services: ServiceItem[] = [
  {
    id: "python-django-apis",
    title: "Python & Django Backend APIs",
    problemSolved:
      "High-reliability REST APIs, multi-provider integrations, payment/KYC workflows, and database architecture built to scale cleanly.",
    deliverables: [
      "Canonical Django / DRF APIs with JWT & role permissions",
      "Multi-provider failover routing, caching & rate limiting",
      "PostgreSQL / MySQL schema design & query tuning"
    ],
    evidenceLabel: "Oroshine & ChitChat Backends",
    evidenceProjectId: "oroshine-healthcare",
    stack: ["Python", "Django", "DRF", "PostgreSQL", "Redis"]
  },
  {
    id: "realtime-async-systems",
    title: "Real-Time WebSockets & Automation",
    problemSolved:
      "Event-driven messaging, background OCR/PDF pipelines, and async task queues that keep apps fast under heavy workloads.",
    deliverables: [
      "Daphne ASGI & Django Channels WebSocket rooms",
      "Celery background workers & Redis Streams",
      "Dockerized deployment on AWS / Linux"
    ],
    evidenceLabel: "ChitChat Real-Time Infrastructure",
    evidenceProjectId: "realtime-chat-app",
    stack: ["Django Channels", "Redis", "Celery", "Docker", "AWS"]
  },
  {
    id: "freelance-client-sites",
    title: "Freelance Business & Brand Websites",
    problemSolved:
      "Fast, responsive websites for businesses and brands—complete with custom domains, SEO, WhatsApp/email lead routing, and zero maintenance headaches.",
    deliverables: [
      "Responsive product/service catalog & clean UI",
      "1-tap WhatsApp order routing & SMTP email alerts",
      "Vercel / Cloudflare deployment, SSL & technical SEO"
    ],
    evidenceLabel: "Asha Infinity Global, Grace Ville & VANDIL CLOTHS",
    evidenceProjectId: "asha-infinity-global",
    stack: ["HTML5", "CSS3", "JavaScript", "Django", "Vercel"]
  }
];

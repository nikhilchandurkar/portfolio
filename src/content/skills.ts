import type { CoreSkillItem, SkillGroup } from "./types";

export const coreSkills: CoreSkillItem[] = [
  {
    id: "python",
    name: "Python 3",
    iconKey: "python",
    category: "Backend & APIs",
    proficiency: 96,
    usage: "Primary production runtime across APIs, workers & ML pipelines",
    proof: "Powering high-concurrency API gateways, parallel OCR pools, and real-time ASGI services.",
    projectId: "realtime-chat-app"
  },
  {
    id: "django",
    name: "Django",
    iconKey: "django",
    category: "Backend & APIs",
    proficiency: 95,
    usage: "ORM architecture, migrations, ASGI Channels & admin workflows",
    proof: "Built full backend layers across fintech gateways, ChitChat WebSockets, Grace Ville, and Oroshine.",
    projectId: "graceville-freelance"
  },
  {
    id: "drf",
    name: "Django REST Framework",
    iconKey: "drf",
    category: "Backend & APIs",
    proficiency: 95,
    usage: "Canonical serializers, JWT auth, throttling & gateway routing",
    proof: "Unified API contracts with automatic provider failover, rate limits, and Redis-backed caching.",
    projectId: "oroshine-healthcare"
  },
  {
    id: "fastapi",
    name: "FastAPI",
    iconKey: "fastapi",
    category: "Backend & APIs",
    proficiency: 84,
    usage: "Lightweight async JSON services & model serving APIs",
    proof: "Used for fast typed microservices, async handlers, and schema-validated inference wrappers.",
    projectId: "plant-disease-classifier"
  },
  {
    id: "websockets",
    name: "Django Channels / WS",
    iconKey: "websockets",
    category: "Backend & APIs",
    proficiency: 88,
    usage: "Daphne ASGI full-duplex rooms & Redis Stream fan-out",
    proof: "Re-architected ChitChat onto Daphne + Channels WebSockets with object-level room authorization.",
    projectId: "realtime-chat-app"
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    iconKey: "postgresql",
    category: "Data & Queues",
    proficiency: 91,
    usage: "Relational modeling, atomic booking locks & bulk analytics",
    proof: "Engineered indexed schemas, bulk-insert analytics pipelines, and double-book prevention in Oroshine.",
    projectId: "oroshine-healthcare"
  },
  {
    id: "mysql",
    name: "MySQL 8",
    iconKey: "mysql",
    category: "Data & Queues",
    proficiency: 90,
    usage: "High-concurrency transactional persistence & UTF8MB4 schemas",
    proof: "Powering high-volume verification logs and persistent real-time chat histories in production.",
    projectId: "realtime-chat-app"
  },
  {
    id: "redis",
    name: "Redis",
    iconKey: "redis",
    category: "Data & Queues",
    proficiency: 90,
    usage: "Sub-second response caching, Streams & token-bucket rate limits",
    proof: "Reduced repeated queries and external API lookups while driving real-time WebSocket message streams.",
    projectId: "oroshine-healthcare"
  },
  {
    id: "celery",
    name: "Celery",
    iconKey: "celery",
    category: "Data & Queues",
    proficiency: 88,
    usage: "Distributed background queues, scheduled jobs & notifications",
    proof: "Offloaded heavy multi-page PDF OCR parsing and async alerting away from HTTP request threads.",
    projectId: "realtime-chat-app"
  },
  {
    id: "mongodb",
    name: "MongoDB",
    iconKey: "mongodb",
    category: "Data & Queues",
    proficiency: 82,
    usage: "Document storage mirroring & flexible event records",
    proof: "Implemented durable cloud document persistence backing serverless client deployments.",
    projectId: "graceville-freelance"
  },
  {
    id: "paddleocr",
    name: "PaddleOCR & PyMuPDF",
    iconKey: "paddleocr",
    category: "AI & Document",
    proficiency: 89,
    usage: "Parallel page parsing & 10x faster scanned PDF extraction",
    proof: "Multi-worker OCR pipelines turning slow multi-second PDF scans into near-instant structured JSON.",
    projectId: "plant-disease-classifier"
  },
  {
    id: "pytorch",
    name: "PyTorch / CNNs",
    iconKey: "pytorch",
    category: "AI & Document",
    proficiency: 84,
    usage: "ResNet50 computer vision models behind containerized APIs",
    proof: "Trained 38-class leaf disease ResNet50 classifier and deployed fast REST inference endpoints.",
    projectId: "plant-disease-classifier"
  },
  {
    id: "docker",
    name: "Docker",
    iconKey: "docker",
    category: "Infra & Web",
    proficiency: 88,
    usage: "Reproducible multi-container API, DB & broker setups",
    proof: "Packaged Django, Redis, MySQL, and PyTorch inference containers for Linux and UAT rollouts.",
    projectId: "oroshine-healthcare"
  },
  {
    id: "github-actions",
    name: "GitHub Actions & CI/CD",
    iconKey: "github-actions",
    category: "Infra & Web",
    proficiency: 86,
    usage: "Automated lint/test pipelines & security workflow checks",
    proof: "Automated CI test runs, security scanning workflows, and reproducible delivery pipelines.",
    projectId: "realtime-chat-app"
  },
  {
    id: "linux",
    name: "Linux & Nginx",
    iconKey: "linux",
    category: "Infra & Web",
    proficiency: 86,
    usage: "Production server administration, cron automation & proxying",
    proof: "Managed ASGI reverse proxies, worker supervision, scheduled billing/maintenance jobs, and restricted deploys.",
    projectId: "realtime-chat-app"
  },
  {
    id: "react",
    name: "React",
    iconKey: "react",
    category: "Infra & Web",
    proficiency: 80,
    usage: "Real-time frontend clients wired cleanly to Python APIs",
    proof: "Built interactive WebSocket messaging client UIs alongside core Python backend platforms.",
    projectId: "realtime-chat-app"
  }
];

/** Preserved group metadata derived cleanly from coreSkills */
export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend & APIs",
    level: "production",
    levelLabel: "Core Architecture",
    description: "Server-side frameworks, real-time sockets & high-throughput API gateways.",
    items: coreSkills.filter((s) => s.category === "Backend & APIs").map((s) => s.name)
  },
  {
    id: "data",
    title: "Data & Async Queues",
    level: "production",
    levelLabel: "Core Persistence",
    description: "Relational schemas, low-latency Redis caching & Celery worker pools.",
    items: coreSkills.filter((s) => s.category === "Data & Queues").map((s) => s.name)
  },
  {
    id: "ai",
    title: "AI & Document Extraction",
    level: "production",
    levelLabel: "Applied ML",
    description: "High-speed OCR extraction pipelines and PyTorch vision inference APIs.",
    items: coreSkills.filter((s) => s.category === "AI & Document").map((s) => s.name)
  },
  {
    id: "infra",
    title: "Infrastructure & Web",
    level: "production",
    levelLabel: "Shipping & Ops",
    description: "Dockerized environments, CI/CD automation, Linux ops & React clients.",
    items: coreSkills.filter((s) => s.category === "Infra & Web").map((s) => s.name)
  }
];

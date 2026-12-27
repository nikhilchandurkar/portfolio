import type { ProjectItem } from "./types";

export const projects: ProjectItem[] = [
  {
    id: "realtime-chat-app",
    title: "ChitChat — Real-Time Messaging Platform",
    tagline: "Django 5.1 ASGI & Channels WebSocket backend with MySQL 8, Redis Streams, Celery, React 18 & CI/CD.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "End-to-end real-time messaging platform powered by a Django Daphne ASGI backend, native WebSockets via Django Channels, MySQL 8 persistence, Redis 7 Streams, Celery notifications, React 18 web UI, and GitHub Actions CI + Security VAPT pipelines.",
    context:
      "Started as a MERN prototype and re-architected onto a unified Python/Django ASGI stack for privacy, strict object-level authorization, low-latency messaging, and reliable multi-client delivery.",
    role: "Creator & Full-Stack Backend Engineer — architected the Django Channels WebSocket server, JWT auth, Celery workers, Docker/Nginx setup, React frontend, and CI/VAPT workflows.",
    constraints: [
      "WebSocket handshakes and chat rooms require strict JWT & object-level authorization.",
      "Web, Capacitor/React Native mobile clients, and background notifications must stay synchronized via Redis Streams and Celery."
    ],
    approach:
      "Paired Django 5.1 + DRF with Daphne ASGI and Django Channels for WebSockets at `/ws/chat/`, MySQL 8 (`utf8mb4`) for persistent history, Redis 7 as broker/stream store, and automated GitHub Actions CI + security scanning.",
    technicalHighlights: [
      "Django 5.1 + Daphne 4.1 ASGI + Django Channels 4.2 WebSocket routing.",
      "MySQL 8.0 persistent message storage with Redis 7 Streams and Celery 5.4 workers.",
      "React 18 + TypeScript + Vite web interface alongside Capacitor / React Native mobile support.",
      "Automated GitHub Actions CI pipeline and Security VAPT scan workflows."
    ],
    engineeringDecisions: [
      "Migrated from MERN to Django ASGI to consolidate REST, WebSockets, and Celery workers in Python.",
      "Isolated database and Redis broker inside Docker containers behind Nginx reverse proxy."
    ],
    stack: [
      "Python 3.12",
      "Django 5.1",
      "Django Channels",
      "MySQL 8",
      "Redis 7",
      "Celery",
      "React 18",
      "Docker"
    ],
    outcomes: [
      "Live web deployment and full source code published with automated CI and security workflows."
    ],
    visibility: "public",
    ownershipLabel: "Personal Project • Live & Public Repo",
    links: {
      repository: "https://github.com/nikhilchandurkar/chat-app",
      demo: "https://nikhil-chats.chickenkiller.com"
    },
    image: "/projects/chitchat.webp",
    imageAlt: "ChitChat web application sign-in and authentication interface",
    featured: true
  },
  {
    id: "graceville-freelance",
    title: "Grace Ville — Villa Sanctuary & Booking Site",
    tagline: "Lightweight Django 5.2 client website with SMTP alerts & WhatsApp inquiry links.",
    category: ["Python / Django", "Freelance & Web"],
    summary:
      "Freelance client website for a private villa near Pune, using Django 5.2 with SMTP email alerts, MongoDB inquiry logging, and direct WhatsApp contact links.",
    context:
      "Property owner needed a clean showcase site with instant WhatsApp inquiry links and automated email notifications.",
    role: "Freelance Web Developer — built the UI, SMTP email alerts, inquiry logging, and Vercel deployment.",
    constraints: [
      "Fast mobile load times and direct WhatsApp inquiry conversion."
    ],
    approach:
      "Built a responsive showcase wrapped in Django 5.2 with SMTP email notifications, inquiry logging, and WhatsApp contact actions.",
    technicalHighlights: [
      "Responsive villa showcase with direct WhatsApp inquiry links.",
      "Automated SMTP email alerts for new client inquiries.",
      "Live production deployment on Vercel."
    ],
    engineeringDecisions: [
      "Kept the backend lightweight so inquiries convert immediately via WhatsApp and email."
    ],
    stack: ["Django 5.2", "Python", "SMTP", "Vercel"],
    outcomes: [
      "Shipped live client platform with 2 GitHub stars and active public Vercel deployment."
    ],
    visibility: "public",
    ownershipLabel: "Freelance Client Work • Live & Public Repo",
    links: {
      repository: "https://github.com/nikhilchandurkar/graceville",
      demo: "https://graceville-zeta.vercel.app"
    },
    image: "/projects/graceville.webp",
    imageAlt: "Grace Ville private villa website hero showing Saswad sanctuary and booking actions",
    featured: true
  },
  {
    id: "oroshine-healthcare",
    title: "Oroshine — Healthcare Appointment System",
    tagline: "Django + PostgreSQL dental care backend with Google Calendar sync, Redis caching & rate limiting.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "REST API backend for a dental care appointment platform featuring slot scheduling, Google Calendar synchronization, SMTP email workflows, Redis caching, and endpoint rate limiting in a Dockerized setup.",
    context:
      "Dental clinics and booking platforms need reliable appointment availability without double-booking, external calendar drift, or unthrottled public booking endpoints.",
    role: "Backend Developer — designed PostgreSQL models, REST APIs, Redis caching, rate limiting, and Google Calendar sync.",
    constraints: [
      "Appointment slots must stay synchronized with external Google Calendar schedules.",
      "Public-facing booking endpoints require protection against burst traffic and abuse."
    ],
    approach:
      "Built a clean Django + PostgreSQL API layer paired with Redis for hot schedule reads and rate limiting, containerized with Docker Compose for reproducible setups.",
    technicalHighlights: [
      "Structured appointment scheduling and conflict checks backed by PostgreSQL.",
      "Integrated Google Calendar synchronization and SMTP email confirmations.",
      "Added Redis caching for low-latency availability lookups and rate limiting on booking routes.",
      "Packaged the service with Docker for consistent local and server runs."
    ],
    engineeringDecisions: [
      "Used Redis for both caching and rate limiting to avoid adding extra infrastructure dependencies.",
      "Kept business logic in focused Django modules rather than bloated views for easier testing."
    ],
    stack: ["Python", "Django", "PostgreSQL", "Redis", "Docker", "Google Calendar API"],
    outcomes: [
      "Publicly inspectable Django + Docker repository demonstrating appointment modeling, caching, and calendar integration."
    ],
    visibility: "public",
    ownershipLabel: "Personal Project • Public Repo",
    links: {
      repository: "https://github.com/nikhilchandurkar/oroshine"
    },
    architectureFlow: [
      { label: "Booking Client", detail: "Slot request" },
      { label: "Django + Redis", detail: "Rate limit & cache" },
      { label: "PostgreSQL", detail: "Atomic slot lock" },
      { label: "Google Calendar", detail: "Calendar + SMTP sync" }
    ],
    featured: true
  },
  {
    id: "central-kyc-data-platform",
    title: "Central KYC & Financial Data API Platform",
    tagline: "161+ Django/DRF APIs across 33 modules with multi-tenant routing, Litigation/BGV, billing & error tracking.",
    category: ["Python / Django", "Backend & APIs", "AI / OCR"],
    summary:
      "Centralized backend gateway unifying 161+ identity, MCA/GST/EPF compliance, Litigation & BGV, credit bureau, OCR masking, eSign, and async analyzer APIs across 3–7 banks per endpoint.",
    context:
      "Lending apps integrated multiple external providers independently, causing timeout failures, duplicate API charges, and fragmented billing.",
    role: "Associate Backend Engineer — owned 161+ REST endpoints across 33 URL modules, multi-tenant routing/failover, caching, dual-sided billing, error logging, and Dev/UAT/Prod testing UI.",
    constraints: [
      "Strict financial security: JWT auth, AES encryption, PII masking, and air-gapped on-premise UAT deployments.",
      "Multiple banking tenants share single APIs while requiring isolated per-bank billing and vendor rules."
    ],
    approach:
      "Built a multi-tenant client/bank header router with reference-ID retries and failover, cached responses by primary identifiers, and built a unified Dev/UAT/Prod testing & documentation platform.",
    technicalHighlights: [
      "161+ REST APIs across 33 Django URL modules (KYC, MCA/GST, AML/PEP, 18 Litigation & BGV endpoints with PDF/Excel reports, Credit Bureau, eSign, OCR, Forensics).",
      "Multi-tenant routing with automatic failover and response caching cutting external vendor API spend by 20–40%.",
      "Dual-sided billing across 3–7 banks per API, centralized error logging, automated weekly usage email reports, and PostgreSQL-to-MySQL + ORM migration."
    ],
    engineeringDecisions: [
      "Keyed cached KYC records on primary identifiers so repeat checks avoid redundant vendor calls.",
      "Returned secure file URLs rather than base64 payloads and added trace IDs for fast client issue resolution."
    ],
    stack: ["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"],
    outcomes: [
      "20–40% reduction in external vendor API costs via response reuse and automated weekly usage tracking.",
      "Single API serving 3–7 banks with isolated per-bank billing and unified Dev/UAT/Prod testing."
    ],
    visibility: "sanitized",
    confidentialityNote:
      "Selected work completed as part of my role at Kalolytic Solution Pvt. Ltd.; client identities, internal repositories, and vendor specifics are generalized to respect confidentiality.",
    ownershipLabel: "Selected Production Experience • Sanitized",
    links: {},
    architectureFlow: [
      { label: "Client App", detail: "Verification request" },
      { label: "Django / DRF", detail: "Gateway & cache" },
      { label: "Smart Router", detail: "Auto failover" },
      { label: "PaddleOCR", detail: "Document AI" }
    ],
    featured: true
  },
  {
    id: "working-capital-risk-ews",
    title: "Working Capital & Risk Intelligence / EWS",
    tagline: "In-house 30-sheet Bank Statement Analyzer (100% reconciled across 18 PDFs), P&L/Balance Sheet OCR & EWS SQL rules.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "Backend pipelines for borrower financial assessment: in-house Bank Statement Analyzer (BSA), balance sheet & P&L OCR parsing, Celery/Redis async caching, and EWS SQL risk rules.",
    context:
      "Credit teams needed fast, structured Excel and JSON analytics from password-protected and multi-bank PDFs without blocking HTTP threads.",
    role: "Associate Backend Engineer — built borrower workflow APIs, in-house BSA/Balance Sheet/P&L pipelines, Celery/Redis integration, and 3–4 EWS SQL rules.",
    constraints: [
      "Large multi-bank and password-protected PDFs cannot block synchronous HTTP request threads.",
      "Generated financial reports must reconcile opening/closing balances accurately."
    ],
    approach:
      "Offloaded OCR-to-analytics pipelines to Celery workers, cached reports in Redis, and authored targeted PostgreSQL SELECT/INSERT queries for EWS rules.",
    technicalHighlights: [
      "In-house BSA, balance sheet & P&L OCR pipeline generating 30-sheet Excel workbooks (ABB/EOD balances, cash flow, AML, UPI/NACH/cheque) and JSON within minutes.",
      "Achieved 100% balance reconciliation across 18 benchmark multi-bank PDFs (13,801 transactions).",
      "Asynchronous Celery execution with Redis caching and Python + SQL SELECT/INSERT logic for 3–4 EWS risk rules."
    ],
    engineeringDecisions: [
      "Separated asynchronous extraction from cached reads via Celery + Redis to keep API responses fast.",
      "Structured EWS rules as auditable SQL SELECT/INSERT queries aligned with banking schema constraints."
    ],
    stack: ["Python", "Django", "DRF", "Celery", "Redis", "PostgreSQL", "SQL", "Docker"],
    outcomes: [
      "100% balance reconciliation across 18/18 benchmark PDFs (13,801 transactions) and 3–4 production EWS SQL rules."
    ],
    visibility: "sanitized",
    confidentialityNote:
      "Selected work completed as part of my role at Kalolytic Solution Pvt. Ltd.; internal schemas, bank client names, and proprietary rule definitions are omitted to respect confidentiality.",
    ownershipLabel: "Selected Production Experience • Sanitized",
    links: {},
    architectureFlow: [
      { label: "Statements", detail: "PDFs & GST" },
      { label: "Celery", detail: "Async workers" },
      { label: "Redis + DRF", detail: "Analytics APIs" },
      { label: "Risk Engine", detail: "Alert signals" }
    ],
    featured: true
  },
  {
    id: "plant-disease-classifier",
    title: "Plant Disease Classifier API",
    tagline: "ResNet50 PyTorch model across 38 plant disease classes served via containerized REST API.",
    category: ["Python / Django", "AI / OCR"],
    summary:
      "Trained a ResNet50 convolutional neural network in PyTorch to classify 38 plant leaf disease classes and wrapped it in a Dockerized REST API for real-time image inference.",
    context:
      "Agricultural diagnostics benefit from fast leaf-image classification accessible over a lightweight API rather than running only inside notebook environments.",
    role: "ML & Backend Developer — trained the PyTorch CNN model and built the inference REST API.",
    constraints: [
      "Model inference must load cleanly in memory without reloading weights per HTTP request.",
      "Environment dependencies (PyTorch, vision transforms) must run reliably inside containers."
    ],
    approach:
      "Trained a ResNet50 classifier across 38 disease categories in PyTorch, exported the trained weights, and exposed an HTTP prediction endpoint inside a Dockerized Python service.",
    technicalHighlights: [
      "Multi-class CNN classification covering 38 distinct plant disease classes.",
      "Image preprocessing pipeline aligned with ResNet50 normalization and tensor shapes.",
      "REST API wrapper returning real-time predictions from uploaded leaf images.",
      "Containerized with Docker for portable deployment."
    ],
    engineeringDecisions: [
      "Selected ResNet50 transfer learning to balance classification accuracy across 38 classes with manageable inference latency.",
      "Decoupled prediction behind a REST API so web or mobile frontends can consume predictions easily."
    ],
    stack: ["Python", "PyTorch", "ResNet50 (CNN)", "REST API", "Docker"],
    outcomes: [
      "End-to-end model training and containerized REST inference service published on GitHub."
    ],
    visibility: "public",
    ownershipLabel: "Personal / Academic Project • Public Repo",
    links: {
      repository: "https://github.com/nikhilchandurkar/plant_disease_detector"
    },
    architectureFlow: [
      { label: "Leaf Image", detail: "Multipart upload" },
      { label: "Tensor Transform", detail: "Resize & normalize" },
      { label: "ResNet50 CNN", detail: "38 disease classes" },
      { label: "REST JSON", detail: "Real-time class" }
    ],
    featured: true
  },
  {
    id: "tushar-tshirts-freelance",
    title: "VANDIL CLOTHS (Tushar T-Shirts) — Apparel Storefront",
    tagline: "Responsive apparel showcase website with direct WhatsApp order routing deployed on Vercel.",
    category: ["Freelance & Web"],
    summary:
      "Freelance client website showcasing drop-shoulder tees, bio-wash styles, sweatshirts, and printed hoodies with clean catalog browsing, sizing info, and direct WhatsApp ordering.",
    context:
      "Apparel client needed a fast online storefront to display collections clearly and route customer orders directly to WhatsApp without heavy e-commerce overhead.",
    role: "Freelance Web Developer — built responsive product sections, interactive carousel, and Vercel deployment.",
    constraints: [
      "Fast mobile load times and zero-friction direct WhatsApp ordering flow."
    ],
    approach:
      "Delivered a responsive editorial storefront with collection filtering, pricing, and direct WhatsApp order links deployed on Vercel.",
    technicalHighlights: [
      "Clean, editorial product showcase with signature collection slider.",
      "Direct WhatsApp ordering integration across collections.",
      "Live production deployment on Vercel."
    ],
    engineeringDecisions: [
      "Kept the storefront lightweight and dependency-lean for instant loading on mobile data."
    ],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    outcomes: [
      "Live client storefront deployed and serving customers on Vercel."
    ],
    visibility: "public",
    ownershipLabel: "Freelance Client Work • Live Demo",
    links: {
      demo: "https://tushar-t-shirts.vercel.app"
    },
    image: "/projects/tushar-tshirts.webp",
    imageAlt: "VANDIL CLOTHS apparel storefront hero showing collection and WhatsApp order CTA",
    featured: false
  },
  {
    id: "asha-infinity-global",
    title: "Asha Infinity Global — Corporate Web & SEO",
    tagline: "Freelance production website with custom domain configuration, SSL & technical SEO setup.",
    category: ["Freelance & Web"],
    summary:
      "End-to-end freelance corporate web presence for Asha Infinity Global, including production deployment, custom domain DNS/SSL configuration, and technical SEO setup.",
    context:
      "Client needed a live, search-indexable corporate website with custom domain routing and clean SEO metadata.",
    role: "Freelance Web Developer — handled full deployment, custom domain DNS/SSL setup, and technical SEO.",
    constraints: [
      "Production domain routing, HTTPS configuration, and search-engine indexing readiness."
    ],
    approach:
      "Deployed the production site, configured custom domain DNS/SSL records, and implemented structured SEO meta tags and indexing setup.",
    technicalHighlights: [
      "Full production deployment with custom domain DNS & SSL configuration.",
      "Technical SEO setup (structured meta tags, OpenGraph, sitemap/indexing).",
      "Fast, responsive layout verified across desktop and mobile."
    ],
    engineeringDecisions: [
      "Prioritized clean semantic markup and fast initial load for stronger search indexing."
    ],
    stack: ["Web", "DNS / SSL", "Technical SEO", "Production Deploy"],
    outcomes: [
      "Live corporate website serving at ashainfinityglobal.com with domain and SEO active."
    ],
    visibility: "public",
    ownershipLabel: "Freelance Client Work • Live & SEO",
    links: {
      demo: "https://www.ashainfinityglobal.com/"
    },
    featured: true
  }
];

import type { ProjectItem } from "./types";

export const projects: ProjectItem[] = [
  {
    id: "realtime-chat-app",
    title: "ChitChat — Real-Time Messaging Infrastructure",
    tagline: "Django ASGI + Channels WebSocket system with MySQL transactional outbox, Redis Streams, Celery & push delivery.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "Real-time messaging infrastructure exploring reliable event delivery: Daphne ASGI, Django Channels WebSockets, MySQL persistence with transactional outbox, Redis Streams fan-out, Celery workers, and React/mobile clients.",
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
      "Daphne ASGI + Django Channels WebSocket consumers with conversation membership validation & user blocking.",
      "MySQL 8 persistence with client message ID deduplication checks, outbox event creation, read receipts, and disappearing messages.",
      "Redis Streams fan-out, Celery event workers, React 18 web UI, Android APK support & GitHub Actions CI/VAPT workflows."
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
    title: "Oroshine — Dental Clinic Website",
    tagline: "Responsive dental care & appointment website with email notifications deployed on Cloudflare.",
    category: ["Freelance & Web"],
    summary:
      "Clean, responsive dental clinic website featuring service catalogs, doctor profiles, pricing, and appointment/contact email forms deployed on Cloudflare Pages.",
    context:
      "Dental clinic needed a fast, approachable online presence where patients can browse treatments, doctors, and book appointments effortlessly.",
    role: "Freelance Web Developer — built the responsive multi-page UI, appointment/contact email workflow, and Cloudflare deployment.",
    constraints: [
      "Fast static load times with reliable appointment and contact inquiry delivery."
    ],
    approach:
      "Delivered a lightweight static multi-page clinic site with serverless email handling on Cloudflare Pages.",
    technicalHighlights: [
      "Responsive multi-page dental clinic UI (Services, Doctors, Pricing, Before/After gallery).",
      "Appointment & contact inquiry forms wired to serverless email delivery.",
      "Deployed on Cloudflare Pages global edge."
    ],
    engineeringDecisions: [
      "Removed heavy database/cache dependencies in favor of fast static edge delivery + serverless email."
    ],
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "SMTP / Email API"],
    outcomes: [
      "Live dental clinic website deployed on Cloudflare Pages."
    ],
    visibility: "public",
    ownershipLabel: "Freelance Client Work • Live & Public Repo",
    links: {
      repository: "https://github.com/nikhilchandurkar/oroshine",
      demo: "https://oroshine-dental.pages.dev/"
    },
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
    title: "Asha Infinity Global — Import & Export Trade Platform",
    tagline: "Global trading, export & import website from India with custom domain DNS/SSL & technical SEO setup.",
    category: ["Freelance & Web"],
    summary:
      "Production corporate website for Asha Infinity Global — a Nagpur-based import and export house supplying agricultural produce, food products, FMCG, electrical equipment, and utility infrastructure hardware worldwide.",
    context:
      "Export-import trading house needed a credible global web presence, custom domain routing, SSL security, and search-engine indexing across international markets.",
    role: "Freelance Web Developer — built the responsive product & trade showcase, configured custom domain DNS/SSL, and set up technical SEO.",
    constraints: [
      "Clear categorization across diverse export verticals (Agri, Food, FMCG, Electrical & Utility Hardware).",
      "Fast global loading, custom domain HTTPS, and search-indexable metadata."
    ],
    approach:
      "Built and deployed a responsive trade showcase covering all export categories, configured production DNS/SSL, and implemented structured SEO meta tags and OpenGraph.",
    technicalHighlights: [
      "Multi-vertical export showcase: Agricultural produce, FMCG, food products, electrical & utility hardware.",
      "Full production deployment with custom domain DNS & SSL certificate configuration.",
      "Technical SEO setup (structured meta tags, OpenGraph, sitemap & search indexing)."
    ],
    engineeringDecisions: [
      "Kept the site fast and static-friendly with clean semantic headings for strong international search indexing."
    ],
    stack: ["Web", "DNS / SSL", "Technical SEO", "Production Deploy"],
    outcomes: [
      "Live at ashainfinityglobal.com connecting Indian products with global markets."
    ],
    visibility: "public",
    ownershipLabel: "Freelance Client Work • Live & SEO",
    links: {
      repository: "https://github.com/nikhilchandurkar/import-export-aditya",
      demo: "https://www.ashainfinityglobal.com/"
    },
    featured: true
  }
];

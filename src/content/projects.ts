import type { ProjectItem } from "./types";

/**
 * Verified personal engineering systems and freelance client builds.
 */
export const projects: ProjectItem[] = [
  {
    id: "asha-infinity-global",
    title: "Asha Infinity Global",
    tagline: "Import-export corporate web platform with product catalog, international trade showcase, and inquiry routing.",
    category: ["Freelance & Web"],
    summary:
      "Production corporate website for an international import-export business—featuring structured trade categories, responsive product showcase, and direct client inquiry routing.",
    context:
      "Built for Asha Infinity Global to establish a credible international web presence for global buyers and trade partners.",
    role: "Freelance Web Engineer — designed and built the responsive multi-page web platform, SEO structure, and production deployment.",
    constraints: [
      "Must present diverse export categories clearly for international B2B buyers.",
      "Fast load times and clean mobile responsiveness across regions."
    ],
    approach:
      "Crafted a structured, responsive corporate showcase with clean category navigation, technical SEO metadata, and direct inquiry channels.",
    technicalHighlights: [
      "Responsive multi-section B2B import-export catalog and company showcase.",
      "Custom domain, SSL, and search-engine-friendly metadata.",
      "Direct buyer inquiry routing and mobile-first navigation."
    ],
    engineeringDecisions: [
      "Prioritized fast static delivery and clear B2B inquiry paths over heavy CMS overhead."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "SEO", "Custom Domain"],
    outcomes: ["Live production corporate site at ashainfinityglobal.com."],
    visibility: "public",
    ownershipLabel: "Freelance Client · Live",
    links: {
      demo: "https://www.ashainfinityglobal.com/",
      repository: "https://github.com/nikhilchandurkar/import-export-aditya"
    },
    image: "/projects/asha-infinity.png",
    imageAlt: "Asha Infinity Global import-export corporate website",
    featured: true
  },
  {
    id: "realtime-chat-app",
    title: "ChitChat — Real-Time Messaging",
    tagline:
      "Django ASGI + Channels WebSocket messaging with MySQL outbox, Redis Streams, Celery workers, and AWS deployment.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "Real-time messaging platform powered by Daphne ASGI, Django Channels WebSockets, MySQL 8 transactional outbox, Redis 7 Streams fan-out, and Celery workers on AWS.",
    context:
      "Built to keep REST auth, full-duplex WebSocket rooms, and asynchronous delivery inside one inspectable Python & Django architecture.",
    role: "Creator & Backend Engineer — designed the Django Channels WebSocket server, JWT auth, MySQL schema, outbox model, Redis Streams fan-out, Docker/Nginx setup, and AWS deployment.",
    constraints: [
      "WebSocket handshakes and rooms require strict JWT and room membership authorization.",
      "Retrying a dropped message acknowledgement must not create duplicate persisted rows."
    ],
    approach:
      "Paired Django + DRF with Daphne ASGI and Django Channels at /ws/chat/, MySQL 8 persistence with client_msg_id deduplication, outbox events, and Redis Streams + Celery workers.",
    technicalHighlights: [
      "Daphne ASGI + Django Channels WebSocket consumers with room membership checks.",
      "MySQL 8 persistence with client_msg_id lookup and transactional outbox records.",
      "Redis 7 Streams fan-out, Celery workers, and automated GitHub Actions CI + VAPT."
    ],
    engineeringDecisions: [
      "Consolidated REST, WebSockets, and async workers onto Django ASGI for consistent authorization and persistence."
    ],
    stack: ["Python 3", "Django", "Django Channels", "MySQL 8", "Redis", "Celery", "Docker"],
    outcomes: ["Open-source repository on GitHub (formerly deployed on AWS)."],
    visibility: "public",
    ownershipLabel: "Backend System · Open Source",
    links: {
      repository: "https://github.com/nikhilchandurkar/chat-app"
    },
    image: "/projects/chitchat.webp",
    imageAlt: "ChitChat web application sign-in interface",
    featured: true
  },
  {
    id: "graceville-freelance",
    title: "Grace Ville",
    tagline:
      "Luxury hillside villa & staycation booking website (Saswad, Pune) with package tabs, visit scheduling, and WhatsApp booking.",
    category: ["Freelance & Web", "Python / Django"],
    summary:
      "Hospitality & staycation booking website for Grace Ville featuring full-bleed villa galleries, Overnight/Day Outing package tabs, visit scheduling modal, Google Maps, and WhatsApp booking.",
    context:
      "Delivered for a hillside sanctuary near Pune needing direct staycation inquiries, visit scheduling, and package discovery.",
    role: "Freelance Developer — designed and built the responsive hospitality UI, package tabs, booking/visit modal, SMTP alerts, and Vercel deployment.",
    constraints: [
      "Showcase villa amenities, packages, and location clearly on mobile and desktop.",
      "Convert visitors directly into scheduled visits and WhatsApp bookings."
    ],
    approach:
      "Built a multi-section hospitality platform with tabbed staycation packages, interactive visit modal, Google Maps embed, and 1-tap WhatsApp booking.",
    technicalHighlights: [
      "Interactive package switcher (Overnight Stay, Day Outing & Events, Amenities).",
      "Visit scheduling & booking inquiry form with SMTP notifications and WhatsApp CTA.",
      "Embedded Google Maps location and Vercel production deployment."
    ],
    engineeringDecisions: [
      "Paired direct WhatsApp + SMTP visit scheduling with clear package specs to maximize booking conversions."
    ],
    stack: ["Django", "HTML5", "CSS3", "JavaScript", "SMTP", "Vercel"],
    outcomes: ["Live production hospitality website on Vercel."],
    visibility: "public",
    ownershipLabel: "Freelance Client · Live",
    links: {
      demo: "https://graceville-zeta.vercel.app",
      repository: "https://github.com/nikhilchandurkar/graceville"
    },
    image: "/projects/graceville.png",
    imageAlt: "Grace Ville luxury hillside villa booking website",
    featured: true
  },
  {
    id: "vandil-cloths-freelance",
    title: "VANDIL CLOTHS",
    tagline:
      "Apparel brand storefront with responsive catalog browsing, WhatsApp ordering flow, and Vercel hosting.",
    category: ["Freelance & Web"],
    summary:
      "Responsive apparel showcase enabling shoppers to browse collections cleanly and place inquiries directly via WhatsApp and email.",
    context:
      "Created for an independent apparel brand needing a modern online catalog with instant customer-to-seller messaging.",
    role: "Freelance Developer — designed storefront layout, inquiry routing, and production deployment.",
    constraints: [
      "Clean visual presentation for apparel items across desktop and mobile viewports.",
      "Instant inquiry handoff without forcing account creation."
    ],
    approach:
      "Crafted a fast, responsive catalog interface paired with direct WhatsApp order routing and SMTP email alerts.",
    technicalHighlights: [
      "Responsive product grid and mobile-friendly navigation.",
      "One-click WhatsApp order & inquiry routing.",
      "Deployed with automated previews on Vercel."
    ],
    engineeringDecisions: [
      "Eliminated login friction so shoppers can inquire about sizing and orders immediately."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Django", "SMTP", "Vercel"],
    outcomes: ["Live production client storefront on Vercel."],
    visibility: "public",
    ownershipLabel: "Freelance Client · Live",
    links: {
      demo: "https://tushar-t-shirts.vercel.app",
      repository: "https://github.com/nikhilchandurkar/tushar-t-shirts"
    },
    image: "/projects/vandil-cloths.png",
    imageAlt: "VANDIL CLOTHS apparel storefront website",
    featured: true
  },
  {
    id: "oroshine-healthcare",
    title: "Oroshine — Dental Clinic Website",
    tagline:
      "Responsive dental clinic website deployed on Cloudflare Pages with treatments showcase and appointment inquiry flow.",
    category: ["Freelance & Web"],
    summary:
      "Static dental clinic website for Oroshine Dental Care featuring treatment overviews, clinic details, and patient appointment inquiry routing on Cloudflare Pages.",
    context:
      "Built as a fast, responsive static clinic website for Oroshine Dental Care.",
    role: "Freelance Web Developer — designed and deployed the responsive clinic website on Cloudflare Pages.",
    constraints: [
      "Fast static load times on mobile and desktop without backend server overhead."
    ],
    approach:
      "Built a clean, responsive static clinic website deployed directly to Cloudflare Pages.",
    technicalHighlights: [
      "Responsive dental treatments and clinic information layout.",
      "Fast global edge delivery on Cloudflare Pages."
    ],
    engineeringDecisions: [
      "Shipped as a static site on Cloudflare Pages for zero hosting cost and instant load speed."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Cloudflare Pages"],
    outcomes: ["Live clinic website at oroshine-dental.pages.dev."],
    visibility: "public",
    ownershipLabel: "Freelance Client · Live",
    links: {
      demo: "https://oroshine-dental.pages.dev/",
      repository: "https://github.com/nikhilchandurkar/oroshine"
    },
    image: "/projects/oroshine.png",
    imageAlt: "Oroshine dental clinic website",
    featured: true
  },
  {
    id: "plant-disease-classifier",
    title: "Plant Disease Classifier API",
    tagline:
      "PyTorch ResNet50 CNN trained on 38 leaf disease classes and served via a containerized Docker REST API.",
    category: ["AI / OCR", "Backend & APIs"],
    summary:
      "Computer vision inference service wrapping a trained 38-class PyTorch ResNet50 model inside a portable Dockerized REST API.",
    context:
      "Built to move deep-learning leaf diagnostics out of notebooks into a production-ready HTTP endpoint.",
    role: "Solo ML & Backend Engineer — trained ResNet50 model, built image preprocessing pipeline, and containerized the REST API.",
    constraints: [
      "Avoid per-request model weight loading latency.",
      "Consistent tensor preprocessing for arbitrary uploaded leaf images."
    ],
    approach:
      "Preloaded trained ResNet50 weights into memory at service startup and exposed a multipart image upload endpoint inside Docker.",
    technicalHighlights: [
      "38-class ResNet50 CNN trained in PyTorch with standardized tensor transforms.",
      "In-memory model preloading for low-latency HTTP inference.",
      "Portable Docker container ready for cloud or edge deployment."
    ],
    engineeringDecisions: [
      "Kept the inference service stateless so it scales horizontally behind any API gateway."
    ],
    stack: ["Python 3", "PyTorch", "ResNet50", "REST API", "Docker"],
    outcomes: ["Open-source ML inference service on GitHub."],
    visibility: "public",
    ownershipLabel: "AI / ML Service · Open Source",
    links: {
      repository: "https://github.com/nikhilchandurkar/plant_disease_detector"
    },
    featured: false
  }
];

import type { ProjectItem } from "./types";

/**
 * Verified independently authored personal projects.
 * Client work, forks, and unverified entries are intentionally excluded.
 */
export const projects: ProjectItem[] = [
  {
    id: "realtime-chat-app",
    title: "ChitChat — Real-Time Messaging",
    tagline:
      "Django ASGI + Channels WebSocket messaging with MySQL persistence, transactional outbox, Redis Streams, and Celery workers.",
    category: ["Python / Django", "Backend & APIs"],
    summary:
      "Open-source real-time messaging platform built with Daphne ASGI, Django Channels WebSockets, MySQL persistence, transactional outbox events, Redis Streams fan-out, and Celery workers.",
    context:
      "Built to keep REST, WebSocket connections, and asynchronous delivery inside one inspectable Python and Django codebase.",
    role: "Creator & Backend Engineer — designed the Django Channels WebSocket server, JWT auth, MySQL schema, outbox model, Redis Streams fan-out, and Celery workers.",
    constraints: [
      "WebSocket handshakes and rooms require strict JWT and conversation membership authorization.",
      "Retrying a dropped message acknowledgement must not create duplicate persisted rows in sequential flows."
    ],
    approach:
      "Paired Django + DRF with Daphne ASGI and Django Channels at /ws/chat/, MySQL 8 persistence with client_msg_id checks, outbox events, and Redis Streams + Celery workers.",
    technicalHighlights: [
      "Daphne ASGI + Django Channels WebSocket consumers with room membership checks.",
      "MySQL persistence with client_msg_id lookup and outbox event records.",
      "Redis Streams fan-out and Celery asynchronous worker processing."
    ],
    engineeringDecisions: [
      "Consolidated REST, WebSockets, and async workers onto Django ASGI for consistent authorization and persistence."
    ],
    stack: [
      "Python 3",
      "Django",
      "Django Channels",
      "MySQL 8",
      "Redis",
      "Celery"
    ],
    outcomes: [
      "Publicly inspectable repository on GitHub."
    ],
    visibility: "public",
    ownershipLabel: "Personal Project · Public Repository",
    links: {
      repository: "https://github.com/nikhilchandurkar/chat-app"
    },
    image: "/projects/chitchat.webp",
    imageAlt: "ChitChat web application sign-in interface",
    featured: true
  }
];

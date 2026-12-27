import type { BlogArticle } from "./types";

export const MEDIUM_PROFILE_URL = "https://medium.com/@nikhilchandurkar24";
export const MEDIUM_RSS_FEED = "https://medium.com/feed/@nikhilchandurkar24";

/**
 * Verified Medium technical deep-dives authored by Nikhil Chandurkar.
 * Reading times, word counts, dates, tags, and cover URLs extracted directly
 * from @nikhilchandurkar24's published RSS & Medium article metadata.
 * Note: Medium restricts private raw view/read counts to logged-in authors.
 */
export const mediumArticles: BlogArticle[] = [
  {
    id: "database-architecture-btree-acid",
    title: "Database Architecture: SQL vs. NoSQL, ACID Guarantees, and B-Tree Index Internals",
    url: "https://medium.com/@nikhilchandurkar24/database-architecture-sql-vs-nosql-acid-guarantees-and-b-tree-index-internals-537640244a72",
    publishedAt: "Oct 11, 2026",
    readMins: 13,
    words: 3456,
    claps: 0,
    tags: ["Databases", "Software Architecture"],
    coverImage: "https://cdn-images-1.medium.com/max/1024/1*qanTXDUUYQgmfL4MUtzpxA.png",
    excerpt:
      "First-principles deep dive into state persistence, ACID transaction isolation, storage tradeoffs, and how B-Tree indexes scale reads under load.",
    featured: true
  },
  {
    id: "rest-cursor-pagination",
    title: "REST Architectural Constraints, Resource Modeling, and High-Performance Cursor Pagination",
    url: "https://medium.com/@nikhilchandurkar24/rest-architectural-constraints-resource-modeling-and-high-performance-cursor-pagination-ca15d779c49f",
    publishedAt: "Oct 8, 2026",
    readMins: 12,
    words: 3055,
    claps: 0,
    tags: ["REST APIs", "Backend Engineering"],
    coverImage: null,
    excerpt:
      "Why offset pagination breaks on shifting datasets and how deterministic cursor pagination preserves predictable API tail latency.",
    featured: true
  },
  {
    id: "backend-architecture-http-semantics",
    title: "Foundations of Backend Architecture: Client-Server Model, HTTP Semantics & Statelessness",
    url: "https://medium.com/@nikhilchandurkar24/foundations-of-backend-architecture-the-client-server-model-http-protocol-semantics-and-api-8ad0e9249af9",
    publishedAt: "Oct 6, 2026",
    readMins: 19,
    words: 5085,
    claps: 1,
    tags: ["System Design", "Distributed Systems"],
    coverImage: null,
    excerpt:
      "Comprehensive 5,000-word systems guide covering HTTP protocol lifecycle, idempotency, stateless horizontal scaling, and API boundaries.",
    featured: true
  },
  {
    id: "django-redis-caching-strategies",
    title: "Supercharging Django with Redis: Caching Strategies for Speed and Scale",
    url: "https://medium.com/@nikhilchandurkar24/supercharging-django-with-redis-caching-strategies-for-speed-and-scale-1a3d44cfa240",
    publishedAt: "Jan 23, 2026",
    readMins: 26,
    words: 6922,
    claps: 0,
    tags: ["Django", "Redis"],
    coverImage: null,
    excerpt:
      "Practical patterns for cache-aside, write-through invalidation, hot-key shielding, and Redis-backed throttling inside Django backends.",
    featured: true
  },
  {
    id: "api-architecture-handbook",
    title: "The API Architecture Handbook: What I Wish I Knew Before My First Backend Interview",
    url: "https://medium.com/@nikhilchandurkar24/the-api-architecture-handbook-what-i-wish-i-knew-before-my-first-backend-interview-b022413ddee8",
    publishedAt: "Aug 14, 2026",
    readMins: 8,
    words: 2103,
    claps: 0,
    tags: ["Python", "REST API"],
    coverImage: "https://cdn-images-1.medium.com/max/1024/1*eKYsvfajI-WF9AfNWu8mSA.jpeg",
    excerpt:
      "Structured API contracts, error envelopes, versioning contracts, and real-world engineering design decisions explained concisely.",
    featured: true
  },
  {
    id: "mastering-cicd-github-actions",
    title: "Mastering CI/CD: A Complete Guide with GitHub Actions",
    url: "https://medium.com/@nikhilchandurkar24/mastering-ci-cd-a-complete-guide-with-github-actions-2afa3a81bcca",
    publishedAt: "Aug 14, 2026",
    readMins: 10,
    words: 2707,
    claps: 0,
    tags: ["DevOps", "CI/CD"],
    coverImage: null,
    excerpt:
      "Designing reproducible build matrices, automated test gates, caching runners, and safe zero-friction deployment workflows.",
    featured: true
  },
  {
    id: "cicd-beginners-docker-actions",
    title: "CI/CD for Beginners: A Complete Guide with GitHub Actions and Docker",
    url: "https://medium.com/@nikhilchandurkar24/ci-cd-for-beginners-a-complete-guide-with-github-actions-and-docker-fce5ec67116a",
    publishedAt: "Jul 30, 2025",
    readMins: 6,
    words: 1532,
    claps: 0,
    tags: ["Docker", "GitHub Actions"],
    coverImage: null,
    excerpt:
      "Step-by-step introduction pairing containerized builds with automated GitHub Actions shipping checks.",
    featured: false
  },
  {
    id: "pandas-mastering-data-analysis",
    title: "The Complete Guide to Pandas: Mastering Data Analysis in Python",
    url: "https://medium.com/@nikhilchandurkar24/the-complete-guide-to-pandas-mastering-data-analysis-in-python-d2cf2d528cc7",
    publishedAt: "Jul 28, 2025",
    readMins: 15,
    words: 4025,
    claps: 0,
    tags: ["Python", "Data Engineering"],
    coverImage: null,
    excerpt:
      "Deep walkthrough of vectorized DataFrames, grouping aggregations, cleaning workflows, and memory-aware transformations.",
    featured: false
  },
  {
    id: "matplotlib-data-visualization",
    title: "Unveiling Insights: A Journey into Data Visualization with Matplotlib",
    url: "https://medium.com/@nikhilchandurkar24/unveiling-insights-a-journey-into-data-visualization-with-matplotlib-c93850cec19b",
    publishedAt: "Jul 28, 2025",
    readMins: 5,
    words: 1106,
    claps: 0,
    tags: ["Python", "Visualization"],
    coverImage: "https://cdn-images-1.medium.com/max/866/1*hl8Sl5HV0a03-qkCePHDWw.png",
    excerpt:
      "Turning structured numeric datasets into clean, legible visual narratives using Matplotlib figure layouts.",
    featured: false
  },
  {
    id: "mnist-digit-classification-comparison",
    title: "Complete Guide to MNIST Digit Classification: Comparing Multiple ML Algorithms",
    url: "https://medium.com/@nikhilchandurkar24/complete-guide-to-mnist-digit-classification-comparing-multiple-machine-learning-algorithms-dc6d7f2193d8",
    publishedAt: "Jul 22, 2025",
    readMins: 13,
    words: 3491,
    claps: 0,
    tags: ["Machine Learning", "Python"],
    coverImage: null,
    excerpt:
      "Benchmarking classical classifiers against neural approaches across 70,000 handwritten MNIST samples.",
    featured: false
  }
];

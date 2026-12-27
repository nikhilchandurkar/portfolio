export type VisibilityType = "public" | "sanitized" | "private";

export type ProjectCategory =
  | "Python / Django"
  | "Backend & APIs"
  | "AI / OCR"
  | "Freelance & Web";

export interface ProfileLink {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "leetcode" | "kaggle" | "resume" | "other";
}

export interface ProfileContent {
  displayName: string;
  shortName: string;
  avatarUrl: string;
  role: string;
  headline: string;
  subheadline: string;
  githubBio: string;
  summary: string[];
  location: string;
  email: string;
  phone: string | null;
  availability: {
    /** Owner-controlled: set true only when actively open to full-time backend roles */
    openToWork: boolean;
    /** Owner-controlled: set true only when accepting freelance / contract projects */
    openToFreelance: boolean;
    badgeText: string;
    engagementTypes: string[];
  };
  highlights: {
    value: string;
    label: string;
    context: string;
  }[];
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
    kaggle: string;
    resume: string;
    other: ProfileLink[];
  };
  /** Optional external form endpoint (e.g. Formspree). Keep null to use direct email/mailto composer without fake submissions. */
  contactFormEndpoint: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  level: "production" | "familiarity";
  levelLabel: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "full-time" | "education";
  confidentialityNote?: string;
  summary: string;
  workstreams: {
    title: string;
    stack: string[];
    bullets: string[];
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory[];
  summary: string;
  context: string;
  role: string;
  constraints: string[];
  approach: string;
  technicalHighlights: string[];
  engineeringDecisions: string[];
  stack: string[];
  outcomes: string[];
  visibility: VisibilityType;
  confidentialityNote?: string;
  ownershipLabel: string;
  links: {
    repository?: string;
    demo?: string;
    documentation?: string;
  };
  image?: string;
  imageAlt?: string;
  architectureFlow?: { label: string; detail: string }[];
  featured: boolean;
}

export interface CoreSkillItem {
  id: string;
  name: string;
  iconKey:
    | "python"
    | "django"
    | "drf"
    | "fastapi"
    | "postgresql"
    | "mysql"
    | "redis"
    | "celery"
    | "websockets"
    | "docker"
    | "paddleocr"
    | "pytorch"
    | "linux"
    | "github-actions"
    | "react"
    | "mongodb";
  category: "Backend & APIs" | "Data & Queues" | "AI & Document" | "Infra & Web";
  proficiency: number;
  usage: string;
  proof: string;
  projectId: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  readMins: number;
  words: number;
  claps: number;
  tags: string[];
  coverImage: string | null;
  excerpt: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  problemSolved: string;
  deliverables: string[];
  evidenceLabel: string;
  evidenceProjectId: string;
  stack: string[];
}

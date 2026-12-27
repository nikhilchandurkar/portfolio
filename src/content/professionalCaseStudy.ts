/**
 * Anonymized professional case study content (Part A) and feature flag.
 * Set NEXT_PUBLIC_ENABLE_PROFESSIONAL_CASE_STUDY=false at build time to exclude
 * the entire professional section and /work/api-platform route from static output.
 */
export const ENABLE_PROFESSIONAL_CASE_STUDY =
  process.env.NEXT_PUBLIC_ENABLE_PROFESSIONAL_CASE_STUDY !== "false";

export const professionalCaseStudy = {
  slug: "api-platform",
  href: "/work/api-platform",
  title: "Internal API platform and cost tracker",
  teamCredit: "Full-stack contributor · Two backend developers",
  visibilityLabel: "Private source",
  shortDescription:
    "I built the cost tracker for an internal API platform that I co-developed with another backend engineer. Team leads use the portal to read API documentation and investigate their own requests. Administrators can trace usage across projects, check provider health and compare what providers charge with what clients are billed.",
  ctaLabel: "Explore the cost tracker",
  stack: ["Python", "Django", "PostgreSQL", "Redis", "PaddleOCR"],
  whyWeBuiltIt: [
    "A team lead investigating a failed request needs to know what the API expects, what happened and whether the failure is recurring. An administrator investigating a rise in spend needs to know which service, project or provider drove the change. Both questions start with the same request, but the people asking them need different information.",
    "We brought documentation, a testing playground, activity logs, service monitoring and pricing into one application. I worked across the frontend and backend, with direct responsibility for the cost tracker."
  ],
  rolesTable: [
    {
      user: "Team lead",
      question: "Why did my integration fail?",
      provides:
        "Documentation, their own request logs, usage and error breakdowns within their access scope"
    },
    {
      user: "Authorized tester",
      question: "Is this request valid before I use a provider?",
      provides:
        "A sample-response mode, example requests and a playground with separate test and live environments"
    },
    {
      user: "Administrator",
      question: "Which services need attention and where is spend coming from?",
      provides:
        "Cross-project activity, provider health, pricing, cost reporting and access management"
    }
  ],
  rolesNote:
    "The tester row describes a capability available by permission. It does not imply a separate account type or that every team lead can execute requests.",
  engineeringDecision: [
    "What counts as a charge? One incoming request can be answered with a sample, served from an eligible cache or sent to a provider. A retry can create another provider attempt. Counting every request as a purchase would give the wrong answer. A successful HTTP response alone also cannot determine whether a result is chargeable.",
    "I built reporting that separates incoming traffic, provider activity, billable results, provider cost and client charges. An administrator can start with a time range, narrow the view by project, service, environment or provider, then inspect the breakdown and export it for review.",
    "That lets the administrator investigate whether spend changed because traffic grew, more requests reached a provider or the mix of services changed. A team lead can investigate request failures without seeing commercial rates."
  ],
  documentProcessing:
    "Some APIs use a GPU-backed PaddleOCR service to extract information from bank statements and balance sheets. For these endpoints, a slow response can involve work waiting in a queue or a model processing a document. The platform brings worker, queue and model health into the same operational view as API activity. This gives an administrator a starting point for distinguishing a processing backlog from a provider issue.",
  threePaths: [
    {
      title: "Documentation and diagnosis",
      body: "A team lead finds the request format, checks an example and compares it with a request in their own history. The useful distinction is whether the next step is to correct the input or investigate a service failure."
    },
    {
      title: "Testing and execution",
      body: "An authorized user can validate a sample request without contacting a provider. Live requests follow the selected service and environment. The portal distinguishes test activity from paid usage."
    },
    {
      title: "Cost investigation",
      body: "The administrator compares usage and charges in the same period, isolates the project or service driving a change and reviews billable outcomes alongside provider attempts."
    }
  ]
};

export interface CostEventRow {
  id: string;
  event: string;
  project: "Pine" | "Lake";
  incomingRequests: number;
  providerAttempts: number;
  paidProviderResults: number;
  clientBillableResults: number;
  baseCost: number;
  timedOutAttempts: number;
  charges: number;
  outcomeSummary: string;
  docNote: string;
}

export const COST_SIMULATION_ROWS: CostEventRow[] = [
  {
    id: "sample",
    event: "Sample response",
    project: "Pine",
    incomingRequests: 1,
    providerAttempts: 0,
    paidProviderResults: 0,
    clientBillableResults: 0,
    baseCost: 0,
    timedOutAttempts: 0,
    charges: 0,
    outcomeSummary: "200 OK · Synthetic sample returned without provider call.",
    docNote: "Use test mode to verify payload fields before live execution."
  },
  {
    id: "cache",
    event: "Cache hit",
    project: "Pine",
    incomingRequests: 1,
    providerAttempts: 0,
    paidProviderResults: 0,
    clientBillableResults: 0,
    baseCost: 0,
    timedOutAttempts: 0,
    charges: 0,
    outcomeSummary: "200 OK · Eligible cached lookup returned.",
    docNote: "Repeated valid lookups reuse recent eligible records."
  },
  {
    id: "direct",
    event: "Direct success",
    project: "Pine",
    incomingRequests: 1,
    providerAttempts: 1,
    paidProviderResults: 1,
    clientBillableResults: 1,
    baseCost: 2,
    timedOutAttempts: 0,
    charges: 5,
    outcomeSummary: "200 OK · Single provider attempt succeeded.",
    docNote: "Standard parcel lookup schema returned in canonical JSON."
  },
  {
    id: "retry",
    event: "Timeout, then success",
    project: "Lake",
    incomingRequests: 1,
    providerAttempts: 2,
    paidProviderResults: 1,
    clientBillableResults: 1,
    baseCost: 2,
    timedOutAttempts: 1,
    charges: 5,
    outcomeSummary: "200 OK · Attempt 1 timed out; Attempt 2 succeeded.",
    docNote: "Idempotent lookup retried safely after upstream timeout."
  },
  {
    id: "rejected",
    event: "Rejected input",
    project: "Lake",
    incomingRequests: 1,
    providerAttempts: 0,
    paidProviderResults: 0,
    clientBillableResults: 0,
    baseCost: 0,
    timedOutAttempts: 0,
    charges: 0,
    outcomeSummary: "400 Bad Request · Validation stopped before routing.",
    docNote: "Check required parcel identifier format in documentation."
  }
];

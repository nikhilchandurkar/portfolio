"use client";

import React, { useEffect, useState } from "react";
import {
  Copy,
  Check,
  Mail,
  Code2,
  Database,
  Download,
  ExternalLink
} from "lucide-react";
import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { RevealText } from "./RevealText";

const INQUIRY_GOALS = [
  "Full-time Python Backend Role",
  "Django / DRF API Development",
  "Third-Party API Integration & Caching",
  "OCR & Async Document Pipeline",
  "Client Website / Deployment",
  "Other Collaboration"
];

const TIMELINES = [
  "Immediate / Exploring",
  "Within 2–4 weeks",
  "1–2 months",
  "Flexible"
];

const BUDGET_RANGES = [
  "Not sure yet",
  "Full-time compensation",
  "Under ₹25k / $300",
  "₹25k–₹75k / $300–$900",
  "₹75k+ / $900+"
];

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [goal, setGoal] = useState(INQUIRY_GOALS[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const contactEndpoint =
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || profile.contactFormEndpoint;

  useEffect(() => {
    const onSelectGoal = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail && INQUIRY_GOALS.includes(custom.detail)) {
        setGoal(custom.detail);
      }
    };
    window.addEventListener("select-inquiry-goal", onSelectGoal);
    return () => window.removeEventListener("select-inquiry-goal", onSelectGoal);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setStatusNote(`Copy manually: ${profile.email}`);
    }
  };

  const formattedBody = () => {
    const lines = [
      `Hi ${profile.shortName},`,
      "",
      `Inquiry Type: ${goal}`,
      `Timeline: ${timeline}`,
      `Budget / Scope: ${budget}`,
      name.trim() ? `From: ${name.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      "",
      message.trim() || "I would like to discuss a role or backend project."
    ].filter((l): l is string => l !== null);
    return lines.join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!message.trim()) {
      setStatus("error");
      setStatusNote("Please add a brief note about your role or project.");
      return;
    }

    if (contactEndpoint) {
      setStatus("submitting");
      setStatusNote(null);
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email: senderEmail,
            goal,
            timeline,
            budget,
            message
          })
        });
        if (!res.ok) throw new Error("Failed");
        setStatus("sent");
        setStatusNote("Inquiry submitted successfully.");
      } catch {
        setStatus("error");
        setStatusNote(
          `Could not reach form service. Please email ${profile.email} directly.`
        );
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${goal}`);
    const body = encodeURIComponent(formattedBody());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setStatusNote(
      "Opened your email client with a pre-filled draft. You can also copy the brief below."
    );
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setStatusNote(`Email directly at ${profile.email}`);
    }
  };

  return (
    <section
      id="contact"
      className="section-pad"
      aria-labelledby="contact-heading"
    >
      <div className="container-shell">
        <div className="contact-grid" style={{ position: "relative", zIndex: 1, gap: "clamp(2rem, 4.5vw, 4rem)" }}>
          {/* Open editorial contact details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
            <div>
              <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
                07 / CONTACT
              </div>
              <RevealText
                id="contact-heading"
                as="h2"
                text="Let's build systems that hold up."
                className="section-heading"
              />
              <p className="section-lead">
                Reach out for Python &amp; Django engineering roles, financial analytics APIs, OCR workflows, or full-stack builds.
              </p>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.6rem",
                  alignItems: "center"
                }}
              >
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-primary"
                  style={{ wordBreak: "break-word", fontSize: "0.92rem" }}
                >
                  <Mail size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-secondary"
                  aria-label="Copy email address to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div
                aria-live="polite"
                style={{
                  minHeight: "1.2rem",
                  marginTop: "0.4rem",
                  fontSize: "0.82rem",
                  color: "var(--accent)"
                }}
              >
                {copiedEmail ? "Email copied to clipboard." : ""}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <GitHubIcon size={14} />
                GitHub
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <LinkedInIcon size={14} />
                LinkedIn
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <Code2 size={14} aria-hidden="true" />
                LeetCode
              </a>
              <a
                href={profile.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <Database size={14} aria-hidden="true" />
                Kaggle
              </a>
              <a
                href={profile.links.resume}
                download="Nikhil_Chandurkar_Resume.pdf"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <Download size={14} aria-hidden="true" />
                Resume PDF
              </a>
            </div>

            <div
              style={{
                paddingTop: "1rem",
                borderTop: "1px solid var(--border)"
              }}
            >
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--text-secondary)",
                  marginBottom: "0.5rem"
                }}
              >
                Preferred Engagements
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {profile.availability.engagementTypes.map((type) => (
                  <span key={type} className="gel-chip">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Frosted liquid-glass inquiry composer */}
          <form
            onSubmit={handleSubmit}
            className="gel-surface"
            style={{
              padding: "clamp(1.35rem, 2.8vw, 1.95rem)",
              borderRadius: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "0.95rem"
            }}
            noValidate
          >
            <div>
              <h3 style={{ fontSize: "1.16rem", fontWeight: 700 }}>
                Project &amp; Interview Inquiry Composer
              </h3>
              <p
                style={{
                  margin: "0.25rem 0 0",
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)"
                }}
              >
                {profile.contactFormEndpoint
                  ? "Submits directly with spam protection."
                  : "Prepares a structured email draft in your mail app or copies it to clipboard—no data is stored on this static site."}
              </p>
            </div>

            <div style={{ display: "none" }} aria-hidden="true">
              <label htmlFor="contact-website">Leave empty</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="two-col-grid" style={{ gap: "0.75rem" }}>
              <div>
                <label
                  htmlFor="inquiry-name"
                  style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
                >
                  Your name (optional)
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Hiring Team"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-email"
                  style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
                >
                  Your email (optional)
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  className="field-input"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-goal"
                style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
              >
                What are we discussing?
              </label>
              <select
                id="inquiry-goal"
                className="field-select"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                {INQUIRY_GOALS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="two-col-grid" style={{ gap: "0.75rem" }}>
              <div>
                <label
                  htmlFor="inquiry-timeline"
                  style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
                >
                  Rough timeline
                </label>
                <select
                  id="inquiry-timeline"
                  className="field-select"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                >
                  {TIMELINES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="inquiry-budget"
                  style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
                >
                  Budget (optional)
                </label>
                <select
                  id="inquiry-budget"
                  className="field-select"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {BUDGET_RANGES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}
              >
                Project context or role details
              </label>
              <textarea
                id="inquiry-message"
                className="field-textarea"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief note about the backend system, API requirements, or engineering role..."
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <button
                type="submit"
                className="btn-jelly"
                disabled={status === "submitting"}
              >
                <Mail size={16} aria-hidden="true" />
                {contactEndpoint
                  ? status === "submitting"
                    ? "Sending..."
                    : "Send Inquiry"
                  : "Open in Email App"}
              </button>

              <button
                type="button"
                onClick={copyBrief}
                className="btn-secondary"
              >
                {copiedBrief ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    Brief Copied
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    Copy Formatted Brief
                  </>
                )}
              </button>
            </div>

            {statusNote && (
              <p
                role="status"
                style={{
                  margin: 0,
                  fontSize: "0.85rem",
                  color: status === "error" ? "var(--accent)" : "var(--text-secondary)"
                }}
              >
                {statusNote}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

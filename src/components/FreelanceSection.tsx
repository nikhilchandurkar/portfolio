"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { profile } from "@/content/profile";

type SubmitState = "idle" | "sending" | "sent" | "fallback";

export function FreelanceSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Business / Brand Website");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const subject = `Project Inquiry (${projectType}) — ${name || "New Client"}`;
  const body = [
    `Name: ${name || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
    `Project Type: ${projectType}`,
    "",
    message || "Hi Nikhil, I'd like to discuss a project."
  ].join("\n");

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setSubmitState("fallback");
      setStatusMessage("Please enter your email and project details.");
      return;
    }

    setSubmitState("sending");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message })
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (res.ok && data.ok) {
        setSubmitState("sent");
        setStatusMessage("Message sent! I'll reply to your email shortly.");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }
      throw new Error(data.error || "Email service unavailable");
    } catch {
      try {
        void navigator.clipboard?.writeText(`${subject}\n\n${body}`);
      } catch {
        // Ignore clipboard failures
      }
      setSubmitState("fallback");
      setStatusMessage(
        `Could not reach mail server directly. Your message is copied—click "Open in Gmail" or email ${profile.email}.`
      );
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.6rem 0.8rem",
    borderRadius: "8px",
    border: "1px solid var(--border-strong)",
    background: "var(--page-bg)",
    color: "var(--text-primary)",
    fontSize: "0.88rem",
    fontFamily: "inherit"
  };

  return (
    <section id="freelance" className="pane-section" aria-labelledby="freelance-heading">
      <div style={{ marginBottom: "1.25rem" }}>
        <div className="section-label">
          <Mail size={12} aria-hidden="true" />
          <span>Contact &amp; Freelance</span>
        </div>
        <h2 id="freelance-heading" style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.5rem)", marginBottom: "0.35rem" }}>
          Have a website or backend project in mind?
        </h2>
        <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
          Send a note directly or copy <span className="font-mono">{profile.email}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="surface-panel" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        <div className="showcase-split" style={{ gap: "0.9rem" }}>
          <div>
            <label htmlFor="contact-name" className="font-mono" style={{ display: "block", fontSize: "0.73rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aditya Sharma"
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="font-mono" style={{ display: "block", fontSize: "0.73rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-type" className="font-mono" style={{ display: "block", fontSize: "0.73rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
            What are we building?
          </label>
          <select
            id="contact-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            style={inputStyle}
          >
            <option value="Business / Brand Website">Business / Brand Website</option>
            <option value="Python / Django Backend API">Python / Django Backend API</option>
            <option value="Real-Time / Automation System">Real-Time / Automation System</option>
            <option value="Full-Time Engineering Role">Full-Time Engineering Role</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="font-mono" style={{ display: "block", fontSize: "0.73rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
            Project Details
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Timeline, goals, or links..."
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.2rem" }}>
          <button type="submit" disabled={submitState === "sending"} className="btn-primary">
            <Send size={14} aria-hidden="true" />
            <span>{submitState === "sending" ? "Sending..." : "Send Message"}</span>
          </button>
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-signal"
          >
            <span>Open in Gmail</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <button type="button" onClick={copyEmail} className="btn-secondary">
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? "Copied Email" : profile.email}</span>
          </button>
        </div>

        {statusMessage && (
          <div
            role="status"
            className="rule-callout"
            style={{
              fontSize: "0.83rem",
              color: submitState === "sent" ? "var(--emerald)" : "var(--text-primary)",
              marginTop: "0.25rem"
            }}
          >
            {statusMessage}
          </div>
        )}
      </form>
    </section>
  );
}

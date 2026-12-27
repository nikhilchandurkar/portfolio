"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/content/services";
import { profile } from "@/content/profile";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";
import { RevealText } from "./RevealText";

const SERVICE_TO_GOAL: Record<string, string> = {
  "python-django-apis": "Django / DRF API Development",
  "vendor-integrations": "Third-Party API Integration & Caching",
  "ocr-async-pipelines": "OCR & Async Document Pipeline",
  "realtime-docker-web": "Client Website / Deployment"
};

export function ServicesSection() {
  const handleDiscussService = (serviceId: string) => {
    const goal = SERVICE_TO_GOAL[serviceId] ?? "Other Collaboration";
    window.dispatchEvent(new CustomEvent("select-inquiry-goal", { detail: goal }));
    triggerThreeGelImpulse(1.4, -0.6);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="section-pad"
      aria-labelledby="services-heading"
    >
      <div className="container-shell">
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            marginBottom: "2.25rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
              06 / CAPABILITIES &amp; ENGAGEMENTS
            </div>
            <RevealText
              id="services-heading"
              as="h2"
              text="Where I add leverage right away."
              className="section-heading"
            />
          </div>

          {profile.availability.openToFreelance && (
            <Link href="#contact" className="btn-jelly">
              <span>Discuss a project</span>
              <span className="btn-icon-circle" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </Link>
          )}
        </div>

        <div className="two-col-grid" style={{ gap: "clamp(1.25rem, 2.8vw, 2rem)" }}>
          {services.map((service) => (
            <article
              key={service.id}
              className="interactive-row gel-surface"
              style={{
                padding: "clamp(1.25rem, 2.5vw, 1.8rem)",
                borderRadius: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem"
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.18rem", fontWeight: 700 }}>
                  {service.title}
                </h3>
                <p
                  style={{
                    margin: "0.42rem 0 0",
                    color: "var(--text-secondary)",
                    fontSize: "0.94rem"
                  }}
                >
                  {service.problemSolved}
                </p>
              </div>

              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                  fontSize: "0.89rem"
                }}
              >
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.45rem"
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      aria-hidden="true"
                      style={{
                        color: "var(--accent)",
                        marginTop: "0.2rem",
                        flexShrink: 0
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.35rem",
                  marginTop: "auto"
                }}
              >
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="gel-chip"
                    style={{ fontSize: "0.73rem", padding: "0.2rem 0.54rem" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.55rem",
                  fontSize: "0.84rem",
                  paddingTop: "0.35rem"
                }}
              >
                <Link
                  href={`/projects/${service.evidenceProjectId}`}
                  style={{
                    color: "var(--text-secondary)",
                    fontWeight: 600,
                    textDecoration: "underline",
                    textUnderlineOffset: "3px"
                  }}
                >
                  {service.evidenceLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => handleDiscussService(service.id)}
                  style={{
                    background: "transparent",
                    border: 0,
                    padding: 0,
                    color: "var(--accent)",
                    fontWeight: 700,
                    cursor: "pointer",
                    fontSize: "0.85rem"
                  }}
                >
                  Request this →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import {
  ENABLE_PROFESSIONAL_CASE_STUDY,
  professionalCaseStudy
} from "@/content/professionalCaseStudy";
import { CostTrackerDemo } from "./CostTrackerDemo";

export function ProfessionalWorkSection() {
  if (!ENABLE_PROFESSIONAL_CASE_STUDY) return null;

  return (
    <section
      id="professional-work"
      className="section-pad"
      aria-labelledby="professional-work-heading"
    >
      <div className="container-shell" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.25rem"
          }}
        >
          <div style={{ maxWidth: "66ch", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
              <span className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Professional work
              </span>
              <span className="gel-chip font-mono" style={{ fontSize: "0.71rem" }}>
                <Lock size={11} aria-hidden="true" />
                {professionalCaseStudy.visibilityLabel}
              </span>
              <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                {professionalCaseStudy.teamCredit}
              </span>
            </div>

            <h2
              id="professional-work-heading"
              style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)" }}
            >
              {professionalCaseStudy.title}
            </h2>

            <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
              {professionalCaseStudy.shortDescription}
            </p>
          </div>

          <Link href={professionalCaseStudy.href} prefetch={false} className="btn-primary">
            <span>{professionalCaseStudy.ctaLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <CostTrackerDemo />
      </div>
    </section>
  );
}

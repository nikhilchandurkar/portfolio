"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Lock, Globe } from "lucide-react";
import type { ProjectItem } from "@/content/types";
import { useAtmosphere } from "./AtmosphereProvider";
import { GitHubIcon } from "./BrandIcons";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";

export function ProjectCard({
  project,
  reverse = false
}: {
  project: ProjectItem;
  reverse?: boolean;
}) {
  const { atmosphere } = useAtmosphere();
  const [tilt, setTilt] = useState<{ rx: number; ry: number; gx: number; gy: number } | null>(null);

  const allowTilt = atmosphere.qualityPreference !== "low";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowTilt || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;
    setTilt({
      rx: Number((-ny * 6.5).toFixed(2)),
      ry: Number((nx * 6.5).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100)
    });
  };

  const handlePointerLeave = () => {
    if (tilt) setTilt(null);
  };

  return (
    <article
      className={`project-feature-row ${reverse ? "is-reversed" : ""}`}
      style={{
        paddingBlock: "clamp(1.75rem, 3.5vw, 2.75rem)",
        borderBottom: "1px solid var(--border)"
      }}
    >
      {/* Interactive 3D-tilting visual media frame with specular glare */}
      <div
        className="project-feature-media"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          position: "relative",
          borderRadius: "14px",
          transformStyle: "preserve-3d",
          transform: tilt
            ? `perspective(1050px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : undefined,
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
        }}
      >
        <ProjectPreviewFrame project={project} />
        {tilt && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "14px",
              pointerEvents: "none",
              background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.16), transparent 65%)`
            }}
          />
        )}
      </div>

      {/* Open editorial details column (no boxy card wrapper) */}
      <div
        className="project-feature-body"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          minWidth: 0
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "0.74rem",
            fontWeight: 600,
            color: project.visibility === "sanitized" ? "var(--text-secondary)" : "var(--accent)"
          }}
        >
          {project.visibility === "sanitized" ? (
            <Lock size={12} aria-hidden="true" />
          ) : (
            <Globe size={12} aria-hidden="true" />
          )}
          <span>{project.ownershipLabel}</span>
        </div>

        <div>
          <h3 style={{ fontSize: "clamp(1.25rem, 2.1vw, 1.5rem)", fontWeight: 700, marginBottom: "0.28rem" }}>
            <Link
              href={`/projects/${project.id}`}
              style={{
                color: "var(--text-primary)",
                textDecoration: "none"
              }}
            >
              {project.title}
            </Link>
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "0.94rem",
              fontWeight: 600,
              color: "var(--accent)"
            }}
          >
            {project.tagline}
          </p>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: "0.95rem",
            color: "var(--text-secondary)"
          }}
        >
          {project.summary}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.38rem" }}>
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="gel-chip"
              style={{ fontSize: "0.74rem", padding: "0.2rem 0.58rem" }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.55rem",
            paddingTop: "0.25rem"
          }}
        >
          <Link
            href={`/projects/${project.id}`}
            className="btn-primary"
            style={{ padding: "0.52rem 0.98rem", fontSize: "0.85rem" }}
          >
            <BookOpen size={14} aria-hidden="true" />
            Case Study
          </Link>

          {project.links.repository && (
            <a
              href={project.links.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: "0.52rem 0.9rem", fontSize: "0.85rem" }}
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
          )}

          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: "0.52rem 0.9rem", fontSize: "0.85rem" }}
            >
              Live Demo
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

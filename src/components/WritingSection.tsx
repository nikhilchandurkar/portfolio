import React from "react";
import { ArrowUpRight } from "lucide-react";
import { MEDIUM_PROFILE_URL, mediumArticles } from "@/content/writing";

export function WritingSection() {
  const articles = mediumArticles.slice(0, 4);

  return (
    <section id="writing" className="pane-section" aria-labelledby="writing-heading">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "0.75rem",
          marginBottom: "1rem"
        }}
      >
        <div>
          <div className="section-label">Writing</div>
          <h2 id="writing-heading" style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.5rem)" }}>
            Engineering notes
          </h2>
        </div>

        <a
          href={MEDIUM_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-link"
          style={{ fontSize: "0.84rem" }}
        >
          <span>Medium</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      <div>
        {articles.map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="writing-row"
          >
            <span className="writing-title" style={{ fontSize: "0.94rem", fontWeight: 500 }}>
              {post.title}
            </span>
            <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", flexShrink: 0 }}>
              {post.publishedAt} · {post.readMins}m
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { MEDIUM_PROFILE_URL, mediumArticles } from "@/content/writing";

export function WritingSection() {
  const articles = mediumArticles.slice(0, 4);

  return (
    <section id="writing" className="section-block" aria-labelledby="writing-heading">
      <div className="container-shell">
        <div className="editorial-grid">
          <div>
            <div className="section-label">Writing</div>
            <h2 id="writing-heading" style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.55rem)", marginBottom: "0.75rem" }}>
              Technical notes
            </h2>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
              style={{ fontSize: "0.86rem" }}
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
                <span style={{ fontSize: "0.96rem", fontWeight: 500 }}>{post.title}</span>
                <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)", flexShrink: 0 }}>
                  {post.publishedAt} · {post.readMins}m
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

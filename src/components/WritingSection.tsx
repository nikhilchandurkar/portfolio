"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Clock, FileText } from "lucide-react";
import {
  MEDIUM_PROFILE_URL,
  MEDIUM_RSS_FEED,
  mediumArticles
} from "@/content/writing";
import type { BlogArticle } from "@/content/types";
import { AnimatedScoreCounter } from "./AnimatedScoreCounter";
import { RevealText } from "./RevealText";

function formatShortDate(raw: string): string {
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

/**
 * Editorial Two-Column Reading Room showcase for @nikhilchandurkar24 Medium guides.
 * Distinct hairline index on the left paired with a live Reader Preview pane on the right.
 */
export function WritingSection() {
  const [articles, setArticles] = useState<BlogArticle[]>(mediumArticles);
  const [activeId, setActiveId] = useState<string>(mediumArticles[0].id);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    const syncRss = async () => {
      try {
        const res = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_RSS_FEED)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          status?: string;
          items?: {
            title?: string;
            link?: string;
            pubDate?: string;
            categories?: string[];
            description?: string;
            thumbnail?: string;
          }[];
        };
        if (!active || data.status !== "ok" || !Array.isArray(data.items) || data.items.length === 0) {
          return;
        }
        const existingUrls = new Set(mediumArticles.map((a) => a.url.replace(/\/+$/, "")));
        const liveAdditions: BlogArticle[] = [];
        for (const it of data.items) {
          const cleanUrl = (it.link || "").split("?")[0].replace(/\/+$/, "");
          if (!cleanUrl || existingUrls.has(cleanUrl) || !it.title) continue;
          const plain = (it.description || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
          const words = Math.max(200, plain.split(" ").length);
          liveAdditions.push({
            id: cleanUrl.split("/").pop() || cleanUrl,
            title: it.title,
            url: cleanUrl,
            publishedAt: formatShortDate(it.pubDate || ""),
            readMins: Math.max(3, Math.round(words / 220)),
            words,
            claps: 0,
            tags: (it.categories || []).slice(0, 2),
            coverImage: it.thumbnail && it.thumbnail.includes("cdn-images") ? it.thumbnail : null,
            excerpt: plain.slice(0, 150) + (plain.length > 150 ? "..." : ""),
            featured: true
          });
        }
        if (liveAdditions.length > 0 && active) {
          setArticles([...liveAdditions, ...mediumArticles]);
        }
      } catch {
        // Silently keep verified static articles if offline
      }
    };
    void syncRss();
    return () => {
      active = false;
    };
  }, []);

  const displayed = showAll ? articles : articles.slice(0, 6);
  const activePost = articles.find((a) => a.id === activeId) ?? displayed[0] ?? articles[0];
  const totalMins = articles.reduce((acc, a) => acc + a.readMins, 0);
  const totalWordsK = Math.round(articles.reduce((acc, a) => acc + a.words, 0) / 1000);

  return (
    <section id="writing" className="section-pad" aria-labelledby="writing-heading">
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
            marginBottom: "1.35rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
              03 / TECHNICAL WRITING · MEDIUM
            </div>
            <RevealText
              id="writing-heading"
              as="h2"
              text="Systems architecture notes & essays."
              className="section-heading"
            />
            <p className="section-lead">
              Long-form writing on B-Tree index internals, HTTP protocol semantics, REST cursor pagination, and Django + Redis caching.
            </p>
          </div>

          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-jelly"
          >
            <span>Read @nikhilchandurkar24</span>
            <span className="btn-icon-circle" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </a>
        </div>

        {/* One-line statement + sequential one-by-one Medium reading counters */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem 1.5rem",
            paddingBlock: "0.9rem",
            borderTop: "1px solid var(--border-strong)",
            borderBottom: "1px solid var(--border)",
            marginBottom: "1.75rem"
          }}
        >
          <span style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
            Published on <strong style={{ color: "var(--text-primary)" }}>Medium</strong> — hover or select any note below to read its preview &amp; architecture sketch:
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <AnimatedScoreCounter value={`${articles.length}`} delayMs={0} />
              <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 600 }}>Articles</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <AnimatedScoreCounter value={`${totalMins}m`} delayMs={180} />
              <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 600 }}>Read time</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <AnimatedScoreCounter value={`${totalWordsK}K+`} delayMs={360} />
              <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 600 }}>Words</span>
            </div>
          </div>
        </div>

        {/* Editorial Two-Column Reader Index + Sticky Article Pane */}
        <div className="writing-editorial-layout" style={{ position: "relative", zIndex: 1 }}>
          <div>
            {displayed.map((post, idx) => {
              const isSelected = activePost.id === post.id;
              return (
                <div
                  key={post.id}
                  onMouseEnter={() => setActiveId(post.id)}
                  onFocus={() => setActiveId(post.id)}
                  className="writing-index-row"
                  style={{
                    borderTop: idx === 0 ? "1.5px solid var(--border-strong)" : undefined,
                    borderBottom: "1px solid var(--border)",
                    background: isSelected ? "var(--accent-soft)" : "transparent"
                  }}
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "none",
                      color: "var(--text-primary)",
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "1rem",
                      width: "100%"
                    }}
                  >
                    <div style={{ display: "flex", gap: "0.85rem", minWidth: 0 }}>
                      <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--accent)", fontWeight: 700, paddingTop: "0.2rem" }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: "1.02rem", lineHeight: 1.32 }}>
                          {post.title}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginTop: "0.28rem", fontSize: "0.76rem", color: "var(--text-secondary)", flexWrap: "wrap" }}>
                          <span>{post.publishedAt}</span>
                          {post.tags[0] && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span style={{ color: "var(--accent)", fontWeight: 600 }}>{post.tags[0]}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", flexShrink: 0, fontSize: "0.76rem", fontWeight: 700, color: "var(--accent)" }}>
                      <Clock size={12} aria-hidden="true" />
                      <span className="font-mono">{post.readMins}m</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </div>
                  </a>
                </div>
              );
            })}

            {articles.length > 6 && (
              <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
                <button
                  type="button"
                  className="filter-btn"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  <BookOpen size={14} aria-hidden="true" style={{ marginRight: "0.4rem", verticalAlign: "-2px" }} />
                  {showAll ? "Show featured guides (6)" : `Show all ${articles.length} Medium articles`}
                </button>

                <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                  Private creator views stay private on Medium; reading stats reflect live RSS articles.
                </span>
              </div>
            )}
          </div>

          {/* Sticky Active Article Reader Pane */}
          <aside
            className="gel-surface writing-reader-pane"
            style={{
              overflow: "hidden",
              borderRadius: "26px",
              display: "flex",
              flexDirection: "column"
            }}
          >
            {activePost.coverImage ? (
              <div style={{ width: "100%", height: "165px", overflow: "hidden", borderBottom: "1px solid var(--border)", background: "var(--surface-muted)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePost.coverImage}
                  alt={activePost.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            ) : (
              <div className="writing-cover writing-cover-fallback" style={{ height: "120px" }}>
                <FileText size={20} style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--accent)", fontWeight: 700 }}>
                  {activePost.tags.join(" · ") || "System Architecture"}
                </span>
              </div>
            )}

            <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                <span>{activePost.publishedAt}</span>
                <span className="font-mono" style={{ color: "var(--accent)", fontWeight: 700 }}>
                  {activePost.readMins} min · {activePost.words.toLocaleString()} words
                </span>
              </div>

              <h3 style={{ fontSize: "1.12rem", fontWeight: 700, lineHeight: 1.32 }}>
                {activePost.title}
              </h3>

              <p style={{ margin: 0, fontSize: "0.89rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                {activePost.excerpt}
              </p>

              <a
                href={activePost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-jelly"
                style={{ width: "fit-content", fontSize: "0.84rem", padding: "0.52rem 1rem", marginTop: "0.25rem" }}
              >
                Read guide on Medium
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

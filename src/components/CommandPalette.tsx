"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Copy, Check, ArrowRight, Sun, Moon, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { useAtmosphere } from "./AtmosphereProvider";

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { atmosphere, toggleTheme } = useAtmosphere();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [open]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const jump = (hash: string) => {
      setOpen(false);
      if (window.location.pathname !== "/") {
        router.push(`/${hash}`);
        return;
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      ...(ENABLE_PROFESSIONAL_CASE_STUDY
        ? [
            { id: "nav-work", group: "Navigate", label: "Work", hint: "#work", run: () => jump("#work") },
            {
              id: "page-work",
              group: "Case Study",
              label: "API Platform Case Study",
              hint: "/work/api-platform",
              run: () => {
                setOpen(false);
                router.push("/work/api-platform");
              }
            }
          ]
        : []),
      { id: "nav-projects", group: "Navigate", label: "Projects", hint: "#projects", run: () => jump("#projects") },
      { id: "nav-writing", group: "Navigate", label: "Writing", hint: "#writing", run: () => jump("#writing") },
      { id: "nav-about", group: "Navigate", label: "About", hint: "#about", run: () => jump("#about") },
      {
        id: "act-theme",
        group: "Appearance",
        label: atmosphere.timeBand === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        run: () => {
          toggleTheme();
          setOpen(false);
        }
      },
      {
        id: "act-email",
        group: "Actions",
        label: copiedEmail ? `Copied ${profile.email}` : `Copy Email (${profile.email})`,
        hint: "Clipboard",
        run: () => {
          void navigator.clipboard?.writeText(profile.email);
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            setOpen(false);
          }, 700);
        }
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Download Résumé PDF",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.links.resume;
          a.download = "Nikhil_Chandurkar_Resume.pdf";
          a.click();
          setOpen(false);
        }
      },
      {
        id: "act-github",
        group: "Links",
        label: "Open GitHub",
        hint: "github.com",
        run: () => {
          window.open(profile.links.github, "_blank", "noopener,noreferrer");
          setOpen(false);
        }
      }
    ];
  }, [atmosphere.timeBand, copiedEmail, router, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  const safeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 95,
        background: "rgba(0, 0, 0, 0.45)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "min(14vh, 110px) 1rem 1rem"
      }}
    >
      <div className="card-surface" style={{ width: "min(500px, 100%)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.8rem 1rem", borderBottom: "1px solid var(--border)" }}>
          <Search size={16} style={{ color: "var(--text-secondary)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filtered[safeIndex]) {
                e.preventDefault();
                filtered[safeIndex].run();
              }
            }}
            placeholder="Search sections or actions..."
            aria-label="Search quick commands"
            style={{
              flex: 1,
              border: 0,
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "0.92rem",
              fontFamily: "inherit"
            }}
          />
          <button type="button" onClick={() => setOpen(false)} className="chip" style={{ cursor: "pointer" }}>
            Esc
          </button>
        </div>

        <div role="listbox" style={{ maxHeight: "320px", overflowY: "auto", padding: "0.4rem" }}>
          {filtered.map((cmd, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={cmd.run}
                style={{
                  width: "100%",
                  border: 0,
                  borderRadius: "8px",
                  padding: "0.52rem 0.72rem",
                  background: isSelected ? "var(--accent-soft)" : "transparent",
                  color: "var(--text-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left"
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.86rem", fontWeight: 500 }}>
                  {cmd.id === "act-email" ? (
                    copiedEmail ? <Check size={14} /> : <Copy size={14} />
                  ) : cmd.id === "act-resume" ? (
                    <Download size={14} />
                  ) : cmd.id === "act-theme" ? (
                    atmosphere.timeBand === "dark" ? <Sun size={14} /> : <Moon size={14} />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                  <span>{cmd.label}</span>
                </span>
                <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                  {cmd.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

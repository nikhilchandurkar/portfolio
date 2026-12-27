"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Copy,
  Check,
  ArrowRight,
  Sun,
  Moon,
  Download
} from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { ALL_THEMES, TIME_BANDS } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  isDarkThemeCmd?: boolean;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { setThemePreference, resetAutoAtmosphere } = useAtmosphere();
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
    const onCustomOpen = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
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

    const themeCommands: PaletteCommand[] = ALL_THEMES.map((id) => {
      const cfg = TIME_BANDS[id];
      const label =
        id === "emerald"
          ? "Switch to Emerald Green Theme"
          : `Switch to ${cfg.label} (${cfg.materialLabel})`;
      return {
        id: `thm-${id}`,
        group: "Themes",
        label,
        hint: cfg.isDark ? "Dark" : "Light",
        isDarkThemeCmd: cfg.isDark,
        run: () => {
          setThemePreference(id, true);
          setOpen(false);
        }
      };
    });

    const navCommands: PaletteCommand[] = [
      ...(ENABLE_PROFESSIONAL_CASE_STUDY
        ? [
            {
              id: "nav-prof",
              group: "Navigate",
              label: "Professional Work · Cost Tracker",
              hint: "#professional-work",
              run: () => jump("#professional-work")
            },
            {
              id: "page-prof",
              group: "Case Study",
              label: "Open API Platform Case Study",
              hint: "/work/api-platform",
              run: () => {
                setOpen(false);
                router.push("/work/api-platform");
              }
            }
          ]
        : []),
      { id: "nav-tree", group: "Navigate", label: "Personal Projects Tree", hint: "#personal-projects", run: () => jump("#personal-projects") },
      { id: "nav-chitchat", group: "Navigate", label: "01 · ChitChat Retry Simulation", hint: "#chitchat", run: () => jump("#chitchat") },
      { id: "nav-engine", group: "Navigate", label: "02 · Portfolio Engine Comparison", hint: "#portfolio-engine", run: () => jump("#portfolio-engine") },
      { id: "nav-writing", group: "Navigate", label: "Technical Writing", hint: "#writing", run: () => jump("#writing") },
      { id: "nav-about", group: "Navigate", label: "About", hint: "#about", run: () => jump("#about") },
      { id: "nav-contact", group: "Navigate", label: "Contact", hint: "#contact", run: () => jump("#contact") }
    ];

    return [
      ...navCommands,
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
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "github.com",
        run: () => {
          window.open(profile.links.github, "_blank", "noopener,noreferrer");
          setOpen(false);
        }
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com",
        run: () => {
          window.open(profile.links.linkedin, "_blank", "noopener,noreferrer");
          setOpen(false);
        }
      },
      ...themeCommands,
      {
        id: "thm-auto",
        group: "Themes",
        label: "Auto Time-of-Day Theme",
        hint: "Auto",
        run: () => {
          resetAutoAtmosphere();
          setOpen(false);
        }
      }
    ];
  }, [copiedEmail, router, setThemePreference, resetAutoAtmosphere]);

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
        background: "rgba(0, 0, 0, 0.55)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "min(14vh, 110px) 1rem 1rem"
      }}
    >
      <div
        className="gel-surface"
        style={{
          width: "min(560px, 100%)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.65rem",
            padding: "0.85rem 1rem",
            borderBottom: "1px solid var(--border)"
          }}
        >
          <Search size={17} style={{ color: "var(--text-secondary)", flexShrink: 0 }} aria-hidden="true" />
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
            placeholder="Jump to chapter, switch theme, or copy email..."
            aria-label="Search quick commands"
            style={{
              flex: 1,
              minWidth: 0,
              border: 0,
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "0.95rem",
              fontFamily: "inherit"
            }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="gel-chip"
            style={{ cursor: "pointer", fontSize: "0.7rem", padding: "0.18rem 0.5rem" }}
          >
            Esc
          </button>
        </div>

        <div
          role="listbox"
          style={{
            maxHeight: "340px",
            overflowY: "auto",
            padding: "0.45rem"
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ padding: "1.25rem", textAlign: "center", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              No matching commands
            </div>
          ) : (
            filtered.map((cmd, idx) => {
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
                    borderRadius: "10px",
                    padding: "0.56rem 0.75rem",
                    background: isSelected ? "var(--accent-soft)" : "transparent",
                    color: isSelected ? "var(--accent)" : "var(--text-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", fontWeight: 500 }}>
                    {cmd.id === "act-email" ? (
                      copiedEmail ? <Check size={14} /> : <Copy size={14} />
                    ) : cmd.id === "act-resume" ? (
                      <Download size={14} />
                    ) : cmd.group === "Themes" ? (
                      cmd.isDarkThemeCmd ? <Moon size={14} /> : <Sun size={14} />
                    ) : (
                      <ArrowRight size={14} />
                    )}
                    <span>{cmd.label}</span>
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                    {cmd.hint ?? cmd.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

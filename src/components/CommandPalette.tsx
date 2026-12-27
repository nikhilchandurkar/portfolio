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
  CloudRain,
  Snowflake,
  Download
} from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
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
  const { setThemePreference, setWeatherOverride, resetAutoAtmosphere } =
    useAtmosphere();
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

    return [
      { id: "nav-work", group: "Navigate", label: "Selected Work", hint: "#projects", run: () => jump("#projects") },
      { id: "nav-skills", group: "Navigate", label: "Engineering Stack & Icons", hint: "#skills", run: () => jump("#skills") },
      { id: "nav-writing", group: "Navigate", label: "Medium Technical Articles", hint: "#writing", run: () => jump("#writing") },
      { id: "nav-exp", group: "Navigate", label: "Experience & Education", hint: "#experience", run: () => jump("#experience") },
      { id: "nav-about", group: "Navigate", label: "About & Focus", hint: "#about", run: () => jump("#about") },
      { id: "nav-contact", group: "Navigate", label: "Contact", hint: "#contact", run: () => jump("#contact") },

      {
        id: "act-email",
        group: "Quick Actions",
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
        group: "Quick Actions",
        label: "Download Resume PDF",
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
        group: "Quick Actions",
        label: "Open GitHub Profile",
        hint: "github.com",
        run: () => {
          window.open(profile.links.github, "_blank", "noopener,noreferrer");
          setOpen(false);
        }
      },
      {
        id: "act-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn Profile",
        hint: "linkedin.com",
        run: () => {
          window.open(profile.links.linkedin, "_blank", "noopener,noreferrer");
          setOpen(false);
        }
      },

      {
        id: "act-share",
        group: "Quick Actions",
        label: "Copy Shareable Theme URL",
        hint: "Share",
        run: () => {
          void navigator.clipboard?.writeText(window.location.href);
          setOpen(false);
        }
      },
      { id: "thm-evening", group: "Atmosphere", label: "Switch to Evening (Orange Sunset)", hint: "Theme", run: () => { setThemePreference("evening"); setOpen(false); } },
      { id: "thm-amber", group: "Atmosphere", label: "Switch to Solar Yellow Theme", hint: "Theme", run: () => { setThemePreference("amber"); setOpen(false); } },
      { id: "thm-emerald", group: "Atmosphere", label: "Switch to Emerald Green Theme", hint: "Theme", run: () => { setThemePreference("emerald"); setOpen(false); } },
      { id: "thm-matcha", group: "Atmosphere", label: "Switch to Matcha Lime Green", hint: "Theme", run: () => { setThemePreference("matcha"); setOpen(false); } },
      { id: "thm-coral", group: "Atmosphere", label: "Switch to Citrus Coral Theme", hint: "Theme", run: () => { setThemePreference("coral"); setOpen(false); } },
      { id: "thm-violet", group: "Atmosphere", label: "Switch to Ultraviolet Theme", hint: "Theme", run: () => { setThemePreference("violet"); setOpen(false); } },
      { id: "thm-forest", group: "Atmosphere", label: "Switch to Forest Dark Green", hint: "Theme", run: () => { setThemePreference("forest"); setOpen(false); } },
      { id: "thm-night", group: "Atmosphere", label: "Switch to Night Theme", hint: "Theme", run: () => { setThemePreference("night"); setOpen(false); } },
      { id: "thm-day", group: "Atmosphere", label: "Switch to Day Theme", hint: "Theme", run: () => { setThemePreference("day"); setOpen(false); } },
      { id: "wth-snow", group: "Atmosphere", label: "Preview Snowfall Backdrop", hint: "Weather", run: () => { setWeatherOverride("snow"); setOpen(false); } },
      { id: "wth-rain", group: "Atmosphere", label: "Preview Rainfall Backdrop", hint: "Weather", run: () => { setWeatherOverride("rain"); setOpen(false); } },
      { id: "wth-storm", group: "Atmosphere", label: "Preview Thunderstorm Backdrop", hint: "Weather", run: () => { setWeatherOverride("storm"); setOpen(false); } },
      { id: "wth-sakura", group: "Atmosphere", label: "Preview Sakura Petals", hint: "Weather", run: () => { setWeatherOverride("sakura"); setOpen(false); } },
      { id: "wth-aurora", group: "Atmosphere", label: "Preview Aurora & Fireflies", hint: "Weather", run: () => { setWeatherOverride("aurora"); setOpen(false); } },
      { id: "wth-auto", group: "Atmosphere", label: "Reset Auto Live Time & Weather", hint: "Auto", run: () => { resetAutoAtmosphere(); setOpen(false); } },

      ...projects
        .filter((p) => p.visibility !== "sanitized")
        .map((p) => ({
          id: `proj-${p.id}`,
          group: "Case Studies",
          label: p.title,
          hint: p.stack.slice(0, 2).join(" · "),
          run: () => {
            setOpen(false);
            router.push(`/projects/${p.id}`);
          }
        }))
    ];
  }, [copiedEmail, router, setThemePreference, setWeatherOverride, resetAutoAtmosphere]);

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
        zIndex: 90,
        background: "rgba(9, 9, 11, 0.42)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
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
          flexDirection: "column",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.24)"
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
            placeholder="Jump to section, copy email, or switch weather/theme..."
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
                    padding: "0.58rem 0.75rem",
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
                    ) : cmd.id === "thm-evening" || cmd.id === "thm-day" ? (
                      <Sun size={14} />
                    ) : cmd.id === "thm-night" ? (
                      <Moon size={14} />
                    ) : cmd.id === "wth-rain" ? (
                      <CloudRain size={14} />
                    ) : cmd.id === "wth-snow" ? (
                      <Snowflake size={14} />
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

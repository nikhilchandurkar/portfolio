"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { TIME_BANDS } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";
import { AppearancePanel } from "./AppearancePanel";

function subscribeNoop() {
  return () => {};
}

function getShortcutSnapshot() {
  if (typeof navigator === "undefined") return "Ctrl K";
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
    ? "⌘K"
    : "Ctrl K";
}

function getShortcutServerSnapshot() {
  return "Ctrl K";
}

export function Header() {
  const { atmosphere } = useAtmosphere();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const shortcutLabel = useSyncExternalStore(
    subscribeNoop,
    getShortcutSnapshot,
    getShortcutServerSnapshot
  );
  const appearanceBtnRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    {
      label: "Work",
      href: ENABLE_PROFESSIONAL_CASE_STUDY ? "/#professional-work" : "/#personal-projects"
    },
    { label: "Writing", href: "/#writing" },
    { label: "Contact", href: "/#contact" }
  ];

  const activeBand = TIME_BANDS[atmosphere.timeBand];
  const isNewsprint = atmosphere.timeBand === "newsprint";
  const isCenteredNav = atmosphere.timeBand === "soft-studio";

  return (
    <>
      <header className={`site-header header-variant-${atmosphere.timeBand}`}>
        <div className={`container-shell header-inner ${isCenteredNav ? "is-centered" : ""}`}>
          <Link href="/" className="brand-link" aria-label={`${profile.displayName} home`}>
            {isNewsprint ? (
              <span style={{ fontFamily: "var(--font-serif), serif", fontWeight: 600 }}>
                {profile.displayName} · Journal
              </span>
            ) : (
              <span>{profile.displayName}</span>
            )}
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="gel-chip cmd-shortcut-pill"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              aria-label="Open command palette"
              style={{ cursor: "pointer", padding: "0.3rem 0.6rem", fontSize: "0.73rem", fontFamily: "var(--font-mono)" }}
            >
              {shortcutLabel}
            </button>

            <button
              ref={appearanceBtnRef}
              type="button"
              className="gel-chip appearance-trigger-btn"
              onClick={() => setAppearanceOpen(true)}
              aria-expanded={appearanceOpen}
              aria-label="Appearance"
              style={{ cursor: "pointer", padding: "0.32rem 0.72rem", fontSize: "0.78rem" }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: `${Math.min(4, activeBand.radiusPx)}px`,
                  background: `linear-gradient(135deg, ${activeBand.bgHex} 45%, ${activeBand.swatch} 55%)`,
                  border: "1px solid var(--border-strong)",
                  flexShrink: 0
                }}
              />
              <span>Appearance</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="gel-surface"
            style={{
              pointerEvents: "auto",
              maxWidth: "1280px",
              margin: "0.45rem auto 0",
              padding: "0.75rem 1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem"
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
                style={{ padding: "0.65rem 0.75rem", minHeight: "44px", display: "flex", alignItems: "center" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <AppearancePanel
        open={appearanceOpen}
        onClose={() => setAppearanceOpen(false)}
        triggerRef={appearanceBtnRef}
      />
    </>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/content/profile";
import { useAtmosphere } from "./AtmosphereProvider";

export function Header() {
  const { atmosphere, toggleTheme } = useAtmosphere();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = atmosphere.timeBand === "dark";

  const navItems = [
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#freelance" },
    { label: "Writing", href: "/#writing" }
  ];

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand-link">
          <span className="brand-mark font-mono" aria-hidden="true">
            NC
          </span>
          <span>{profile.displayName}</span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="icon-btn mobile-menu-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container-shell mobile-drawer-links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

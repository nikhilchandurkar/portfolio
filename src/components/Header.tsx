"use client";

import React from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { useAtmosphere } from "./AtmosphereProvider";

export function Header() {
  const { atmosphere, toggleTheme } = useAtmosphere();
  const isDark = atmosphere.timeBand === "dark";

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link href="/" className="brand-link">
          {profile.displayName}
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "1.15rem" }}>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {ENABLE_PROFESSIONAL_CASE_STUDY && (
              <Link href="/#work" className="nav-link">
                Work
              </Link>
            )}
            <Link href="/#projects" className="nav-link">
              Projects
            </Link>
            <Link href="/#writing" className="nav-link">
              Writing
            </Link>
            <Link href="/#about" className="nav-link">
              About
            </Link>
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
        </div>
      </div>
    </header>
  );
}

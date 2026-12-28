import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AtmosphereProvider } from "../AtmosphereProvider";
import { Header } from "../Header";
import { HeroSection } from "../HeroSection";
import { ProfessionalWorkSection } from "../ProfessionalWorkSection";
import { PersonalProjectsSection } from "../PersonalProjectsSection";
import { WritingSection } from "../WritingSection";
import { AboutSection } from "../AboutSection";
import { CommandPalette } from "../CommandPalette";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn()
  })
}));

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

function renderWithAtmosphere(ui: React.ReactElement) {
  return render(<AtmosphereProvider>{ui}</AtmosphereProvider>);
}

describe("Minimalist portfolio UI", () => {
  it("renders header navigation and toggles between light and dark themes", () => {
    renderWithAtmosphere(<Header />);
    expect(screen.getByRole("link", { name: "Nikhil Chandurkar" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Work" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Projects" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Writing" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "About" })).toBeTruthy();

    const toggleBtn = screen.getByRole("button", { name: /Switch to dark mode/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole("button", { name: /Switch to light mode/i })).toBeTruthy();
  });

  it("renders hero introduction, resume link, email copy, and social links", () => {
    renderWithAtmosphere(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toMatch(/Nikhil Chandurkar/i);
    expect(screen.getByRole("link", { name: /Download Résumé/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Copy email/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /GitHub/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toBeTruthy();
  });

  it("renders ProfessionalWorkSection with 3-tab interactive gateway routing preview", () => {
    renderWithAtmosphere(<ProfessionalWorkSection />);
    expect(screen.getByText(/Internal API platform and cost tracker/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /Read case study/i }).getAttribute("href")).toBe(
      "/work/api-platform"
    );

    expect(screen.getByText(/"source": "provider_primary"/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Cache hit" }));
    expect(screen.getByText(/"source": "cache"/i)).toBeTruthy();
    expect(screen.getByText(/"billable": false/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Timeout & retry" }));
    expect(screen.getByText(/"source": "provider_fallback"/i)).toBeTruthy();
    expect(screen.getByText(/"attempts": 2/i)).toBeTruthy();
  });

  it("renders PersonalProjectsSection with ChitChat case study and Portfolio entry", () => {
    renderWithAtmosphere(<PersonalProjectsSection />);
    expect(screen.getByRole("heading", { name: /ChitChat/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Case study/i }).getAttribute("href")).toBe(
      "/projects/realtime-chat-app"
    );
    expect(screen.getByRole("heading", { name: "Portfolio" })).toBeTruthy();
  });

  it("renders WritingSection and AboutSection with core stack and timeline", () => {
    renderWithAtmosphere(
      <>
        <WritingSection />
        <AboutSection />
      </>
    );
    expect(screen.getByRole("link", { name: "Medium" })).toBeTruthy();
    expect(screen.getByText("Python 3")).toBeTruthy();
    expect(screen.getByText("Django")).toBeTruthy();
    expect(screen.getByText("Backend Developer")).toBeTruthy();
    expect(screen.getByText(/Kalolytic Solutions/i)).toBeTruthy();
  });

  it("opens CommandPalette with Ctrl+K and closes on Escape", () => {
    renderWithAtmosphere(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.getByRole("dialog", { name: /Command palette/i })).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: /Command palette/i })).toBeNull();
  });
});

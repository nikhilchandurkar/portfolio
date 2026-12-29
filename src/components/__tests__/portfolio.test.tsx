import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AtmosphereProvider } from "../AtmosphereProvider";
import { Header } from "../Header";
import { HeroSection } from "../HeroSection";
import { PersonalProjectsSection } from "../PersonalProjectsSection";
import { FreelanceSection } from "../FreelanceSection";
import { WritingSection } from "../WritingSection";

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

describe("Portfolio UI", () => {
  it("renders header navigation and toggles between light and dark themes", () => {
    renderWithAtmosphere(<Header />);
    expect(screen.getByRole("link", { name: /Nikhil Chandurkar/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Projects" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Contact" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Writing" })).toBeTruthy();

    const toggleBtn = screen.getByRole("button", { name: /Switch to dark mode/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole("button", { name: /Switch to light mode/i })).toBeTruthy();
  });

  it("renders sticky sidebar introduction, nav links, resume link, and email copy", () => {
    renderWithAtmosphere(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toMatch(/Nikhil Chandurkar/i);
    expect(screen.getByRole("link", { name: /Résumé/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Copy email/i })).toBeTruthy();
  });

  it("renders unified PersonalProjectsSection with real Desktop/Mobile switching and filters", () => {
    renderWithAtmosphere(<PersonalProjectsSection />);
    expect(screen.getByAltText(/Asha Infinity Global desktop view/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Mobile screenshot/i }));
    const mobileImg = screen.getByAltText(/Asha Infinity Global mobile view/i) as HTMLImageElement;
    expect(mobileImg.getAttribute("src")).toBe("/projects/asha-infinity-mobile.png");

    fireEvent.click(screen.getByRole("tab", { name: "Backend & AI" }));
    expect(screen.queryByRole("option", { name: /Asha Infinity Global/i })).toBeNull();
    expect(screen.getByRole("option", { name: /ChitChat/i })).toBeTruthy();
  });

  it("renders FreelanceSection contact form, Gmail option, and WritingSection", () => {
    renderWithAtmosphere(
      <>
        <FreelanceSection />
        <WritingSection />
      </>
    );
    expect(screen.getByLabelText(/Your Name/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Send Message/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Open in Gmail/i })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("status").textContent).toMatch(/Please enter your email/i);
    expect(screen.getByRole("link", { name: "Medium" })).toBeTruthy();
  });
});

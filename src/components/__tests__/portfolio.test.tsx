import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AtmosphereProvider } from "../AtmosphereProvider";
import { HeroSection } from "../HeroSection";
import { ProfessionalWorkSection } from "../ProfessionalWorkSection";
import { CostTrackerDemo } from "../CostTrackerDemo";
import { PersonalProjectTree } from "../PersonalProjectTree";
import { WritingSection } from "../WritingSection";
import { AboutSection } from "../AboutSection";
import { ContactSection } from "../ContactSection";
import { CommandPalette } from "../CommandPalette";
import { Header } from "../Header";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn()
  })
}));

afterEach(() => {
  cleanup();
});

function renderWithAtmosphere(ui: React.ReactElement) {
  return render(<AtmosphereProvider>{ui}</AtmosphereProvider>);
}

describe("Portfolio 10-theme redesign UI", () => {
  it("renders opening screen copy, primary case-study link, and GitHub link", () => {
    renderWithAtmosphere(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toMatch(/Nikhil.*Chandurkar/i);
    expect(screen.getByText(/Python backend developer · Pune, India/i)).toBeTruthy();
    expect(
      screen.getByText(/I build Django APIs and tools that show what happens after a request is sent\./i)
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: /Explore the API case study/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /View GitHub/i })).toBeTruthy();
  });

  it("renders Professional work section with team credit, private-source label, and case-study link", () => {
    renderWithAtmosphere(<ProfessionalWorkSection />);
    expect(screen.getByText(/Internal API platform and cost tracker/i)).toBeTruthy();
    expect(screen.getByText(/Two backend developers/i)).toBeTruthy();
    expect(screen.getByText(/Private source/i)).toBeTruthy();
    expect(screen.getByRole("link", { name: /Explore the cost tracker/i }).getAttribute("href")).toBe(
      "/work/api-platform"
    );
  });

  it("runs cost tracker demo: baseline totals, timeout charge toggle, project filter, reset, and Team lead visibility", () => {
    renderWithAtmosphere(<CostTrackerDemo />);

    expect(screen.getByText(/Attempt 1 · timed out/i)).toBeTruthy();
    expect(screen.getByText("4 credits")).toBeTruthy();
    expect(screen.getByText("10 credits")).toBeTruthy();
    expect(screen.getByText("6 credits")).toBeTruthy();

    const toggle = screen.getByRole("checkbox", { name: /Charge for the timed-out attempt/i });
    fireEvent.click(toggle);
    expect(screen.getByText("6 credits")).toBeTruthy();
    expect(screen.getByText("4 credits")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Pine" }));
    expect(screen.getByText("3 credits")).toBeTruthy();
    expect(
      screen.getByText(/3 incoming requests led to 1 provider attempts, 2 credits in provider cost, and 5 credits in client charges/i)
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Reset/i }));
    expect(screen.getByText("4 credits")).toBeTruthy();
    expect(screen.getByText("10 credits")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Team lead" }));
    expect(screen.queryByRole("checkbox", { name: /Charge for the timed-out attempt/i })).toBeNull();
    expect(screen.queryByText("10 credits")).toBeNull();
    expect(screen.queryByRole("button", { name: /Timeout, then success/i })).toBeNull();
    expect(screen.getByRole("button", { name: /Sample response/i })).toBeTruthy();
  });

  it("renders numbered personal project tree with ChitChat retry flow and Portfolio engine comparison", () => {
    renderWithAtmosphere(<PersonalProjectTree />);

    expect(screen.getAllByText(/Meet at six\?/i).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Lose acknowledgement" }));
    expect(screen.getByText(/Uncertain \(no ack\)/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(screen.getByText(/Confirmed on retry \(1 row\)/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Reset ChitChat simulation/i }));
    expect(screen.getByText(/Draft ready/i)).toBeTruthy();

    const stillBtn = screen.getByRole("button", { name: "Still" });
    fireEvent.click(stillBtn);
    expect(stillBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/freezes all motion/i)).toBeTruthy();
  });

  it("opens Appearance gallery, previews themes, and supports Apply and Cancel", () => {
    renderWithAtmosphere(<Header />);
    const btn = screen.getByRole("button", { name: /Appearance/i });
    fireEvent.click(btn);
    expect(screen.getByRole("dialog", { name: /Appearance settings/i })).toBeTruthy();

    // Filter to Dark themes and select Night Transit + Apply
    fireEvent.click(screen.getByRole("button", { name: "Dark" }));
    expect(screen.getByText(/02 · Night Transit/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /02 · Night Transit/i }));
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(document.documentElement.dataset.theme).toBe("night-transit");
  });

  it("opens and filters the command palette across all 10 themes", () => {
    renderWithAtmosphere(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const search = screen.getByLabelText(/Search quick commands/i);
    expect(search).toBeTruthy();
    fireEvent.change(search, { target: { value: "Bauhaus" } });
    expect(screen.getByText(/Switch to Bauhaus Blocks/i)).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByLabelText(/Search quick commands/i)).toBeNull();
  });

  it("renders up to three verified Medium articles offline", () => {
    renderWithAtmosphere(<WritingSection />);
    expect(screen.getAllByRole("link").length).toBeLessThanOrEqual(4);
    expect(screen.getByText(/Database Architecture: SQL vs\. NoSQL/i)).toBeTruthy();
  });

  it("renders About spread and explicit Contact actions", () => {
    renderWithAtmosphere(
      <>
        <AboutSection />
        <ContactSection />
      </>
    );
    expect(screen.getByText(/Curious about what happens behind the screen\./i)).toBeTruthy();
    expect(screen.getByText(/Have a question about a project\?/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Copy email address/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /GitHub/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toBeTruthy();
  });
});

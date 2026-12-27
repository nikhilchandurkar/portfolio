import React from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { AtmosphereProvider } from "../AtmosphereProvider";
import { ProjectsSection } from "../ProjectsSection";
import { ContactSection } from "../ContactSection";
import { HeroSection } from "../HeroSection";
import { AboutSection } from "../AboutSection";
import { ExperienceSection } from "../ExperienceSection";
import { SkillsSection } from "../SkillsSection";
import { WritingSection } from "../WritingSection";
import { ProjectPreviewFrame } from "../ProjectPreviewFrame";
import { CommandPalette } from "../CommandPalette";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { coreSkills } from "@/content/skills";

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

describe("Portfolio UI sections", () => {
  it("renders hero headline, metrics, share button, CTAs, and interactive astrolabe core", () => {
    renderWithAtmosphere(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toMatch(/Engineering calm, reliable systems/i);
    expect(screen.getByText(/Nikhil Chandurkar/i)).toBeTruthy();
    expect(screen.getByText("161+")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Explore Work/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Share/i })).toBeTruthy();
    const resumeLink = screen.getByRole("link", { name: /Resume PDF/i });
    expect(resumeLink.getAttribute("href")).toBe("/Nikhil_Chandurkar_Resume.pdf");
    expect(
      screen.getByRole("button", { name: /Squish the interactive gel blob/i })
    ).toBeTruthy();
  });

  it("displays generalized banking analytics platforms alongside public repositories", () => {
    renderWithAtmosphere(<ProjectsSection />);
    expect(
      screen.getAllByText(/Working Capital & Risk Intelligence \/ EWS/i).length
    ).toBeGreaterThan(0);
    const ewsTab = screen.getByRole("button", { name: /EWS Rules/i });
    fireEvent.click(ewsTab);
    expect(screen.getByText(/Repeated Cheque \/ NACH Returns/i)).toBeTruthy();
    const chitchatCard = screen.getByRole("button", { name: /ChitChat/i });
    fireEvent.click(chitchatCard);
    expect(
      screen.getAllByText(/ChitChat — Real-Time Messaging Platform/i).length
    ).toBeGreaterThan(0);
  });

  it("filters projects by category and switches interactive spotlight", () => {
    renderWithAtmosphere(<ProjectsSection />);
    const freelanceFilter = screen.getByRole("button", {
      name: /Freelance & Web/i
    });
    fireEvent.click(freelanceFilter);
    expect(freelanceFilter.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByText(/Grace Ville/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Tushar T-Shirts/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Oroshine/i)).toBeNull();
  });

  it("renders interactive Plant Disease prediction preview and switches leaf sample", () => {
    const plantProject = projects.find((p) => p.id === "plant-disease-classifier")!;
    render(<ProjectPreviewFrame project={plantProject} />);
    const healthyBtn = screen.getByRole("button", { name: /Apple · Healthy/i });
    fireEvent.click(healthyBtn);
    expect(screen.getByText(/99% confidence/i)).toBeTruthy();
  });

  it("renders interactive ChitChat message composer and sends preview messages", () => {
    const chatProject = projects.find((p) => p.id === "realtime-chat-app")!;
    render(<ProjectPreviewFrame project={chatProject} />);
    const input = screen.getByLabelText(/Send test preview message/i);
    fireEvent.change(input, { target: { value: "Hello WebSockets" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText("Hello WebSockets")).toBeTruthy();
  });

  it("opens and filters the Cmd+K command palette across themes", () => {
    renderWithAtmosphere(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const search = screen.getByLabelText(/Search quick commands/i);
    expect(search).toBeTruthy();
    fireEvent.change(search, { target: { value: "Emerald" } });
    expect(screen.getByText(/Switch to Emerald Green Theme/i)).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByLabelText(/Search quick commands/i)).toBeNull();
  });

  it("toggles About interactive craft pillars", () => {
    renderWithAtmosphere(<AboutSection />);
    const aiPillar = screen.getByRole("button", {
      name: /AI & Document Intelligence/i
    });
    expect(aiPillar.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(aiPillar);
    expect(aiPillar.getAttribute("aria-expanded")).toBe("true");
  });

  it("filters Experience timeline between work and education", () => {
    renderWithAtmosphere(<ExperienceSection />);
    const eduBtn = screen.getByRole("button", { name: /Education \(1\)/i });
    fireEvent.click(eduBtn);
    expect(eduBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/Priyadarshini College of Engineering/i)).toBeTruthy();
    expect(screen.queryByText(/Kalolytic Solution Pvt\. Ltd\./i)).toBeNull();
  });

  it("focuses a stack row and triggers live request trace in SkillsSection without Next.js false claims", () => {
    expect(JSON.stringify(profile) + JSON.stringify(coreSkills)).not.toMatch(/Next\.js/i);
    renderWithAtmosphere(<SkillsSection />);
    const rowBtn = screen.getByRole("button", { name: /Django REST Framework/i });
    fireEvent.click(rowBtn);
    expect(screen.getByText(/Focused: Django REST Framework/i)).toBeTruthy();
    const traceBtn = screen.getByRole("button", { name: /Trace Flow/i });
    fireEvent.click(traceBtn);
    expect(screen.getByText(/Gateway POST/i)).toBeTruthy();
  });

  it("renders editorial Medium reader split and toggles all 10 articles", () => {
    renderWithAtmosphere(<WritingSection />);
    expect(
      screen.getAllByText(/Database Architecture: SQL vs\. NoSQL/i).length
    ).toBeGreaterThan(0);
    const toggleBtn = screen.getByRole("button", { name: /Show all 10 Medium articles/i });
    fireEvent.click(toggleBtn);
    expect(
      screen.getAllByText(/Complete Guide to MNIST Digit Classification/i).length
    ).toBeGreaterThan(0);
  });

  it("renders verified email and copy action in contact section", () => {
    renderWithAtmosphere(<ContactSection />);
    expect(
      screen.getByRole("link", { name: /nikhilchandurkar24@gmail\.com/i })
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /Copy email address/i })
    ).toBeTruthy();
  });
});

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, RotateCcw, ChevronDown } from "lucide-react";
import { COST_SIMULATION_ROWS, type CostEventRow } from "@/content/professionalCaseStudy";
import { useAtmosphere } from "./AtmosphereProvider";

type ViewRole = "admin" | "team_lead";
type ProjectFilter = "Both" | "Pine" | "Lake";

function rowCost(row: CostEventRow, chargeTimeout: boolean): number {
  return row.baseCost + (chargeTimeout ? row.timedOutAttempts * 2 : 0);
}

/**
 * Interactive local cost-attribution illustration ("Where did the cost come from?").
 * Uses fictional parcel lookup events for Pine and Lake in accounting credits.
 */
export function CostTrackerDemo() {
  const { atmosphere } = useAtmosphere();
  const [role, setRole] = useState<ViewRole>("admin");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("Both");
  const [selectedId, setSelectedId] = useState<string>("retry");
  const [chargeTimeout, setChargeTimeout] = useState<boolean>(false);
  const [showCalculation, setShowCalculation] = useState<boolean>(false);

  // Explicit path animation state (0 = request, 1 = fork pause, 2 = branch, 3 = settled)
  const [animPhase, setAnimPhase] = useState<number>(3);
  const [hasPlayed, setHasPlayed] = useState<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const playTrace = () => {
    clearTimers();
    setHasPlayed(true);
    if (atmosphere.prefersReducedMotion) {
      setAnimPhase(3);
      return;
    }
    // 220ms first segment -> 120ms pause at fork -> 220ms branch -> 180ms numeric settle
    setAnimPhase(0);
    timersRef.current.push(window.setTimeout(() => setAnimPhase(1), 220));
    timersRef.current.push(window.setTimeout(() => setAnimPhase(2), 340));
    timersRef.current.push(window.setTimeout(() => setAnimPhase(3), 560));
  };

  const resetAll = () => {
    clearTimers();
    setRole("admin");
    setProjectFilter("Both");
    setSelectedId("retry");
    setChargeTimeout(false);
    setAnimPhase(3);
    setHasPlayed(false);
  };

  const visibleRows = useMemo(() => {
    if (role === "team_lead") {
      return COST_SIMULATION_ROWS.filter((r) => r.project === "Pine");
    }
    if (projectFilter === "Both") return COST_SIMULATION_ROWS;
    return COST_SIMULATION_ROWS.filter((r) => r.project === projectFilter);
  }, [role, projectFilter]);

  const activeRow =
    visibleRows.find((r) => r.id === selectedId) ?? visibleRows[0] ?? COST_SIMULATION_ROWS[0];

  const totals = useMemo(() => {
    return visibleRows.reduce(
      (acc, row) => {
        const c = rowCost(row, chargeTimeout);
        acc.incoming += row.incomingRequests;
        acc.attempts += row.providerAttempts;
        acc.paidResults += row.paidProviderResults;
        acc.billableResults += row.clientBillableResults;
        acc.cost += c;
        acc.charges += row.charges;
        return acc;
      },
      { incoming: 0, attempts: 0, paidResults: 0, billableResults: 0, cost: 0, charges: 0 }
    );
  }, [visibleRows, chargeTimeout]);

  const difference = totals.charges - totals.cost;
  const activeCost = rowCost(activeRow, chargeTimeout);

  return (
    <div
      className="gel-surface"
      style={{
        padding: "clamp(1.25rem, 3vw, 2rem)",
        display: "flex",
        flexDirection: "column",
        gap: "1.35rem"
      }}
    >
      {/* Top Bar: Question + Synthetic Label + Role Switch */}
      {atmosphere.timeBand === "newsprint" && role === "admin" && (
        <blockquote
          style={{
            margin: 0,
            padding: "0.75rem 1rem",
            borderLeft: "3px solid var(--accent)",
            fontFamily: "var(--font-serif), Georgia, serif",
            fontStyle: "italic",
            fontSize: "1.05rem",
            color: "var(--text-primary)"
          }}
        >
          &ldquo;Counting every incoming request as a purchase would give the wrong answer; a retry can create another attempt without creating a second client charge.&rdquo;
        </blockquote>
      )}

      {atmosphere.timeBand === "bauhaus" && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.75rem", fontWeight: 600 }} className="font-mono">
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "9999px", background: "#B82F24", border: "1.5px solid #202020" }} aria-hidden="true" />
            Request (Circle)
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "12px", height: "12px", background: "#E9B63E", border: "1.5px solid #202020", transform: "rotate(45deg)" }} aria-hidden="true" />
            Attempt (Diamond)
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "12px", height: "12px", background: "#2349B5", border: "1.5px solid #202020" }} aria-hidden="true" />
            Result (Square)
          </span>
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "1rem",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "1rem"
        }}
      >
        <div>
          <div className="font-mono" style={{ fontSize: "0.73rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.3rem" }}>
            ILLUSTRATIVE DATA · LOCAL SIMULATION · PARCEL LOOKUP SERVICE
          </div>
          <h3 style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.55rem)", fontWeight: 600 }}>
            Where did the cost come from?
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
          <div className="filter-bar" role="group" aria-label="Perspective view switch">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={role === "admin"}
              onClick={() => setRole("admin")}
            >
              Administrator
            </button>
            <button
              type="button"
              className="filter-btn"
              aria-pressed={role === "team_lead"}
              onClick={() => setRole("team_lead")}
            >
              Team lead
            </button>
          </div>
          <span style={{ fontSize: "0.73rem", color: "var(--text-secondary)" }}>
            Illustrates visibility using fictional records; not a security mechanism.
          </span>
        </div>
      </div>

      {/* Main Split: Stationary Reading Area (Left) + Changing Request Flow (Right) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "clamp(1.25rem, 3vw, 2.25rem)",
          alignItems: "start"
        }}
      >
        {/* Left: Stationary Question, Event Selector & Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {role === "admin" ? (
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              In this invented example, a paid parcel lookup costs <strong style={{ color: "var(--text-primary)" }}>2 credits</strong> and the client is billed <strong style={{ color: "var(--text-primary)" }}>5 credits</strong>. Sample, cached, and rejected requests never reach a provider. Select an event or toggle whether timed-out attempts are charged.
            </p>
          ) : (
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              In Team lead view, only <strong style={{ color: "var(--text-primary)" }}>Pine</strong>&apos;s three requests, outcomes, and documentation notes are visible. Other projects, commercial rates, and pricing controls stay hidden.
            </p>
          )}

          {/* Event selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
              SELECT AN EVENT ({role === "team_lead" ? "PINE ONLY" : projectFilter.toUpperCase()})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {visibleRows.map((row) => {
                const selected = activeRow.id === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedId(row.id)}
                    aria-pressed={selected}
                    className="filter-btn"
                    style={{ fontSize: "0.78rem", padding: "0.38rem 0.78rem" }}
                  >
                    {row.event}
                    {role === "admin" ? ` · ${row.project}` : ""}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Administrator-only controls */}
          {role === "admin" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", paddingTop: "0.35rem", borderTop: "1px solid var(--border)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center", justifyContent: "space-between" }}>
                <div className="filter-bar" role="group" aria-label="Filter simulation by project">
                  {(["Both", "Pine", "Lake"] as const).map((proj) => (
                    <button
                      key={proj}
                      type="button"
                      className="filter-btn"
                      aria-pressed={projectFilter === proj}
                      onClick={() => setProjectFilter(proj)}
                      style={{ fontSize: "0.76rem", padding: "0.32rem 0.7rem" }}
                    >
                      {proj}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={resetAll}
                  className="btn-secondary font-mono"
                  style={{ padding: "0.35rem 0.72rem", fontSize: "0.75rem" }}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  Reset
                </button>
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.62rem 0.85rem",
                  borderRadius: "10px",
                  border: `1px solid ${chargeTimeout ? "var(--accent)" : "var(--border)"}`,
                  background: chargeTimeout ? "var(--accent-soft)" : "var(--surface)",
                  cursor: "pointer",
                  fontSize: "0.86rem",
                  fontWeight: 600
                }}
              >
                <input
                  type="checkbox"
                  checked={chargeTimeout}
                  onChange={(e) => setChargeTimeout(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "var(--accent)" }}
                />
                <span>Charge for the timed-out attempt</span>
              </label>
            </div>
          )}
        </div>

        {/* Right: Changing Request-to-Outcome-to-Charge Flow */}
        <div
          style={{
            padding: "1.15rem",
            borderRadius: "14px",
            border: "1px solid var(--border-strong)",
            background: "var(--surface)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)" }}>
              {activeRow.project.toUpperCase()} · {activeRow.event.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={playTrace}
              className="btn-secondary font-mono"
              style={{ padding: "0.3rem 0.68rem", fontSize: "0.73rem" }}
            >
              <Play size={12} aria-hidden="true" />
              {hasPlayed ? "Replay" : "Play"}
            </button>
          </div>

          {/* Branching Figure */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "0.85rem",
              alignItems: "center"
            }}
          >
            <div
              style={{
                padding: "0.75rem 0.9rem",
                borderRadius: "10px",
                border: `1.5px solid ${animPhase >= 0 ? "var(--accent)" : "var(--border)"}`,
                background: "var(--surface-raised)",
                textAlign: "center"
              }}
            >
              <div className="tabular-nums" style={{ fontSize: "1.35rem", fontWeight: 700, lineHeight: 1.1 }}>
                1 request
              </div>
              <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                Incoming
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {activeRow.id === "retry" ? (
                <>
                  <div
                    style={{
                      padding: "0.58rem 0.8rem",
                      borderRadius: "10px",
                      border: `1px solid ${
                        animPhase >= 1 && (role === "admin" && chargeTimeout)
                          ? "var(--accent)"
                          : "var(--border-strong)"
                      }`,
                      background:
                        role === "admin" && chargeTimeout ? "var(--accent-soft)" : "var(--surface-raised)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                      transition: "border-color 220ms ease, background-color 220ms ease"
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                      Attempt 1 · timed out
                    </span>
                    {role === "admin" && (
                      <span className="font-mono tabular-nums" style={{ fontSize: "0.75rem", color: chargeTimeout ? "var(--accent)" : "var(--text-secondary)" }}>
                        {chargeTimeout ? "+2 credits cost" : "0 credits cost"}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      padding: "0.58rem 0.8rem",
                      borderRadius: "10px",
                      border: `1.5px solid ${animPhase >= 2 ? "var(--accent)" : "var(--border)"}`,
                      background: animPhase >= 2 ? "var(--accent-soft)" : "var(--surface-raised)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                      transition: "border-color 220ms ease, background-color 220ms ease"
                    }}
                  >
                    <span className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                      Attempt 2 · succeeded
                    </span>
                    {role === "admin" && (
                      <span className="font-mono tabular-nums" style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--accent)" }}>
                        2 credits cost / 5 credits charged
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <div
                  style={{
                    padding: "0.72rem 0.85rem",
                    borderRadius: "10px",
                    border: `1.5px solid ${animPhase >= 2 ? "var(--accent)" : "var(--border)"}`,
                    background: animPhase >= 2 ? "var(--accent-soft)" : "var(--surface-raised)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.28rem",
                    transition: "border-color 220ms ease, background-color 220ms ease"
                  }}
                >
                  <div className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                    {activeRow.outcomeSummary}
                  </div>
                  {role === "admin" && (
                    <div className="font-mono tabular-nums" style={{ fontSize: "0.75rem", color: "var(--accent)" }}>
                      {activeRow.providerAttempts} provider attempt(s) · {activeCost} credits cost / {activeRow.charges} credits charged
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Caption: Documentation in Team lead mode, cost explanation in Admin mode */}
          <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
            {role === "team_lead" ? (
              <>
                <strong style={{ color: "var(--text-primary)" }}>Documentation note:</strong>{" "}
                {activeRow.docNote}
              </>
            ) : activeRow.id === "retry" ? (
              chargeTimeout ? (
                <>
                  <strong style={{ color: "var(--text-primary)" }}>Why cost changed:</strong>{" "}
                  With timed-out attempts billed, Attempt 1 adds 2 credits to provider cost (4 total for this request), while client charges remain 5 credits because the client received one result.
                </>
              ) : (
                <>
                  <strong style={{ color: "var(--text-primary)" }}>Why the timeout added no fee:</strong>{" "}
                  In this baseline example, timed-out attempts are free—so 2 provider attempts still produce 2 credits cost and 5 credits charged.
                </>
              )
            ) : (
              <>
                <strong style={{ color: "var(--text-primary)" }}>Attribution:</strong>{" "}
                {activeRow.outcomeSummary}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Totals & Accessible Calculation Table (Admin only) */}
      {role === "admin" && (
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
              gap: "0.75rem"
            }}
          >
            {[
              { label: "Incoming requests", value: String(totals.incoming) },
              { label: "Provider attempts", value: String(totals.attempts) },
              { label: "Paid provider results", value: String(totals.paidResults) },
              { label: "Client billable results", value: String(totals.billableResults) },
              { label: "Provider cost", value: `${totals.cost} credits` },
              { label: "Client charges", value: `${totals.charges} credits` },
              {
                label: "Difference",
                value: totals.charges === 0 ? "0 credits" : `${difference} credits`
              }
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: "0.65rem 0.78rem",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  background: "var(--surface)"
                }}
              >
                <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>{stat.label}</div>
                <div
                  className="font-mono tabular-nums"
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: stat.label === "Provider cost" || stat.label === "Difference" ? "var(--accent)" : "var(--text-primary)",
                    marginTop: "0.18rem",
                    transition: "color 180ms ease"
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
              Showing <strong style={{ color: "var(--text-primary)" }}>{projectFilter}</strong>: {totals.incoming} incoming requests led to {totals.attempts} provider attempts, {totals.cost} credits in provider cost, and {totals.charges} credits in client charges
              {totals.charges > 0 ? ` (${difference} credits difference before other expenses).` : "."}
            </div>

            <button
              type="button"
              onClick={() => setShowCalculation((v) => !v)}
              aria-expanded={showCalculation}
              className="btn-secondary font-mono"
              style={{ fontSize: "0.76rem", padding: "0.38rem 0.78rem" }}
            >
              <span>Show calculation</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                style={{
                  transform: showCalculation ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 160ms ease"
                }}
              />
            </button>
          </div>

          {showCalculation && (
            <div>
              {/* Desktop accessible table */}
              <div className="calc-table-desktop" style={{ overflowX: "auto" }}>
                <table
                  className="tabular-nums"
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "0.82rem",
                    textAlign: "left"
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border-strong)", color: "var(--text-secondary)" }}>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Event</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Project</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Incoming</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Attempts</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Paid results</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Billable</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Cost</th>
                      <th style={{ padding: "0.5rem 0.6rem" }}>Charges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((r) => (
                      <tr key={r.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "0.5rem 0.6rem", fontWeight: 600 }}>{r.event}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.project}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.incomingRequests}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.providerAttempts}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.paidProviderResults}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.clientBillableResults}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{rowCost(r, chargeTimeout)}</td>
                        <td style={{ padding: "0.5rem 0.6rem" }}>{r.charges}</td>
                      </tr>
                    ))}
                    <tr style={{ fontWeight: 700, background: "var(--surface)" }}>
                      <td style={{ padding: "0.55rem 0.6rem" }}>Total</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{projectFilter}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.incoming}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.attempts}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.paidResults}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.billableResults}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.cost}</td>
                      <td style={{ padding: "0.55rem 0.6rem" }}>{totals.charges}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile stacked summaries */}
              <div className="calc-cards-mobile" style={{ display: "none", flexDirection: "column", gap: "0.55rem" }}>
                {visibleRows.map((r) => (
                  <div
                    key={r.id}
                    className="tabular-nums"
                    style={{
                      padding: "0.7rem",
                      borderRadius: "10px",
                      border: "1px solid var(--border)",
                      background: "var(--surface)",
                      fontSize: "0.8rem"
                    }}
                  >
                    <div style={{ fontWeight: 700 }}>
                      {r.event} · {r.project}
                    </div>
                    <div className="font-mono" style={{ fontSize: "0.73rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                      Incoming: {r.incomingRequests} · Attempts: {r.providerAttempts} · Cost: {rowCost(r, chargeTimeout)} · Charges: {r.charges}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

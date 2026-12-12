import { useState } from "react";
import { Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Alert,
  MetricTile,
  Panel,
  PanelBody,
  PathwayActivationBanner,
  RiskScoreBadge,
  StatusBadge,
  SurgicalSafetyChecklist,
  SystemState,
  type SafetyChecklistPhase,
} from "../../design-system";
import { OT_CASES } from "../../data/mock-operations";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";

/**
 * Surgical & critical care workspace (M05 · D05): theatre list and
 * the WHO-style three-phase safety checklist — the one genuinely
 * new pattern in this cluster. A phase cannot complete until every
 * item is checked; the gate is the safety feature, so it stays.
 * ICU severity reuses RiskScoreBadge rather than a new colour scale.
 */

const INITIAL_PHASES: SafetyChecklistPhase[] = [
  {
    id: "sign-in",
    label: "Sign-In",
    status: "current",
    items: [
      { id: "identity", label: "Patient identity and procedure confirmed", checked: true },
      { id: "consent", label: "Consent verified and documented", checked: true },
      { id: "site", label: "Site and side marked", checked: false },
      { id: "anaesthesia", label: "Anaesthesia safety check complete", checked: false },
    ],
  },
  {
    id: "time-out",
    label: "Time-Out",
    status: "upcoming",
    items: [
      { id: "introductions", label: "Team introductions complete", checked: false },
      { id: "site-aloud", label: "Surgical site and side confirmed aloud", checked: false },
      { id: "antibiotic", label: "Antibiotic prophylaxis given within 60 min", checked: false },
    ],
  },
  {
    id: "sign-out",
    label: "Sign-Out",
    status: "upcoming",
    items: [
      { id: "specimen", label: "Specimens labelled and handed over", checked: false },
      { id: "instruments", label: "Instrument and sponge counts correct", checked: false },
      { id: "debrief", label: "Recovery concerns communicated", checked: false },
    ],
  },
];

const OT_TONES: Record<string, "success" | "information" | "warning" | "neutral"> = {
  "in-progress": "information",
  next: "neutral",
  completed: "success",
  delayed: "warning",
};

export function SurgicalPage() {
  const { role } = useSession();
  const [phases, setPhases] = useState<SafetyChecklistPhase[]>(INITIAL_PHASES);
  const activeRole = role ?? "receptionist";

  if (!hasPermission(activeRole, "surgical.view")) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Surgical & critical care is restricted"
          description="Your role does not include theatre or ICU access in this prototype. The checklist remains gated for authorised clinical roles."
        />
      </div>
    );
  }

  const allComplete = phases.every((p) => p.status === "complete");

  function handleToggle(phaseId: string, itemId: string) {
    setPhases((prev) =>
      prev.map((phase) =>
        phase.id !== phaseId
          ? phase
          : {
              ...phase,
              items: phase.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item,
              ),
            },
      ),
    );
  }

  function handleCompletePhase(phaseId: string) {
    setPhases((prev) => {
      const index = prev.findIndex((p) => p.id === phaseId);
      return prev.map((phase, i) => {
        if (i === index) return { ...phase, status: "complete" as const };
        if (i === index + 1) return { ...phase, status: "current" as const };
        return phase;
      });
    });
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title row" style={{ gap: 8 }}>
            <Scissors size={20} aria-hidden="true" /> Surgical &amp; critical care
          </h1>
          <p className="page-subtitle">
            Theatre list, WHO safety checklist and ICU severity · D05 · M05 · OT 1–2 (demo)
          </p>
        </div>
        <Link to="/research" className="spine-button" data-variant="secondary" data-size="sm">
          Research pack
        </Link>
      </div>

      <PathwayActivationBanner
        pathway="Rapid Response"
        status="active"
        activatedAt="14:02"
        criteria="Early Warning Score 7 — new-onset hypotension, HDU Bed 1. Same activation semantics as an ED pathway trigger."
        style={{ marginBottom: 16 }}
      />

      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <MetricTile label="Cases today (demo)" value={String(OT_CASES.length)} />
        <MetricTile label="In progress / next" value={`${OT_CASES.filter((c) => c.status === "in-progress" || c.status === "next").length}`} />
        <div className="stat-grid" style={{ gridTemplateColumns: "1fr" }}>
          <RiskScoreBadge label="SOFA score" score="9" level="high" />
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 16,
          alignItems: "start",
        }}
      >
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>
              Today&apos;s theatre list
            </p>
            <div className="table-scroll">
              <table className="app-table" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th><span>Theatre · Time</span></th>
                    <th><span>Patient · Procedure</span></th>
                    <th><span>Surgeon</span></th>
                    <th><span>Status</span></th>
                  </tr>
                </thead>
                <tbody>
                  {OT_CASES.map((c) => (
                    <tr key={c.id}>
                      <td className="mono-num cell-strong">
                        {c.theatre}
                        <span className="preview-meta" style={{ display: "block" }}>{c.scheduled}</span>
                      </td>
                      <td>
                        {c.patient}
                        <span className="preview-meta" style={{ display: "block" }}>{c.procedure}</span>
                      </td>
                      <td>{c.surgeon}</td>
                      <td>
                        <StatusBadge tone={OT_TONES[c.status]} showDot>
                          {c.status.replace("-", " ")}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="m-0 mt-3 text-xs text-[color:var(--ink-tertiary)]">
              ICU severity (SOFA/APACHE) reuses RiskScoreBadge — a numeric score is
              not a new colour scale. Rapid Response and ICU transfer reuse the
              same pathway-activation semantics as ED triggers.
            </p>
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>
              WHO safety checklist · OT 1 · Meera Nair
            </p>
            <SurgicalSafetyChecklist
              phases={phases}
              onItemToggle={handleToggle}
              onCompletePhase={handleCompletePhase}
            />
            {allComplete ? (
              <div style={{ marginTop: 12 }}>
                <Alert tone="success" title="Checklist complete">
                  Sign-In, Time-Out and Sign-Out are all recorded for this case.
                  The audit trail keeps who completed each phase and when.
                </Alert>
              </div>
            ) : (
              <p className="m-0 mt-3 text-xs text-[color:var(--ink-tertiary)]">
                Each phase completes only when every item is checked — try it:
                tick the remaining Sign-In items.
              </p>
            )}
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}

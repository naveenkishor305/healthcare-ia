import { useMemo } from "react";
import { BedDouble } from "lucide-react";
import { Link } from "react-router-dom";
import {
  MetricTile,
  Panel,
  PanelBody,
  ProcessStageTracker,
  RiskScoreBadge,
  StatusBadge,
  SystemState,
  type ProcessStage,
} from "../../design-system";
import { WARD_BEDS, type WardBed } from "../../data/mock-operations";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";

/**
 * Inpatient wards workspace (M04 · D04): bed board, fall-risk
 * context and discharge readiness as an explicit process tracker.
 * A bed is only "ready" when cleaning/turnaround is recorded —
 * state is visible, never assumed.
 */

const BED_STATE: Record<WardBed["state"], { label: string; tone: "neutral" | "information" | "success" | "warning" }> = {
  occupied: { label: "Occupied", tone: "neutral" },
  "ready-for-discharge": { label: "Ready for discharge", tone: "success" },
  cleaning: { label: "Cleaning", tone: "warning" },
  ready: { label: "Ready", tone: "information" },
};

const DISCHARGE_STAGES: ProcessStage[] = [
  { id: "decision", label: "Decision made", status: "complete" },
  { id: "meds", label: "Discharge meds signed", status: "current" },
  { id: "summary", label: "Summary issued", status: "upcoming" },
  { id: "transport", label: "Patient leaves ward", status: "upcoming" },
];

export function InpatientPage() {
  const { role } = useSession();
  const activeRole = role ?? "receptionist";

  const occupied = useMemo(() => WARD_BEDS.filter((b) => b.state === "occupied" || b.state === "ready-for-discharge").length, []);

  if (!hasPermission(activeRole, "inpatient.view")) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Inpatient wards are restricted"
          description="Your role does not include inpatient access in this prototype."
        />
      </div>
    );
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title row" style={{ gap: 8 }}>
            <BedDouble size={20} aria-hidden="true" /> Inpatient wards
          </h1>
          <p className="page-subtitle">
            Bed board, precautions and discharge readiness · D04 · M04 · Ward 4B &amp; HDU (demo)
          </p>
        </div>
        <Link to="/research" className="spine-button" data-variant="secondary" data-size="sm">
          Research pack
        </Link>
      </div>

      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <MetricTile label="Beds occupied (demo)" value={`${occupied} / ${WARD_BEDS.length}`} comparison="2 wards shown" />
        <MetricTile label="Ready for discharge" value={String(WARD_BEDS.filter((b) => b.state === "ready-for-discharge").length)} />
        <MetricTile label="Turnaround (cleaning)" value={String(WARD_BEDS.filter((b) => b.state === "cleaning").length)} comparison="bed returns only after cleaning is recorded" />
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
              Bed board
            </p>
            <div className="table-scroll">
              <table className="app-table" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th><span>Bed</span></th>
                    <th><span>Patient</span></th>
                    <th><span>Fall risk</span></th>
                    <th><span>State</span></th>
                  </tr>
                </thead>
                <tbody>
                  {WARD_BEDS.map((b) => (
                    <tr key={b.id}>
                      <td className="cell-strong">{b.bed}</td>
                      <td>
                        {b.patient}
                        {b.consultant !== "—" ? (
                          <span className="preview-meta" style={{ display: "block" }}>{b.consultant}</span>
                        ) : null}
                      </td>
                      <td>
                        <RiskScoreBadge
                          label="Fall risk"
                          level={b.fallRisk === "high" ? "high" : b.fallRisk}
                        />
                      </td>
                      <td>
                        <StatusBadge tone={BED_STATE[b.state].tone} showDot>
                          {BED_STATE[b.state].label}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>
              Discharge readiness · Arjun Menon, Ward 4B Bed 2
            </p>
            <ProcessStageTracker stages={DISCHARGE_STAGES} />
            <p className="mt-3 text-sm text-[color:var(--ink-secondary)]" style={{ marginBottom: 0 }}>
              Discharge medication signature is the current step. The bed stays
              occupied — and the patient stays on the ward list — until the
              final stage is recorded. Unaccepted handoffs return to the queue,
              they never disappear after being sent.
            </p>
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}

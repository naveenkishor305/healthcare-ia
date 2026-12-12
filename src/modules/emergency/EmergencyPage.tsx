import { Siren } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AcuityBadge,
  Button,
  MetricTile,
  Panel,
  PanelBody,
  PathwayActivationBanner,
  ReassessmentTimer,
  StatusBadge,
  SystemState,
} from "../../design-system";
import { ED_PATIENTS } from "../../data/mock-operations";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { useToast } from "../../state/ToastContext";

/**
 * Emergency & trauma workspace (M03 · D03). One acuity scale across
 * ESI/CTAS/Manchester — numeral and urgency word always shown
 * together, never colour alone. Time-critical pathways interrupt
 * the workflow as activations, distinct from triage classification.
 */
export function EmergencyPage() {
  const { role } = useSession();
  const { showToast } = useToast();
  const activeRole = role ?? "receptionist";

  if (!hasPermission(activeRole, "emergency.view")) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Emergency department is restricted"
          description="Your role does not include emergency access. The ED board is visible to clinical and front-office roles in this prototype."
        />
      </div>
    );
  }

  const immediate = ED_PATIENTS.filter((p) => p.level <= 2).length;
  const overdue = ED_PATIENTS.filter((p) => p.reassessInMinutes <= 0).length;

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title row" style={{ gap: 8 }}>
            <Siren size={20} aria-hidden="true" /> Emergency &amp; trauma
          </h1>
          <p className="page-subtitle">
            Triage board, reassessment timers and pathway activations · D03 · M03 · ESI / CTAS / Manchester on one scale
          </p>
        </div>
        <Link to="/research" className="spine-button" data-variant="secondary" data-size="sm">
          Research pack
        </Link>
      </div>

      <PathwayActivationBanner
        pathway="Trauma"
        activationLevel="Level I"
        activatedAt="10:32"
        criteria="High-speed collision, unstable vitals on EMS handover. Trauma team mobilized to Resus Bay 1."
        style={{ marginBottom: 16 }}
        action={
          <Button size="sm" variant="critical" onClick={() => showToast("Trauma team mobilized (demo).")}>
            Mobilize team
          </Button>
        }
      />

      <div className="stat-grid" style={{ marginBottom: 16 }}>
        <MetricTile label="Patients in ED (demo)" value={String(ED_PATIENTS.length)} />
        <MetricTile label="ESI/CTAS 1–2 (immediate)" value={String(immediate)} />
        <MetricTile label="Reassessment overdue" value={String(overdue)} comparison="overdue timers stay visible until reassessed" />
      </div>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>
            Triage board · Hover to inspect, timers never hide
          </p>
          <div className="table-scroll">
            <table className="app-table">
              <thead>
                <tr>
                  <th><span>Patient</span></th>
                  <th><span>Presentation</span></th>
                  <th><span>Acuity</span></th>
                  <th><span>Reassessment</span></th>
                  <th><span>Location</span></th>
                </tr>
              </thead>
              <tbody>
                {ED_PATIENTS.map((p) => (
                  <tr key={p.id}>
                    <td className="cell-strong">{p.name}</td>
                    <td>{p.presentation}</td>
                    <td>
                      <AcuityBadge level={p.level} protocol={p.protocol} />
                    </td>
                    <td>
                      <ReassessmentTimer dueInMinutes={p.reassessInMinutes} />
                    </td>
                    <td>
                      <StatusBadge tone={p.level <= 2 ? "critical" : "neutral"} showDot>
                        {p.location}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="m-0 mt-3 text-xs text-[color:var(--ink-tertiary)]">
            Acuity is never colour alone: the numeral, protocol and urgency word travel together
            (Spine Emergency &amp; Trauma pattern). Overdue reassessments remain on the board until
            a clinician reassesses and documents.
          </p>
        </PanelBody>
      </Panel>
    </div>
  );
}

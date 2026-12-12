import { useMemo } from "react";
import { CalendarClock, ClipboardList, UserPlus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { MetricTile, Panel, PanelBody, StatusBadge, Timeline } from "../../design-system";
import { ROLE_DEFS, hasPermission } from "../../data/roles";
import { doctorById } from "../../data/staff";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useClinical } from "../../state/ClinicalContext";
import { AiShiftBrief } from "./AiShiftBrief";
import {
  ACTIVITY_TONE_MAP,
  PATIENT_STATUS_LABELS,
  PATIENT_STATUS_TONES,
  formatDateTime,
  fullName,
} from "../../utils/format";

/** Role-aware landing view. Kept deliberately light for this phase. */
export function OverviewPage() {
  const { role } = useSession();
  const { patients: allPatients, loading } = usePatients();
  const { orders } = useClinical();
  const patients = useMemo(() => allPatients.filter((p) => !p.archived), [allPatients]);
  const roleDef = ROLE_DEFS[role ?? "receptionist"];

  const inpatients = patients.filter((p) => p.status === "inpatient");
  const emergency = patients.filter((p) => p.status === "emergency");
  const outpatient = patients.filter((p) => p.status === "outpatient");

  const recentRegistrations = [...patients]
    .sort((a, b) => b.registeredAt.localeCompare(a.registeredAt))
    .slice(0, 5);

  const upcomingAppointments = patients
    .flatMap((p) =>
      p.visits
        .filter((v) => v.status === "scheduled")
        .map((v) => ({ patient: p, visit: v })),
    )
    .sort((a, b) => a.visit.date.localeCompare(b.visit.date))
    .slice(0, 4);

  const criticalPending = orders.filter(
    (o) => o.result?.flag === "critical" && !o.result.acknowledgedBy,
  ).length;
  const severeAllergyRecords = patients.filter((p) =>
    p.allergies.some((a) => a.severity === "severe"),
  ).length;

  const briefLines = [
    `${inpatients.length} inpatients, ${emergency.length} emergency active and ${outpatient.length} outpatients in the current demo census.`,
    criticalPending > 0
      ? `${criticalPending} critical result${criticalPending === 1 ? " is" : "s are"} awaiting acknowledgement — check the Clinical worklist first.`
      : "No critical results are awaiting acknowledgement right now.",
    upcomingAppointments.length > 0
      ? `${upcomingAppointments.length} upcoming appointment${upcomingAppointments.length === 1 ? "" : "s"} in the next schedule shown below.`
      : "No scheduled appointments in the current demo data.",
    severeAllergyRecords > 0
      ? `${severeAllergyRecords} record${severeAllergyRecords === 1 ? "" : "s"} carry a severe allergy — identity and allergy checks stay anchored on every screen.`
      : "No severe allergies flagged in the current census.",
  ];

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Good day, {roleDef.name.toLowerCase()}</h1>
          <p className="page-subtitle">
            Hospital operations overview — demo workspace with seeded records.
          </p>
        </div>
        <div className="quick-actions">
          {hasPermission(role ?? "receptionist", "patients.register") ? (
            <Link to="/app/patients/register" className="spine-button" data-variant="primary">
              <UserPlus size={15} aria-hidden="true" />
              <span>Register patient</span>
            </Link>
          ) : null}
          <Link to="/app/patients" className="spine-button" data-variant="secondary">
            <Users size={15} aria-hidden="true" />
            <span>Find patient</span>
          </Link>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <AiShiftBrief lines={briefLines} />
      </div>

      <section aria-label="Census" style={{ marginBottom: 24 }}>
        {loading ? (
          <div className="stat-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton-line" style={{ height: 92 }} />
            ))}
          </div>
        ) : (
          <div className="stat-grid">
            <MetricTile label="Inpatients" value={String(inpatients.length)} />
            <MetricTile label="Outpatients" value={String(outpatient.length)} />
            <MetricTile label="Emergency active" value={String(emergency.length)} />
          </div>
        )}
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
              <Users size={12} aria-hidden="true" /> Recent registrations
            </p>
            {recentRegistrations.map((p) => (
              <div key={p.mrn} className="spread" style={{ padding: "9px 0", borderTop: "1px solid var(--border-subtle)" }}>
                <Link to={`/app/patients/${p.mrn}`} className="cell-strong cell-link truncate">
                  {fullName(p)}
                </Link>
                <StatusBadge tone={PATIENT_STATUS_TONES[p.status]} showDot>
                  {PATIENT_STATUS_LABELS[p.status]}
                </StatusBadge>
              </div>
            ))}
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
              <CalendarClock size={12} aria-hidden="true" /> Next appointments
            </p>
            {upcomingAppointments.length === 0 ? (
              <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">No scheduled appointments.</p>
            ) : (
              upcomingAppointments.map(({ patient, visit }) => (
                <div key={visit.id} style={{ padding: "9px 0", borderTop: "1px solid var(--border-subtle)" }}>
                  <p className="m-0 text-sm font-semibold text-[color:var(--ink-primary)]">
                    {fullName(patient)}
                  </p>
                  <p className="m-0 text-xs text-[color:var(--ink-tertiary)]">
                    {formatDateTime(visit.date)} · {doctorById(visit.doctorId)?.name ?? visit.department}
                  </p>
                </div>
              ))
            )}
          </PanelBody>
        </Panel>
      </div>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
            <ClipboardList size={12} aria-hidden="true" /> Latest record activity
          </p>
          <Timeline
            entries={patients
              .flatMap((p) =>
                p.activity.slice(0, 1).map((a) => ({
                  id: a.id,
                  timestamp: `${formatDateTime(a.at)} · ${fullName(p)}`,
                  actor: a.actor,
                  description: a.description,
                  tone: a.tone ? ACTIVITY_TONE_MAP[a.tone] : undefined,
                })),
              )
              .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
              .slice(0, 6)}
          />
        </PanelBody>
      </Panel>
    </div>
  );
}

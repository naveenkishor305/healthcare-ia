import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { Panel, PanelBody, StatusBadge } from "../../design-system";
import type { Patient } from "../../types/patient";
import type { Diagnosis, DiagnosticOrder, VitalsReading } from "../../types/clinical";
import {
  PATIENT_STATUS_LABELS,
  calculateAge,
  formatDateTime,
  fullName,
} from "../../utils/format";

/**
 * AI record summary (draft).
 *
 * Deterministic, local summarisation of the visible record —
 * conditions, allergies, active medication, latest vitals with
 * rule-based attention flags, unacknowledged critical results and
 * diagnoses. No external model is called in this prototype: the
 * panel demonstrates the Spine provenance contract for AI output
 * (labelled draft, source-traced, clinician must verify) without
 * inventing clinical judgement. It never diagnoses.
 */
export function AiRecordSummary({
  patient,
  vitals,
  orders,
  diagnoses,
}: {
  patient: Patient;
  vitals: VitalsReading[];
  orders: DiagnosticOrder[];
  diagnoses: Diagnosis[];
}) {
  const summary = useMemo(() => {
    const latestVitals = [...vitals].sort((a, b) => b.recordedAt.localeCompare(a.recordedAt))[0];
    const activeMeds = patient.medications.filter((m) => m.status === "active");
    const severeAllergies = patient.allergies.filter((a) => a.severity === "severe");
    const criticalPending = orders.filter(
      (o) => o.result?.flag === "critical" && !o.result.acknowledgedBy,
    );

    const flags: string[] = [];
    if (latestVitals) {
      if (latestVitals.spo2 < 94) flags.push(`SpO₂ ${latestVitals.spo2}% is below the 94% check threshold — verify probe placement and reassess.`);
      if (latestVitals.heartRate > 110) flags.push(`Heart rate ${latestVitals.heartRate}/min is elevated — correlate with pain, fever and medication.`);
      if (latestVitals.heartRate > 0 && latestVitals.heartRate < 50) flags.push(`Heart rate ${latestVitals.heartRate}/min is low — review medication and repeat measurement.`);
      if (latestVitals.temperatureC >= 38.5) flags.push(`Temperature ${latestVitals.temperatureC}°C indicates fever — review infection screen and antipyretics.`);
      if (latestVitals.systolic >= 140 || latestVitals.systolic < 90) flags.push(`Blood pressure ${latestVitals.systolic}/${latestVitals.diastolic} mmHg needs a repeat reading before acting on it.`);
      if (latestVitals.painScore >= 7) flags.push(`Pain score ${latestVitals.painScore}/10 is high — analgesia review may be due.`);
    }

    const sentence = [
      `${fullName(patient)}, ${calculateAge(patient.dateOfBirth)} years, ${PATIENT_STATUS_LABELS[patient.status].toLowerCase()} encounter.`,
      patient.conditions.length > 0
        ? `Recorded conditions: ${patient.conditions.join(", ")}.`
        : "No conditions recorded yet.",
      activeMeds.length > 0
        ? `${activeMeds.length} active medication${activeMeds.length === 1 ? "" : "s"} (${activeMeds.slice(0, 3).map((m) => m.name).join(", ")}${activeMeds.length > 3 ? "…" : ""}).`
        : "No active medications.",
      latestVitals
        ? `Latest vitals ${formatDateTime(latestVitals.recordedAt)}: BP ${latestVitals.systolic}/${latestVitals.diastolic}, HR ${latestVitals.heartRate}/min, SpO₂ ${latestVitals.spo2}%, temp ${latestVitals.temperatureC}°C.`
        : "No vitals recorded yet.",
    ].join(" ");

    return { sentence, flags, severeAllergies, criticalPending, diagnoses, activeMeds };
  }, [patient, vitals, orders, diagnoses]);

  return (
    <Panel elevation="flat">
      <PanelBody>
        <div className="spread" style={{ alignItems: "flex-start", marginBottom: 10 }}>
          <p className="section-label row" style={{ margin: 0, gap: 6 }}>
            <Sparkles size={12} aria-hidden="true" /> AI record summary
          </p>
          <StatusBadge tone="restricted" showDot>
            Draft — clinician review required
          </StatusBadge>
        </div>

        <p className="m-0 text-sm leading-relaxed text-[color:var(--ink-secondary)]">
          {summary.sentence}
        </p>

        <ul className="ai-list">
          {summary.severeAllergies.length > 0 ? (
            <li>
              <strong>Severe allergy:</strong>{" "}
              {summary.severeAllergies.map((a) => `${a.substance} (${a.reaction})`).join(", ")} —
              verify before prescribing or dispensing.
            </li>
          ) : null}
          {summary.flags.map((flag) => (
            <li key={flag}>{flag}</li>
          ))}
          {summary.criticalPending.map((o) => (
            <li key={o.id}>
              <strong>Unacknowledged critical result:</strong> {o.name} — {o.result?.summary}.
            </li>
          ))}
          {summary.diagnoses.length > 0 ? (
            <li>
              <strong>Diagnoses on record:</strong>{" "}
              {summary.diagnoses.map((d) => d.text).join(" · ")}.
            </li>
          ) : (
            <li>No diagnoses recorded yet — the record may be incomplete.</li>
          )}
        </ul>

        <p className="m-0 mt-3 text-xs text-[color:var(--ink-tertiary)]">
          Provenance: generated locally from this record (conditions, allergies,
          medication, latest vitals, results, diagnoses). Verify every line
          against the source sections below before acting. This draft is not a
          diagnosis and does not replace clinical review.
        </p>
      </PanelBody>
    </Panel>
  );
}

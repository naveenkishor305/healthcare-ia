import { useMemo, useState } from "react";
import { Pill, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Alert,
  Button,
  MetricTile,
  StatusBadge,
  SystemState,
} from "../../design-system";
import { Dialog } from "../../components/Dialog";
import { hasPermission } from "../../data/roles";
import { doctorById } from "../../data/staff";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useToast } from "../../state/ToastContext";
import { calculateAge, formatDateTime, fullName, initialsOf } from "../../utils/format";
import type { Medication, Patient } from "../../types/patient";

type StageFilter = "queue" | "dispensed" | "all-active";

const STAGE_TABS: Array<[StageFilter, string]> = [
  ["queue", "Dispensing queue"],
  ["dispensed", "Dispensed"],
  ["all-active", "All active"],
];

interface QueueRow {
  patient: Patient;
  med: Medication;
}

export function PharmacyWorklistPage() {
  const { role } = useSession();
  const { patients, loading } = usePatients();
  const { dispenseMedication } = usePatients();
  const { showToast } = useToast();

  const [stage, setStage] = useState<StageFilter>("queue");
  const [confirming, setConfirming] = useState<QueueRow | null>(null);

  const canDispense = hasPermission(role ?? "receptionist", "pharmacy.dispense");
  const canView = hasPermission(role ?? "receptionist", "pharmacy.view");
  const actor = "Dispensing Pharmacist";

  const rows = useMemo<QueueRow[]>(() => {
    const list: QueueRow[] = [];
    for (const patient of patients) {
      if (patient.archived) continue;
      for (const med of patient.medications) {
        if (med.status !== "active") continue;
        if (stage === "queue" && med.dispensedBy) continue;
        if (stage === "dispensed" && !med.dispensedBy) continue;
        list.push({ patient, med });
      }
    }
    return list.sort((a, b) => {
      if (Boolean(a.med.allergyAlert) !== Boolean(b.med.allergyAlert)) {
        return a.med.allergyAlert ? -1 : 1;
      }
      return (b.med.dispensedAt ?? b.med.startDate).localeCompare(a.med.dispensedAt ?? a.med.startDate);
    });
  }, [patients, stage]);

  const awaiting = rows.filter(({ med }) => !med.dispensedBy);
  const today = new Date().toISOString().slice(0, 10);
  const dispensedToday = rows.filter(
    ({ med }) => med.dispensedAt?.slice(0, 10) === today,
  ).length;
  const allergyQueue = awaiting.filter(({ med }) => med.allergyAlert).length;

  if (!canView) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Pharmacy workspace is restricted"
          description="The dispensing queue is available to pharmacy staff. Prescriptions are managed by prescribers within each clinical record."
          action={
            <Link to="/app" className="spine-button" data-variant="primary">
              <span>Back to overview</span>
            </Link>
          }
        />
      </div>
    );
  }

  function handleDispense(row: QueueRow) {
    dispenseMedication(row.patient.mrn, row.med.id, actor);
    setConfirming(null);
    showToast(`Dispensed: ${row.med.name} for ${fullName(row.patient)}.`);
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pharmacy</h1>
          <p className="page-subtitle">
            Prescription verification and dispensing queue with allergy context.
          </p>
        </div>
      </div>

      <section aria-label="Pharmacy summary" style={{ marginBottom: 20 }}>
        {loading ? (
          <div className="stat-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton-line" style={{ height: 84 }} />
            ))}
          </div>
        ) : (
          <div className="stat-grid">
            <MetricTile label="Awaiting dispensing" value={String(awaiting.length)} />
            <MetricTile label="Dispensed today" value={String(dispensedToday)} />
            <MetricTile label="Allergy overrides in queue" value={String(allergyQueue)} />
          </div>
        )}
      </section>

      <div className="list-toolbar" role="tablist" aria-label="Stage filter">
        {STAGE_TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={stage === id}
            className="spine-segmented-control__item"
            data-active={stage === id}
            onClick={() => setStage(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="result-summary" role="status">
        {loading
          ? "Loading prescriptions…"
          : `${rows.length} ${rows.length === 1 ? "prescription" : "prescriptions"} · allergy-flagged first`}
      </p>

      {loading ? (
        <div className="table-scroll" style={{ marginTop: 12 }}>
          <table className="app-table">
            <tbody aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <tr key={i}>
                  <td colSpan={6} style={{ padding: 0 }}>
                    <div className="skeleton-line" style={{ height: 40, margin: "8px 14px" }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : rows.length === 0 ? (
        <div style={{ marginTop: 12 }}>
          <SystemState
            kind={stage === "dispensed" ? "no-results" : "empty"}
            title={
              stage === "dispensed"
                ? "Nothing dispensed yet today"
                : "The dispensing queue is clear"
            }
            description={
              stage === "dispensed"
                ? "Dispensed prescriptions will be listed here with pharmacist and time."
                : "New prescriptions from clinicians appear here for verification and dispensing."
            }
          />
        </div>
      ) : (
        <div className="table-scroll" style={{ marginTop: 12 }}>
          <table className="app-table">
            <thead>
              <tr>
                <th style={{ minWidth: 210 }}>Medication</th>
                <th style={{ minWidth: 190 }}>Patient</th>
                <th style={{ width: 150 }}>Prescriber</th>
                <th style={{ width: 130 }}>Started</th>
                <th style={{ width: 130 }}>Status</th>
                <th style={{ width: 190 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ patient, med }) => {
                return (
                  <tr key={`${patient.mrn}-${med.id}`}>
                    <td>
                      <span className="cell-strong block">{med.name}</span>
                      <span className="text-xs text-[color:var(--ink-tertiary)]">
                        {med.dose} · {med.route} · {med.frequency}
                      </span>
                      {med.allergyAlert ? (
                        <span className="row" style={{ gap: 4, marginTop: 4 }}>
                          <ShieldAlert size={12} aria-hidden="true" style={{ color: "var(--warning)" }} />
                          <span className="text-xs" style={{ color: "var(--warning)" }}>
                            Allergy override by prescriber
                          </span>
                        </span>
                      ) : null}
                    </td>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <span
                          className="initials"
                          style={{ width: 30, height: 30, fontSize: 11 }}
                          aria-hidden="true"
                        >
                          {initialsOf(patient)}
                        </span>
                        <span className="min-w-0">
                          <Link
                            to={`/app/clinical/${patient.mrn}`}
                            className="cell-strong cell-link block truncate"
                            title="Open clinical record"
                          >
                            {fullName(patient)}
                          </Link>
                          <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">
                            {patient.mrn} · {calculateAge(patient.dateOfBirth)}y
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">
                      {doctorById(med.prescriberId)?.name ?? "—"}
                    </td>
                    <td className="whitespace-nowrap">{med.startDate}</td>
                    <td>
                      {med.dispensedBy ? (
                        <div className="stack" style={{ gap: 4 }}>
                          <StatusBadge tone="success" showDot>
                            Dispensed
                          </StatusBadge>
                          <span className="text-xs text-[color:var(--ink-tertiary)]">
                            {formatDateTime(med.dispensedAt ?? "")} by {med.dispensedBy}
                          </span>
                        </div>
                      ) : med.status === "stopped" ? (
                        <StatusBadge tone="neutral" showDot>
                          Stopped
                        </StatusBadge>
                      ) : (
                        <StatusBadge tone="information" showDot>
                          Awaiting dispensing
                        </StatusBadge>
                      )}
                    </td>
                    <td>
                      {!med.dispensedBy && med.status === "active" ? (
                        canDispense ? (
                          <Button
                            size="sm"
                            startIcon={<Pill size={13} aria-hidden="true" />}
                            onClick={() =>
                              med.allergyAlert ? setConfirming({ patient, med }) : handleDispense({ patient, med })
                            }
                          >
                            Verify &amp; dispense
                          </Button>
                        ) : (
                          <span className="text-xs text-[color:var(--ink-tertiary)]">
                            Pharmacist action
                          </span>
                        )
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {confirming ? (
        <Dialog
          narrow
          title={`Dispense ${confirming.med.name}?`}
          description={`${fullName(confirming.patient)} · ${confirming.med.dose} ${confirming.med.route} ${confirming.med.frequency}`}
          onClose={() => setConfirming(null)}
        >
          <Alert tone="warning" title="Allergy override prescription">
            {confirming.med.allergyAlert
              ? "The prescriber overrode a recorded allergy. Confirm patient counseling on the allergy before dispensing."
              : "Verify the prescription details before dispensing."}
          </Alert>
          <div className="dialog-actions" style={{ paddingTop: 4 }}>
            <Button variant="secondary" onClick={() => setConfirming(null)}>
              Cancel
            </Button>
            <Button onClick={() => handleDispense(confirming)}>Confirm dispense</Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

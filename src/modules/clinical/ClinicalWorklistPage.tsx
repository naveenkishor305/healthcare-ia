import { useMemo, useState } from "react";
import { Activity, FlaskConical, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { AcuityBadge, MetricTile, StatusBadge, SystemState } from "../../design-system";
import { hasPermission } from "../../data/roles";
import { doctorById } from "../../data/staff";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useClinical } from "../../state/ClinicalContext";
import type { Patient } from "../../types/patient";
import {
  PATIENT_STATUS_LABELS,
  calculateAge,
  fullName,
  initialsOf,
} from "../../utils/format";

type EncounterFilter = "active" | "er" | "ipd" | "opd" | "all";

function encounterType(p: Patient): "ER" | "IPD" | "OPD" | null {
  if (p.status === "emergency") return "ER";
  if (p.status === "inpatient") return "IPD";
  if (p.status === "outpatient" || p.status === "registered") return "OPD";
  return null;
}

export function ClinicalWorklistPage() {
  const { role } = useSession();
  const { patients, loading } = usePatients();
  const { orders, loading: clinicalLoading } = useClinical();
  const [filter, setFilter] = useState<EncounterFilter>("active");

  const busy = loading || clinicalLoading;

  const rows = useMemo(() => {
    return patients
      .filter((p) => !p.archived)
      .map((p) => {
        const encounter = encounterType(p);
        const patientOrders = orders.filter((o) => o.mrn === p.mrn);
        const pendingOrders = patientOrders.filter(
          (o) => o.status === "placed" || o.status === "accepted" || o.status === "in-progress",
        ).length;
        const criticalPending = patientOrders.filter(
          (o) => o.result?.flag === "critical" && !o.result.acknowledgedBy,
        ).length;
        return { patient: p, encounter, pendingOrders, criticalPending };
      })
      .filter(({ encounter }) => {
        if (!encounter) return filter === "all";
        if (filter === "active") return true;
        if (filter === "all") return true;
        return encounter === filter.toUpperCase();
      })
      .sort((a, b) => {
        if (a.criticalPending !== b.criticalPending) return b.criticalPending - a.criticalPending;
        return b.patient.lastVisitAt.localeCompare(a.patient.lastVisitAt);
      });
  }, [patients, orders, filter]);

  const totalCritical = rows.reduce((n, r) => n + r.criticalPending, 0);
  const totalPending = rows.reduce((n, r) => n + r.pendingOrders, 0);
  const canViewClinical = hasPermission(role ?? "receptionist", "clinical.view");

  if (!canViewClinical) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Clinical workspace is restricted"
          description="Clinical records are available to clinical and administrative roles. Front-office staff use the Patients workspace."
          action={
            <Link to="/app/patients" className="spine-button" data-variant="primary">
              <span>Go to Patients</span>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clinical</h1>
          <p className="page-subtitle">
            Active encounters with orders, results and clinical documentation.
          </p>
        </div>
      </div>

      <section aria-label="Clinical summary" style={{ marginBottom: 20 }}>
        {busy ? (
          <div className="stat-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton-line" style={{ height: 84 }} />
            ))}
          </div>
        ) : (
          <div className="stat-grid">
            <MetricTile label="Active encounters" value={String(rows.length)} />
            <MetricTile label="Orders in progress" value={String(totalPending)} />
            <MetricTile label="Critical results to acknowledge" value={String(totalCritical)} />
          </div>
        )}
      </section>

      <div className="list-toolbar" role="tablist" aria-label="Encounter filter">
        {(
          [
            ["active", "Active"],
            ["er", "Emergency"],
            ["ipd", "Inpatients"],
            ["opd", "Outpatients"],
            ["all", "All records"],
          ] as Array<[EncounterFilter, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className="spine-segmented-control__item"
            data-active={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {busy ? (
        <div className="table-scroll">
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
        <SystemState
          kind="empty"
          title="No encounters in this view"
          description="Change the filter, or open a patient from the Patients workspace to start clinical documentation."
        />
      ) : (
        <div className="table-scroll">
          <table className="app-table">
            <thead>
              <tr>
                <th style={{ minWidth: 230 }}>Patient</th>
                <th style={{ width: 130 }}>Encounter</th>
                <th style={{ width: 170 }}>Attending</th>
                <th style={{ width: 150 }}>Orders</th>
                <th style={{ width: 150 }}>Critical results</th>
                <th style={{ width: 40 }}><span className="sr-only">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ patient, encounter, pendingOrders, criticalPending }) => (
                <tr key={patient.mrn} data-clickable="true">
                  <td>
                    <div className="flex items-center gap-3">
                      <span className="initials" aria-hidden="true">{initialsOf(patient)}</span>
                      <span className="min-w-0">
                        <Link
                          to={`/app/clinical/${patient.mrn}`}
                          className="cell-strong cell-link block truncate"
                        >
                          {fullName(patient)}
                        </Link>
                        <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">
                          {patient.mrn} · {calculateAge(patient.dateOfBirth)}y
                        </span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="row-wrap">
                      {encounter ? (
                        <StatusBadge
                          tone={encounter === "ER" ? "critical" : encounter === "IPD" ? "warning" : "information"}
                          showDot
                        >
                          {encounter}
                        </StatusBadge>
                      ) : (
                        <StatusBadge tone="neutral">{PATIENT_STATUS_LABELS[patient.status]}</StatusBadge>
                      )}
                      {encounter === "ER" ? <AcuityBadge level={patient.mrn === "HOS-2026-1041" ? 1 : 3} protocol="ESI" /> : null}
                    </div>
                  </td>
                  <td className="whitespace-nowrap">
                    {patient.assignedDoctorId ? doctorById(patient.assignedDoctorId)?.name ?? "—" : "Unassigned"}
                  </td>
                  <td>
                    {pendingOrders > 0 ? (
                      <span className="row" style={{ gap: 6 }}>
                        <FlaskConical size={14} aria-hidden="true" />
                        <span>{pendingOrders} in progress</span>
                      </span>
                    ) : (
                      <span className="text-[color:var(--ink-tertiary)]">None</span>
                    )}
                  </td>
                  <td>
                    {criticalPending > 0 ? (
                      <Link
                        to={`/app/clinical/${patient.mrn}`}
                        className="row"
                        style={{ gap: 6, color: "var(--critical)" }}
                      >
                        <TriangleAlert size={14} aria-hidden="true" />
                        <span className="cell-strong" style={{ color: "var(--critical)" }}>
                          {criticalPending} to acknowledge
                        </span>
                      </Link>
                    ) : (
                      <span className="text-[color:var(--ink-tertiary)]">—</span>
                    )}
                  </td>
                  <td>
                    <Link
                      to={`/app/clinical/${patient.mrn}`}
                      className="spine-button"
                      data-variant="tertiary"
                      data-size="sm"
                      aria-label={`Open clinical record for ${fullName(patient)}`}
                    >
                      <Activity size={14} aria-hidden="true" />
                      <span>Open</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!busy && rows.length > 0 ? (
        <p className="result-summary" style={{ marginTop: 12 }}>
          Results last verified times are shown on each order; critical results
          require acknowledgment by a clinician.
        </p>
      ) : null}
    </div>
  );
}

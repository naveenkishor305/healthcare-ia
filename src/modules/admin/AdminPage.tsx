import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  Database,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Alert,
  Button,
  MetricTile,
  Panel,
  PanelBody,
  RankedBarList,
  StatusBadge,
  SystemState,
  Timeline,
} from "../../design-system";
import {
  ALL_PERMISSIONS,
  PERMISSION_LABELS,
  ROLE_DEFS,
  type RoleId,
} from "../../data/roles";
import {
  STAFF_DIRECTORY,
  STAFF_STATUS_TONES,
} from "../../data/staff-directory";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useClinical } from "../../state/ClinicalContext";
import { useBilling } from "../../state/BillingContext";
import { useToast } from "../../state/ToastContext";
import { Dialog } from "../../components/Dialog";
import { formatDateTime } from "../../utils/format";

const TABS = [
  { id: "staff", label: "Staff directory", icon: Users },
  { id: "roles", label: "Roles & permissions", icon: ShieldCheck },
  { id: "quality", label: "Quality & compliance", icon: ClipboardCheck },
  { id: "audit", label: "Audit log", icon: ScrollText },
  { id: "system", label: "System", icon: Database },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function AdminPage() {
  const { role } = useSession();
  const [tab, setTab] = useState<TabId>("staff");

  if (!hasSystemAccess(role)) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Administration is restricted"
          description="Staff, governance and system controls are available to administrators only."
          action={
            <Link to="/app" className="spine-button" data-variant="primary">
              <span>Back to overview</span>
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
          <h1 className="page-title">Administration</h1>
          <p className="page-subtitle">
            Staff, governance, audit and system controls for the hospital.
          </p>
        </div>
      </div>

      <div className="app-tabs" role="tablist" aria-label="Administration sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-current={tab === t.id}
            className="app-tab"
            onClick={() => setTab(t.id)}
          >
            <t.icon size={14} aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "staff" ? <StaffTab /> : null}
      {tab === "roles" ? <RolesTab /> : null}
      {tab === "quality" ? <QualityTab /> : null}
      {tab === "audit" ? <AuditTab /> : null}
      {tab === "system" ? <SystemTab /> : null}
    </div>
  );
}

function hasSystemAccess(role: string | null): boolean {
  return role === "administrator";
}

/* ---------------------------- Staff directory --------------------------- */

function StaffTab() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("all");

  const departments = useMemo(
    () => [...new Set(STAFF_DIRECTORY.map((s) => s.department))].sort(),
    [],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STAFF_DIRECTORY.filter((s) => {
      if (dept !== "all" && s.department !== dept) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
      );
    });
  }, [query, dept]);

  const onDuty = STAFF_DIRECTORY.filter((s) => s.status === "on-duty").length;

  return (
    <div className="stack">
      <section aria-label="Staffing summary">
        <div className="stat-grid">
          <MetricTile label="Total staff" value={String(STAFF_DIRECTORY.length)} />
          <MetricTile label="On duty now" value={String(onDuty)} />
          <MetricTile label="Departments" value={String(departments.length)} />
        </div>
      </section>

      <div className="list-toolbar">
        <input
          type="search"
          className="toolbar-search"
          style={{ maxWidth: 300, flex: "1 1 220px", padding: "8px 10px" }}
          placeholder="Search name, designation, department…"
          aria-label="Search staff"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="toolbar-select"
          value={dept}
          aria-label="Filter by department"
          onChange={(e) => setDept(e.target.value)}
        >
          <option value="all">All departments</option>
          {departments.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className="table-scroll">
        <table className="app-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Contact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id}>
                <td className="cell-strong">{s.name}</td>
                <td>{s.designation}</td>
                <td>{s.department}</td>
                <td className="whitespace-nowrap">{s.phone}</td>
                <td>
                  <StatusBadge tone={STAFF_STATUS_TONES[s.status]} showDot>
                    {s.status === "on-duty" ? "On duty" : s.status === "off-duty" ? "Off duty" : "On leave"}
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------------- Roles & permissions ------------------------- */

function RolesTab() {
  const roles = Object.keys(ROLE_DEFS) as RoleId[];

  return (
    <div className="stack">
      <Alert tone="information" title="Role-based access control">
        Roles are permission roles, not HR designations — one person may hold
        several, and the workspace supports switching without re-login
        (registry design note). Permissions are defined in
        <code className="mono-num"> src/data/roles.ts</code>.
      </Alert>

      <div className="table-scroll">
        <table className="app-table">
          <thead>
            <tr>
              <th style={{ minWidth: 220 }}>Permission</th>
              {roles.map((r) => (
                <th key={r} style={{ textAlign: "center" }}>
                  <span style={{ textTransform: "none", letterSpacing: 0 }}>
                    {ROLE_DEFS[r].name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_PERMISSIONS.map((perm) => (
              <tr key={perm}>
                <td className="cell-strong">{PERMISSION_LABELS[perm]}</td>
                {roles.map((r) => {
                  const granted = ROLE_DEFS[r].permissions.includes(perm);
                  return (
                    <td key={r} style={{ textAlign: "center" }}>
                      {granted ? (
                        <StatusBadge tone="success">✓</StatusBadge>
                      ) : (
                        <span className="text-[color:var(--ink-tertiary)]">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stat-grid">
        {roles.map((r) => (
          <MetricTile
            key={r}
            label={ROLE_DEFS[r].name}
            value={`${ROLE_DEFS[r].permissions.length} perms`}
          />
        ))}
      </div>
    </div>
  );
}

/* --------------------------- Quality & compliance ----------------------- */

function QualityTab() {
  return (
    <div className="stack">
      <section aria-label="Quality indicators">
        <div className="stat-grid">
          <MetricTile label="Hand hygiene compliance" value="92%" />
          <MetricTile label="Critical ack. < 30 min" value="87%" />
          <MetricTile label="Claim rejection rate" value="6%" />
          <MetricTile label="Bed turnover (avg)" value="48 min" />
        </div>
      </section>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 16,
        }}
      >
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Indicator targets</p>
            <RankedBarList
              items={[
                { id: "hygiene", label: "Hand hygiene (target 95%)", value: 92, displayValue: "92%" },
                { id: "vitals", label: "Vitals documented on time", value: 96, displayValue: "96%" },
                { id: "dispense", label: "Rx dispensed < 30 min", value: 84, displayValue: "84%" },
                { id: "discharge", label: "Discharge summary < 3 h", value: 78, displayValue: "78%" },
              ]}
            />
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Upcoming compliance items</p>
            <div className="stack" style={{ gap: 10 }}>
              <ComplianceRow label="NABH surveillance audit" dueText="due in 42 days" />
              <ComplianceRow label="Fire safety inspection" dueText="due in 9 days" />
              <ComplianceRow label="Biomedical calibration — ventilators" dueText="overdue by 3 days" overdue />
              <ComplianceRow label="Staff BLS renewal (14 staff)" dueText="due in 21 days" />
            </div>
          </PanelBody>
        </Panel>
      </div>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>
            Incident &amp; event log (prototype)
          </p>
          <Timeline
            entries={[
              {
                id: "q1",
                timestamp: "22 Aug 2026, 14:05",
                actor: "Quality Manager",
                description: "Ventilator calibration flagged overdue by biomedical engineering.",
                tone: "warning",
              },
              {
                id: "q2",
                timestamp: "18 Aug 2026, 09:40",
                actor: "Medical Superintendent",
                description: "Quarterly patient-safety walkover completed; 2 observations closed.",
                tone: "success",
              },
            ]}
          />
        </PanelBody>
      </Panel>
    </div>
  );
}

function ComplianceRow({ label, dueText, overdue }: { label: string; dueText: string; overdue?: boolean }) {
  return (
    <div className="spread">
      <span className="text-sm text-[color:var(--ink-primary)]">{label}</span>
      <StatusBadge tone={overdue ? "critical" : "warning"} showDot>
        {dueText}
      </StatusBadge>
    </div>
  );
}

/* -------------------------------- Audit log ----------------------------- */

interface AuditEntry {
  id: string;
  at: string;
  actor: string;
  description: string;
  module: "Patients" | "Clinical";
  mrn?: string;
}

function AuditTab() {
  const { patients } = usePatients();
  const { activity: clinicalActivity } = useClinical();
  const [module, setModule] = useState<"all" | "Patients" | "Clinical">("all");
  const [query, setQuery] = useState("");

  const entries = useMemo<AuditEntry[]>(() => {
    const fromPatients: AuditEntry[] = patients.flatMap((p) =>
      p.activity.map((a) => ({
        id: a.id,
        at: a.at,
        actor: a.actor,
        description: a.description,
        module: "Patients" as const,
        mrn: p.mrn,
      })),
    );
    const fromClinical: AuditEntry[] = clinicalActivity.map((a) => ({
      id: a.id,
      at: a.at,
      actor: a.actor,
      description: a.description,
      module: "Clinical" as const,
      mrn: a.mrn,
    }));
    return [...fromPatients, ...fromClinical].sort((a, b) => b.at.localeCompare(a.at));
  }, [patients, clinicalActivity]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (module !== "all" && e.module !== module) return false;
      if (!q) return true;
      return (
        e.description.toLowerCase().includes(q) ||
        e.actor.toLowerCase().includes(q) ||
        (e.mrn ?? "").toLowerCase().includes(q)
      );
    });
  }, [entries, module, query]);

  return (
    <div className="stack">
      <div className="list-toolbar">
        <div className="row" role="tablist" aria-label="Module filter" style={{ gap: 2 }}>
          {(
            [
              ["all", "All modules"],
              ["Patients", "Patients"],
              ["Clinical", "Clinical"],
            ] as Array<[typeof module, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={module === id}
              className="spine-segmented-control__item"
              data-active={module === id}
              onClick={() => setModule(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="toolbar-search"
          style={{ maxWidth: 300, marginLeft: "auto", padding: "8px 10px" }}
          placeholder="Search actor, action or MRN…"
          aria-label="Search audit log"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="result-summary" role="status">
        {`${filtered.length} ${filtered.length === 1 ? "event" : "events"}`}
      </p>

      {filtered.length === 0 ? (
        <SystemState
          kind="no-results"
          title="No matching audit events"
          description="Adjust the module filter or search text."
        />
      ) : (
        <Panel elevation="flat">
          <PanelBody>
            <Timeline
              entries={filtered.slice(0, 60).map((e) => ({
                id: e.id,
                timestamp: `${formatDateTime(e.at)} · ${e.module}${e.mrn ? ` · ${e.mrn}` : ""}`,
                actor: e.actor,
                description: e.description,
              }))}
            />
            {filtered.length > 60 ? (
              <p className="mt-3 mb-0 text-xs text-[color:var(--ink-tertiary)]">
                Showing the 60 most recent of {filtered.length} events.
              </p>
            ) : null}
          </PanelBody>
        </Panel>
      )}
    </div>
  );
}

/* --------------------------------- System ------------------------------- */

function SystemTab() {
  const { showToast } = useToast();
  const { resetDemoData } = usePatients();
  const { resetClinicalDemoData } = useClinical();
  const { resetBillingDemoData } = useBilling();
  const { role, signOut } = useSession();
  const [confirming, setConfirming] = useState<null | "all" | "patients" | "clinical" | "billing">(null);

  const activeRole = (role ?? "administrator") as RoleId;

  function handleReset() {
    if (confirming === "all" || confirming === "patients") resetDemoData();
    if (confirming === "all" || confirming === "clinical") resetClinicalDemoData();
    if (confirming === "all" || confirming === "billing") resetBillingDemoData();
    setConfirming(null);
    showToast(confirming === "all" ? "All demo data restored." : "Demo data restored.");
  }

  return (
    <div className="stack" style={{ maxWidth: 860 }}>
      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
            <Database size={12} aria-hidden="true" /> Demo data
          </p>
          <p className="mt-0 text-sm text-[color:var(--ink-secondary)]">
            All modules persist to browser local storage. Resets restore the
            original seeded datasets for the selected scope.
          </p>
          <div className="quick-actions">
            <Button variant="critical" onClick={() => setConfirming("all")}>
              Reset all modules
            </Button>
            <Button variant="secondary" onClick={() => setConfirming("patients")}>
              Reset patients &amp; billing
            </Button>
            <Button variant="secondary" onClick={() => setConfirming("clinical")}>
              Reset clinical
            </Button>
          </div>
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>Session</p>
          <dl className="kv-grid m-0">
            <div className="kv"><dt>Signed in as</dt><dd>{ROLE_DEFS[activeRole].name} — {ROLE_DEFS[activeRole].designation}</dd></div>
            <div className="kv"><dt>Permissions</dt><dd>{ROLE_DEFS[activeRole].permissions.length} granted</dd></div>
          </dl>
          <div className="quick-actions" style={{ marginTop: 16 }}>
            <Button variant="secondary" onClick={signOut}>Sign out</Button>
          </div>
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>Module roadmap</p>
          <ul className="m-0 list-none grid gap-2 p-0">
            <li className="spread"><span className="text-sm">Patients, Clinical, Diagnostics, Pharmacy, Billing</span><StatusBadge tone="success">Shipped</StatusBadge></li>
            <li className="spread"><span className="text-sm">Administration (this module)</span><StatusBadge tone="success">Shipped</StatusBadge></li>
            <li className="spread"><span className="text-sm">Appointments &amp; scheduling</span><StatusBadge tone="information">Next</StatusBadge></li>
            <li className="spread"><span className="text-sm">IPD / bed management · OT &amp; ICU · Supply chain · Ancillary</span><StatusBadge tone="neutral">Planned</StatusBadge></li>
          </ul>
        </PanelBody>
      </Panel>

      {confirming ? (
        <Dialog
          narrow
          title={confirming === "all" ? "Reset all demo data?" : "Reset demo data?"}
          description="Seeded datasets will be restored for the selected scope. This cannot be undone."
          onClose={() => setConfirming(null)}
        >
          <div className="dialog-actions" style={{ paddingTop: 4 }}>
            <Button variant="secondary" onClick={() => setConfirming(null)}>Cancel</Button>
            <Button variant="critical" onClick={handleReset}>Reset</Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

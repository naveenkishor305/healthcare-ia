import { useMemo, useState } from "react";
import { FlaskConical, ScanLine, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, MetricTile, StatusBadge, SystemState } from "../../design-system";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useClinical } from "../../state/ClinicalContext";
import { useToast } from "../../state/ToastContext";
import { RecordResultDialog } from "../clinical/clinical-dialogs";
import { calculateAge, formatDateTime, fullName } from "../../utils/format";
import type { DiagnosticOrder, OrderStatus, OrderType } from "../../types/clinical";

type DeptFilter = "all" | OrderType;
type StageFilter = "queue" | "placed" | "accepted" | "in-progress" | "completed";

const ORDER_STATUS_TONES: Record<OrderStatus, "information" | "warning" | "success" | "neutral"> = {
  placed: "information",
  accepted: "information",
  "in-progress": "warning",
  completed: "success",
  cancelled: "neutral",
};

const RESULT_FLAG_TONES = {
  normal: "success",
  abnormal: "warning",
  critical: "critical",
} as const;

const STAGE_TABS: Array<[StageFilter, string]> = [
  ["queue", "Work queue"],
  ["placed", "Placed"],
  ["accepted", "Accepted"],
  ["in-progress", "In progress"],
  ["completed", "Completed"],
];

const PRIORITY_RANK = { stat: 0, urgent: 1, routine: 2 } as const;

export function DiagnosticsWorklistPage() {
  const { role } = useSession();
  const { patients, loading: patientsLoading } = usePatients();
  const {
    orders,
    loading,
    acceptOrder,
    startProcessing,
    recordResult,
  } = useClinical();
  const { showToast } = useToast();

  const [dept, setDept] = useState<DeptFilter>("all");
  const [stage, setStage] = useState<StageFilter>("queue");
  const [resulting, setResulting] = useState<DiagnosticOrder | null>(null);

  const canProcess = hasPermission(role ?? "receptionist", "diagnostics.process");
  const canView = hasPermission(role ?? "receptionist", "diagnostics.view");
  const actor = "Laboratory / Imaging Technologist";

  const patientByMrn = useMemo(() => {
    const map = new Map<string, { name: string; mrn: string; age: number }>();
    for (const p of patients) {
      map.set(p.mrn, { name: fullName(p), mrn: p.mrn, age: calculateAge(p.dateOfBirth) });
    }
    return map;
  }, [patients]);

  const rows = useMemo(() => {
    let list = [...orders];
    if (dept !== "all") list = list.filter((o) => o.type === dept);

    if (stage === "queue") {
      list = list.filter((o) => o.status !== "completed" && o.status !== "cancelled");
    } else {
      list = list.filter((o) => o.status === stage);
    }

    return list.sort((a, b) => {
      if (a.priority !== b.priority) return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      return b.orderedAt.localeCompare(a.orderedAt);
    });
  }, [orders, dept, stage]);

  const placedCount = orders.filter((o) => o.status === "placed").length;
  const inProgressCount = orders.filter(
    (o) => o.status === "accepted" || o.status === "in-progress",
  ).length;
  const completedToday = orders.filter(
    (o) => o.status === "completed" && o.result?.resultedAt.slice(0, 10) === new Date().toISOString().slice(0, 10),
  ).length;
  const criticalAwaiting = orders.filter(
    (o) => o.result?.flag === "critical" && !o.result.acknowledgedBy,
  ).length;

  if (!canView) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Diagnostics workspace is restricted"
          description="The laboratory and imaging queue is available to diagnostics staff. Clinicians track orders within each clinical record."
          action={
            <Link to="/app" className="spine-button" data-variant="primary">
              <span>Back to overview</span>
            </Link>
          }
        />
      </div>
    );
  }

  function advance(order: DiagnosticOrder) {
    if (order.status === "placed") {
      acceptOrder(order.id, actor);
      showToast(`Accepted: ${order.name}.`);
    } else if (order.status === "accepted") {
      startProcessing(order.id, actor);
      showToast(`Processing started: ${order.name}.`);
    }
  }

  return (
    <div className="app-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Diagnostics</h1>
          <p className="page-subtitle">
            Laboratory and imaging queue — accept, process and verify diagnostic orders.
          </p>
        </div>
      </div>

      <section aria-label="Diagnostics summary" style={{ marginBottom: 20 }}>
        {loading || patientsLoading ? (
          <div className="stat-grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton-line" style={{ height: 84 }} />
            ))}
          </div>
        ) : (
          <div className="stat-grid">
            <MetricTile label="Awaiting acceptance" value={String(placedCount)} />
            <MetricTile label="In progress" value={String(inProgressCount)} />
            <MetricTile label="Results today" value={String(completedToday)} />
            <MetricTile label="Critical awaiting clinician" value={String(criticalAwaiting)} />
          </div>
        )}
      </section>

      <div className="list-toolbar">
        <div className="row" role="tablist" aria-label="Department filter" style={{ gap: 2 }}>
          {(
            [
              ["all", "All"],
              ["lab", "Laboratory"],
              ["imaging", "Imaging"],
            ] as Array<[DeptFilter, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={dept === id}
              className="spine-segmented-control__item"
              data-active={dept === id}
              onClick={() => setDept(id)}
            >
              {id === "lab" ? <FlaskConical size={14} aria-hidden="true" /> : id === "imaging" ? <ScanLine size={14} aria-hidden="true" /> : null}
              {label}
            </button>
          ))}
        </div>

        <div className="row" role="tablist" aria-label="Stage filter" style={{ gap: 2, marginLeft: "auto" }}>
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
      </div>

      <p className="result-summary" role="status">
        {loading
          ? "Loading order queue…"
          : `${rows.length} ${rows.length === 1 ? "order" : "orders"} · STAT and urgent first`}
      </p>

      {loading || patientsLoading ? (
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
            kind="no-results"
            title="Nothing in this queue"
            description={
              stage === "queue"
                ? "No pending orders right now. New orders placed by clinicians appear here automatically."
                : `No orders are currently in the "${STAGE_TABS.find(([id]) => id === stage)?.[1]}" stage.`
            }
          />
        </div>
      ) : (
        <div className="table-scroll" style={{ marginTop: 12 }}>
          <table className="app-table">
            <thead>
              <tr>
                <th style={{ minWidth: 240 }}>Order</th>
                <th style={{ width: 90 }}>Priority</th>
                <th style={{ minWidth: 200 }}>Patient</th>
                <th style={{ width: 170 }}>Ordered</th>
                <th style={{ width: 130 }}>Status</th>
                <th style={{ width: 230 }}>Result / action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((order) => {
                const patient = patientByMrn.get(order.mrn);
                return (
                  <tr key={order.id}>
                    <td>
                      <span className="cell-strong block">{order.name}</span>
                      <span className="text-xs text-[color:var(--ink-tertiary)]">
                        {order.type === "lab" ? "Laboratory" : "Imaging"} · {order.orderedBy}
                        {order.clinicalNote ? ` · ${order.clinicalNote}` : ""}
                      </span>
                    </td>
                    <td>
                      <StatusBadge
                        tone={order.priority === "stat" ? "critical" : order.priority === "urgent" ? "warning" : "neutral"}
                      >
                        {order.priority.toUpperCase()}
                      </StatusBadge>
                    </td>
                    <td>
                      {patient ? (
                        <div className="flex items-center gap-2.5">
                          <span className="initials" style={{ width: 30, height: 30, fontSize: 11 }} aria-hidden="true">
                            {patient.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                          </span>
                          <span className="min-w-0">
                            <Link
                              to={`/app/clinical/${order.mrn}`}
                              className="cell-strong cell-link block truncate"
                              title="Open clinical record"
                            >
                              {patient.name}
                            </Link>
                            <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">
                              {order.mrn} · {patient.age}y
                            </span>
                          </span>
                        </div>
                      ) : (
                        <span className="mono-num text-xs">{order.mrn}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap">{formatDateTime(order.orderedAt)}</td>
                    <td>
                      <StatusBadge tone={ORDER_STATUS_TONES[order.status]} showDot>
                        {order.status === "in-progress" ? "In progress" : order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </StatusBadge>
                    </td>
                    <td>
                      {order.result ? (
                        <div className="stack" style={{ gap: 4 }}>
                          <span className="row-wrap">
                            <StatusBadge tone={RESULT_FLAG_TONES[order.result.flag]} showDot>
                              {order.result.flag}
                            </StatusBadge>
                            {order.result.flag === "critical" && !order.result.acknowledgedBy ? (
                              <span className="row text-xs" style={{ gap: 4, color: "var(--critical)" }}>
                                <TriangleAlert size={12} aria-hidden="true" />
                                Awaiting clinician
                              </span>
                            ) : null}
                          </span>
                          <span className="text-xs text-[color:var(--ink-tertiary)]">
                            {order.result.summary}
                          </span>
                        </div>
                      ) : canProcess && order.status !== "cancelled" ? (
                        <div className="row-wrap">
                          {order.status === "placed" ? (
                            <Button size="sm" onClick={() => advance(order)}>
                              Accept
                            </Button>
                          ) : null}
                          {order.status === "accepted" ? (
                            <Button size="sm" onClick={() => advance(order)}>
                              Start processing
                            </Button>
                          ) : null}
                          {order.status === "in-progress" ? (
                            <Button size="sm" onClick={() => setResulting(order)}>
                              Record result
                            </Button>
                          ) : null}
                        </div>
                      ) : (
                        <span className="text-[color:var(--ink-tertiary)]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {resulting ? (
        <RecordResultDialog
          orderName={resulting.name}
          onClose={() => setResulting(null)}
          onSave={(input) => {
            recordResult(resulting.id, input, actor);
            setResulting(null);
            showToast("Result recorded and verified.");
          }}
        />
      ) : null}
    </div>
  );
}

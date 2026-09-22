import { useMemo, useState } from "react";
import {
  CircleDollarSign,
  FileText,
  Percent,
  Send,
  CalendarClock,
  X,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button, StatusBadge, SystemState } from "../../design-system";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useBilling } from "../../state/BillingContext";
import {
  invoiceBalance,
  invoiceTotal,
  isOverdue,
} from "../../data/mock-billing";
import { fullName } from "../../utils/format";
import { useToast } from "../../state/ToastContext";
import type { Invoice } from "../../types/billing";
import {
  ClaimDialog,
  DecisionDialog,
  DiscountDialog,
  InvoiceDialog,
  PaymentDialog,
  PlanDialog,
  inr,
} from "./billing-dialogs";
import { RevenueOverview } from "./RevenueOverview";

const CLAIM_TONES = {
  "not-submitted": "neutral",
  submitted: "information",
  approved: "success",
  rejected: "critical",
} as const;

type StageFilter = "all" | "outstanding" | "claims" | "overdue" | "paid";
type Workspace = "invoices" | "revenue";

const STAGE_TABS: Array<[StageFilter, string]> = [
  ["all", "All invoices"],
  ["outstanding", "Outstanding"],
  ["claims", "Claims in review"],
  ["overdue", "Overdue"],
  ["paid", "Paid"],
];

export function BillingWorklistPage() {
  const { role } = useSession();
  const { patients, loading: patientsLoading } = usePatients();
  const {
    invoices,
    loading,
    recordPayment,
    submitClaim,
    recordClaimDecision,
    applyAdjustment,
    setPaymentPlan,
  } = useBilling();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [workspace, setWorkspace] = useState<Workspace>("invoices");
  const [stage, setStage] = useState<StageFilter>("all");
  const [paying, setPaying] = useState<Invoice | null>(null);
  const [claiming, setClaiming] = useState<Invoice | null>(null);
  const [deciding, setDeciding] = useState<Invoice | null>(null);
  const [viewing, setViewing] = useState<Invoice | null>(null);
  const [planning, setPlanning] = useState<Invoice | null>(null);
  const [discounting, setDiscounting] = useState<Invoice | null>(null);

  const canCollect = hasPermission(role ?? "receptionist", "billing.collect");
  const canClaims = hasPermission(role ?? "receptionist", "billing.claims");
  const canView = hasPermission(role ?? "receptionist", "billing.view");
  const actor = "Billing Executive / Cashier";

  const patientFilter = searchParams.get("patient");
  const patientByMrn = useMemo(() => {
    const map = new Map<string, { name: string; mrn: string; age: number }>();
    for (const p of patients) {
      const dob = new Date(p.dateOfBirth);
      const now = new Date();
      let age = now.getFullYear() - dob.getFullYear();
      const m = now.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age -= 1;
      map.set(p.mrn, { name: fullName(p), mrn: p.mrn, age });
    }
    return map;
  }, [patients]);

  const rows = useMemo(() => {
    return invoices
      .filter((inv) => (patientFilter ? inv.mrn === patientFilter : true))
      .filter((inv) => {
        switch (stage) {
          case "outstanding":
            return invoiceBalance(inv) > 0 && inv.status !== "paid";
          case "claims":
            return inv.insurance?.claimStatus === "submitted";
          case "overdue":
            return isOverdue(inv);
          case "paid":
            return inv.status === "paid";
          default:
            return true;
        }
      })
      .sort((a, b) => {
        const overdueDiff = Number(isOverdue(a)) - Number(isOverdue(b));
        if (overdueDiff !== 0) return -overdueDiff;
        return b.issuedAt.localeCompare(a.issuedAt);
      });
  }, [invoices, stage, patientFilter]);

  const overdueCount = invoices.filter(isOverdue).length;

  if (!canView) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Billing workspace is restricted"
          description="Invoices, payments and claims are handled by the revenue cycle team."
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
          <h1 className="page-title">Billing &amp; finance</h1>
          <p className="page-subtitle">
            Patient invoices, collections, insurance claims and revenue analytics.
          </p>
        </div>
      </div>

      <div className="list-toolbar" role="tablist" aria-label="Billing workspace">
        {(
          [
            ["invoices", "Invoices"],
            ["revenue", "Revenue overview"],
          ] as Array<[Workspace, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={workspace === id}
            className="spine-segmented-control__item"
            data-active={workspace === id}
            onClick={() => setWorkspace(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {workspace === "revenue" ? (
        <RevenueOverview invoices={invoices} />
      ) : (
        <>
          {patientFilter ? (
            <div className="active-filters">
              <span className="spine-badge" data-tone="information">
                Patient: {patientByMrn.get(patientFilter)?.name ?? patientFilter}
                <button
                  type="button"
                  aria-label="Clear patient filter"
                  className="row"
                  style={{ gap: 2, border: "none", background: "none", cursor: "pointer" }}
                  onClick={() => setSearchParams({})}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            </div>
          ) : null}

          <div className="list-toolbar" role="tablist" aria-label="Invoice filter">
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
            {loading ? "Loading invoices…" : `${rows.length} ${rows.length === 1 ? "invoice" : "invoices"}`}
            {!loading && overdueCount > 0 ? ` · ${overdueCount} overdue` : ""}
          </p>

          {loading || patientsLoading ? (
            <div className="table-scroll" style={{ marginTop: 12 }}>
              <table className="app-table">
                <tbody aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <tr key={i}>
                      <td colSpan={7} style={{ padding: 0 }}>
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
                title="No invoices in this view"
                description="Invoices are created as patients are billed for consultations, procedures and stays."
              />
            </div>
          ) : (
            <div className="table-scroll" style={{ marginTop: 12 }}>
              <table className="app-table">
                <thead>
                  <tr>
                    <th style={{ width: 140 }}>Invoice</th>
                    <th style={{ minWidth: 190 }}>Patient</th>
                    <th style={{ width: 120 }}>Total</th>
                    <th style={{ width: 120 }}>Balance</th>
                    <th style={{ width: 150 }}>Claim</th>
                    <th style={{ width: 140 }}>Status</th>
                    <th style={{ width: 280 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((inv) => {
                    const patient = patientByMrn.get(inv.mrn);
                    const balance = invoiceBalance(inv);
                    const overdue = isOverdue(inv);
                    return (
                      <tr key={inv.id}>
                        <td>
                          <button
                            type="button"
                            className="link-button mono-num"
                            onClick={() => setViewing(inv)}
                            title="View invoice and statement"
                          >
                            {inv.id}
                          </button>
                          <span className="block text-xs text-[color:var(--ink-tertiary)]">
                            Due {inv.dueDate}
                            {inv.paymentPlan ? " · on plan" : ""}
                          </span>
                        </td>
                        <td>
                          {patient ? (
                            <div className="flex items-center gap-2.5">
                              <span className="initials" style={{ width: 30, height: 30, fontSize: 11 }} aria-hidden="true">
                                {patient.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                              </span>
                              <span className="min-w-0">
                                <Link to={`/app/clinical/${inv.mrn}`} className="cell-strong cell-link block truncate">
                                  {patient.name}
                                </Link>
                                <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">
                                  {inv.mrn} · {patient.age}y
                                </span>
                              </span>
                            </div>
                          ) : (
                            <span className="mono-num text-xs">{inv.mrn}</span>
                          )}
                        </td>
                        <td className="mono-num">{inr(invoiceTotal(inv))}</td>
                        <td className="mono-num">
                          <span style={balance > 0 ? { color: "var(--ink-primary)", fontWeight: 650 } : { color: "var(--ink-tertiary)" }}>
                            {inr(balance)}
                          </span>
                        </td>
                        <td>
                          {inv.insurance ? (
                            <div className="stack" style={{ gap: 4 }}>
                              <StatusBadge tone={CLAIM_TONES[inv.insurance.claimStatus]} showDot>
                                {inv.insurance.claimStatus.charAt(0).toUpperCase() + inv.insurance.claimStatus.slice(1)}
                              </StatusBadge>
                              <span className="text-xs text-[color:var(--ink-tertiary)]">{inv.insurance.insurer}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-[color:var(--ink-tertiary)]">Self-pay</span>
                          )}
                        </td>
                        <td>
                          {overdue ? (
                            <StatusBadge tone="critical" showDot>
                              Overdue
                            </StatusBadge>
                          ) : (
                            <StatusBadge
                              tone={inv.status === "paid" ? "success" : inv.status === "partially-paid" ? "warning" : "information"}
                              showDot
                            >
                              {inv.status === "partially-paid" ? "Partially paid" : inv.status === "paid" ? "Paid" : "Issued"}
                            </StatusBadge>
                          )}
                        </td>
                        <td>
                          <div className="row-wrap">
                            <Button size="sm" variant="tertiary" startIcon={<FileText size={13} aria-hidden="true" />} onClick={() => setViewing(inv)}>
                              View
                            </Button>
                            {balance > 0 && canCollect ? (
                              <>
                                <Button size="sm" startIcon={<CircleDollarSign size={13} aria-hidden="true" />} onClick={() => setPaying(inv)}>
                                  Payment
                                </Button>
                                {!inv.paymentPlan ? (
                                  <Button size="sm" variant="secondary" startIcon={<CalendarClock size={13} aria-hidden="true" />} onClick={() => setPlanning(inv)}>
                                    Plan
                                  </Button>
                                ) : null}
                                <Button size="sm" variant="secondary" startIcon={<Percent size={13} aria-hidden="true" />} onClick={() => setDiscounting(inv)}>
                                  Adjust
                                </Button>
                              </>
                            ) : null}
                            {canClaims && inv.status !== "paid" && (!inv.insurance || inv.insurance.claimStatus === "rejected" || inv.insurance.claimStatus === "not-submitted") ? (
                              <Button size="sm" variant="secondary" startIcon={<Send size={13} aria-hidden="true" />} onClick={() => setClaiming(inv)}>
                                {inv.insurance?.claimStatus === "rejected" ? "Re-submit claim" : "Submit claim"}
                              </Button>
                            ) : null}
                            {canClaims && inv.insurance?.claimStatus === "submitted" ? (
                              <Button size="sm" variant="secondary" onClick={() => setDeciding(inv)}>
                                Record decision
                              </Button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {paying ? (
        <PaymentDialog
          invoice={paying}
          onClose={() => setPaying(null)}
          onSave={(input) => {
            recordPayment(paying.id, input, actor);
            setPaying(null);
            showToast(`Payment recorded for ${paying.id}.`);
          }}
        />
      ) : null}

      {claiming ? (
        <ClaimDialog
          invoice={claiming}
          onClose={() => setClaiming(null)}
          onSave={(input) => {
            submitClaim(claiming.id, input, actor);
            setClaiming(null);
            showToast(`Claim submitted for ${claiming.id}.`);
          }}
        />
      ) : null}

      {deciding ? (
        <DecisionDialog
          invoice={deciding}
          onClose={() => setDeciding(null)}
          onSave={(input) => {
            recordClaimDecision(deciding.id, input, actor);
            setDeciding(null);
            showToast(input.approved ? "Claim approved; insurer payment posted." : "Claim marked rejected.");
          }}
        />
      ) : null}

      {planning ? (
        <PlanDialog
          invoice={planning}
          onClose={() => setPlanning(null)}
          onSave={(installments) => {
            setPaymentPlan(planning.id, installments, actor);
            setPlanning(null);
            showToast(`Payment plan set for ${planning.id}.`);
          }}
        />
      ) : null}

      {discounting ? (
        <DiscountDialog
          invoice={discounting}
          onClose={() => setDiscounting(null)}
          onSave={(input) => {
            applyAdjustment(discounting.id, input, actor);
            setDiscounting(null);
            showToast(`Adjustment applied to ${discounting.id}.`);
          }}
        />
      ) : null}

      {viewing ? <InvoiceDialog invoice={viewing} onClose={() => setViewing(null)} /> : null}
    </div>
  );
}

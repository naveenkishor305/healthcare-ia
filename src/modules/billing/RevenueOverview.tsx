import { useMemo } from "react";
import { Clock3 } from "lucide-react";
import {
  AgingReceivablesLadder,
  MetricTile,
  Panel,
  PanelBody,
  RankedBarList,
} from "../../design-system";
import {
  invoiceAdjustments,
  invoiceBalance,
  invoicePaid,
  invoiceTotal,
} from "../../data/mock-billing";
import type { Invoice } from "../../types/billing";

function inr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Facility-wide revenue analytics for the billing workspace. */
export function RevenueOverview({ invoices }: { invoices: Invoice[] }) {
  const grossBilled = useMemo(
    () => invoices.reduce((sum, inv) => sum + invoiceTotal(inv), 0),
    [invoices],
  );
  const adjusted = useMemo(
    () => invoices.reduce((sum, inv) => sum + invoiceAdjustments(inv), 0),
    [invoices],
  );
  const collected = useMemo(
    () => invoices.reduce((sum, inv) => sum + invoicePaid(inv), 0),
    [invoices],
  );
  const insurancePending = useMemo(
    () =>
      invoices
        .filter((inv) => inv.insurance?.claimStatus === "submitted")
        .reduce((sum, inv) => sum + (inv.insurance?.claimedAmount ?? 0), 0),
    [invoices],
  );
  const outstanding = useMemo(
    () => invoices.reduce((sum, inv) => sum + invoiceBalance(inv), 0),
    [invoices],
  );

  const collectionsByDay = useMemo(() => {
    const days: Array<{ id: string; label: string; value: number; displayValue?: string }> = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      const value = invoices
        .flatMap((inv) => inv.payments)
        .filter((p) => p.receivedAt.slice(0, 10) === key)
        .reduce((sum, p) => sum + p.amount, 0);
      days.push({ id: key, label, value, displayValue: inr(value) });
    }
    return days;
  }, [invoices]);

  const payerMix = useMemo(() => {
    const byPayer = new Map<string, number>();
    for (const inv of invoices) {
      const billed = invoiceTotal(inv) - invoiceAdjustments(inv);
      const payer =
        inv.insurance && inv.insurance.claimStatus !== "not-submitted"
          ? inv.insurance.insurer
          : "Self-pay";
      byPayer.set(payer, (byPayer.get(payer) ?? 0) + billed);
    }
    return [...byPayer.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([payer, amount]) => ({
        id: payer,
        label: payer,
        value: amount,
        displayValue: inr(amount),
      }));
  }, [invoices]);

  const agingBuckets = useMemo(() => {
    const buckets = [
      { id: "current", label: "Current", amount: 0, severity: "success" as const },
      { id: "d31", label: "31-60 days", amount: 0, severity: "neutral" as const },
      { id: "d61", label: "61-90 days", amount: 0, severity: "warning" as const },
      { id: "d90", label: "90+ days", amount: 0, severity: "critical" as const },
    ];
    const now = new Date().getTime();
    for (const inv of invoices) {
      const balance = invoiceBalance(inv);
      if (balance <= 0) continue;
      const days = Math.floor((now - new Date(inv.dueDate).getTime()) / 86_400_000);
      const target =
        days <= 30 ? buckets[0] : days <= 60 ? buckets[1] : days <= 90 ? buckets[2] : buckets[3];
      target.amount += balance;
    }
    return buckets.map((b) => ({ ...b, displayAmount: inr(b.amount) }));
  }, [invoices]);

  return (
    <div className="stack">
      <section aria-label="Revenue summary">
        <div className="stat-grid">
          <MetricTile label="Gross billed" value={inr(grossBilled)} />
          <MetricTile label="Collected" value={inr(collected)} />
          <MetricTile label="Adjustments" value={inr(adjusted)} />
          <MetricTile label="Outstanding" value={inr(outstanding)} />
          <MetricTile label="Insurance pending" value={inr(insurancePending)} />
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
            <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
              <Clock3 size={12} aria-hidden="true" /> Collections — last 7 days
            </p>
            <RankedBarList items={collectionsByDay} />
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Payer mix (billed)</p>
            <RankedBarList items={payerMix} />
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Accounts receivable by age</p>
            <AgingReceivablesLadder buckets={agingBuckets} />
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}

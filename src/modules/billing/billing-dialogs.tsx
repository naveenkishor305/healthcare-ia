/* eslint-disable react-refresh/only-export-components -- dialogs + shared formatter live together */
import { useState } from "react";
import {
  Alert,
  Button,
  Panel,
  PanelBody,
  SelectField,
  StatusBadge,
  TextField,
} from "../../design-system";
import { Dialog } from "../../components/Dialog";
import {
  invoiceBalance,
  invoicePaid,
  invoiceTotal,
  isOverdue,
} from "../../data/mock-billing";
import { formatDateTime } from "../../utils/format";
import type { Invoice, NewPaymentInput, PaymentMethod } from "../../types/billing";

const METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Cash",
  card: "Card",
  upi: "UPI",
  insurance: "Insurance",
};

const ADJUSTMENT_REASONS = [
  { value: "senior-citizen", label: "Senior citizen discount" },
  { value: "employee", label: "Employee / staff welfare" },
  { value: "charity", label: "Charity care" },
  { value: "correction", label: "Billing correction" },
  { value: "other", label: "Other (documented)" },
];

export function inr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/* ------------------------------ Payment dialog ------------------------- */

export function PaymentDialog({
  invoice,
  onClose,
  onSave,
}: {
  invoice: Invoice;
  onClose: () => void;
  onSave: (input: NewPaymentInput) => void;
}) {
  const balance = invoiceBalance(invoice);
  const [amount, setAmount] = useState(String(balance));
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [reference, setReference] = useState("");
  const [error, setError] = useState<string | undefined>();

  function handleSave() {
    const value = Number.parseFloat(amount);
    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a payment amount greater than zero.");
      return;
    }
    if (value > balance) {
      setError(`Amount cannot exceed the outstanding balance (${inr(balance)}).`);
      return;
    }
    onSave({ amount: value, method, reference: reference.trim() || undefined });
  }

  return (
    <Dialog
      title={`Record payment - ${invoice.id}`}
      description={`Outstanding balance ${inr(balance)}.`}
      onClose={onClose}
    >
      <div className="form-grid">
        <TextField
          id="pay-amount"
          label="Amount (INR)"
          inputMode="decimal"
          error={error}
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            if (error) setError(undefined);
          }}
        />
        <SelectField
          id="pay-method"
          label="Method"
          value={method}
          onChange={(e) => setMethod(e.target.value as PaymentMethod)}
        >
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="upi">UPI</option>
        </SelectField>
        <div className="span-full">
          <TextField
            id="pay-ref"
            label="Reference"
            description="Optional: transaction or receipt reference."
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </div>
      </div>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Record payment</Button>
      </div>
    </Dialog>
  );
}

/* ------------------------------- Claim dialog -------------------------- */

export function ClaimDialog({
  invoice,
  onClose,
  onSave,
}: {
  invoice: Invoice;
  onClose: () => void;
  onSave: (input: { insurer: string; claimedAmount: number }) => void;
}) {
  const [insurer, setInsurer] = useState(invoice.insurance?.insurer ?? "Star Health");
  const [amount, setAmount] = useState(String(invoiceBalance(invoice)));
  const [error, setError] = useState<string | undefined>();

  function handleSave() {
    const value = Number.parseFloat(amount);
    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a valid claim amount.");
      return;
    }
    onSave({ insurer, claimedAmount: value });
  }

  return (
    <Dialog
      title={`${invoice.insurance?.claimStatus === "rejected" ? "Re-submit claim" : "Submit claim"} - ${invoice.id}`}
      description="Claims are tracked against the invoice until the insurer decides."
      onClose={onClose}
    >
      {invoice.insurance?.claimStatus === "rejected" ? (
        <Alert tone="warning" title="Previous claim was rejected">
          {invoice.insurance.insurer} · ref {invoice.insurance.claimReference}. Correct the
          documentation and re-submit.
        </Alert>
      ) : null}
      <SelectField
        id="claim-insurer"
        label="Insurer / TPA"
        value={insurer}
        onChange={(e) => setInsurer(e.target.value)}
      >
        <option>Star Health</option>
        <option>HDFC Ergo</option>
        <option>ICICI Lombard</option>
        <option>Niva Bupa</option>
      </SelectField>
      <TextField
        id="claim-amount"
        label="Claimed amount (INR)"
        inputMode="decimal"
        error={error}
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
          if (error) setError(undefined);
        }}
      />
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Submit claim</Button>
      </div>
    </Dialog>
  );
}

/* ------------------------------ Decision dialog ------------------------ */

export function DecisionDialog({
  invoice,
  onClose,
  onSave,
}: {
  invoice: Invoice;
  onClose: () => void;
  onSave: (input: { approved: boolean; approvedAmount: number }) => void;
}) {
  const [approved, setApproved] = useState(true);
  const [amount, setAmount] = useState(
    String(invoice.insurance?.claimedAmount ?? invoiceBalance(invoice)),
  );
  const [error, setError] = useState<string | undefined>();

  function handleSave() {
    if (approved) {
      const value = Number.parseFloat(amount);
      if (!Number.isFinite(value) || value <= 0) {
        setError("Enter the approved settlement amount.");
        return;
      }
      onSave({ approved: true, approvedAmount: value });
      return;
    }
    onSave({ approved: false, approvedAmount: 0 });
  }

  return (
    <Dialog
      title={`Insurer decision - ${invoice.id}`}
      description={`${invoice.insurance?.insurer} · claim ${invoice.insurance?.claimReference} · claimed ${inr(invoice.insurance?.claimedAmount ?? 0)}`}
      onClose={onClose}
    >
      <SelectField
        id="decision"
        label="Decision"
        value={approved ? "approved" : "rejected"}
        onChange={(e) => setApproved(e.target.value === "approved")}
      >
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </SelectField>
      {approved ? (
        <TextField
          id="approved-amount"
          label="Approved settlement (INR)"
          description="Posting this records the insurer payment against the invoice."
          inputMode="decimal"
          error={error}
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            if (error) setError(undefined);
          }}
        />
      ) : (
        <Alert tone="critical" title="Rejection">
          Marking the claim rejected returns it to the billing team for
          correction and re-submission.
        </Alert>
      )}
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>
          {approved ? "Approve & post payment" : "Record rejection"}
        </Button>
      </div>
    </Dialog>
  );
}

/* ------------------------------ Plan dialog ---------------------------- */

export function PlanDialog({
  invoice,
  onClose,
  onSave,
}: {
  invoice: Invoice;
  onClose: () => void;
  onSave: (installments: number) => void;
}) {
  const balance = invoiceBalance(invoice);
  const [installments, setInstallments] = useState("3");
  const [error, setError] = useState<string | undefined>();
  const parsed = Number.parseInt(installments, 10);
  const perInstallment = Number.isFinite(parsed) && parsed > 0 ? Math.ceil(balance / parsed) : 0;

  function handleSave() {
    if (!Number.isFinite(parsed) || parsed < 2 || parsed > 12) {
      setError("Choose between 2 and 12 installments.");
      return;
    }
    onSave(parsed);
  }

  return (
    <Dialog
      narrow
      title={`Payment plan - ${invoice.id}`}
      description={`Outstanding balance ${inr(balance)} split into equal installments.`}
      onClose={onClose}
    >
      <SelectField
        id="plan-installments"
        label="Installments"
        error={error}
        value={installments}
        onChange={(e) => {
          setInstallments(e.target.value);
          if (error) setError(undefined);
        }}
      >
        {[2, 3, 4, 6, 9, 12].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </SelectField>
      <p className="m-0 text-sm text-[color:var(--ink-secondary)]">
        Approximately <strong>{inr(perInstallment)}</strong> per installment.
      </p>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Set up plan</Button>
      </div>
    </Dialog>
  );
}

/* ---------------------------- Adjustment dialog ------------------------ */

export function DiscountDialog({
  invoice,
  onClose,
  onSave,
}: {
  invoice: Invoice;
  onClose: () => void;
  onSave: (input: { reason: string; amount: number }) => void;
}) {
  const balance = invoiceBalance(invoice);
  const [reason, setReason] = useState("senior-citizen");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | undefined>();

  function handleSave() {
    const value = Number.parseFloat(amount);
    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter an adjustment amount greater than zero.");
      return;
    }
    if (value > balance) {
      setError(`Adjustment cannot exceed the outstanding balance (${inr(balance)}).`);
      return;
    }
    onSave({ reason, amount: value });
  }

  return (
    <Dialog
      narrow
      title={`Apply adjustment - ${invoice.id}`}
      description={`Deducted from the outstanding balance of ${inr(balance)}.`}
      onClose={onClose}
    >
      <SelectField
        id="adj-reason"
        label="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      >
        {ADJUSTMENT_REASONS.map((r) => (
          <option key={r.value} value={r.value}>{r.label}</option>
        ))}
      </SelectField>
      <TextField
        id="adj-amount"
        label="Amount (INR)"
        inputMode="decimal"
        error={error}
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
          if (error) setError(undefined);
        }}
      />
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Apply adjustment</Button>
      </div>
    </Dialog>
  );
}

/* ------------------------------ Invoice dialog ------------------------- */

export function InvoiceDialog({
  invoice,
  onClose,
}: {
  invoice: Invoice;
  onClose: () => void;
}) {
  const total = invoiceTotal(invoice);
  const paid = invoicePaid(invoice);
  const reasonLabels: Record<string, string> = {
    "senior-citizen": "Senior citizen discount",
    employee: "Employee / staff welfare",
    charity: "Charity care",
    correction: "Billing correction",
    other: "Other",
  };

  return (
    <Dialog title={`Invoice ${invoice.id}`} onClose={onClose}>
      <div className="print-statement stack" style={{ gap: 16 }}>
        <div className="spread">
          <div>
            <p className="m-0 text-sm font-bold text-[color:var(--ink-primary)]">
              Hospital OS — patient statement
            </p>
            <p className="m-0 text-xs text-[color:var(--ink-tertiary)]">
              Issued {invoice.issuedAt.slice(0, 10)} · Due {invoice.dueDate}
            </p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => window.print()}
          >
            Print statement
          </Button>
        </div>

        <table className="app-table">
          <thead>
            <tr>
              <th>Service</th>
              <th style={{ width: 50 }}>Qty</th>
              <th style={{ width: 110 }}>Rate</th>
              <th style={{ width: 110 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id}>
                <td>{item.description}</td>
                <td className="mono-num">{item.qty}</td>
                <td className="mono-num">{inr(item.unitPrice)}</td>
                <td className="mono-num cell-strong">{inr(item.qty * item.unitPrice)}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={3}>Subtotal</td>
              <td className="mono-num">{inr(total)}</td>
            </tr>
            {(invoice.adjustments ?? []).map((adj) => (
              <tr key={adj.id}>
                <td colSpan={3}>
                  Adjustment — {reasonLabels[adj.reason] ?? adj.reason}
                </td>
                <td className="mono-num" style={{ color: "var(--success)" }}>
                  -{inr(adj.amount)}
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan={3}>Paid</td>
              <td className="mono-num">{inr(paid)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="cell-strong">Balance due</td>
              <td className="mono-num cell-strong">{inr(invoiceBalance(invoice))}</td>
            </tr>
          </tbody>
        </table>

        {invoice.paymentPlan ? (
          <Alert tone="information" title="On a payment plan">
            {invoice.paymentPlan.installments} installments of{" "}
            {inr(invoice.paymentPlan.installmentAmount)}, started{" "}
            {invoice.paymentPlan.startedAt.slice(0, 10)}.
          </Alert>
        ) : null}

        {invoice.insurance ? (
          <Panel elevation="flat">
            <PanelBody>
              <p className="section-label row" style={{ marginTop: 0, gap: 6 }}>
                Insurance claim
              </p>
              <p className="m-0 text-sm text-[color:var(--ink-secondary)]">
                {invoice.insurance.insurer} · {invoice.insurance.claimReference} · claimed{" "}
                {inr(invoice.insurance.claimedAmount)}
                {invoice.insurance.approvedAmount != null
                  ? ` · approved ${inr(invoice.insurance.approvedAmount)}`
                  : ""}
              </p>
            </PanelBody>
          </Panel>
        ) : null}

        {invoice.payments.length > 0 ? (
          <div>
            <p className="section-label">Payments</p>
            <div className="allergy-list">
              {invoice.payments.map((p) => (
                <div key={p.id} className="allergy-item">
                  <StatusBadge tone="success" showDot>
                    {METHOD_LABELS[p.method]}
                  </StatusBadge>
                  <span className="mono-num cell-strong">{inr(p.amount)}</span>
                  <span className="text-xs text-[color:var(--ink-tertiary)]">
                    {formatDateTime(p.receivedAt)} · {p.receivedBy}
                    {p.reference ? ` · ${p.reference}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Alert tone="information" title="No payments recorded yet">
            {isOverdue(invoice)
              ? "This invoice is past its due date."
              : "Payments will be listed here as they are collected."}
          </Alert>
        )}
      </div>
    </Dialog>
  );
}

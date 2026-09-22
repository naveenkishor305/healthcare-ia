/* eslint-disable react-refresh/only-export-components -- context + hook live together by design */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  buildBillingSeed,
  invoiceBalance,
  invoicePaid,
  invoiceTotal,
} from "../data/mock-billing";
import type {
  ClaimDecisionInput,
  Invoice,
  NewClaimInput,
  NewPaymentInput,
} from "../types/billing";

interface BillingContextValue {
  invoices: Invoice[];
  loading: boolean;
  invoicesFor: (mrn: string) => Invoice[];
  recordPayment: (invoiceId: string, input: NewPaymentInput, actor: string) => void;
  submitClaim: (invoiceId: string, input: NewClaimInput, actor: string) => void;
  recordClaimDecision: (invoiceId: string, input: ClaimDecisionInput, actor: string) => void;
  applyAdjustment: (invoiceId: string, input: { reason: string; amount: number }, actor: string) => void;
  setPaymentPlan: (invoiceId: string, installments: number, actor: string) => void;
  resetBillingDemoData: () => void;
}

const STORAGE_KEY = "hospital-os.billing.v1";

let seq = 0;
function nextId(prefix: string) {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

function loadState(): Invoice[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Invoice[];
  } catch {
    // fall through to seed
  }
  return buildBillingSeed();
}

const BillingContext = createContext<BillingContextValue | null>(null);

export function BillingProvider({ children }: { children: ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setInvoices(loadState());
      setLoading(false);
    }, 350);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loading) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
      } catch {
        // in-memory only
      }
    }
  }, [invoices, loading]);

  const mutate = useCallback(
    (invoiceId: string, updater: (inv: Invoice) => Invoice) => {
      setInvoices((prev) => prev.map((inv) => (inv.id === invoiceId ? updater(inv) : inv)));
    },
    [],
  );

  const recordPayment = useCallback<BillingContextValue["recordPayment"]>(
    (invoiceId, input, actor) => {
      mutate(invoiceId, (inv) => {
        const payments = [
          ...inv.payments,
          {
            id: nextId("PAY"),
            amount: input.amount,
            method: input.method,
            receivedBy: actor,
            receivedAt: new Date().toISOString(),
            reference: input.reference,
          },
        ];
        const balance = invoiceTotal(inv) - invoicePaid({ ...inv, payments });
        return {
          ...inv,
          payments,
          status: balance <= 0 ? "paid" : "partially-paid",
        };
      });
    },
    [mutate],
  );

  const submitClaim = useCallback<BillingContextValue["submitClaim"]>(
    (invoiceId, input, actor) => {
      mutate(invoiceId, (inv) => ({
        ...inv,
        insurance: {
          insurer: input.insurer,
          claimStatus: "submitted",
          claimReference: `${input.insurer.slice(0, 2).toUpperCase()}-CL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`,
          claimedAmount: input.claimedAmount,
          submittedAt: new Date().toISOString(),
        },
      }));
      void actor;
    },
    [mutate],
  );

  const recordClaimDecision = useCallback<BillingContextValue["recordClaimDecision"]>(
    (invoiceId, input, actor) => {
      mutate(invoiceId, (inv) => {
        const insurance = inv.insurance
          ? {
              ...inv.insurance,
              claimStatus: input.approved ? ("approved" as const) : ("rejected" as const),
              approvedAmount: input.approved ? input.approvedAmount : undefined,
              decidedAt: new Date().toISOString(),
            }
          : undefined;
        const payments = input.approved && insurance
          ? [
              ...inv.payments,
              {
                id: nextId("PAY"),
                amount: input.approvedAmount,
                method: "insurance" as const,
                receivedBy: actor,
                receivedAt: new Date().toISOString(),
                reference: insurance.claimReference,
              },
            ]
          : inv.payments;
        const balance = invoiceTotal(inv) - invoicePaid({ ...inv, payments });
        return {
          ...inv,
          insurance,
          payments,
          status: balance <= 0 ? "paid" : inv.payments.length !== payments.length ? "partially-paid" : inv.status,
        };
      });
    },
    [mutate],
  );

  const applyAdjustment = useCallback<BillingContextValue["applyAdjustment"]>(
    (invoiceId, input, actor) => {
      mutate(invoiceId, (inv) => {
        const adjustments = [
          ...(inv.adjustments ?? []),
          {
            id: nextId("ADJ"),
            reason: input.reason as never,
            amount: input.amount,
            appliedBy: actor,
            appliedAt: new Date().toISOString(),
          },
        ];
        const balance = invoiceBalance({ ...inv, adjustments });
        return {
          ...inv,
          adjustments,
          status: balance <= 0 && invoiceTotal(inv) > 0 ? "paid" : inv.status,
        };
      });
    },
    [mutate],
  );

  const setPaymentPlan = useCallback<BillingContextValue["setPaymentPlan"]>(
    (invoiceId, installments, actor) => {
      mutate(invoiceId, (inv) => {
        const balance = invoiceBalance(inv);
        return {
          ...inv,
          paymentPlan: {
            installments,
            installmentAmount: Math.ceil(balance / installments),
            startedAt: new Date().toISOString(),
            startedBy: actor,
          },
        };
      });
    },
    [mutate],
  );

  const invoicesFor = useCallback(
    (mrn: string) => invoices.filter((inv) => inv.mrn === mrn),
    [invoices],
  );

  const resetBillingDemoData = useCallback(() => {
    setInvoices(buildBillingSeed());
  }, []);

  const value = useMemo<BillingContextValue>(
    () => ({
      invoices,
      loading,
      invoicesFor,
      recordPayment,
      submitClaim,
      recordClaimDecision,
      applyAdjustment,
      setPaymentPlan,
      resetBillingDemoData,
    }),
    [invoices, loading, invoicesFor, recordPayment, submitClaim, recordClaimDecision, applyAdjustment, setPaymentPlan, resetBillingDemoData],
  );

  return <BillingContext.Provider value={value}>{children}</BillingContext.Provider>;
}

export function useBilling(): BillingContextValue {
  const ctx = useContext(BillingContext);
  if (!ctx) throw new Error("useBilling must be used within BillingProvider");
  return ctx;
}

export { invoiceBalance, invoicePaid, invoiceTotal, buildBillingSeed };

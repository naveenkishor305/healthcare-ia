export type PaymentMethod = "cash" | "card" | "upi" | "insurance";

export interface Payment {
  id: string;
  amount: number;
  method: PaymentMethod;
  receivedBy: string;
  receivedAt: string; // ISO date-time
  reference?: string;
}

export type ClaimStatus = "not-submitted" | "submitted" | "approved" | "rejected";

export interface InsuranceClaim {
  insurer: string;
  claimStatus: ClaimStatus;
  claimReference?: string;
  claimedAmount: number;
  approvedAmount?: number;
  submittedAt?: string;
  decidedAt?: string;
}

export interface ChargeItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

export interface Adjustment {
  id: string;
  reason: "senior-citizen" | "employee" | "charity" | "correction" | "other";
  amount: number; // positive number, deducted from the total
  appliedBy: string;
  appliedAt: string;
}

export interface PaymentPlan {
  installments: number;
  installmentAmount: number;
  startedAt: string;
  startedBy: string;
}

/**
 * Patient invoice. Totals are derived from items/payments; the stored
 * status tracks the payment lifecycle while overdue is derived from
 * dueDate + outstanding balance.
 */
export interface Invoice {
  id: string; // e.g. INV-2026-0141
  mrn: string;
  issuedAt: string;
  dueDate: string; // ISO date
  status: "issued" | "partially-paid" | "paid";
  items: ChargeItem[];
  adjustments?: Adjustment[];
  paymentPlan?: PaymentPlan;
  payments: Payment[];
  insurance?: InsuranceClaim;
}

export interface NewPaymentInput {
  amount: number;
  method: PaymentMethod;
  reference?: string;
}

export interface NewClaimInput {
  insurer: string;
  claimedAmount: number;
}

export interface ClaimDecisionInput {
  approved: boolean;
  approvedAmount: number;
}

import type { Invoice } from "../types/billing";

/* Deterministic billing seed aligned with the patient seed. */

function isoDays(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(10, 30, 0, 0);
  return d.toISOString();
}

function dueIn(daysFromIssue: number, issuedDaysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - issuedDaysAgo + daysFromIssue);
  return d.toISOString().slice(0, 10);
}

export function buildBillingSeed(): Invoice[] {
  return [
    {
      // Rohan Sharma - ER, ACS. Insurer approved.
      id: "INV-2026-0141", mrn: "HOS-2026-1041",
      issuedAt: isoDays(1), dueDate: dueIn(14, 1), status: "partially-paid",
      items: [
        { id: "c1", description: "Emergency consultation", qty: 1, unitPrice: 2500 },
        { id: "c2", description: "ECG", qty: 1, unitPrice: 800 },
        { id: "c3", description: "Troponin I (STAT)", qty: 1, unitPrice: 1200 },
        { id: "c4", description: "Observation unit (per hour)", qty: 6, unitPrice: 900 },
      ],
      payments: [
        { id: "p1", amount: 5000, method: "card", receivedBy: "Cashier 1", receivedAt: isoDays(1), reference: "TGT-88213" },
      ],
      insurance: {
        insurer: "Star Health", claimStatus: "approved",
        claimReference: "SH-CL-2026-77120", claimedAmount: 47400, approvedAmount: 42000,
        submittedAt: isoDays(1), decidedAt: isoDays(0.2),
      },
    },
    {
      // Priya Venkatesh - IPD labour package, claim submitted, awaiting decision
      id: "INV-2026-0138", mrn: "HOS-2026-1048",
      issuedAt: isoDays(2), dueDate: dueIn(12, 2), status: "issued",
      items: [
        { id: "c1", description: "Normal delivery package", qty: 1, unitPrice: 55000 },
        { id: "c2", description: "Anaesthesia (epidural)", qty: 1, unitPrice: 9000 },
        { id: "c3", description: "Newborn initial care", qty: 1, unitPrice: 3500 },
      ],
      payments: [],
      insurance: {
        insurer: "HDFC Ergo", claimStatus: "submitted",
        claimReference: "HE-CL-2026-41887", claimedAmount: 67500,
        submittedAt: isoDays(1),
      },
    },
    {
      // Arjun Malhotra - IPD angioplasty, partially paid, claim submitted
      id: "INV-2026-0130", mrn: "HOS-2026-1055",
      issuedAt: isoDays(4), dueDate: dueIn(10, 4), status: "partially-paid",
      items: [
        { id: "c1", description: "PTCA with drug-eluting stent", qty: 1, unitPrice: 185000 },
        { id: "c2", description: "Cath lab charges", qty: 1, unitPrice: 32000 },
        { id: "c3", description: "ICU (per day)", qty: 2, unitPrice: 15000 },
      ],
      payments: [
        { id: "p1", amount: 60000, method: "upi", receivedBy: "Cashier 2", receivedAt: isoDays(3), reference: "UPI-551204" },
      ],
      paymentPlan: {
        installments: 3,
        installmentAmount: 52333,
        startedAt: isoDays(3),
        startedBy: "Billing Executive / Cashier",
      },
      insurance: {
        insurer: "Star Health", claimStatus: "submitted",
        claimReference: "SH-CL-2026-76901", claimedAmount: 172000,
        submittedAt: isoDays(2),
      },
    },
    {
      // Fatima Sheikh - IPD pneumonia, claim REJECTED (insufficient docs)
      id: "INV-2026-0121", mrn: "HOS-2026-1062",
      issuedAt: isoDays(6), dueDate: dueIn(8, 6), status: "issued",
      items: [
        { id: "c1", description: "Ward bed (per day)", qty: 5, unitPrice: 6000 },
        { id: "c2", description: "IV antibiotics", qty: 5, unitPrice: 2400 },
        { id: "c3", description: "Chest X-ray", qty: 1, unitPrice: 1200 },
      ],
      adjustments: [
        { id: "a1", reason: "charity", amount: 5000, appliedBy: "Billing Executive / Cashier", appliedAt: isoDays(4) },
      ],
      payments: [],
      insurance: {
        insurer: "ICICI Lombard", claimStatus: "rejected",
        claimReference: "IL-CL-2026-20333", claimedAmount: 43200,
        submittedAt: isoDays(5), decidedAt: isoDays(3),
      },
    },
    {
      // Devendra Patil - OPD follow-up, overdue
      id: "INV-2026-0104", mrn: "HOS-2026-1083",
      issuedAt: isoDays(40), dueDate: dueIn(-10, 40), status: "issued",
      items: [
        { id: "c1", description: "OPD consultation", qty: 1, unitPrice: 1200 },
        { id: "c2", description: "HbA1c", qty: 1, unitPrice: 700 },
      ],
      payments: [],
    },
    {
      // Gauri Deshpande - OPD cardiology, paid in full
      id: "INV-2026-0098", mrn: "HOS-2026-1104",
      issuedAt: isoDays(22), dueDate: dueIn(-2, 22), status: "paid",
      items: [
        { id: "c1", description: "Cardiology consultation", qty: 1, unitPrice: 1800 },
        { id: "c2", description: "ECG", qty: 1, unitPrice: 800 },
        { id: "c3", description: "Basic metabolic panel", qty: 1, unitPrice: 950 },
      ],
      payments: [
        { id: "p1", amount: 3550, method: "upi", receivedBy: "Cashier 1", receivedAt: isoDays(22), reference: "UPI-449821" },
      ],
    },
    {
      // Tanmay Joshi - IPD knee replacement, paid via insurer
      id: "INV-2026-0085", mrn: "HOS-2026-1125",
      issuedAt: isoDays(28), dueDate: dueIn(-4, 28), status: "paid",
      items: [
        { id: "c1", description: "Total knee replacement package", qty: 1, unitPrice: 210000 },
        { id: "c2", description: "Physiotherapy sessions", qty: 3, unitPrice: 2500 },
      ],
      payments: [
        { id: "p1", amount: 45000, method: "card", receivedBy: "Cashier 2", receivedAt: isoDays(27), reference: "TGT-77104" },
        { id: "p2", amount: 172500, method: "insurance", receivedBy: "Insurance desk", receivedAt: isoDays(6), reference: "NIVA-CL-88210" },
      ],
      insurance: {
        insurer: "Niva Bupa", claimStatus: "approved",
        claimReference: "NB-CL-2026-55118", claimedAmount: 172500, approvedAmount: 172500,
        submittedAt: isoDays(20), decidedAt: isoDays(7),
      },
    },
    {
      // Kabir Anand - OPD paediatric, paid cash
      id: "INV-2026-0145", mrn: "HOS-2026-1069",
      issuedAt: isoDays(1), dueDate: dueIn(7, 1), status: "paid",
      items: [
        { id: "c1", description: "Paediatric consultation", qty: 1, unitPrice: 1100 },
      ],
      payments: [
        { id: "p1", amount: 1100, method: "cash", receivedBy: "Cashier 1", receivedAt: isoDays(1) },
      ],
    },
    {
      // Sana Qureshi - OPD wrist, unpaid, due soon
      id: "INV-2026-0143", mrn: "HOS-2026-1090",
      issuedAt: isoDays(2), dueDate: dueIn(6, 2), status: "issued",
      items: [
        { id: "c1", description: "Orthopaedic consultation", qty: 1, unitPrice: 1500 },
        { id: "c2", description: "X-ray wrist", qty: 1, unitPrice: 900 },
      ],
      payments: [],
    },
  ];
}

export function invoiceTotal(invoice: Invoice): number {
  return invoice.items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
}

export function invoiceAdjustments(invoice: Invoice): number {
  return (invoice.adjustments ?? []).reduce((sum, adj) => sum + adj.amount, 0);
}

export function invoicePaid(invoice: Invoice): number {
  return invoice.payments.reduce((sum, p) => sum + p.amount, 0);
}

export function invoiceBalance(invoice: Invoice): number {
  return invoiceTotal(invoice) - invoiceAdjustments(invoice) - invoicePaid(invoice);
}

export function isOverdue(invoice: Invoice): boolean {
  return invoice.status !== "paid" && invoiceBalance(invoice) > 0 && invoice.dueDate < new Date().toISOString().slice(0, 10);
}

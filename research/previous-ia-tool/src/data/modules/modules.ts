export interface Module {
  id: string;
  name: string;
  description: string;
}

export const modules: Module[] = [
  {
    id: "patient-management",
    name: "Patient Management",
    description: "Patient registration, records, search, and profile management.",
  },
  {
    id: "clinical",
    name: "Clinical",
    description: "Clinical workflows, encounters, orders, notes, and care delivery.",
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    description: "Laboratory, radiology, imaging, and diagnostic workflows.",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    description: "Medication, prescription, dispensing, and pharmacy workflows.",
  },
  {
    id: "billing",
    name: "Billing & Finance",
    description: "Billing, payments, invoices, insurance, and financial workflows.",
  },
  {
    id: "administration",
    name: "Administration",
    description: "Hospital administration, configuration, users, and operational management.",
  },
  {
    id: "scheduling",
    name: "Scheduling & Access",
    description: "Multi-channel appointment booking, provider scheduling, queue optimization, and referral/eligibility validation.",
  },
  {
    id: "outpatient-care",
    name: "Outpatient Care (OPD)",
    description: "Outpatient arrival, queueing, nursing intake, consultation, orders, and visit completion.",
  },
  {
    id: "emergency-trauma",
    name: "Emergency & Trauma Services",
    description: "Emergency arrival, triage, trauma activation, resuscitation, monitoring, and disposition.",
  },
  {
    id: "inpatient-care",
    name: "Inpatient Care & Ward Management",
    description: "Ward admission, daily inpatient care, multidisciplinary management, monitoring, safety, and discharge/transfer workflows.",
  },
  {
    id: "surgical-critical-care",
    name: "Surgical & Critical Care (OT & ICU)",
    description: "Surgical referral, procedure planning, OT scheduling, perioperative care, and ICU admission, monitoring, and critical care management.",
  },
  {
    id: "clinical-diagnostics-therapeutics",
    name: "Clinical Diagnostics & Therapeutics",
    description: "Diagnostic order management, laboratory/radiology/pathology/microbiology/molecular investigations, result review, medication and therapeutic management, and treatment monitoring.",
  },
  {
    id: "pharmacy-medical-dispensing",
    name: "Pharmacy & Medical Dispensing",
    description: "Prescription intake and verification, clinical pharmacy review, setting-based dispensing, compounding, controlled-substance and inventory control, medication safety and patient support, and pharmacy governance.",
  },
  {
    id: "revenue-cycle-management",
    name: "Financial Operations & Revenue Cycle Management (RCM)",
    description: "Patient financial access, authorization and utilization review, revenue capture and coding, claims lifecycle management, payment and receivables, denial and recovery, payer contracts, financial operations, and revenue analytics.",
  },
  {
    id: "supply-chain-procurement",
    name: "Supply Chain & Procurement Management",
    description: "Supplier lifecycle management, strategic sourcing and competitive procurement, purchasing and budget control, warehouse receiving and inventory operations, enterprise inventory planning and integrity, specialized clinical inventory, internal logistics and distribution, procurement financial controls, and supply chain analytics and AI optimization.",
  },
  {
    id: "nutrition-dietary-services",
    name: "Nutrition & Dietary Services",
    description: "Nutrition assessment and care planning, therapeutic diet ordering, kitchen meal production, patient meal distribution, food safety and dietary compliance, and enterprise nutrition analytics and optimization.",
  },
  {
    id: "rehabilitation-services",
    name: "Rehabilitation Services",
    description: "Rehabilitation referral triage, physiotherapy, occupational therapy, speech & language therapy, and respiratory therapy delivery, multidisciplinary care planning, and rehabilitation outcome management.",
  },
  {
    id: "social-care-coordination",
    name: "Social Work, Care Coordination & Long-Term Care",
    description: "Social work referral triage, psychosocial counseling, community resource and financial assistance coordination, transitional care management, and longitudinal home and long-term care coordination.",
  },
  {
    id: "environmental-services",
    name: "Environmental Services & Housekeeping",
    description: "Housekeeping request management, preventive environmental cleaning, isolation room decontamination, healthcare waste management, room turnover orchestration, and environmental services quality management.",
  },
  {
    id: "linen-laundry-services",
    name: "Linen & Laundry Management",
    description: "Linen inventory planning and control, laundry processing operations, linen distribution and collection logistics, contaminated linen safety management, and linen asset lifecycle and sustainability reporting.",
  },
  {
    id: "biomedical-engineering",
    name: "Biomedical Engineering",
    description: "Medical equipment asset lifecycle management, preventive and corrective maintenance, calibration and traceability, safety inspection, utilization optimization, and biomedical engineering analytics.",
  },
  {
    id: "facilities-management",
    name: "Facilities Management",
    description: "Building asset registry, work order and preventive maintenance management for building systems, space and room utilization planning, energy and utilities management, and fire, life safety, and regulatory compliance.",
  },
  {
    id: "security-access-control",
    name: "Security & Access Control",
    description: "Physical access control and badge management, visitor management, security incident reporting and response, CCTV and surveillance monitoring, security patrol management, and duress alarm and workplace violence management.",
  },
  {
    id: "internal-transportation-logistics",
    name: "Internal Transportation & Logistics",
    description: "Patient transport request and dispatch, specimen and sample courier transport, internal equipment and supply delivery routing, transport fleet and equipment tracking, and transport performance analytics.",
  },
  {
    id: "mortuary-services",
    name: "Mortuary Services",
    description: "Deceased patient intake and body storage management, autopsy coordination and documentation, death certification and family notification, and body release and funeral home coordination.",
  },
  {
    id: "patient-support-hospitality",
    name: "Patient Support Services & Hospitality",
    description: "Guest and concierge services, patient amenity requests, interpreter and language services, complaint and grievance management, patient experience feedback, volunteer services, family accommodation coordination, and hospitality services analytics.",
  },
  {
    id: "infection-prevention-operations",
    name: "Infection Prevention Operations",
    description: "Outbreak detection and investigation, hand hygiene compliance monitoring, antimicrobial stewardship program management, and infection prevention and control rounding and compliance audits.",
  },
  {
    id: "clinical-equipment-operations",
    name: "Clinical Equipment Operations",
    description: "Point-of-care equipment check-out and assignment, pre-use functional verification, between-patient equipment reprocessing and disinfection, and clinical equipment competency and training management.",
  },
  {
    id: "ancillary-services-analytics",
    name: "Ancillary Services Analytics",
    description: "Unified cross-department ancillary services performance dashboards, SLA and service level benchmarking, cost and budget analytics, and executive scorecard reporting.",
  },
  {
    id: "enterprise-administration",
    name: "Enterprise Administration",
    description: "Enterprise organization structure governance, department administration, facility administration, business unit administration, organizational calendar management, and enterprise contact directory management.",
  },
];

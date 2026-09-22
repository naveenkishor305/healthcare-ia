import type { IAArchitecture } from "../../types/ia";

export const initialIA: IAArchitecture = {
  nodes: [
    {
      id: "hospital-os",
      type: "system",
      label: "Hospital OS",
      description: "Integrated hospital operating system.",
    },

    // Patient Management Module
    {
      id: "patient-management",
      type: "module",
      label: "Patient Management",
      description:
        "Patient registration, records, search, and profile management.",
      parentId: "hospital-os",
      moduleId: "patient-management",
    },

    {
      id: "patient-registration",
      type: "workspace",
      label: "Registration",
      description:
        "Register new patients and capture required demographic information.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist"],
    },

    {
      id: "patient-search",
      type: "page",
      label: "Patient Search",
      description:
        "Search and locate existing patient records.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor", "nurse"],
    },

    {
      id: "patient-profile",
      type: "page",
      label: "Patient Profile",
      description:
        "View and manage a patient's demographic and clinical identity.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor", "nurse"],
    },

    {
      id: "appointments",
      type: "workspace",
      label: "Appointments",
      description:
        "Manage patient appointments, scheduling, and availability.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor"],
    },

    {
      id: "appointment-details",
      type: "modal",
      label: "Appointment Details",
      description:
        "View and manage details of a specific appointment.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor", "nurse"],
    },

    {
      id: "admission",
      type: "page",
      label: "Admission",
      description:
        "Admit a patient to the hospital or inpatient ward.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "nurse"],
    },

    {
      id: "discharge",
      type: "page",
      label: "Discharge",
      description:
        "Process patient discharge and departure procedures.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "nurse"],
    },

    {
      id: "emergency-registration",
      type: "page",
      label: "Emergency Registration",
      description:
        "Register and triage patients arriving at emergency.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "nurse"],
    },

    // Clinical Module
    {
      id: "clinical",
      type: "module",
      label: "Clinical",
      description:
        "Clinical workflows, encounters, orders, notes, and care delivery.",
      parentId: "hospital-os",
      moduleId: "clinical",
    },

    {
      id: "clinical-dashboard",
      type: "page",
      label: "Clinical Dashboard",
      description:
        "Overview of clinical workflows and patient cases.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "encounter",
      type: "page",
      label: "Encounter",
      description:
        "Document and manage patient encounters and consultations.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "clinical-notes",
      type: "page",
      label: "Clinical Notes",
      description:
        "View and document clinical notes and observations.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "orders",
      type: "page",
      label: "Orders",
      description:
        "Create and manage clinical orders and prescriptions.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "diagnosis",
      type: "page",
      label: "Diagnosis",
      description:
        "Record and manage patient diagnoses and conditions.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor"],
    },

    {
      id: "vital-signs",
      type: "page",
      label: "Vital Signs",
      description:
        "Record and monitor patient vital signs and measurements.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["nurse", "doctor"],
    },

    {
      id: "care-plan",
      type: "page",
      label: "Care Plan",
      description:
        "Create and manage patient care plans and treatment goals.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "inpatient-ward",
      type: "page",
      label: "Inpatient Ward",
      description:
        "Manage inpatient ward assignments and patient status.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["nurse", "doctor"],
    },

    {
      id: "discharge-summary",
      type: "page",
      label: "Discharge Summary",
      description:
        "Summarize patient care and discharge instructions.",
      parentId: "clinical",
      moduleId: "clinical",
      roleIds: ["doctor", "nurse"],
    },

    // Diagnostics Module
    {
      id: "diagnostics",
      type: "module",
      label: "Diagnostics",
      description:
        "Laboratory, radiology, imaging, and diagnostic workflows.",
      parentId: "hospital-os",
      moduleId: "diagnostics",
    },

    {
      id: "diagnostic-orders",
      type: "page",
      label: "Diagnostic Orders",
      description:
        "Order laboratory, radiology, and imaging tests.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "lab-results",
      type: "page",
      label: "Lab Results",
      description:
        "View laboratory test results and reports.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "radiology-results",
      type: "page",
      label: "Radiology Results",
      description:
        "View radiology and imaging test results.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "lab-worklist",
      type: "page",
      label: "Lab Worklist",
      description:
        "Track pending laboratory tests and specimens.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["nurse"],
    },

    {
      id: "radiology-worklist",
      type: "page",
      label: "Radiology Worklist",
      description:
        "Track pending radiology and imaging procedures.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["nurse"],
    },

    {
      id: "diagnostic-report",
      type: "page",
      label: "Diagnostic Report",
      description:
        "Generate and review comprehensive diagnostic reports.",
      parentId: "diagnostics",
      moduleId: "diagnostics",
      roleIds: ["doctor"],
    },

    // Pharmacy Module
    {
      id: "pharmacy",
      type: "module",
      label: "Pharmacy",
      description:
        "Medication, prescription, dispensing, and pharmacy workflows.",
      parentId: "hospital-os",
      moduleId: "pharmacy",
    },

    {
      id: "medication-orders",
      type: "page",
      label: "Medication Orders",
      description:
        "Create and manage medication orders.",
      parentId: "pharmacy",
      moduleId: "pharmacy",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "prescription",
      type: "page",
      label: "Prescription",
      description:
        "Manage patient prescriptions and medication history.",
      parentId: "pharmacy",
      moduleId: "pharmacy",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "dispensing",
      type: "page",
      label: "Dispensing",
      description:
        "Process medication dispensing and inventory management.",
      parentId: "pharmacy",
      moduleId: "pharmacy",
      roleIds: ["nurse"],
    },

    {
      id: "pharmacy-worklist",
      type: "page",
      label: "Pharmacy Worklist",
      description:
        "Track pending medication orders and dispensing tasks.",
      parentId: "pharmacy",
      moduleId: "pharmacy",
      roleIds: ["nurse"],
    },

    {
      id: "medication-administration",
      type: "page",
      label: "Medication Administration",
      description:
        "Record medication administration to patients.",
      parentId: "pharmacy",
      moduleId: "pharmacy",
      roleIds: ["nurse"],
    },

    // Billing Module
    {
      id: "billing",
      type: "module",
      label: "Billing & Finance",
      description:
        "Billing, payments, invoices, insurance, and financial workflows.",
      parentId: "hospital-os",
      moduleId: "billing",
    },

    {
      id: "billing-dashboard",
      type: "page",
      label: "Billing Dashboard",
      description:
        "Overview of billing and financial workflows.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing", "administrator"],
    },

    {
      id: "invoice",
      type: "page",
      label: "Invoice",
      description:
        "Create and manage patient invoices and billing records.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing"],
    },

    {
      id: "payment",
      type: "modal",
      label: "Payment",
      description:
        "Process and track patient payments.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing"],
    },

    {
      id: "insurance",
      type: "page",
      label: "Insurance",
      description:
        "Manage patient insurance information and coverage.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing"],
    },

    {
      id: "claims",
      type: "page",
      label: "Claims",
      description:
        "Submit and track insurance claims for patient encounters.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing"],
    },

    {
      id: "claim-details",
      type: "page",
      label: "Claim Details",
      description:
        "View and manage detailed claim information and status.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing"],
    },

    // Administration Module
    {
      id: "administration",
      type: "module",
      label: "Administration",
      description:
        "Hospital administration, configuration, users, and reporting.",
      parentId: "hospital-os",
      moduleId: "administration",
    },

    {
      id: "administration-dashboard",
      type: "page",
      label: "Administration Dashboard",
      description:
        "Overview of hospital administration and operations.",
      parentId: "administration",
      moduleId: "administration",
      roleIds: ["administrator"],
    },

    {
      id: "user-management",
      type: "page",
      label: "User Management",
      description:
        "Manage system users and access control.",
      parentId: "administration",
      moduleId: "administration",
      roleIds: ["administrator"],
    },

    {
      id: "reports",
      type: "page",
      label: "Reports",
      description:
        "Generate and view operational and clinical reports.",
      parentId: "administration",
      moduleId: "administration",
      roleIds: ["administrator"],
    },

    {
      id: "configuration",
      type: "page",
      label: "Configuration",
      description:
        "Configure hospital system settings and workflows.",
      parentId: "administration",
      moduleId: "administration",
      roleIds: ["administrator"],
    },

    {
      id: "audit-log",
      type: "page",
      label: "Audit Log",
      description:
        "Review system audit logs and user activity.",
      parentId: "administration",
      moduleId: "administration",
      roleIds: ["administrator"],
    },

    // Scheduling & Access Module
    {
      id: "scheduling",
      type: "module",
      label: "Scheduling & Access",
      description:
        "Multi-channel appointment booking, provider scheduling, queue optimization, and referral/eligibility validation.",
      parentId: "hospital-os",
      moduleId: "scheduling",
    },

    {
      id: "patient-self-service-portal",
      type: "workspace",
      label: "Patient Self-Service Booking",
      description:
        "Patient-facing web and mobile app entry point for discovering services and booking appointments.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient"],
    },

    {
      id: "call-centre-console",
      type: "workspace",
      label: "Call Centre Booking Console",
      description:
        "Agent workspace for identifying callers and booking appointments over the phone.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["call-centre-executive"],
    },

    {
      id: "whatsapp-booking-chat",
      type: "page",
      label: "WhatsApp Booking Chat",
      description:
        "Conversational chatbot flow for booking appointments over WhatsApp.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient", "call-centre-executive"],
    },

    {
      id: "kiosk-booking",
      type: "page",
      label: "Self-Service Kiosk Booking",
      description:
        "Touchscreen kiosk flow for walk-in patients to book on-site.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient"],
    },

    {
      id: "doctor-slot-search",
      type: "page",
      label: "Doctor & Slot Search",
      description:
        "Search doctors and view real-time slot availability.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient", "receptionist", "call-centre-executive", "scheduling-administrator"],
    },

    {
      id: "booking-review-confirm",
      type: "page",
      label: "Booking Review & Confirmation",
      description:
        "Review, pay, and confirm a new appointment.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient", "receptionist", "call-centre-executive"],
    },

    {
      id: "referral-intake",
      type: "page",
      label: "Referral Intake",
      description:
        "Capture and upload a referral before specialist scheduling.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["referral-coordinator", "receptionist"],
    },

    {
      id: "referral-validation",
      type: "page",
      label: "Referral Validation",
      description:
        "Verify referral authenticity, eligibility, and completeness.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["referral-coordinator", "him-officer"],
    },

    {
      id: "corporate-eligibility",
      type: "page",
      label: "Corporate Eligibility & Authorization",
      description:
        "Verify employee eligibility under a corporate healthcare agreement.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["corporate-coordinator", "receptionist"],
    },

    {
      id: "teleconsultation-setup",
      type: "modal",
      label: "Teleconsultation Setup",
      description:
        "Capture consent and generate a secure meeting link for virtual care.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient", "doctor"],
    },

    {
      id: "home-visit-request",
      type: "page",
      label: "Home Visit Request",
      description:
        "Validate service location and assign a clinician for a home visit.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["patient", "home-care-coordinator"],
    },

    {
      id: "appointment-reschedule",
      type: "page",
      label: "Appointment Rescheduling",
      description:
        "Move an existing appointment to a new date, time, or provider.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["receptionist", "patient", "call-centre-executive"],
    },

    {
      id: "appointment-cancellation",
      type: "modal",
      label: "Appointment Cancellation",
      description:
        "Cancel an appointment, release the slot, and process refunds.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["receptionist", "patient", "call-centre-executive"],
    },

    {
      id: "doctor-change",
      type: "modal",
      label: "Doctor Change",
      description:
        "Reassign an appointment to a different doctor.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["receptionist", "scheduling-administrator"],
    },

    {
      id: "department-change",
      type: "modal",
      label: "Department Change",
      description:
        "Reassign an appointment to a different department or specialty.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["receptionist", "scheduling-administrator"],
    },

    {
      id: "follow-up-scheduling",
      type: "modal",
      label: "Follow-up Scheduling",
      description:
        "Schedule a follow-up appointment linked to the care episode.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "provider-schedule-management",
      type: "workspace",
      label: "Provider Schedule Management",
      description:
        "Define availability, generate/block slots, and manage holidays and leave sync.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["scheduling-administrator", "doctor"],
    },

    {
      id: "emergency-slot-allocation",
      type: "page",
      label: "Emergency Slot Allocation",
      description:
        "Triage urgent patients and allocate emergency or overflow capacity.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["nurse", "doctor", "scheduling-administrator"],
    },

    {
      id: "waitlist-management",
      type: "workspace",
      label: "Waitlist Management",
      description:
        "Match newly available capacity to prioritized waitlisted patients.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["scheduling-administrator", "receptionist"],
    },

    {
      id: "priority-vip-scheduling",
      type: "page",
      label: "Priority & VIP Scheduling",
      description:
        "Evaluate priority eligibility and coordinate concierge scheduling.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["scheduling-administrator", "concierge-coordinator"],
    },

    {
      id: "emergency-override",
      type: "modal",
      label: "Emergency Override",
      description:
        "Authorize governed exceptions to standard scheduling rules.",
      parentId: "scheduling",
      moduleId: "scheduling",
      roleIds: ["administrator", "doctor"],
    },

    {
      id: "insurance-eligibility-check",
      type: "modal",
      label: "Insurance Eligibility Check",
      description:
        "Verify insurance coverage and financial responsibility before service.",
      parentId: "billing",
      moduleId: "billing",
      roleIds: ["billing", "receptionist"],
    },

    {
      id: "duplicate-patient-review",
      type: "page",
      label: "Duplicate Patient Review",
      description:
        "Investigate and resolve potential duplicate patient records.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["him-officer", "receptionist"],
    },

    // Outpatient Care (OPD) Module
    {
      id: "outpatient-care",
      type: "module",
      label: "Outpatient Care (OPD)",
      description:
        "Outpatient arrival, queueing, nursing intake, consultation, orders, and visit completion.",
      parentId: "hospital-os",
      moduleId: "outpatient-care",
    },

    {
      id: "opd-check-in",
      type: "page",
      label: "OPD Check-in",
      description:
        "Confirm arrival for a scheduled or approved walk-in outpatient visit.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["receptionist", "opd-coordinator"],
    },

    {
      id: "opd-self-check-in",
      type: "page",
      label: "Self Check-in",
      description:
        "Kiosk, mobile, or portal arrival confirmation for a scheduled visit.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["patient"],
    },

    {
      id: "queue-token-board",
      type: "workspace",
      label: "Queue Token Board",
      description:
        "Generate a queue token and publish live queue status across displays.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["queue-manager", "receptionist", "patient"],
    },

    {
      id: "queue-assignment",
      type: "page",
      label: "Queue Assignment",
      description:
        "Route or reassign a patient to the correct operational queue.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["queue-manager", "opd-coordinator"],
    },

    {
      id: "waiting-list-monitor",
      type: "workspace",
      label: "Waiting List Monitor",
      description:
        "Real-time tracking of queue progression until each patient is called.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["queue-manager", "nurse"],
    },

    {
      id: "nurse-assessment",
      type: "page",
      label: "Nurse Assessment",
      description:
        "Standardized nursing intake before physician consultation.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["nurse"],
    },

    {
      id: "chief-complaint-capture",
      type: "page",
      label: "Chief Complaint Capture",
      description:
        "Record the patient's primary reason for the visit.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["nurse", "doctor"],
    },

    {
      id: "allergy-verification",
      type: "modal",
      label: "Allergy Verification",
      description:
        "Confirm and validate allergy status before treatment proceeds.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["nurse", "doctor", "clinical-pharmacist"],
    },

    {
      id: "medication-reconciliation",
      type: "page",
      label: "Medication Reconciliation",
      description:
        "Compare and resolve discrepancies in the patient's active medications.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["clinical-pharmacist", "nurse", "doctor"],
    },

    {
      id: "clinical-documentation-soap",
      type: "page",
      label: "Clinical Documentation (SOAP)",
      description:
        "Structured Subjective/Objective/Assessment/Plan encounter documentation.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor"],
    },

    {
      id: "clinical-decision-support",
      type: "modal",
      label: "Clinical Decision Support",
      description:
        "Evidence-based recommendations and safety alerts during care.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor", "nurse", "clinical-pharmacist"],
    },

    {
      id: "procedure-ordering",
      type: "page",
      label: "Procedure Ordering",
      description:
        "Request and validate diagnostic or therapeutic procedures.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor"],
    },

    {
      id: "patient-education",
      type: "page",
      label: "Patient Education",
      description:
        "Deliver and confirm understanding of personalized care instructions.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["health-educator", "nurse", "doctor"],
    },

    {
      id: "internal-referral",
      type: "page",
      label: "Internal Referral",
      description:
        "Request consultation from another internal specialty or department.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor", "care-coordinator"],
    },

    {
      id: "external-referral",
      type: "page",
      label: "External Referral",
      description:
        "Refer a patient to an external organization or provider.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor", "care-coordinator"],
    },

    {
      id: "opd-visit-completion",
      type: "page",
      label: "OPD Visit Completion",
      description:
        "Verify required activities are finished before the encounter closes.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["doctor"],
    },

    {
      id: "opd-visit-closure",
      type: "page",
      label: "OPD Visit Closure",
      description:
        "Deliver the discharge package and administratively close the visit.",
      parentId: "outpatient-care",
      moduleId: "outpatient-care",
      roleIds: ["opd-coordinator", "nurse"],
    },

    // Emergency & Trauma Services Module
    {
      id: "emergency-trauma",
      type: "module",
      label: "Emergency & Trauma Services",
      description:
        "Emergency arrival, triage, trauma activation, resuscitation, monitoring, and disposition.",
      parentId: "hospital-os",
      moduleId: "emergency-trauma",
    },

    {
      id: "emergency-arrival",
      type: "page",
      label: "Emergency Arrival",
      description:
        "Record arrival at the Emergency Department and trigger immediate response if required.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["triage-nurse", "receptionist"],
    },

    {
      id: "emergency-triage",
      type: "page",
      label: "Emergency Triage",
      description:
        "Assess clinical urgency and route the patient to the right treatment area.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["triage-nurse"],
    },

    {
      id: "trauma-activation",
      type: "modal",
      label: "Trauma Activation",
      description:
        "Activate the trauma response protocol and mobilize the multidisciplinary team.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["trauma-surgeon", "emergency-physician"],
    },

    {
      id: "emergency-check-in",
      type: "page",
      label: "Emergency Check-in",
      description:
        "Assign a triaged patient to a treatment area and clinical team.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-nurse", "triage-nurse"],
    },

    {
      id: "emergency-nursing-assessment",
      type: "page",
      label: "Emergency Nursing Assessment",
      description:
        "Comprehensive nursing evaluation, interventions, and baseline monitoring.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-nurse"],
    },

    {
      id: "emergency-physician-assessment",
      type: "page",
      label: "Emergency Physician Assessment",
      description:
        "Initial comprehensive medical evaluation, diagnosis, and management plan.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician"],
    },

    {
      id: "primary-survey",
      type: "page",
      label: "Primary Survey",
      description:
        "ABCDE assessment to rapidly identify and manage life-threatening conditions.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["trauma-surgeon", "emergency-physician"],
    },

    {
      id: "secondary-survey",
      type: "page",
      label: "Secondary Survey",
      description:
        "Systematic head-to-toe examination after stabilization.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["trauma-surgeon", "emergency-physician"],
    },

    {
      id: "blood-bank-request",
      type: "page",
      label: "Blood Bank Request",
      description:
        "Request blood products and track compatibility testing through issuance.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician", "trauma-surgeon"],
    },

    {
      id: "emergency-procedure",
      type: "page",
      label: "Emergency Procedure",
      description:
        "Prepare, perform, and document an emergency bedside procedure.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician", "trauma-surgeon"],
    },

    {
      id: "specialist-consultation",
      type: "page",
      label: "Specialist Consultation",
      description:
        "Request, route, and track a real-time specialist consultation.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician"],
    },

    {
      id: "continuous-monitoring",
      type: "workspace",
      label: "Continuous Monitoring & Reassessment",
      description:
        "Ongoing tracking of patient status, trends, and treatment response.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-nurse", "emergency-physician"],
    },

    {
      id: "observation-unit",
      type: "workspace",
      label: "Observation Unit Management",
      description:
        "Short-term observation admission with structured care plan and goals.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician"],
    },

    {
      id: "bed-request-admission",
      type: "workspace",
      label: "Bed Request & Admission Decision",
      description:
        "Determine level of care and request an inpatient bed.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["bed-manager", "emergency-physician"],
    },

    {
      id: "care-transfer",
      type: "page",
      label: "Transfer to Ward / ICU / Operating Theatre",
      description:
        "Coordinate safe, documented handoff to the receiving inpatient unit.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["bed-manager", "emergency-nurse"],
    },

    {
      id: "interfacility-transfer",
      type: "page",
      label: "Inter-facility Transfer",
      description:
        "Coordinate transfer to another healthcare organization.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["transfer-coordinator", "emergency-physician"],
    },

    {
      id: "emergency-discharge-planning",
      type: "page",
      label: "Emergency Discharge Planning",
      description:
        "Assess discharge readiness, reconcile medications, and arrange follow-up.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["case-manager", "emergency-physician"],
    },

    {
      id: "death-documentation",
      type: "page",
      label: "Death Documentation",
      description:
        "Confirm and document death and coordinate mandatory post-death processes.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician"],
    },

    {
      id: "emergency-encounter-completion",
      type: "page",
      label: "Emergency Encounter Completion",
      description:
        "Validate documentation and order completeness before the encounter closes.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["emergency-physician"],
    },

    {
      id: "emergency-visit-closure",
      type: "page",
      label: "Emergency Visit Closure",
      description:
        "Enterprise validation, record lock, and formal closure of the visit.",
      parentId: "emergency-trauma",
      moduleId: "emergency-trauma",
      roleIds: ["him-officer"],
    },

    // Inpatient Care & Ward Management Module
    {
      id: "inpatient-care",
      type: "module",
      label: "Inpatient Care & Ward Management",
      description:
        "Ward admission, daily inpatient care, multidisciplinary management, monitoring, safety, and discharge/transfer workflows.",
      parentId: "hospital-os",
      moduleId: "inpatient-care",
    },

    {
      id: "ward-reception",
      type: "page",
      label: "Ward Reception",
      description:
        "Verify identity, validate admission, confirm bed readiness, and accept clinical handoff.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["nurse", "charge-nurse"],
    },

    {
      id: "ward-check-in",
      type: "page",
      label: "Ward Check-in & Bed Occupancy",
      description:
        "Confirm bed placement, update occupancy status, and activate the inpatient location.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["nurse"],
    },

    {
      id: "admission-nursing-assessment",
      type: "page",
      label: "Admission Nursing Assessment",
      description:
        "Comprehensive baseline nursing assessment, safety risks, and initial interventions.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["nurse"],
    },

    {
      id: "admission-physician-assessment",
      type: "page",
      label: "Admission Physician Assessment",
      description:
        "Comprehensive medical evaluation, diagnoses, and initial management plan.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["hospitalist", "doctor"],
    },

    {
      id: "ward-round",
      type: "page",
      label: "Daily Ward Round",
      description:
        "Structured daily bedside review, progress evaluation, and plan updates.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["hospitalist", "doctor", "nurse"],
    },

    {
      id: "nursing-care-management",
      type: "workspace",
      label: "Nursing Care Management",
      description:
        "Deliver and document ongoing nursing interventions and shift handover.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["nurse", "charge-nurse"],
    },

    {
      id: "inpatient-procedure",
      type: "page",
      label: "Inpatient Procedure Management",
      description:
        "Request, schedule, prepare for, and document an inpatient procedure.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "allied-health-referral",
      type: "page",
      label: "Allied Health Referral",
      description:
        "Refer to physiotherapy, occupational therapy, speech, or respiratory therapy.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["rehabilitation-therapist", "doctor", "nurse"],
    },

    {
      id: "rehabilitation-plan",
      type: "page",
      label: "Rehabilitation Plan & Progress",
      description:
        "Functional baseline, rehabilitation goals, and therapy progress tracking.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["rehabilitation-therapist"],
    },

    {
      id: "nutrition-assessment",
      type: "page",
      label: "Nutrition Assessment",
      description:
        "Assess nutritional risk and status and establish a nutrition care plan.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["dietitian"],
    },

    {
      id: "diet-order",
      type: "page",
      label: "Therapeutic Diet Order",
      description:
        "Order a therapeutic diet coordinated with food service delivery.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["dietitian", "nurse"],
    },

    {
      id: "infection-isolation-management",
      type: "page",
      label: "Infection Prevention & Isolation",
      description:
        "Assess infection risk, assign precautions, and track HAI surveillance.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["infection-preventionist", "nurse"],
    },

    {
      id: "patient-safety-management",
      type: "page",
      label: "Patient Safety & Fall Risk",
      description:
        "Screen for safety risks, build a safety plan, and manage safety events.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["patient-safety-officer", "nurse"],
    },

    {
      id: "rapid-response-activation",
      type: "modal",
      label: "Rapid Response Activation",
      description:
        "Activate the rapid response team for a deteriorating patient.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["rapid-response-nurse", "nurse"],
    },

    {
      id: "icu-transfer-decision",
      type: "page",
      label: "ICU Transfer Decision",
      description:
        "Assess critical care needs and decide on ICU acceptance and prioritization.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["intensivist", "doctor"],
    },

    {
      id: "internal-ward-transfer",
      type: "page",
      label: "Internal Ward Transfer",
      description:
        "Request, authorize, and coordinate movement between hospital units.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["charge-nurse", "bed-manager"],
    },

    {
      id: "temporary-leave-pass",
      type: "page",
      label: "Temporary Leave / Pass",
      description:
        "Evaluate, approve, and track a patient's temporary leave from the ward.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["nurse", "doctor"],
    },

    {
      id: "discharge-planning",
      type: "page",
      label: "Discharge Planning",
      description:
        "Identify discharge needs, coordinate multidisciplinary requirements, and resolve barriers.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["case-manager", "social-worker"],
    },

    {
      id: "inpatient-encounter-completion",
      type: "page",
      label: "Inpatient Encounter Completion",
      description:
        "Validate documentation completeness and coding/billing readiness.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["him-officer", "doctor"],
    },

    {
      id: "inpatient-visit-closure",
      type: "page",
      label: "Inpatient Visit Closure",
      description:
        "Final closure readiness checks, system synchronization, and archival.",
      parentId: "inpatient-care",
      moduleId: "inpatient-care",
      roleIds: ["him-officer"],
    },

    // Surgical & Critical Care (OT & ICU) Module
    {
      id: "surgical-critical-care",
      type: "module",
      label: "Surgical & Critical Care (OT & ICU)",
      description:
        "Surgical referral, procedure planning, OT scheduling, perioperative care, and ICU admission, monitoring, and critical care management.",
      parentId: "hospital-os",
      moduleId: "surgical-critical-care",
    },

    {
      id: "surgical-referral",
      type: "page",
      label: "Surgical Referral & Evaluation",
      description:
        "Create a surgical referral, assign specialty, and document the evaluation decision.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon", "surgical-coordinator"],
    },

    {
      id: "surgical-procedure-planning",
      type: "page",
      label: "Surgical Decision & Procedure Planning",
      description:
        "Confirm indication, select procedure and approach, and plan resources.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon"],
    },

    {
      id: "ot-scheduling",
      type: "page",
      label: "Surgical Scheduling & OT Booking",
      description:
        "Convert an approved plan into a scheduled operative event.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgical-coordinator"],
    },

    {
      id: "preoperative-assessment",
      type: "page",
      label: "Preoperative Assessment",
      description:
        "Evaluate medical fitness, anesthesia risk, and reach a clearance decision.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["anesthesiologist", "surgeon"],
    },

    {
      id: "preoperative-preparation",
      type: "page",
      label: "Preoperative Preparation & Optimization",
      description:
        "Complete medical optimization and final surgical readiness checks.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgical-coordinator", "anesthesiologist"],
    },

    {
      id: "surgical-consent",
      type: "modal",
      label: "Surgical Consent",
      description:
        "Capture informed consent for a planned procedure.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon"],
    },

    {
      id: "ot-patient-transfer",
      type: "page",
      label: "Patient Transfer to Operating Theatre",
      description:
        "Verify readiness and hand over a patient into the operating theatre.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["ot-nurse", "nurse"],
    },

    {
      id: "or-preparation",
      type: "page",
      label: "Operating Room Preparation",
      description:
        "Prepare the theatre environment, equipment, and surgical team briefing.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["ot-nurse", "surgical-coordinator"],
    },

    {
      id: "surgical-safety-checklist",
      type: "modal",
      label: "Surgical Safety Checklist",
      description:
        "Structured Sign-In, Time-Out, and Sign-Out verification phases.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon", "anesthesiologist", "ot-nurse"],
    },

    {
      id: "anesthesia-management",
      type: "page",
      label: "Anesthesia Management",
      description:
        "Plan, administer, and monitor anesthesia through emergence.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["anesthesiologist"],
    },

    {
      id: "intraoperative-management",
      type: "workspace",
      label: "Intraoperative Surgical Management",
      description:
        "Track surgical execution, counts, complications, and closure.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon", "ot-nurse"],
    },

    {
      id: "implant-device-management",
      type: "page",
      label: "Surgical Implant & Device Management",
      description:
        "Select, verify, and record usage of surgical implants and devices.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["surgeon", "ot-nurse"],
    },

    {
      id: "specimen-management",
      type: "page",
      label: "Specimen Management",
      description:
        "Collect, label, and track a surgical specimen through pathology.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["ot-nurse", "surgeon"],
    },

    {
      id: "pacu-management",
      type: "page",
      label: "PACU Management",
      description:
        "Receive, monitor, and score post-anesthesia recovery.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["pacu-nurse", "anesthesiologist"],
    },

    {
      id: "icu-bed-allocation",
      type: "page",
      label: "ICU Bed Allocation & Admission",
      description:
        "Assign an ICU bed and prepare the critical care environment.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist", "bed-manager"],
    },

    {
      id: "icu-reception-handover",
      type: "page",
      label: "ICU Patient Reception & Handover",
      description:
        "Receive a critically ill patient and complete structured handover.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["icu-nurse", "intensivist"],
    },

    {
      id: "critical-care-assessment",
      type: "page",
      label: "Critical Care Assessment",
      description:
        "ABCDE and organ-system assessment with severity scoring.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist"],
    },

    {
      id: "ventilator-management",
      type: "page",
      label: "Mechanical Ventilation Management",
      description:
        "Initiate, configure, monitor, and wean mechanical ventilation.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["respiratory-therapist", "intensivist"],
    },

    {
      id: "hemodynamic-support",
      type: "page",
      label: "Hemodynamic Support Management",
      description:
        "Assess shock and titrate fluid, vasopressor, and inotropic therapy.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist", "icu-nurse"],
    },

    {
      id: "icu-multidisciplinary-rounds",
      type: "workspace",
      label: "ICU Multidisciplinary Rounds",
      description:
        "Structured system-based review and daily goal alignment.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist", "icu-nurse"],
    },

    {
      id: "icu-procedure",
      type: "page",
      label: "ICU Procedure Management",
      description:
        "Plan, prepare for, perform, and monitor recovery from an ICU procedure.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist", "icu-nurse"],
    },

    {
      id: "icu-nutrition-support",
      type: "page",
      label: "ICU Nutrition Support",
      description:
        "Select feeding route and manage enteral or parenteral nutrition.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["dietitian", "intensivist"],
    },

    {
      id: "goals-of-care",
      type: "page",
      label: "Goals of Care & Family Communication",
      description:
        "Facilitate family meetings and document treatment goals and preferences.",
      parentId: "surgical-critical-care",
      moduleId: "surgical-critical-care",
      roleIds: ["intensivist", "palliative-care-specialist"],
    },

    // Clinical Diagnostics & Therapeutics Module
    {
      id: "clinical-diagnostics-therapeutics",
      type: "module",
      label: "Clinical Diagnostics & Therapeutics",
      description:
        "Diagnostic order management, laboratory/radiology/pathology/microbiology/molecular investigations, result review, medication and therapeutic management, and treatment monitoring.",
      parentId: "hospital-os",
      moduleId: "clinical-diagnostics-therapeutics",
    },

    {
      id: "pathology-investigation",
      type: "page",
      label: "Pathology Investigation",
      description:
        "Perform gross and microscopic examination and generate a pathology diagnosis.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["pathologist"],
    },

    {
      id: "microbiology-investigation",
      type: "page",
      label: "Microbiology Investigation",
      description:
        "Identify infectious organisms and determine antimicrobial susceptibility.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["microbiologist", "lab-technologist"],
    },

    {
      id: "molecular-diagnostics",
      type: "page",
      label: "Molecular Diagnostics",
      description:
        "Select a molecular test and interpret genetic/genomic variants.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["geneticist"],
    },

    {
      id: "diagnostic-result-review",
      type: "workspace",
      label: "Diagnostic Result Review",
      description:
        "Review, prioritize, interpret, and acknowledge diagnostic results.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor"],
    },

    {
      id: "critical-result-management",
      type: "modal",
      label: "Critical Result Management",
      description:
        "Detect, classify, and escalate a life-threatening diagnostic finding.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "lab-technologist"],
    },

    {
      id: "medication-verification",
      type: "page",
      label: "Medication Verification & Safety Checking",
      description:
        "Pharmacist verification of a medication order before dispensing.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["clinical-pharmacist"],
    },

    {
      id: "infusion-therapy",
      type: "page",
      label: "Infusion Therapy",
      description:
        "Plan, prepare, administer, and monitor infusion-based therapy.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["nurse", "clinical-pharmacist"],
    },

    {
      id: "chemotherapy-management",
      type: "page",
      label: "Chemotherapy Management",
      description:
        "Select protocol, calculate dose, administer, and monitor toxicity.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["oncologist", "clinical-pharmacist"],
    },

    {
      id: "therapeutic-procedure",
      type: "page",
      label: "Procedure-Based Therapy",
      description:
        "Plan, consent, execute, and follow up a non-surgical therapeutic procedure.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "nurse"],
    },

    {
      id: "chronic-disease-management",
      type: "page",
      label: "Chronic Disease Management",
      description:
        "Assess disease status and coordinate ongoing chronic disease care.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "care-coordinator"],
    },

    {
      id: "personalized-treatment-plan",
      type: "page",
      label: "Personalized Treatment Plan",
      description:
        "Build a patient-specific treatment strategy using precision data.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "geneticist"],
    },

    {
      id: "treatment-response-monitoring",
      type: "page",
      label: "Treatment Response Monitoring",
      description:
        "Track response to therapy and support continuation or adjustment decisions.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor"],
    },

    {
      id: "adverse-event-management",
      type: "page",
      label: "Adverse Event Management",
      description:
        "Detect, assess, manage, and report a treatment-related complication.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "patient-safety-officer"],
    },

    {
      id: "therapeutic-drug-monitoring",
      type: "page",
      label: "Therapeutic Drug Monitoring",
      description:
        "Measure and interpret medication concentrations to optimize dosing.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["clinical-pharmacist"],
    },

    {
      id: "disease-progress-monitoring",
      type: "page",
      label: "Disease Progress Monitoring",
      description:
        "Track disease evolution against baseline over time.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor"],
    },

    {
      id: "outcome-measurement",
      type: "page",
      label: "Outcome Measurement",
      description:
        "Collect and analyze outcomes to evaluate treatment effectiveness.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["doctor", "care-coordinator"],
    },

    {
      id: "follow-up-care-management",
      type: "page",
      label: "Follow-up Care Management",
      description:
        "Create and coordinate a structured follow-up plan after treatment.",
      parentId: "clinical-diagnostics-therapeutics",
      moduleId: "clinical-diagnostics-therapeutics",
      roleIds: ["care-coordinator", "doctor"],
    },

    // Pharmacy & Medical Dispensing Module
    {
      id: "pharmacy-medical-dispensing",
      type: "module",
      label: "Pharmacy & Medical Dispensing",
      description:
        "Prescription intake and verification, clinical pharmacy review, setting-based dispensing, compounding, controlled-substance and inventory control, medication safety and patient support, and pharmacy governance.",
      parentId: "hospital-os",
      moduleId: "pharmacy-medical-dispensing",
    },

    {
      id: "prescription-intake",
      type: "page",
      label: "Prescription Intake & Processing",
      description:
        "Capture, validate, and prioritize every incoming prescription before pharmacist review.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician"],
    },

    {
      id: "clinical-pharmacy-review",
      type: "page",
      label: "Clinical Pharmacy Review",
      description:
        "Provide pharmacist-led evaluation of a patient's complete medication therapy.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["clinical-pharmacist", "doctor"],
    },

    {
      id: "inpatient-pharmacy-management",
      type: "page",
      label: "Inpatient Pharmacy Management",
      description:
        "Coordinate ward-level medication supply from clinical review through unit-dose delivery.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician", "nurse"],
    },

    {
      id: "emergency-pharmacy-management",
      type: "page",
      label: "Emergency Pharmacy Management",
      description:
        "Provide rapid, safety-checked access to critical medications during emergencies and codes.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "nurse"],
    },

    {
      id: "specialty-pharmacy-management",
      type: "page",
      label: "Specialty Pharmacy Management",
      description:
        "Coordinate eligibility, authorization, procurement, education, and monitoring for specialty therapies.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "care-coordinator"],
    },

    {
      id: "medication-compounding",
      type: "page",
      label: "Medication Compounding Management",
      description:
        "Prepare customized medication formulations safely with full ingredient and batch traceability.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician"],
    },

    {
      id: "controlled-substance-management",
      type: "page",
      label: "Controlled Substance Management",
      description:
        "Track regulated medications from procurement through waste with complete chain-of-custody.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "compliance-officer"],
    },

    {
      id: "medication-inventory-management",
      type: "page",
      label: "Medication Inventory Management",
      description:
        "Maintain accurate, optimized medication stock across all pharmacy locations.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-inventory-manager", "pharmacy-technician"],
    },

    {
      id: "medication-procurement-management",
      type: "page",
      label: "Medication Procurement Management",
      description:
        "Manage the medication purchasing lifecycle from demand through supplier receipt.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-inventory-manager", "pharmacy-manager"],
    },

    {
      id: "medication-barcode-verification",
      type: "modal",
      label: "Medication Barcode Verification",
      description:
        "Validate medication identity against the order, patient, and inventory via barcode scan.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician", "nurse"],
    },

    {
      id: "medication-labeling-packaging",
      type: "page",
      label: "Medication Labeling & Packaging",
      description:
        "Generate accurate medication labels and select appropriate packaging before release.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician"],
    },

    {
      id: "medication-counseling",
      type: "page",
      label: "Medication Counseling Management",
      description:
        "Deliver structured patient education on new, high-risk, or changed medication therapy.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "clinical-pharmacist"],
    },

    {
      id: "medication-refill-management",
      type: "page",
      label: "Medication Refill Management",
      description:
        "Process recurring medication renewal requests safely and without unnecessary therapy interruption.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacist", "pharmacy-technician"],
    },

    {
      id: "medication-return-disposal",
      type: "page",
      label: "Medication Return & Disposal",
      description:
        "Manage the secure evaluation, quarantine, and destruction of unusable or returned medications.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-technician", "pharmacist"],
    },

    {
      id: "medication-recall-management",
      type: "page",
      label: "Medication Recall Management",
      description:
        "Rapidly identify, quarantine, and remove recalled medication and manage patient exposure.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["compliance-officer", "pharmacist"],
    },

    {
      id: "pharmacy-billing-insurance",
      type: "page",
      label: "Pharmacy Billing & Insurance Management",
      description:
        "Verify coverage, process claims, and manage patient financial responsibility for medication dispensing.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-billing-coordinator", "billing"],
    },

    {
      id: "pharmacy-quality-management",
      type: "page",
      label: "Pharmacy Quality Management",
      description:
        "Monitor, investigate, and improve medication safety, compliance, and operational performance.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-manager", "medication-safety-officer"],
    },

    {
      id: "pharmacy-analytics-reporting",
      type: "page",
      label: "Pharmacy Analytics & Reporting",
      description:
        "Turn pharmacy operational, clinical, financial, and safety data into actionable dashboards.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-manager"],
    },

    {
      id: "home-medication-management",
      type: "page",
      label: "Home Medication Management",
      description:
        "Support patients and caregivers organizing, administering, and adhering to medications outside the hospital.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["clinical-pharmacist", "care-coordinator"],
    },

    {
      id: "automated-dispensing-system-management",
      type: "page",
      label: "Automated Dispensing System Management",
      description:
        "Configure, stock, and govern automated dispensing cabinets and pharmacy robotics.",
      parentId: "pharmacy-medical-dispensing",
      moduleId: "pharmacy-medical-dispensing",
      roleIds: ["pharmacy-technician", "pharmacy-manager"],
    },

    // Financial Operations & RCM Module
    {
      id: "revenue-cycle-management",
      type: "module",
      label: "Financial Operations & Revenue Cycle Management (RCM)",
      description:
        "Patient financial access, authorization and utilization review, revenue capture and coding, claims lifecycle management, payment and receivables, denial and recovery, payer contracts, financial operations, and revenue analytics.",
      parentId: "hospital-os",
      moduleId: "revenue-cycle-management",
    },

    {
      id: "patient-financial-registration",
      type: "page",
      label: "Patient Financial Registration Management",
      description:
        "Establish a complete financial identity for each patient to support accurate billing and reimbursement.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["billing-specialist", "receptionist"],
    },

    {
      id: "patient-financial-counseling",
      type: "page",
      label: "Patient Financial Counseling",
      description:
        "Help patients understand healthcare costs, insurance coverage, and available payment options.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["patient-financial-counselor"],
    },

    {
      id: "healthcare-price-estimation",
      type: "page",
      label: "Healthcare Price Estimation",
      description:
        "Generate accurate, patient-specific cost estimates before care is delivered.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["patient-financial-counselor", "billing-specialist"],
    },

    {
      id: "prior-authorization-management",
      type: "page",
      label: "Prior Authorization Management",
      description:
        "Obtain payer approval for a procedure, medication, or admission before delivery.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["insurance-coordinator", "doctor"],
    },

    {
      id: "referral-authorization-management",
      type: "page",
      label: "Referral Authorization Management",
      description:
        "Obtain and track payer-approved referrals required for specialist or network access.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["insurance-coordinator", "care-coordinator"],
    },

    {
      id: "medical-necessity-review",
      type: "page",
      label: "Medical Necessity Review",
      description:
        "Evaluate whether a proposed service is clinically appropriate and meets payer coverage criteria.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["utilization-review-nurse", "doctor"],
    },

    {
      id: "charge-capture-management",
      type: "page",
      label: "Charge Capture Management",
      description:
        "Identify, validate, and record every billable service delivered during patient care.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["billing-specialist", "revenue-integrity-analyst"],
    },

    {
      id: "clinical-documentation-improvement",
      type: "page",
      label: "Clinical Documentation Improvement",
      description:
        "Close documentation gaps so clinical records accurately reflect severity, complexity, and services provided.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["clinical-documentation-specialist", "doctor"],
    },

    {
      id: "medical-coding-management",
      type: "page",
      label: "Medical Coding Management",
      description:
        "Translate clinical documentation into accurate diagnosis and procedure codes for billing.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["medical-coder"],
    },

    {
      id: "coding-audit-management",
      type: "page",
      label: "Coding Audit Management",
      description:
        "Evaluate coded encounters for accuracy, compliance, and revenue integrity.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["medical-coder", "compliance-officer"],
    },

    {
      id: "revenue-integrity-management",
      type: "page",
      label: "Revenue Integrity Management",
      description:
        "Act as the financial quality control layer ensuring every service is accurately captured, coded, and billed.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-integrity-analyst"],
    },

    {
      id: "claim-submission-management",
      type: "page",
      label: "Claim Submission Management",
      description:
        "Package, validate readiness, and transmit an insurance claim to the correct payer channel.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["claims-executive"],
    },

    {
      id: "claim-validation-scrubbing",
      type: "page",
      label: "Claim Validation & Scrubbing",
      description:
        "Run comprehensive clinical, coding, billing, and contractual checks before a claim leaves the organization.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["claims-executive", "medical-coder"],
    },

    {
      id: "claim-rejection-management",
      type: "page",
      label: "Claim Rejection Management",
      description:
        "Investigate, correct, and resubmit claims rejected by a payer before adjudication.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["claims-executive"],
    },

    {
      id: "payment-posting-management",
      type: "page",
      label: "Payment Posting Management",
      description:
        "Reconcile payer and patient payments against submitted claims and post them to the correct account.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["billing-specialist", "accounts-receivable-specialist"],
    },

    {
      id: "era-management",
      type: "page",
      label: "Electronic Remittance Advice (ERA) Management",
      description:
        "Receive, validate, and interpret electronic remittance files from payers for downstream posting and denial workflows.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-cycle-officer"],
    },

    {
      id: "accounts-receivable-management",
      type: "page",
      label: "Accounts Receivable Management",
      description:
        "Track and collect every outstanding balance owed by payers and patients until closure.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["accounts-receivable-specialist"],
    },

    {
      id: "patient-billing-statement",
      type: "page",
      label: "Patient Billing Statement Management",
      description:
        "Generate and deliver a clear, itemized statement of a patient's financial responsibility.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["billing-specialist"],
    },

    {
      id: "payment-plan-management",
      type: "page",
      label: "Payment Plan Management",
      description:
        "Establish and monitor an installment arrangement for a patient's outstanding balance.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["patient-financial-counselor", "billing-specialist"],
    },

    {
      id: "denial-management",
      type: "page",
      label: "Denial Management",
      description:
        "Investigate, correct, and recover claims denied after payer adjudication.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["denial-management-specialist"],
    },

    {
      id: "claim-appeal-management",
      type: "page",
      label: "Claim Appeal Management",
      description:
        "Prepare, submit, and track a formal appeal for a denied or disputed claim.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["denial-management-specialist"],
    },

    {
      id: "underpayment-management",
      type: "page",
      label: "Underpayment Management",
      description:
        "Identify and recover claim payments that fall below the contractually agreed reimbursement.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-integrity-analyst", "contract-manager"],
    },

    {
      id: "bad-debt-management",
      type: "page",
      label: "Bad Debt Management",
      description:
        "Evaluate, approve, and account for receivables determined to be uncollectible.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["accounts-receivable-specialist", "finance-manager"],
    },

    {
      id: "payer-contract-management",
      type: "page",
      label: "Payer Contract Management",
      description:
        "Negotiate, implement, and monitor contractual reimbursement agreements with payers.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["contract-manager"],
    },

    {
      id: "fee-schedule-management",
      type: "page",
      label: "Fee Schedule Management",
      description:
        "Define, version, and publish approved pricing for every billable healthcare service.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["contract-manager", "finance-manager"],
    },

    {
      id: "value-based-payment-management",
      type: "page",
      label: "Value-Based Payment Management",
      description:
        "Administer reimbursement models tied to clinical quality, outcomes, and cost efficiency.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["contract-manager", "revenue-cycle-analyst"],
    },

    {
      id: "general-ledger-integration",
      type: "page",
      label: "General Ledger Integration",
      description:
        "Translate financial transactions into accounting journal entries synchronized with the enterprise ledger.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["finance-manager"],
    },

    {
      id: "financial-reconciliation-management",
      type: "page",
      label: "Financial Reconciliation Management",
      description:
        "Match operational financial transactions against bank, payment gateway, and ledger records to confirm accuracy.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["finance-manager", "revenue-cycle-officer"],
    },

    {
      id: "refund-management",
      type: "page",
      label: "Refund Management",
      description:
        "Validate, approve, and process refunds owed to patients or payers after overpayment.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["billing-specialist", "finance-manager"],
    },

    {
      id: "credit-balance-management",
      type: "page",
      label: "Credit Balance Management",
      description:
        "Investigate and resolve credit balances arising from overpayment, duplicate payment, or billing correction.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["accounts-receivable-specialist", "billing-specialist"],
    },

    {
      id: "revenue-cycle-analytics",
      type: "page",
      label: "Revenue Cycle Analytics",
      description:
        "Consolidate operational and financial data into dashboards that reveal revenue cycle performance.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-cycle-analyst", "finance-manager"],
    },

    {
      id: "denial-analytics-prediction",
      type: "page",
      label: "Denial Analytics & Prediction",
      description:
        "Analyze historical denials and predict denial risk to prevent revenue loss before claim submission.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-cycle-analyst", "denial-management-specialist"],
    },

    {
      id: "financial-forecasting-management",
      type: "page",
      label: "Financial Forecasting Management",
      description:
        "Project future revenue, cash flow, and financial performance using historical and operational data.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["finance-manager", "revenue-cycle-analyst"],
    },

    {
      id: "rcm-performance-management",
      type: "page",
      label: "RCM Performance Management",
      description:
        "Govern enterprise revenue cycle KPIs, benchmarks, and continuous improvement initiatives.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-cycle-officer", "finance-manager"],
    },

    {
      id: "ai-revenue-optimization-management",
      type: "page",
      label: "AI Revenue Optimization Management",
      description:
        "Use AI to continuously identify, prioritize, and track enterprise-wide revenue improvement opportunities.",
      parentId: "revenue-cycle-management",
      moduleId: "revenue-cycle-management",
      roleIds: ["revenue-cycle-analyst", "finance-manager"],
    },

    {
      id: "supply-chain-procurement",
      type: "module",
      label: "Supply Chain & Procurement Management",
      description:
        "Supplier lifecycle management, strategic sourcing and competitive procurement, purchasing and budget control, warehouse receiving and inventory operations, enterprise inventory planning and integrity, specialized clinical inventory, internal logistics and distribution, procurement financial controls, and supply chain analytics and AI optimization.",
      parentId: "hospital-os",
      moduleId: "supply-chain-procurement",
    },

    {
      id: "supplier-registration-onboarding",
      type: "page",
      label: "Supplier Registration & Onboarding",
      description: "Register, validate, and activate new suppliers through a standardized onboarding and approval workflow.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supplier-administrator", "procurement-manager"],
    },

    {
      id: "supplier-qualification-credential-management",
      type: "page",
      label: "Supplier Qualification & Credential Management",
      description: "Continuously verify supplier credentials, monitor compliance, and manage requalification and suspension decisions.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supplier-qualification-officer", "procurement-manager"],
    },

    {
      id: "supplier-performance-management",
      type: "page",
      label: "Supplier Performance Management",
      description: "Continuously measure, benchmark, and govern supplier delivery, quality, cost, and compliance performance.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supplier-performance-manager", "procurement-manager"],
    },

    {
      id: "vendor-sourcing-management",
      type: "page",
      label: "Vendor Sourcing Management",
      description: "Discover, assess, and shortlist potential vendors before formal competitive procurement events begin.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["strategic-sourcing-manager", "procurement-officer"],
    },

    {
      id: "rfx-management",
      type: "page",
      label: "RFI / RFQ / RFP Management",
      description: "Manage the complete lifecycle of RFI, RFQ, and RFP competitive procurement events from invitation through award recommendation.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["strategic-sourcing-manager", "procurement-manager"],
    },

    {
      id: "supplier-evaluation-selection",
      type: "page",
      label: "Supplier Evaluation & Selection",
      description: "Consolidate technical, commercial, and risk evaluations into a standardized, weighted supplier selection decision.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["strategic-sourcing-manager", "procurement-manager"],
    },

    {
      id: "procurement-contract-management",
      type: "page",
      label: "Procurement Contract Management",
      description: "Draft, negotiate, execute, and monitor procurement contracts throughout their lifecycle to expiration or renewal.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-contract-manager", "procurement-manager"],
    },

    {
      id: "purchase-requisition-management",
      type: "page",
      label: "Purchase Requisition Management",
      description: "Capture, validate, and route internal purchasing requests for inventory and budget approval before procurement execution.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-officer", "budget-controller"],
    },

    {
      id: "purchase-approval-workflow",
      type: "page",
      label: "Purchase Approval Workflow",
      description: "Route purchase requisitions through delegation-of-authority approval chains before procurement is authorized.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-manager", "budget-controller"],
    },

    {
      id: "purchase-order-management",
      type: "page",
      label: "Purchase Order Management",
      description: "Create, issue, track, and close purchase orders that formalize commercial commitments with approved suppliers.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-officer", "warehouse-manager"],
    },

    {
      id: "blanket-purchase-order-management",
      type: "page",
      label: "Blanket Purchase Order Management",
      description: "Establish and govern long-term purchasing agreements that support multiple release orders over a defined period.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-manager", "procurement-contract-manager"],
    },

    {
      id: "emergency-procurement-management",
      type: "page",
      label: "Emergency Procurement Management",
      description: "Execute expedited, governed procurement for time-critical situations while preserving financial accountability and auditability.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["procurement-officer", "procurement-manager"],
    },

    {
      id: "procurement-budget-control",
      type: "page",
      label: "Procurement Budget Control",
      description: "Validate procurement requests against available budget and maintain real-time commitment and encumbrance tracking.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["budget-controller", "finance-manager"],
    },

    {
      id: "goods-receipt-management",
      type: "page",
      label: "Goods Receipt Management",
      description: "Receive, verify, and formally record supplier deliveries against approved procurement commitments.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["receiving-clerk", "warehouse-manager"],
    },

    {
      id: "goods-inspection-quality-control",
      type: "page",
      label: "Goods Inspection & Quality Control",
      description: "Inspect and test received goods against quality specifications before releasing them into operational inventory.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["quality-inspector", "receiving-clerk"],
    },

    {
      id: "warehouse-putaway-management",
      type: "page",
      label: "Warehouse Put-away Management",
      description: "Assign optimal storage locations and execute the physical movement of accepted goods into warehouse storage.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["warehouse-manager", "inventory-controller"],
    },

    {
      id: "warehouse-inventory-management",
      type: "page",
      label: "Warehouse Inventory Management",
      description: "Maintain real-time warehouse inventory balances, statuses, reservations, and movement visibility.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "warehouse-manager"],
    },

    {
      id: "internal-stock-transfer-management",
      type: "page",
      label: "Internal Stock Transfer Management",
      description: "Plan, authorize, and track inventory movements between warehouses, hospitals, and clinical departments.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["logistics-coordinator", "inventory-controller"],
    },

    {
      id: "warehouse-picking-dispatch",
      type: "page",
      label: "Warehouse Picking & Dispatch",
      description: "Pick, verify, package, and dispatch inventory to fulfill approved internal and external requests.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["warehouse-manager", "logistics-coordinator"],
    },

    {
      id: "enterprise-inventory-management",
      type: "page",
      label: "Enterprise Inventory Management",
      description: "Maintain a single, synchronized enterprise-wide inventory position across all hospitals, warehouses, and departments.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "supply-chain-analyst"],
    },

    {
      id: "inventory-replenishment-management",
      type: "page",
      label: "Inventory Replenishment Management",
      description: "Continuously evaluate inventory levels and orchestrate internal transfer or procurement replenishment to maintain availability.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-planner", "inventory-controller"],
    },

    {
      id: "inventory-allocation-management",
      type: "page",
      label: "Inventory Allocation Management",
      description: "Reserve, prioritize, and authorize fulfillment of available inventory against approved operational and clinical demand.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "department-inventory-coordinator"],
    },

    {
      id: "safety-stock-management",
      type: "page",
      label: "Safety Stock Management",
      description: "Calculate, approve, and continuously optimize buffer inventory levels that protect against demand and supply variability.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-planner", "inventory-controller"],
    },

    {
      id: "inventory-adjustment-management",
      type: "page",
      label: "Inventory Adjustment Management",
      description: "Govern authorized correction of inventory records when physical and system quantities diverge.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "finance-manager"],
    },

    {
      id: "cycle-counting-management",
      type: "page",
      label: "Cycle Counting Management",
      description: "Plan, execute, and validate scheduled inventory counts that continuously verify inventory accuracy.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["cycle-count-officer", "inventory-controller"],
    },

    {
      id: "physical-inventory-management",
      type: "page",
      label: "Physical Inventory Management",
      description: "Plan and execute comprehensive enterprise-wide physical inventory verification events for financial and regulatory assurance.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["physical-inventory-coordinator", "finance-manager"],
    },

    {
      id: "inventory-expiry-management",
      type: "page",
      label: "Inventory Expiry Management",
      description: "Monitor shelf life, enforce FEFO utilization, and govern redistribution, quarantine, and disposal of expiring inventory.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "supply-chain-planner"],
    },

    {
      id: "batch-lot-serial-management",
      type: "page",
      label: "Batch, Lot & Serial Number Management",
      description: "Establish and maintain complete batch, lot, and serial number traceability across the inventory lifecycle to support recalls and investigations.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["inventory-controller", "supply-chain-analyst"],
    },

    {
      id: "department-inventory-management",
      type: "page",
      label: "Department Inventory Management",
      description: "Monitor par levels, trigger replenishment, and track consumption for inventory maintained within clinical departments.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["department-inventory-coordinator", "inventory-controller"],
    },

    {
      id: "operating-theatre-supply-management",
      type: "page",
      label: "Operating Theatre Supply Management",
      description: "Plan, reserve, prepare, and reconcile procedure-specific surgical inventory with complete implant traceability.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["ot-inventory-coordinator", "inventory-controller"],
    },

    {
      id: "laboratory-inventory-management",
      type: "page",
      label: "Laboratory Inventory Management",
      description: "Manage reagent, kit, and analyzer-specific laboratory inventory with cold-chain and expiry compliance.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["laboratory-inventory-coordinator", "inventory-controller"],
    },

    {
      id: "pharmacy-inventory-integration",
      type: "page",
      label: "Pharmacy Inventory Integration",
      description: "Synchronize pharmacy medication inventory with enterprise supply chain, procurement, and dispensing systems.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["pharmacy-inventory-manager", "inventory-controller"],
    },

    {
      id: "medical-consumables-management",
      type: "page",
      label: "Medical Consumables Management",
      description: "Forecast, distribute, and optimize enterprise-wide availability of routine disposable clinical consumables.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["clinical-supply-coordinator", "department-inventory-coordinator"],
    },

    {
      id: "internal-distribution-management",
      type: "page",
      label: "Internal Distribution Management",
      description: "Plan, dispatch, and confirm delivery of inventory shipments to internal hospital and department locations.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["logistics-coordinator", "warehouse-manager"],
    },

    {
      id: "transportation-delivery-management",
      type: "page",
      label: "Transportation & Delivery Management",
      description: "Plan, dispatch, and monitor transportation resources for internal and external healthcare shipments.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["transportation-coordinator", "logistics-coordinator"],
    },

    {
      id: "reverse-logistics-management",
      type: "page",
      label: "Reverse Logistics Management",
      description: "Manage the return, recall, refurbishment, and disposal of inventory and equipment moving in the reverse direction.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["logistics-coordinator", "inventory-controller"],
    },

    {
      id: "three-way-matching-management",
      type: "page",
      label: "Three-Way Matching Management",
      description: "Validate purchase orders, goods receipts, and supplier invoices before authorizing supplier payment.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["accounts-payable-officer", "procurement-officer"],
    },

    {
      id: "supplier-invoice-management",
      type: "page",
      label: "Supplier Invoice Management",
      description: "Capture, validate, route, and track supplier invoices through their operational lifecycle until payment readiness.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["accounts-payable-officer", "finance-manager"],
    },

    {
      id: "procurement-financial-reconciliation",
      type: "page",
      label: "Procurement Financial Reconciliation",
      description: "Reconcile procurement transactions against financial ledger, budget, and tax records for accurate period-end close.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["finance-manager", "accounts-payable-officer"],
    },

    {
      id: "supply-chain-analytics",
      type: "page",
      label: "Supply Chain Analytics",
      description: "Provide enterprise-wide visibility, KPI monitoring, and predictive insight across the healthcare supply chain.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-analyst", "procurement-manager"],
    },

    {
      id: "demand-forecasting-management",
      type: "page",
      label: "Demand Forecasting Management",
      description: "Predict future demand for healthcare inventory and translate forecasts into procurement and replenishment plans.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-planner", "supply-chain-analyst"],
    },

    {
      id: "inventory-optimization-management",
      type: "page",
      label: "Inventory Optimization Management",
      description: "Continuously analyze and optimize enterprise inventory policies to balance service levels against carrying costs.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-planner", "inventory-controller"],
    },

    {
      id: "supplier-risk-management",
      type: "page",
      label: "Supplier Risk Management",
      description: "Identify, score, and continuously monitor financial, operational, regulatory, and continuity risks across the supplier base.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supplier-risk-analyst", "procurement-manager"],
    },

    {
      id: "ai-supply-chain-optimization",
      type: "page",
      label: "AI Supply Chain Optimization",
      description: "Generate AI-driven optimization recommendations across procurement, inventory, suppliers, and logistics for human or autonomous execution.",
      parentId: "supply-chain-procurement",
      moduleId: "supply-chain-procurement",
      roleIds: ["supply-chain-analyst", "supply-chain-planner"],
    },

    {
      id: "nutrition-dietary-services",
      type: "module",
      label: "Nutrition & Dietary Services",
      description:
        "Nutrition assessment and care planning, therapeutic diet ordering, kitchen meal production, patient meal distribution, food safety and dietary compliance, and enterprise nutrition analytics and optimization.",
      parentId: "hospital-os",
      moduleId: "nutrition-dietary-services",
    },

    {
      id: "nutrition-screening-management",
      type: "page",
      label: "Nutrition Screening Management",
      description: "Identify patients requiring nutritional evaluation through standardized admission and nursing screening.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["nurse", "dietitian"],
    },

    {
      id: "nutrition-assessment-workspace",
      type: "page",
      label: "Nutrition Assessment Workspace",
      description: "Present patient history, laboratory results, medications, anthropometric data, and dietary intake within a single clinical workspace.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietitian", "nutritionist"],
    },

    {
      id: "nutrition-diagnosis-care-planning",
      type: "page",
      label: "Nutrition Diagnosis & Care Planning",
      description: "Establish standardized nutrition diagnoses and develop individualized nutrition care plans with monitoring parameters.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietitian", "nutrition-care-coordinator"],
    },

    {
      id: "dietitian-worklist-dashboard",
      type: "page",
      label: "Dietitian Worklist Dashboard",
      description: "Prioritize high-risk patients, pending consultations, reassessments, and urgent nutrition referrals for dietitians.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietitian", "nutrition-care-coordinator"],
    },

    {
      id: "therapeutic-diet-order-management",
      type: "page",
      label: "Therapeutic Diet Order Management",
      description: "Prescribe, validate, and manage the complete lifecycle of therapeutic diet orders from initiation through discontinuation.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["hospitalist", "dietitian"],
    },

    {
      id: "diet-order-validation-workspace",
      type: "page",
      label: "Diet Order Validation Workspace",
      description: "Validate therapeutic diet orders against allergies, drug-food interactions, clinical guidelines, and duplicate orders before publication.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietitian", "dietary-technician"],
    },

    {
      id: "food-service-diet-dashboard",
      type: "page",
      label: "Food Service Diet Dashboard",
      description: "Display active diet orders, special dietary modifications, allergies, production priorities, and meal schedules for food service teams.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-service-manager", "dietary-technician"],
    },

    {
      id: "diet-modification-management",
      type: "page",
      label: "Diet Modification Management",
      description: "Process and communicate therapeutic diet modifications triggered by clinical improvement, laboratory changes, or intolerance.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietitian", "nurse"],
    },

    {
      id: "meal-production-planning",
      type: "page",
      label: "Meal Production Planning",
      description: "Generate optimized kitchen batch production schedules based on meal demand, kitchen capacity, workforce, and ingredient inventory.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["kitchen-production-supervisor", "food-service-manager"],
    },

    {
      id: "recipe-menu-management",
      type: "page",
      label: "Recipe & Menu Management",
      description: "Maintain standardized recipes, nutritional values, allergen information, portion sizes, and menu cycles.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["kitchen-production-supervisor", "dietitian"],
    },

    {
      id: "ingredient-allocation-management",
      type: "page",
      label: "Ingredient Allocation Management",
      description: "Provide real-time visibility into ingredient availability, substitutions, expiry dates, and procurement requirements for production.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["kitchen-production-supervisor", "inventory-controller"],
    },

    {
      id: "production-quality-assurance",
      type: "page",
      label: "Production Quality Assurance",
      description: "Support portion verification, recipe compliance, therapeutic diet compliance, food temperature, and visual inspection before release.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["kitchen-production-supervisor", "food-production-technician"],
    },

    {
      id: "meal-delivery-scheduling",
      type: "page",
      label: "Meal Delivery Scheduling",
      description: "Generate optimized meal delivery routes and schedules considering ward locations, meal timing, isolation precautions, and priority.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-service-manager", "meal-distribution-technician"],
    },

    {
      id: "meal-cart-loading-dispatch",
      type: "page",
      label: "Meal Cart Loading & Dispatch",
      description: "Verify patient identifiers, meal labels, therapeutic diets, allergies, and temperatures before dispatching meal carts.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-service-attendant", "meal-distribution-technician"],
    },

    {
      id: "bedside-meal-verification",
      type: "page",
      label: "Bedside Meal Verification",
      description: "Confirm patient identity, meal label, therapeutic diet, and allergies at the bedside before meal handover.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-service-attendant", "nurse"],
    },

    {
      id: "meal-delivery-exception-management",
      type: "page",
      label: "Meal Delivery Exception Management",
      description: "Manage meal delivery exceptions including wrong location, patient transfer, NPO status, contamination, or damaged meals.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-service-manager", "meal-distribution-technician"],
    },

    {
      id: "haccp-monitoring-management",
      type: "page",
      label: "HACCP Monitoring Management",
      description: "Monitor Hazard Analysis and Critical Control Points across food production, storage, and transportation.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-safety-officer", "kitchen-production-supervisor"],
    },

    {
      id: "food-safety-inspection-management",
      type: "page",
      label: "Food Safety Inspection Management",
      description: "Conduct kitchen hygiene, food handling, cold chain, storage, and equipment sanitation inspections.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["food-safety-officer", "dietary-quality-manager"],
    },

    {
      id: "dietary-compliance-verification",
      type: "page",
      label: "Dietary Compliance Verification",
      description: "Compare prescribed therapeutic diets with produced meals, packaging, and delivery status to confirm compliance.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietary-quality-manager", "dietitian"],
    },

    {
      id: "food-safety-corrective-action-management",
      type: "page",
      label: "Food Safety Corrective Action Management",
      description: "Assign, monitor, and validate completion of food safety improvements resulting from inspections or incidents.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["dietary-quality-manager", "food-safety-officer"],
    },

    {
      id: "nutrition-analytics-dashboard",
      type: "page",
      label: "Nutrition Analytics Dashboard",
      description: "Present malnutrition prevalence, nutritional risk categories, intervention status, and reassessment compliance across departments.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["clinical-nutrition-manager", "nutrition-services-director"],
    },

    {
      id: "dietary-demand-forecasting",
      type: "page",
      label: "Dietary Demand Forecasting",
      description: "Forecast patient census, therapeutic diet demand, ingredient consumption, and production capacity requirements.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["nutrition-services-director", "kitchen-production-supervisor"],
    },

    {
      id: "nutrition-outcome-benchmarking",
      type: "page",
      label: "Nutrition Outcome Benchmarking",
      description: "Benchmark therapeutic diet utilization, malnutrition detection, and clinical outcome correlation against organizational standards.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["clinical-nutrition-manager", "dietitian"],
    },

    {
      id: "executive-nutrition-dashboard",
      type: "page",
      label: "Executive Nutrition Dashboard",
      description: "Summarize assessment volumes, malnutrition rates, intervention outcomes, productivity, and quality indicators for leadership.",
      parentId: "nutrition-dietary-services",
      moduleId: "nutrition-dietary-services",
      roleIds: ["nutrition-services-director", "food-service-manager"],
    },

    {
      id: "rehabilitation-services",
      type: "module",
      label: "Rehabilitation Services",
      description:
        "Rehabilitation referral triage, physiotherapy, occupational therapy, speech & language therapy, and respiratory therapy delivery, multidisciplinary care planning, and rehabilitation outcome management.",
      parentId: "hospital-os",
      moduleId: "rehabilitation-services",
    },

    {
      id: "rehab-referral-intake",
      type: "page",
      label: "Rehabilitation Referral Intake",
      description: "Create and submit rehabilitation referrals with clinical diagnosis, functional limitations, and requested discipline.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["nurse", "rehabilitation-coordinator"],
    },

    {
      id: "rehab-referral-triage-dashboard",
      type: "page",
      label: "Rehabilitation Referral Triage Dashboard",
      description: "Display pending referrals prioritized by urgency, diagnosis, functional impairment, and service-level agreements.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator"],
    },

    {
      id: "rehab-therapist-assignment",
      type: "page",
      label: "Rehabilitation Therapist Assignment",
      description: "Match referrals with therapists based on specialty, workload, location, and availability.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator"],
    },

    {
      id: "rehab-referral-tracking",
      type: "page",
      label: "Rehabilitation Referral Tracking",
      description: "Track referral acceptance, assessment completion, scheduling delays, and service initiation with escalation support.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator"],
    },

    {
      id: "physiotherapy-assessment",
      type: "page",
      label: "Physiotherapy Assessment",
      description: "Perform comprehensive physiotherapy assessment covering pain, posture, range of motion, strength, and mobility.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["physiotherapist"],
    },

    {
      id: "physiotherapy-treatment-planning",
      type: "page",
      label: "Physiotherapy Treatment Planning",
      description: "Develop individualized rehabilitation goals, exercise prescriptions, and treatment frequency.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["physiotherapist"],
    },

    {
      id: "physiotherapy-session-documentation",
      type: "page",
      label: "Physiotherapy Session Documentation",
      description: "Document therapy session interventions, patient tolerance, and progress after each physiotherapy session.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["physiotherapist", "rehabilitation-assistant"],
    },

    {
      id: "physiotherapy-outcome-reassessment",
      type: "page",
      label: "Physiotherapy Outcome Reassessment",
      description: "Reassess functional improvement, goal attainment, and treatment effectiveness, and manage discharge readiness.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["physiotherapist"],
    },

    {
      id: "occupational-therapy-assessment",
      type: "page",
      label: "Occupational Therapy Assessment",
      description: "Assess activities of daily living, cognitive performance, fine motor skills, and functional independence.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["occupational-therapist"],
    },

    {
      id: "occupational-therapy-intervention-planning",
      type: "page",
      label: "Occupational Therapy Intervention Planning",
      description: "Develop functional goals, ADL training plans, cognitive rehabilitation, and caregiver education.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["occupational-therapist"],
    },

    {
      id: "adaptive-equipment-management",
      type: "page",
      label: "Adaptive Equipment Management",
      description: "Track assessment, approval, procurement, fitting, training, and patient usage of assistive devices.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["occupational-therapist"],
    },

    {
      id: "home-safety-assessment",
      type: "page",
      label: "Home Safety Assessment",
      description: "Support digital home safety assessments, environmental modification planning, and recommendations.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["occupational-therapist"],
    },

    {
      id: "speech-language-assessment",
      type: "page",
      label: "Speech & Language Assessment",
      description: "Assess speech production, receptive and expressive language, voice, fluency, and cognitive communication.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["speech-language-pathologist"],
    },

    {
      id: "dysphagia-management",
      type: "page",
      label: "Dysphagia Management",
      description: "Track swallowing assessments, aspiration risk, diet recommendations, swallowing exercises, and reassessment schedules.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["speech-language-pathologist"],
    },

    {
      id: "aac-management-workspace",
      type: "page",
      label: "AAC Management Workspace",
      description: "Support augmentative and alternative communication device assessment, recommendation, configuration, and training.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["speech-language-pathologist"],
    },

    {
      id: "speech-therapy-session-documentation",
      type: "page",
      label: "Speech Therapy Session Documentation",
      description: "Document speech, language, voice, fluency, and cognitive-communication therapy sessions.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["speech-language-pathologist"],
    },

    {
      id: "respiratory-assessment-workspace",
      type: "page",
      label: "Respiratory Assessment Workspace",
      description: "Perform comprehensive respiratory assessment including breath sounds, oxygen saturation, and blood gas review.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["respiratory-therapist"],
    },

    {
      id: "respiratory-therapy-plan",
      type: "page",
      label: "Respiratory Therapy Plan",
      description: "Develop an individualized respiratory therapy plan covering oxygen therapy, airway clearance, and pulmonary rehabilitation.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["respiratory-therapist"],
    },

    {
      id: "ventilator-weaning-management",
      type: "page",
      label: "Ventilator Weaning Management",
      description: "Track ventilator weaning readiness, protocol progression, and extubation planning.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["respiratory-therapist"],
    },

    {
      id: "pulmonary-rehabilitation-dashboard",
      type: "page",
      label: "Pulmonary Rehabilitation Dashboard",
      description: "Track respiratory exercises, endurance improvement, functional outcomes, and rehabilitation milestones.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["respiratory-therapist"],
    },

    {
      id: "multidisciplinary-rehab-care-plan",
      type: "page",
      label: "Multidisciplinary Rehabilitation Care Plan",
      description: "Present a unified rehabilitation care plan shared across all rehabilitation disciplines.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator", "physiotherapist"],
    },

    {
      id: "rehab-care-conference-workspace",
      type: "page",
      label: "Rehabilitation Care Conference Workspace",
      description: "Support collaborative multidisciplinary planning, real-time documentation, and action assignment during care conferences.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator"],
    },

    {
      id: "shared-goal-dashboard",
      type: "page",
      label: "Shared Goal Dashboard",
      description: "Display long-term goals, discipline-specific objectives, milestones, progress, and completion status.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator"],
    },

    {
      id: "rehab-transition-planning",
      type: "page",
      label: "Rehabilitation Transition Planning",
      description: "Coordinate discharge planning, community referrals, home services, and caregiver readiness for rehabilitation patients.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-coordinator", "case-manager"],
    },

    {
      id: "rehab-outcome-measurement",
      type: "page",
      label: "Rehabilitation Outcome Measurement",
      description: "Collect and validate standardized functional outcome measures across all rehabilitation disciplines.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-outcomes-coordinator"],
    },

    {
      id: "rehab-benchmark-dashboard",
      type: "page",
      label: "Rehabilitation Benchmark Dashboard",
      description: "Compare rehabilitation outcomes across therapists, specialties, facilities, and evidence-based benchmarks.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-outcomes-coordinator"],
    },

    {
      id: "prom-prem-portal",
      type: "page",
      label: "PROM/PREM Portal",
      description: "Enable patients to securely submit patient-reported outcome and experience measures digitally.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-outcomes-coordinator"],
    },

    {
      id: "executive-rehabilitation-dashboard",
      type: "page",
      label: "Executive Rehabilitation Dashboard",
      description: "Summarize referral volumes, waiting times, discipline utilization, capacity, and performance indicators for leadership.",
      parentId: "rehabilitation-services",
      moduleId: "rehabilitation-services",
      roleIds: ["rehabilitation-outcomes-coordinator", "rehabilitation-coordinator"],
    },

    {
      id: "social-care-coordination",
      type: "module",
      label: "Social Work, Care Coordination & Long-Term Care",
      description:
        "Social work referral triage, psychosocial counseling, community resource and financial assistance coordination, transitional care management, and longitudinal home and long-term care coordination.",
      parentId: "hospital-os",
      moduleId: "social-care-coordination",
    },

    {
      id: "social-work-referral-intake",
      type: "page",
      label: "Social Work Referral Intake",
      description: "Create and submit a social work referral with reason, urgency, and supporting clinical documentation.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["nurse", "social-worker"],
    },

    {
      id: "social-work-referral-triage-dashboard",
      type: "page",
      label: "Social Work Referral Triage Dashboard",
      description: "Prioritize referrals based on psychosocial risk, safeguarding concerns, discharge impact, and organizational SLAs.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["social-work-coordinator"],
    },

    {
      id: "safeguarding-escalation-console",
      type: "page",
      label: "Safeguarding Escalation Console",
      description: "Highlight urgent child protection, elder abuse, domestic violence, and high-risk social cases requiring immediate escalation.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["social-work-coordinator", "social-worker"],
    },

    {
      id: "social-work-referral-tracking",
      type: "page",
      label: "Social Work Referral Tracking",
      description: "Track referral assignment status, appointment attendance, referral aging, and outstanding documentation.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["social-work-coordinator"],
    },

    {
      id: "psychosocial-assessment-workspace",
      type: "page",
      label: "Psychosocial Assessment Workspace",
      description: "Assess emotional status, coping mechanisms, family relationships, social support, and risk factors.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["social-worker", "licensed-counselor"],
    },

    {
      id: "counseling-care-plan",
      type: "page",
      label: "Counseling Care Plan",
      description: "Develop individualized counseling goals, intervention approach, family involvement, and follow-up schedule.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["licensed-counselor"],
    },

    {
      id: "counseling-session-documentation",
      type: "page",
      label: "Counseling Session Documentation",
      description: "Document individual, family, and group counseling sessions and psychosocial progress.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["licensed-counselor", "clinical-psychologist"],
    },

    {
      id: "crisis-intervention-console",
      type: "page",
      label: "Crisis Intervention Console",
      description: "Prioritize high-risk patients, safety plans, escalation pathways, and multidisciplinary interventions.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["licensed-counselor", "chaplain"],
    },

    {
      id: "financial-assistance-eligibility-assessment",
      type: "page",
      label: "Financial Assistance Eligibility Assessment",
      description: "Automatically present qualified assistance programs based on demographics, insurance, income, and social determinant data.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["financial-assistance-coordinator"],
    },

    {
      id: "community-resource-matching",
      type: "page",
      label: "Community Resource Matching",
      description: "Provide a searchable, continuously updated directory of community organizations, government services, and support programs.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["financial-assistance-coordinator", "social-worker"],
    },

    {
      id: "assistance-application-tracking",
      type: "page",
      label: "Assistance Application Tracking",
      description: "Visualize application submission, eligibility review, approvals, community acceptance, and completion.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["financial-assistance-coordinator"],
    },

    {
      id: "assistance-monitoring-dashboard",
      type: "page",
      label: "Assistance Monitoring Dashboard",
      description: "Monitor application status, service utilization, patient engagement, and remaining unmet needs.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["financial-assistance-coordinator"],
    },

    {
      id: "transition-risk-assessment",
      type: "page",
      label: "Transition Risk Assessment",
      description: "Assess clinical stability, functional status, medication reconciliation needs, and psychosocial readiness for transition.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["transitional-care-nurse", "care-coordinator"],
    },

    {
      id: "transition-care-plan-composer",
      type: "page",
      label: "Transition Care Plan Composer",
      description: "Compose a multidisciplinary transition care plan covering follow-up appointments, medications, and monitoring.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["transitional-care-nurse"],
    },

    {
      id: "transition-service-coordination",
      type: "page",
      label: "Transition Service Coordination",
      description: "Coordinate scheduling appointments, confirming referrals, arranging transportation, and sharing clinical information with receiving providers.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["care-coordinator"],
    },

    {
      id: "post-transition-follow-up",
      type: "page",
      label: "Post-Transition Follow-Up",
      description: "Monitor appointment attendance, medication adherence, clinical deterioration, and resolve care gaps after transition.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["transitional-care-nurse", "care-coordinator"],
    },

    {
      id: "ltc-home-care-enrollment",
      type: "page",
      label: "Long-Term & Home Care Enrollment",
      description: "Review referral, confirm eligibility, identify responsible providers, and establish a long-term or home care episode.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["long-term-care-coordinator"],
    },

    {
      id: "longitudinal-care-coordination-plan",
      type: "page",
      label: "Longitudinal Care Coordination Plan",
      description: "Define nursing visits, physician reviews, therapy schedules, remote monitoring, and emergency escalation plan.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["long-term-care-coordinator", "home-health-nurse"],
    },

    {
      id: "home-service-scheduling-dashboard",
      type: "page",
      label: "Home Service Scheduling Dashboard",
      description: "Present upcoming visits, completed services, medication adherence, equipment status, and patient alerts.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["long-term-care-coordinator"],
    },

    {
      id: "ltc-periodic-review",
      type: "page",
      label: "Long-Term Care Periodic Review",
      description: "Evaluate clinical progress, functional improvement, goal achievement, caregiver burden, and evolving healthcare needs.",
      parentId: "social-care-coordination",
      moduleId: "social-care-coordination",
      roleIds: ["long-term-care-coordinator", "home-health-nurse"],
    },

    {
      id: "environmental-services",
      type: "module",
      label: "Environmental Services & Housekeeping",
      description:
        "Housekeeping request management, preventive environmental cleaning, isolation room decontamination, healthcare waste management, room turnover orchestration, and environmental services quality management.",
      parentId: "hospital-os",
      moduleId: "environmental-services",
    },

    {
      id: "housekeeping-request-intake",
      type: "page",
      label: "Housekeeping Request Intake",
      description: "Record a housekeeping service request with room, cleaning category, priority, and special instructions.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["nurse", "evs-supervisor"],
    },

    {
      id: "housekeeping-request-prioritization",
      type: "page",
      label: "Housekeeping Request Prioritization",
      description: "Determine housekeeping request priority based on discharge, isolation status, and bed demand.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-supervisor"],
    },

    {
      id: "housekeeping-assignment-dispatch",
      type: "page",
      label: "Housekeeping Assignment & Dispatch",
      description: "Assign housekeeping staff considering availability, workload, isolation training, and geographic proximity.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-supervisor", "evs-technician"],
    },

    {
      id: "housekeeping-quality-verification",
      type: "page",
      label: "Housekeeping Quality Verification",
      description: "Verify cleaning completion through supervisor inspection, checklist validation, and digital sign-off.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-supervisor", "evs-technician"],
    },

    {
      id: "environmental-cleaning-schedule-management",
      type: "page",
      label: "Environmental Cleaning Schedule Management",
      description: "Establish enterprise cleaning schedules considering clinical risk, room classification, and regulatory requirements.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-supervisor"],
    },

    {
      id: "environmental-cleaning-execution-workspace",
      type: "page",
      label: "Environmental Cleaning Execution Workspace",
      description: "Guide standardized cleaning execution with protocol checklists and evidence capture.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-technician"],
    },

    {
      id: "environmental-cleaning-validation",
      type: "page",
      label: "Environmental Cleaning Validation",
      description: "Validate cleaning quality through supervisor inspection, ATP testing, and UV marker verification.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-inspector"],
    },

    {
      id: "environmental-surveillance-dashboard",
      type: "page",
      label: "Environmental Surveillance Dashboard",
      description: "Monitor compliance audits, HAI correlation, environmental contamination, and cleaning frequency trends.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-manager"],
    },

    {
      id: "isolation-cleaning-protocol-selection",
      type: "page",
      label: "Isolation Cleaning Protocol Selection",
      description: "Automatically present required PPE, disinfectants, contact times, and air exchange intervals based on isolation type.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-technician", "infection-preventionist"],
    },

    {
      id: "isolation-cleaning-execution-workspace",
      type: "page",
      label: "Isolation Cleaning Execution Workspace",
      description: "Guide organism-specific terminal decontamination including waste removal, disinfection, and UV-C disinfection.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-technician"],
    },

    {
      id: "isolation-cleaning-validation",
      type: "page",
      label: "Isolation Cleaning Validation",
      description: "Validate isolation cleaning through supervisor inspection, ATP testing, and infection prevention review.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-inspector", "infection-preventionist"],
    },

    {
      id: "isolation-room-release-console",
      type: "page",
      label: "Isolation Room Release Console",
      description: "Confirm cleaning completion, infection prevention approval, and synchronize room release with bed management.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["infection-preventionist", "bed-manager"],
    },

    {
      id: "waste-classification-segregation",
      type: "page",
      label: "Waste Classification & Segregation",
      description: "Offer department-specific guidance with visual waste classification, color coding, and disposal instructions.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["waste-management-technician"],
    },

    {
      id: "waste-collection-tracking",
      type: "page",
      label: "Waste Collection Tracking",
      description: "Display pending collections, route optimization, container capacity, and workforce assignments.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["waste-management-technician"],
    },

    {
      id: "waste-storage-management",
      type: "page",
      label: "Waste Storage Management",
      description: "Track storage duration, environmental conditions, occupancy, hazardous waste segregation, and regulatory limits.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["waste-management-technician"],
    },

    {
      id: "waste-disposal-chain-of-custody",
      type: "page",
      label: "Waste Disposal Chain of Custody",
      description: "Provide end-to-end tracking of waste containers through treatment, contractor transfer, and final disposal.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["waste-management-technician", "evs-quality-manager"],
    },

    {
      id: "room-turnover-orchestration-dashboard",
      type: "page",
      label: "Room Turnover Orchestration Dashboard",
      description: "Display real-time visibility into every turnover episode, outstanding tasks, bottlenecks, and estimated completion times.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["bed-manager", "evs-supervisor"],
    },

    {
      id: "turnover-task-assignment",
      type: "page",
      label: "Turnover Task Assignment",
      description: "Automatically coordinate housekeeping, maintenance, and biomedical engineering activities required for turnover.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-supervisor", "facilities-maintenance-technician"],
    },

    {
      id: "turnover-readiness-validation",
      type: "page",
      label: "Turnover Readiness Validation",
      description: "Confirm safe occupancy, clinical readiness, environmental readiness, operational readiness, and documentation.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["charge-nurse", "evs-technician"],
    },

    {
      id: "bed-release-confirmation",
      type: "page",
      label: "Bed Release Confirmation",
      description: "Notify bed management that a room has become available for admission, transfer, or surgical recovery.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["bed-manager"],
    },

    {
      id: "evs-quality-audit-workspace",
      type: "page",
      label: "EVS Quality Audit Workspace",
      description: "Support mobile inspections, ATP testing, evidence capture, corrective actions, and digital approvals.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-inspector"],
    },

    {
      id: "evs-capa-management",
      type: "page",
      label: "EVS CAPA Management",
      description: "Track corrective actions, ownership, deadlines, effectiveness verification, and recurring issues.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-manager"],
    },

    {
      id: "evs-benchmark-dashboard",
      type: "page",
      label: "EVS Benchmark Dashboard",
      description: "Compare facilities, departments, shifts, and service lines against enterprise environmental services standards.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["evs-quality-manager"],
    },

    {
      id: "executive-evs-dashboard",
      type: "page",
      label: "Executive EVS Dashboard",
      description: "Present environmental hygiene KPIs, HAI correlations, compliance trends, audit readiness, and operational performance.",
      parentId: "environmental-services",
      moduleId: "environmental-services",
      roleIds: ["environmental-services-director"],
    },

    {
      id: "linen-laundry-services",
      type: "module",
      label: "Linen & Laundry Management",
      description:
        "Linen inventory planning and control, laundry processing operations, linen distribution and collection logistics, contaminated linen safety management, and linen asset lifecycle and sustainability reporting.",
      parentId: "hospital-os",
      moduleId: "linen-laundry-services",
    },

    {
      id: "linen-inventory-dashboard",
      type: "page",
      label: "Linen Inventory Dashboard",
      description: "Show stock levels, shortages, emergency reserves, and inventory movements by location.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-inventory-coordinator", "warehouse-manager"],
    },

    {
      id: "linen-stock-receiving",
      type: "page",
      label: "Linen Stock Receiving",
      description: "Verify quantity, item type, quality, and supplier documentation for incoming linen inventory.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-inventory-coordinator"],
    },

    {
      id: "linen-distribution-planning",
      type: "page",
      label: "Linen Distribution Planning",
      description: "Plan department linen allocation based on demand, occupancy, and historical consumption patterns.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-inventory-coordinator", "logistics-coordinator"],
    },

    {
      id: "linen-inventory-reconciliation",
      type: "page",
      label: "Linen Inventory Reconciliation",
      description: "Support cycle counts, physical inventory, variance investigation, and financial reconciliation.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-inventory-coordinator", "inventory-controller"],
    },

    {
      id: "soiled-linen-receiving-sorting",
      type: "page",
      label: "Soiled Linen Receiving & Sorting",
      description: "Sort received soiled linen by type, contamination level, isolation status, and wash program.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["laundry-processing-technician"],
    },

    {
      id: "laundry-wash-cycle-execution",
      type: "page",
      label: "Laundry Wash Cycle Execution",
      description: "Execute washing, thermal or chemical disinfection, rinsing, and extraction according to approved protocols.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["laundry-processing-technician"],
    },

    {
      id: "laundry-quality-inspection",
      type: "page",
      label: "Laundry Quality Inspection",
      description: "Verify cleanliness, damage, staining, and fabric integrity before releasing linen to inventory.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["laundry-supervisor"],
    },

    {
      id: "clean-linen-release-management",
      type: "page",
      label: "Clean Linen Release Management",
      description: "Package and release clean linen batches to warehouse storage or department replenishment.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["laundry-supervisor"],
    },

    {
      id: "linen-delivery-scheduling",
      type: "page",
      label: "Linen Delivery Scheduling",
      description: "Generate optimized delivery and collection sequences based on department demand and priority.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-distribution-technician"],
    },

    {
      id: "exchange-cart-tracking",
      type: "page",
      label: "Exchange Cart Tracking",
      description: "Provide real-time visibility into cart locations, utilization, maintenance status, and turnaround times.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-distribution-technician"],
    },

    {
      id: "soiled-linen-collection-routes",
      type: "page",
      label: "Soiled Linen Collection Routes",
      description: "Coordinate cart exchange, soiled bag collection, isolation linen segregation, and safe transportation.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-collection-technician", "transportation-coordinator"],
    },

    {
      id: "linen-logistics-performance-dashboard",
      type: "page",
      label: "Linen Logistics Performance Dashboard",
      description: "Present transportation efficiency, delivery compliance, inventory availability, and SLA performance.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-services-supervisor"],
    },

    {
      id: "contaminated-linen-classification",
      type: "page",
      label: "Contaminated Linen Classification",
      description: "Provide guided classification workflows based on contamination type, organism, and hazard classification.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["nurse", "linen-collection-technician"],
    },

    {
      id: "contaminated-linen-containment-transport",
      type: "page",
      label: "Contaminated Linen Containment & Transport",
      description: "Verify PPE use, leak-proof bagging, hazard labeling, and dedicated transport routes for contaminated linen.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-collection-technician", "evs-technician"],
    },

    {
      id: "contaminated-linen-processing-determination",
      type: "page",
      label: "Contaminated Linen Processing Determination",
      description: "Determine whether contaminated linen proceeds to specialized laundering, sterilization, retirement, or disposal.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["laundry-supervisor", "infection-preventionist"],
    },

    {
      id: "contaminated-linen-exposure-management",
      type: "page",
      label: "Contaminated Linen Exposure Management",
      description: "Link occupational exposure events with contaminated linen episodes and coordinate corrective actions.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["occupational-health-officer", "infection-preventionist"],
    },

    {
      id: "linen-asset-registration",
      type: "page",
      label: "Linen Asset Registration",
      description: "Register a reusable linen asset with category, procurement details, and expected lifecycle baseline.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-asset-coordinator"],
    },

    {
      id: "linen-utilization-tracking",
      type: "page",
      label: "Linen Utilization Tracking",
      description: "Record wash cycle count, distribution frequency, department usage, and utilization events.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-asset-coordinator"],
    },

    {
      id: "linen-condition-repair-assessment",
      type: "page",
      label: "Linen Condition & Repair Assessment",
      description: "Evaluate fabric integrity, wear, tears, and stains, and determine repair or retirement disposition.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-asset-coordinator"],
    },

    {
      id: "linen-sustainability-dashboard",
      type: "page",
      label: "Linen Sustainability Dashboard",
      description: "Track textile reuse, recycling, waste diversion, carbon reduction, and environmental performance.",
      parentId: "linen-laundry-services",
      moduleId: "linen-laundry-services",
      roleIds: ["linen-services-supervisor"],
    },

    {
      id: "biomedical-engineering",
      type: "module",
      label: "Biomedical Engineering",
      description:
        "Medical equipment asset lifecycle management, preventive and corrective maintenance, calibration and traceability, safety inspection, utilization optimization, and biomedical engineering analytics.",
      parentId: "hospital-os",
      moduleId: "biomedical-engineering",
    },

    {
      id: "medical-equipment-registration",
      type: "page",
      label: "Medical Equipment Registration",
      description: "Register a new medical equipment asset with model, serial, manufacturer, and risk classification.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-engineer"],
    },

    {
      id: "equipment-commissioning-workspace",
      type: "page",
      label: "Equipment Commissioning Workspace",
      description: "Verify incoming inspection, acceptance testing, and initial calibration before an asset enters clinical service.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-engineer"],
    },

    {
      id: "equipment-deployment-tracking",
      type: "page",
      label: "Equipment Deployment Tracking",
      description: "Track the current department location, custodian, and deployment status of medical equipment assets.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-coordinator"],
    },

    {
      id: "equipment-replacement-planning",
      type: "page",
      label: "Equipment Replacement Planning",
      description: "Plan capital replacement of aging or end-of-life medical equipment based on lifecycle and reliability data.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-director"],
    },

    {
      id: "pm-schedule-management",
      type: "page",
      label: "PM Schedule Management",
      description: "Manage preventive maintenance schedules for medical equipment by manufacturer-recommended interval.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-supervisor"],
    },

    {
      id: "pm-work-order-execution",
      type: "page",
      label: "PM Work Order Execution",
      description: "Execute a preventive maintenance work order and record inspection checklist results.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-technician"],
    },

    {
      id: "pm-verification-workspace",
      type: "page",
      label: "PM Verification Workspace",
      description: "Verify a completed preventive maintenance work order for completeness before closure.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-technician"],
    },

    {
      id: "pm-compliance-dashboard",
      type: "page",
      label: "PM Compliance Dashboard",
      description: "Monitor enterprise preventive maintenance compliance rates and overdue exposure.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-supervisor"],
    },

    {
      id: "equipment-failure-intake",
      type: "page",
      label: "Equipment Failure Intake",
      description: "Log a medical equipment failure or malfunction report from clinical staff.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-technician", "nurse"],
    },

    {
      id: "failure-triage-dashboard",
      type: "page",
      label: "Failure Triage Dashboard",
      description: "Triage incoming corrective maintenance reports and assign technicians by urgency.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-supervisor"],
    },

    {
      id: "repair-execution-workspace",
      type: "page",
      label: "Repair Execution Workspace",
      description: "Diagnose and repair a malfunctioning medical equipment asset and record parts and labor.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-technician"],
    },

    {
      id: "post-repair-validation",
      type: "page",
      label: "Post-Repair Validation",
      description: "Perform functional and safety validation testing before returning repaired equipment to clinical service.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-engineer"],
    },

    {
      id: "calibration-schedule-management",
      type: "page",
      label: "Calibration Schedule Management",
      description: "Manage calibration schedules and due dates for equipment requiring periodic calibration.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["calibration-technician"],
    },

    {
      id: "calibration-execution-workspace",
      type: "page",
      label: "Calibration Execution Workspace",
      description: "Execute a calibration procedure and record measured deviation against reference standards.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["calibration-technician"],
    },

    {
      id: "calibration-traceability-workspace",
      type: "page",
      label: "Calibration Traceability Workspace",
      description: "Maintain metrology traceability chains linking calibration results to certified reference standards.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["calibration-technician"],
    },

    {
      id: "calibration-certificate-management",
      type: "page",
      label: "Calibration Certificate Management",
      description: "Generate and archive calibration certificates for audit and regulatory compliance.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["calibration-technician", "biomedical-engineer"],
    },

    {
      id: "safety-inspection-scheduling",
      type: "page",
      label: "Safety Inspection Scheduling",
      description: "Schedule periodic electrical and functional safety inspections for medical equipment.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-safety-inspector"],
    },

    {
      id: "safety-inspection-execution-workspace",
      type: "page",
      label: "Safety Inspection Execution Workspace",
      description: "Execute an electrical and functional safety inspection and record test measurements.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-safety-inspector"],
    },

    {
      id: "inspection-disposition-console",
      type: "page",
      label: "Inspection Disposition Console",
      description: "Determine equipment disposition following a safety inspection: pass, quarantine, or removal from service.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-safety-inspector", "clinical-engineering-supervisor"],
    },

    {
      id: "nonconformance-management",
      type: "page",
      label: "Nonconformance Management",
      description: "Track and resolve safety nonconformances identified during equipment inspection.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-supervisor"],
    },

    {
      id: "equipment-utilization-dashboard",
      type: "page",
      label: "Equipment Utilization Dashboard",
      description: "Monitor medical equipment utilization rates across departments to identify under- and over-utilized assets.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-coordinator"],
    },

    {
      id: "equipment-availability-locator",
      type: "page",
      label: "Equipment Availability Locator",
      description: "Locate and reserve available medical equipment for department or procedure needs.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-coordinator"],
    },

    {
      id: "fleet-optimization-workspace",
      type: "page",
      label: "Fleet Optimization Workspace",
      description: "Analyze fleet size, redistribution opportunities, and rental versus purchase tradeoffs.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-coordinator", "supply-chain-analyst"],
    },

    {
      id: "equipment-demand-forecasting",
      type: "page",
      label: "Equipment Demand Forecasting",
      description: "Forecast future medical equipment demand based on utilization trends and capacity plans.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["biomedical-equipment-coordinator"],
    },

    {
      id: "biomedical-analytics-dashboard",
      type: "page",
      label: "Biomedical Analytics Dashboard",
      description: "Enterprise view of maintenance workload, compliance, and equipment cost performance.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-director"],
    },

    {
      id: "reliability-analytics-workspace",
      type: "page",
      label: "Reliability Analytics Workspace",
      description: "Analyze equipment failure rates and mean time between failures to identify unreliable asset classes.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-director"],
    },

    {
      id: "vendor-performance-dashboard",
      type: "page",
      label: "Vendor Performance Dashboard",
      description: "Evaluate equipment vendor and service contract performance against reliability and response time targets.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-director"],
    },

    {
      id: "executive-biomedical-dashboard",
      type: "page",
      label: "Executive Biomedical Dashboard",
      description: "Executive summary of biomedical engineering program performance, cost, and risk exposure.",
      parentId: "biomedical-engineering",
      moduleId: "biomedical-engineering",
      roleIds: ["clinical-engineering-director"],
    },

    {
      id: "facilities-management",
      type: "module",
      label: "Facilities Management",
      description:
        "Building asset registry, work order and preventive maintenance management for building systems, space and room utilization planning, energy and utilities management, and fire, life safety, and regulatory compliance.",
      parentId: "hospital-os",
      moduleId: "facilities-management",
    },

    {
      id: "facility-asset-registration",
      type: "page",
      label: "Facility Asset Registration",
      description: "Register a building or major building system asset with location, specification, and warranty details.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "building-system-inventory",
      type: "page",
      label: "Building System Inventory",
      description: "Maintain an inventory of building systems including HVAC, electrical, plumbing, and fire/life-safety systems by building and floor.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "asset-condition-assessment",
      type: "page",
      label: "Asset Condition Assessment",
      description: "Evaluate the physical condition and remaining useful life of a building or building system asset.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-maintenance-technician"],
    },

    {
      id: "facility-capital-planning",
      type: "page",
      label: "Facility Capital Planning",
      description: "Plan capital investment in building and building system replacement or renovation based on condition data.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "work-order-intake",
      type: "page",
      label: "Work Order Intake",
      description: "Log a facilities maintenance request from any department for a building or building system issue.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["nurse", "facilities-maintenance-technician"],
    },

    {
      id: "work-order-triage-dashboard",
      type: "page",
      label: "Work Order Triage Dashboard",
      description: "Triage incoming facilities work order requests and assign technicians by trade and urgency.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "work-order-execution-workspace",
      type: "page",
      label: "Work Order Execution Workspace",
      description: "Diagnose and resolve a facilities work order and record parts, labor, and trade notes.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-maintenance-technician"],
    },

    {
      id: "work-order-closure-verification",
      type: "page",
      label: "Work Order Closure Verification",
      description: "Verify a completed facilities work order for quality and completeness before closure.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "building-pm-schedule-management",
      type: "page",
      label: "Building PM Schedule Management",
      description: "Manage preventive maintenance schedules for building systems by manufacturer or code-recommended interval.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "hvac-maintenance-execution",
      type: "page",
      label: "HVAC Maintenance Execution",
      description: "Execute a preventive maintenance work order for an HVAC system and record inspection checklist results.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["hvac-technician"],
    },

    {
      id: "electrical-plumbing-maintenance-execution",
      type: "page",
      label: "Electrical & Plumbing Maintenance Execution",
      description: "Execute a preventive maintenance work order for an electrical or plumbing system and record checklist results.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["electrical-technician", "plumbing-technician"],
    },

    {
      id: "building-pm-compliance-dashboard",
      type: "page",
      label: "Building PM Compliance Dashboard",
      description: "Monitor enterprise preventive maintenance compliance rates for building systems and overdue exposure.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-manager"],
    },

    {
      id: "space-inventory-management",
      type: "page",
      label: "Space Inventory Management",
      description: "Maintain an inventory of rooms and spaces by building, floor, department, and designated use.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["space-planning-coordinator"],
    },

    {
      id: "room-utilization-dashboard",
      type: "page",
      label: "Room Utilization Dashboard",
      description: "Monitor room and space utilization rates to identify under- and over-utilized areas.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["space-planning-coordinator"],
    },

    {
      id: "space-allocation-request-management",
      type: "page",
      label: "Space Allocation Request Management",
      description: "Manage department requests for new or reallocated space and track approval workflow.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["space-planning-coordinator"],
    },

    {
      id: "floor-plan-change-management",
      type: "page",
      label: "Floor Plan Change Management",
      description: "Track and approve floor plan changes resulting from renovation, reallocation, or new construction.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["space-planning-coordinator"],
    },

    {
      id: "energy-consumption-dashboard",
      type: "page",
      label: "Energy Consumption Dashboard",
      description: "Monitor real-time and historical energy consumption across buildings and utility types.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["energy-manager"],
    },

    {
      id: "utility-meter-management",
      type: "page",
      label: "Utility Meter Management",
      description: "Manage utility meters, readings, and billing reconciliation across buildings.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["energy-manager"],
    },

    {
      id: "energy-efficiency-initiative-tracking",
      type: "page",
      label: "Energy Efficiency Initiative Tracking",
      description: "Track energy efficiency projects, expected savings, and realized performance.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["energy-manager"],
    },

    {
      id: "sustainability-reporting-dashboard",
      type: "page",
      label: "Sustainability Reporting Dashboard",
      description: "Report enterprise energy, water, and carbon performance for sustainability and regulatory reporting.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["energy-manager"],
    },

    {
      id: "fire-life-safety-system-inspection",
      type: "page",
      label: "Fire & Life Safety System Inspection",
      description: "Schedule and execute inspection of fire alarms, suppression systems, and life-safety equipment.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["fire-life-safety-officer"],
    },

    {
      id: "fire-drill-management",
      type: "page",
      label: "Fire Drill Management",
      description: "Schedule fire and evacuation drills, record participation, and document lessons learned.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["fire-life-safety-officer"],
    },

    {
      id: "regulatory-compliance-inspection-management",
      type: "page",
      label: "Regulatory Compliance Inspection Management",
      description: "Schedule and execute regulatory and accreditation inspections of building systems and facilities.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-compliance-inspector"],
    },

    {
      id: "facilities-compliance-corrective-action",
      type: "page",
      label: "Facilities Compliance Corrective Action",
      description: "Track and resolve corrective actions for regulatory findings and staff exposure incidents.",
      parentId: "facilities-management",
      moduleId: "facilities-management",
      roleIds: ["facilities-compliance-inspector", "occupational-health-officer"],
    },

    {
      id: "security-access-control",
      type: "module",
      label: "Security & Access Control",
      description:
        "Physical access control and badge management, visitor management, security incident reporting and response, CCTV and surveillance monitoring, security patrol management, and duress alarm and workplace violence management.",
      parentId: "hospital-os",
      moduleId: "security-access-control",
    },

    {
      id: "badge-issuance-management",
      type: "page",
      label: "Badge Issuance Management",
      description: "Issue and manage physical or digital access badges for staff, contractors, and affiliates.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["access-control-administrator"],
    },

    {
      id: "access-zone-permission-management",
      type: "page",
      label: "Access Zone Permission Management",
      description: "Configure and manage badge access permissions for restricted building zones and doors.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["access-control-administrator"],
    },

    {
      id: "access-credential-audit",
      type: "page",
      label: "Access Credential Audit",
      description: "Audit badge and access credential assignments for unauthorized or stale permissions.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["access-control-administrator"],
    },

    {
      id: "access-control-analytics-dashboard",
      type: "page",
      label: "Access Control Analytics Dashboard",
      description: "Enterprise view of badge issuance volume, zone access patterns, and credential audit compliance.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["chief-security-officer"],
    },

    {
      id: "visitor-registration-desk",
      type: "page",
      label: "Visitor Registration Desk",
      description: "Register an arriving visitor with identification, host, and purpose of visit.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["visitor-management-coordinator", "receptionist"],
    },

    {
      id: "visitor-pass-issuance",
      type: "page",
      label: "Visitor Pass Issuance",
      description: "Issue a temporary visitor pass with zone-limited access and expiration.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["visitor-management-coordinator"],
    },

    {
      id: "visitor-watchlist-screening",
      type: "page",
      label: "Visitor Watchlist Screening",
      description: "Screen an arriving visitor against restricted-access and safety watchlists.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["visitor-management-coordinator"],
    },

    {
      id: "visitor-activity-dashboard",
      type: "page",
      label: "Visitor Activity Dashboard",
      description: "Monitor enterprise visitor volume, dwell time, and policy compliance trends.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-supervisor"],
    },

    {
      id: "security-incident-intake",
      type: "page",
      label: "Security Incident Intake",
      description: "Log a security incident report with location, description, and severity classification.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-officer"],
    },

    {
      id: "incident-response-dispatch",
      type: "page",
      label: "Incident Response Dispatch",
      description: "Dispatch security officers to respond to an open incident based on severity and proximity.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-supervisor"],
    },

    {
      id: "incident-investigation-workspace",
      type: "page",
      label: "Incident Investigation Workspace",
      description: "Investigate a security incident, gather evidence, and document findings.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-incident-investigator"],
    },

    {
      id: "incident-resolution-reporting",
      type: "page",
      label: "Incident Resolution & Reporting",
      description: "Close a security incident with resolution details and generate a final incident report.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-incident-investigator"],
    },

    {
      id: "surveillance-monitoring-console",
      type: "page",
      label: "Surveillance Monitoring Console",
      description: "Monitor live CCTV camera feeds across facility zones and flag suspicious activity.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["cctv-monitoring-operator"],
    },

    {
      id: "camera-health-management",
      type: "page",
      label: "Camera Health Management",
      description: "Monitor camera operational status and manage maintenance for offline or degraded cameras.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["cctv-monitoring-operator"],
    },

    {
      id: "surveillance-event-review",
      type: "page",
      label: "Surveillance Event Review",
      description: "Review flagged surveillance events and archived footage in support of an incident investigation.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["cctv-monitoring-operator", "security-incident-investigator"],
    },

    {
      id: "surveillance-footage-retention",
      type: "page",
      label: "Surveillance Footage Retention",
      description: "Manage footage retention policy, storage utilization, and scheduled archive purging.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-supervisor"],
    },

    {
      id: "patrol-route-scheduling",
      type: "page",
      label: "Patrol Route Scheduling",
      description: "Plan and schedule security patrol routes and shift coverage across the facility.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-supervisor"],
    },

    {
      id: "patrol-execution-checklist",
      type: "page",
      label: "Patrol Execution Checklist",
      description: "Execute a scheduled patrol route and confirm checkpoint completion.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-officer"],
    },

    {
      id: "patrol-exception-reporting",
      type: "page",
      label: "Patrol Exception Reporting",
      description: "Report a missed checkpoint, hazard, or observation encountered during a patrol.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-officer"],
    },

    {
      id: "patrol-performance-dashboard",
      type: "page",
      label: "Patrol Performance Dashboard",
      description: "Monitor patrol completion rates, checkpoint compliance, and exception trends across the enterprise.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["security-supervisor"],
    },

    {
      id: "duress-alarm-monitoring",
      type: "page",
      label: "Duress Alarm Monitoring",
      description: "Monitor active duress and panic alarm triggers across the facility in real time.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["duress-response-coordinator"],
    },

    {
      id: "workplace-violence-incident-intake",
      type: "page",
      label: "Workplace Violence Incident Intake",
      description: "Log a workplace violence or threatening behavior incident reported by staff.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["nurse", "duress-response-coordinator"],
    },

    {
      id: "workplace-violence-case-management",
      type: "page",
      label: "Workplace Violence Case Management",
      description: "Manage a workplace violence case through investigation, safety planning, and resolution.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["duress-response-coordinator"],
    },

    {
      id: "workplace-violence-prevention-analytics",
      type: "page",
      label: "Workplace Violence Prevention Analytics",
      description: "Analyze workplace violence incident trends to inform prevention training and policy.",
      parentId: "security-access-control",
      moduleId: "security-access-control",
      roleIds: ["occupational-health-officer"],
    },

    {
      id: "internal-transportation-logistics",
      type: "module",
      label: "Internal Transportation & Logistics",
      description:
        "Patient transport request and dispatch, specimen and sample courier transport, internal equipment and supply delivery routing, transport fleet and equipment tracking, and transport performance analytics.",
      parentId: "hospital-os",
      moduleId: "internal-transportation-logistics",
    },

    {
      id: "patient-transport-request-intake",
      type: "page",
      label: "Patient Transport Request Intake",
      description: "Log a request to move a patient between departments with mobility level and urgency.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["nurse", "transport-dispatcher"],
    },

    {
      id: "transport-dispatch-console",
      type: "page",
      label: "Transport Dispatch Console",
      description: "Triage incoming transport requests and assign transporters by proximity and urgency.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-dispatcher"],
    },

    {
      id: "transport-execution-workspace",
      type: "page",
      label: "Transport Execution Workspace",
      description: "Guide a transporter through pickup, transit, and drop-off of a patient transport request.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["patient-transporter"],
    },

    {
      id: "transport-completion-verification",
      type: "page",
      label: "Transport Completion Verification",
      description: "Verify a completed patient transport for accuracy and receiving department acknowledgment.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-dispatcher"],
    },

    {
      id: "specimen-courier-request-intake",
      type: "page",
      label: "Specimen Courier Request Intake",
      description: "Log a request to courier a specimen or sample between departments or to an external lab.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["lab-technologist"],
    },

    {
      id: "courier-route-dispatch",
      type: "page",
      label: "Courier Route Dispatch",
      description: "Dispatch a courier along an optimized route to collect and deliver specimen requests.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-dispatcher"],
    },

    {
      id: "chain-of-custody-tracking",
      type: "page",
      label: "Chain-of-Custody Tracking",
      description: "Record each handoff of a specimen in transit to maintain an unbroken chain of custody.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["courier"],
    },

    {
      id: "specimen-delivery-confirmation",
      type: "page",
      label: "Specimen Delivery Confirmation",
      description: "Confirm final delivery of a specimen to its destination lab or department.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["courier"],
    },

    {
      id: "internal-delivery-request-management",
      type: "page",
      label: "Internal Delivery Request Management",
      description: "Manage requests to move equipment or supplies between departments outside standard replenishment.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["logistics-coordinator"],
    },

    {
      id: "delivery-route-optimization",
      type: "page",
      label: "Delivery Route Optimization",
      description: "Group and sequence pending internal delivery requests into optimized courier routes.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["logistics-coordinator"],
    },

    {
      id: "delivery-execution-tracking",
      type: "page",
      label: "Delivery Execution Tracking",
      description: "Track real-time progress of a courier executing an internal delivery route.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["courier"],
    },

    {
      id: "delivery-exception-management",
      type: "page",
      label: "Delivery Exception Management",
      description: "Manage delayed, misrouted, or damaged internal delivery exceptions.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-dispatcher"],
    },

    {
      id: "transport-fleet-inventory",
      type: "page",
      label: "Transport Fleet Inventory",
      description: "Maintain an inventory of wheelchairs, gurneys, transport beds, and carts across the facility.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["fleet-coordinator"],
    },

    {
      id: "equipment-availability-tracking",
      type: "page",
      label: "Transport Equipment Availability Tracking",
      description: "Track real-time location and availability status of transport equipment for quick assignment.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["fleet-coordinator"],
    },

    {
      id: "fleet-condition-inspection",
      type: "page",
      label: "Fleet Condition Inspection",
      description: "Inspect transport equipment condition and route damaged items for repair or retirement.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["fleet-coordinator"],
    },

    {
      id: "fleet-utilization-dashboard",
      type: "page",
      label: "Fleet Utilization Dashboard",
      description: "Monitor transport equipment utilization rates to right-size the fleet across the facility.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transportation-coordinator"],
    },

    {
      id: "transport-performance-dashboard",
      type: "page",
      label: "Transport Performance Dashboard",
      description: "Monitor enterprise transport response times, completion rates, and workload distribution.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-services-manager"],
    },

    {
      id: "transport-demand-forecasting",
      type: "page",
      label: "Transport Demand Forecasting",
      description: "Forecast future transport and courier demand based on historical volume and capacity plans.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-services-manager"],
    },

    {
      id: "transport-sla-compliance-monitoring",
      type: "page",
      label: "Transport SLA Compliance Monitoring",
      description: "Monitor compliance with transport response-time and completion service-level agreements.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-services-manager"],
    },

    {
      id: "executive-transport-dashboard",
      type: "page",
      label: "Executive Transport Dashboard",
      description: "Executive summary of internal transportation and logistics program performance and risk.",
      parentId: "internal-transportation-logistics",
      moduleId: "internal-transportation-logistics",
      roleIds: ["transport-services-manager"],
    },

    {
      id: "mortuary-services",
      type: "module",
      label: "Mortuary Services",
      description:
        "Deceased patient intake and body storage management, autopsy coordination and documentation, death certification and family notification, and body release and funeral home coordination.",
      parentId: "hospital-os",
      moduleId: "mortuary-services",
    },

    {
      id: "deceased-patient-intake",
      type: "page",
      label: "Deceased Patient Intake",
      description: "Log the intake of a deceased patient into mortuary care with identity and clinical handoff details.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-technician"],
    },

    {
      id: "body-storage-assignment",
      type: "page",
      label: "Body Storage Assignment",
      description: "Assign a deceased patient to a storage unit and track chain-of-custody handoff.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-technician"],
    },

    {
      id: "morgue-capacity-dashboard",
      type: "page",
      label: "Morgue Capacity Dashboard",
      description: "Monitor morgue storage capacity, occupancy trends, and overflow risk.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-supervisor"],
    },

    {
      id: "body-identification-verification",
      type: "page",
      label: "Body Identification Verification",
      description: "Verify deceased patient identity through documentation and, where required, family confirmation.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-technician"],
    },

    {
      id: "autopsy-authorization-management",
      type: "page",
      label: "Autopsy Authorization Management",
      description: "Manage consent or legal authorization required before an autopsy may proceed.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["pathologist"],
    },

    {
      id: "autopsy-scheduling",
      type: "page",
      label: "Autopsy Scheduling",
      description: "Schedule an authorized autopsy with the assigned pathologist and required facilities.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-supervisor"],
    },

    {
      id: "autopsy-documentation-workspace",
      type: "page",
      label: "Autopsy Documentation Workspace",
      description: "Document autopsy findings, specimens collected, and preliminary cause-of-death observations.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["pathologist"],
    },

    {
      id: "autopsy-report-finalization",
      type: "page",
      label: "Autopsy Report Finalization",
      description: "Finalize and sign the autopsy report and route it to requesting parties.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["pathologist"],
    },

    {
      id: "death-certificate-preparation",
      type: "page",
      label: "Death Certificate Preparation",
      description: "Prepare a death certificate with demographic, cause-of-death, and certifying physician information.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["death-certification-coordinator"],
    },

    {
      id: "cause-of-death-verification",
      type: "page",
      label: "Cause of Death Verification",
      description: "Verify and finalize the cause and manner of death prior to certificate filing.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["pathologist", "death-certification-coordinator"],
    },

    {
      id: "family-notification-management",
      type: "page",
      label: "Family Notification Management",
      description: "Coordinate and track notification of the next of kin following a patient death.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["bereavement-coordinator"],
    },

    {
      id: "bereavement-support-coordination",
      type: "page",
      label: "Bereavement Support Coordination",
      description: "Coordinate spiritual, emotional, and practical bereavement support for the family.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["chaplain", "social-worker"],
    },

    {
      id: "body-release-authorization",
      type: "page",
      label: "Body Release Authorization",
      description: "Authorize release of a deceased patient's body once all required clearances are complete.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-supervisor"],
    },

    {
      id: "funeral-home-coordination",
      type: "page",
      label: "Funeral Home Coordination",
      description: "Coordinate handoff of the deceased patient's body to the designated funeral home.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-technician"],
    },

    {
      id: "release-chain-of-custody-tracking",
      type: "page",
      label: "Release Chain-of-Custody Tracking",
      description: "Track the complete chain of custody from body storage through final release.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["security-officer"],
    },

    {
      id: "mortuary-operations-analytics",
      type: "page",
      label: "Mortuary Operations Analytics",
      description: "Monitor enterprise mortuary operations performance, turnaround times, and compliance.",
      parentId: "mortuary-services",
      moduleId: "mortuary-services",
      roleIds: ["mortuary-supervisor"],
    },

    {
      id: "patient-support-hospitality",
      type: "module",
      label: "Patient Support Services & Hospitality",
      description:
        "Guest and concierge services, patient amenity requests, interpreter and language services, complaint and grievance management, patient experience feedback, volunteer services, family accommodation coordination, and hospitality services analytics.",
      parentId: "hospital-os",
      moduleId: "patient-support-hospitality",
    },

    {
      id: "guest-services-request-intake",
      type: "page",
      label: "Guest Services Request Intake",
      description: "Log a guest or patient hospitality request such as directions, transport, or general assistance.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["guest-services-coordinator"],
    },

    {
      id: "concierge-service-fulfillment",
      type: "page",
      label: "Concierge Service Fulfillment",
      description: "Fulfill a VIP or concierge-level service request with premium coordination.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["concierge-coordinator"],
    },

    {
      id: "wayfinding-assistance-management",
      type: "page",
      label: "Wayfinding Assistance Management",
      description: "Coordinate wayfinding and escort assistance for patients and visitors navigating the facility.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["guest-services-coordinator"],
    },

    {
      id: "guest-services-activity-dashboard",
      type: "page",
      label: "Guest Services Activity Dashboard",
      description: "Monitor enterprise guest services request volume, response time, and satisfaction trends.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["guest-services-coordinator"],
    },

    {
      id: "amenity-request-intake",
      type: "page",
      label: "Amenity Request Intake",
      description: "Log a patient amenity request for entertainment, comfort items, or dietary extras.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["nurse", "amenity-services-attendant"],
    },

    {
      id: "amenity-fulfillment-workspace",
      type: "page",
      label: "Amenity Fulfillment Workspace",
      description: "Fulfill and deliver a requested patient amenity.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["amenity-services-attendant"],
    },

    {
      id: "amenity-inventory-management",
      type: "page",
      label: "Amenity Inventory Management",
      description: "Maintain stock levels of entertainment, comfort, and hospitality amenity items.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["amenity-services-attendant"],
    },

    {
      id: "amenity-request-performance-dashboard",
      type: "page",
      label: "Amenity Request Performance Dashboard",
      description: "Monitor amenity request volume, fulfillment time, and stock-out incidents.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["guest-services-coordinator"],
    },

    {
      id: "interpreter-request-intake",
      type: "page",
      label: "Interpreter Request Intake",
      description: "Log a request for interpreter or language access support for a patient encounter.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["nurse"],
    },

    {
      id: "interpreter-dispatch-scheduling",
      type: "page",
      label: "Interpreter Dispatch & Scheduling",
      description: "Schedule or dispatch an in-person or remote interpreter for a requested encounter.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["interpreter-services-coordinator"],
    },

    {
      id: "remote-interpretation-session-management",
      type: "page",
      label: "Remote Interpretation Session Management",
      description: "Manage a live video or phone interpretation session for a patient encounter.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["interpreter-services-coordinator"],
    },

    {
      id: "language-services-utilization-dashboard",
      type: "page",
      label: "Language Services Utilization Dashboard",
      description: "Monitor interpreter request volume, coverage, and language demand across the enterprise.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["interpreter-services-coordinator"],
    },

    {
      id: "complaint-grievance-intake",
      type: "page",
      label: "Complaint & Grievance Intake",
      description: "Log a patient or family complaint or formal grievance.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-relations-officer"],
    },

    {
      id: "grievance-investigation-workspace",
      type: "page",
      label: "Grievance Investigation Workspace",
      description: "Investigate a formal grievance, gather statements, and document findings.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-relations-officer"],
    },

    {
      id: "grievance-resolution-tracking",
      type: "page",
      label: "Grievance Resolution Tracking",
      description: "Track resolution actions and closure of a formal grievance.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-relations-officer"],
    },

    {
      id: "grievance-trend-analytics",
      type: "page",
      label: "Grievance Trend Analytics",
      description: "Analyze complaint and grievance trends to identify recurring service issues.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-relations-officer"],
    },

    {
      id: "survey-distribution-management",
      type: "page",
      label: "Survey Distribution Management",
      description: "Configure and distribute patient experience surveys following a care episode.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-experience-analyst"],
    },

    {
      id: "feedback-response-collection",
      type: "page",
      label: "Feedback Response Collection",
      description: "Collect and review patient experience survey responses as they are submitted.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-experience-analyst"],
    },

    {
      id: "patient-experience-analytics-dashboard",
      type: "page",
      label: "Patient Experience Analytics Dashboard",
      description: "Analyze patient experience survey results and satisfaction trends enterprise-wide.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-experience-analyst"],
    },

    {
      id: "service-recovery-action-tracking",
      type: "page",
      label: "Service Recovery Action Tracking",
      description: "Track outreach and resolution actions taken in response to low patient experience scores.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["patient-relations-officer"],
    },

    {
      id: "volunteer-recruitment-onboarding",
      type: "page",
      label: "Volunteer Recruitment & Onboarding",
      description: "Recruit, screen, and onboard new hospital volunteers.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["volunteer-services-coordinator"],
    },

    {
      id: "volunteer-scheduling-management",
      type: "page",
      label: "Volunteer Scheduling Management",
      description: "Schedule volunteer shifts across departments and service areas.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["volunteer-services-coordinator"],
    },

    {
      id: "volunteer-assignment-tracking",
      type: "page",
      label: "Volunteer Assignment Tracking",
      description: "Track volunteer hours, assignment completion, and service area activity.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["volunteer-services-coordinator"],
    },

    {
      id: "volunteer-program-performance-dashboard",
      type: "page",
      label: "Volunteer Program Performance Dashboard",
      description: "Monitor enterprise volunteer program participation, hours, and coverage performance.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["volunteer-services-coordinator"],
    },

    {
      id: "accommodation-request-intake",
      type: "page",
      label: "Accommodation Request Intake",
      description: "Log a request for lodging or accommodation support for a patient's family.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["family-accommodation-coordinator"],
    },

    {
      id: "lodging-availability-management",
      type: "page",
      label: "Lodging Availability Management",
      description: "Manage available lodging units and partner accommodation inventory.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["family-accommodation-coordinator"],
    },

    {
      id: "accommodation-assignment-workspace",
      type: "page",
      label: "Accommodation Assignment Workspace",
      description: "Assign a family to an available lodging unit and confirm check-in details.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["family-accommodation-coordinator"],
    },

    {
      id: "accommodation-utilization-dashboard",
      type: "page",
      label: "Accommodation Utilization Dashboard",
      description: "Monitor lodging occupancy, average stay duration, and unmet accommodation demand.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["family-accommodation-coordinator"],
    },

    {
      id: "hospitality-services-dashboard",
      type: "page",
      label: "Hospitality Services Dashboard",
      description: "Enterprise view of guest services, amenity, interpreter, and accommodation program performance.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["hospitality-services-director"],
    },

    {
      id: "service-quality-benchmarking",
      type: "page",
      label: "Service Quality Benchmarking",
      description: "Benchmark hospitality service quality against internal targets and external standards.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["hospitality-services-director"],
    },

    {
      id: "hospitality-demand-forecasting",
      type: "page",
      label: "Hospitality Demand Forecasting",
      description: "Forecast future demand for guest services, amenities, interpreters, and accommodation.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["hospitality-services-director"],
    },

    {
      id: "executive-hospitality-dashboard",
      type: "page",
      label: "Executive Hospitality Dashboard",
      description: "Executive summary of patient support and hospitality services program performance and risk.",
      parentId: "patient-support-hospitality",
      moduleId: "patient-support-hospitality",
      roleIds: ["hospitality-services-director"],
    },

    {
      id: "infection-prevention-operations",
      type: "module",
      label: "Infection Prevention Operations",
      description:
        "Outbreak detection and investigation, hand hygiene compliance monitoring, antimicrobial stewardship program management, and infection prevention and control rounding and compliance audits.",
      parentId: "hospital-os",
      moduleId: "infection-prevention-operations",
    },

    {
      id: "outbreak-signal-detection",
      type: "page",
      label: "Outbreak Signal Detection",
      description: "Monitor infection surveillance data for early signals of a potential outbreak or cluster.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-preventionist"],
    },

    {
      id: "outbreak-investigation-workspace",
      type: "page",
      label: "Outbreak Investigation Workspace",
      description: "Investigate a suspected outbreak, map cases, and identify a common source or transmission route.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-control-epidemiologist"],
    },

    {
      id: "outbreak-containment-management",
      type: "page",
      label: "Outbreak Containment Management",
      description: "Coordinate containment measures including cohorting, enhanced precautions, and unit closures.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-control-epidemiologist"],
    },

    {
      id: "outbreak-resolution-reporting",
      type: "page",
      label: "Outbreak Resolution & Reporting",
      description: "Close an outbreak investigation and generate a final report for regulatory and leadership review.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-control-epidemiologist"],
    },

    {
      id: "hand-hygiene-observation-capture",
      type: "page",
      label: "Hand Hygiene Observation Capture",
      description: "Record a direct observation of hand hygiene compliance at the point of care.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["hand-hygiene-auditor"],
    },

    {
      id: "hand-hygiene-compliance-dashboard",
      type: "page",
      label: "Hand Hygiene Compliance Dashboard",
      description: "Monitor enterprise hand hygiene compliance rates and trends by unit.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["hand-hygiene-auditor"],
    },

    {
      id: "hand-hygiene-unit-benchmarking",
      type: "page",
      label: "Hand Hygiene Unit Benchmarking",
      description: "Compare hand hygiene compliance performance across units to identify top and bottom performers.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["hand-hygiene-auditor"],
    },

    {
      id: "hand-hygiene-improvement-action-tracking",
      type: "page",
      label: "Hand Hygiene Improvement Action Tracking",
      description: "Track improvement actions and education initiatives for underperforming units.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-preventionist"],
    },

    {
      id: "antimicrobial-prescription-review",
      type: "page",
      label: "Antimicrobial Prescription Review",
      description: "Review an active antimicrobial prescription for appropriateness and stewardship criteria.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["antimicrobial-stewardship-pharmacist"],
    },

    {
      id: "stewardship-intervention-tracking",
      type: "page",
      label: "Stewardship Intervention Tracking",
      description: "Track pharmacist stewardship interventions and prescriber response outcomes.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["antimicrobial-stewardship-pharmacist"],
    },

    {
      id: "antibiogram-management",
      type: "page",
      label: "Antibiogram Management",
      description: "Maintain the facility antibiogram summarizing organism susceptibility patterns.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["antimicrobial-stewardship-pharmacist"],
    },

    {
      id: "antimicrobial-utilization-dashboard",
      type: "page",
      label: "Antimicrobial Utilization Dashboard",
      description: "Monitor enterprise antimicrobial utilization rates and stewardship program impact.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["antimicrobial-stewardship-pharmacist"],
    },

    {
      id: "ipc-rounding-checklist",
      type: "page",
      label: "IPC Rounding Checklist",
      description: "Conduct a structured infection prevention and control rounding visit on a unit.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-preventionist"],
    },

    {
      id: "ipc-audit-finding-management",
      type: "page",
      label: "IPC Audit Finding Management",
      description: "Manage findings identified during infection prevention and control audits.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["infection-preventionist"],
    },

    {
      id: "ipc-corrective-action-tracking",
      type: "page",
      label: "IPC Corrective Action Tracking",
      description: "Track corrective actions for infection prevention audit findings through closure.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["ipc-program-director"],
    },

    {
      id: "ipc-program-performance-dashboard",
      type: "page",
      label: "IPC Program Performance Dashboard",
      description: "Monitor enterprise infection prevention and control program performance and compliance.",
      parentId: "infection-prevention-operations",
      moduleId: "infection-prevention-operations",
      roleIds: ["ipc-program-director"],
    },

    {
      id: "clinical-equipment-operations",
      type: "module",
      label: "Clinical Equipment Operations",
      description:
        "Point-of-care equipment check-out and assignment, pre-use functional verification, between-patient equipment reprocessing and disinfection, and clinical equipment competency and training management.",
      parentId: "hospital-os",
      moduleId: "clinical-equipment-operations",
    },

    {
      id: "equipment-checkout-request",
      type: "page",
      label: "Equipment Check-Out Request",
      description: "Request check-out of a shared clinical equipment item for point-of-care use.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["nurse"],
    },

    {
      id: "equipment-assignment-workspace",
      type: "page",
      label: "Equipment Assignment Workspace",
      description: "Assign a checked-out equipment item to a patient and record the point-of-care handoff.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-equipment-coordinator"],
    },

    {
      id: "ward-equipment-availability-board",
      type: "page",
      label: "Ward Equipment Availability Board",
      description: "Monitor real-time availability and location of shared clinical equipment by ward.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-equipment-coordinator"],
    },

    {
      id: "equipment-return-check-in",
      type: "page",
      label: "Equipment Return Check-In",
      description: "Check in a returned equipment item and route it for reprocessing or restocking.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-equipment-coordinator"],
    },

    {
      id: "pre-use-verification-checklist",
      type: "page",
      label: "Pre-Use Verification Checklist",
      description: "Complete a functional and safety pre-use check before applying equipment to a patient.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["ward-equipment-champion"],
    },

    {
      id: "pre-use-verification-exception-management",
      type: "page",
      label: "Pre-Use Verification Exception Management",
      description: "Manage equipment that fails pre-use verification and route it for repair or replacement.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["ward-equipment-champion"],
    },

    {
      id: "pre-use-verification-compliance-dashboard",
      type: "page",
      label: "Pre-Use Verification Compliance Dashboard",
      description: "Monitor enterprise pre-use verification completion rates and failure trends.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-equipment-coordinator"],
    },

    {
      id: "equipment-quarantine-management",
      type: "page",
      label: "Equipment Quarantine Management",
      description: "Manage equipment removed from service pending repair, investigation, or disposition.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["ward-equipment-champion"],
    },

    {
      id: "reprocessing-request-intake",
      type: "page",
      label: "Reprocessing Request Intake",
      description: "Log a request to clean and disinfect a piece of clinical equipment between patient uses.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["nurse"],
    },

    {
      id: "reprocessing-execution-workspace",
      type: "page",
      label: "Reprocessing Execution Workspace",
      description: "Execute cleaning and disinfection of a clinical equipment item per manufacturer protocol.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["equipment-reprocessing-technician"],
    },

    {
      id: "reprocessing-verification-signoff",
      type: "page",
      label: "Reprocessing Verification Sign-Off",
      description: "Verify completed reprocessing and sign off before equipment returns to available inventory.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["equipment-reprocessing-technician"],
    },

    {
      id: "reprocessing-compliance-dashboard",
      type: "page",
      label: "Reprocessing Compliance Dashboard",
      description: "Monitor enterprise equipment reprocessing turnaround time and compliance rates.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-equipment-coordinator"],
    },

    {
      id: "competency-curriculum-management",
      type: "page",
      label: "Competency Curriculum Management",
      description: "Define and maintain training curricula required for clinical equipment competency.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-education-coordinator"],
    },

    {
      id: "staff-competency-assessment",
      type: "page",
      label: "Staff Competency Assessment",
      description: "Assess and record a staff member's demonstrated competency on a piece of clinical equipment.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-education-coordinator"],
    },

    {
      id: "competency-expiration-tracking",
      type: "page",
      label: "Competency Expiration Tracking",
      description: "Track upcoming and overdue competency renewals across clinical staff.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-education-coordinator"],
    },

    {
      id: "training-program-performance-dashboard",
      type: "page",
      label: "Training Program Performance Dashboard",
      description: "Monitor enterprise clinical equipment training completion and competency compliance.",
      parentId: "clinical-equipment-operations",
      moduleId: "clinical-equipment-operations",
      roleIds: ["clinical-education-coordinator"],
    },

    {
      id: "ancillary-services-analytics",
      type: "module",
      label: "Ancillary Services Analytics",
      description:
        "Unified cross-department ancillary services performance dashboards, SLA and service level benchmarking, cost and budget analytics, and executive scorecard reporting.",
      parentId: "hospital-os",
      moduleId: "ancillary-services-analytics",
    },

    {
      id: "unified-performance-dashboard",
      type: "page",
      label: "Unified Performance Dashboard",
      description: "View consolidated performance metrics across all ancillary and support service departments.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "cross-department-kpi-configuration",
      type: "page",
      label: "Cross-Department KPI Configuration",
      description: "Define and maintain the standardized KPI set used to compare performance across ancillary departments.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "performance-anomaly-detection",
      type: "page",
      label: "Performance Anomaly Detection",
      description: "Detect statistically unusual performance shifts across ancillary department metrics.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "department-performance-drilldown",
      type: "page",
      label: "Department Performance Drilldown",
      description: "Drill down into a single ancillary department's detailed performance metrics and history.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "sla-definition-management",
      type: "page",
      label: "SLA Definition Management",
      description: "Define and maintain service level agreements for each ancillary service department.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "sla-compliance-benchmarking-dashboard",
      type: "page",
      label: "SLA Compliance Benchmarking Dashboard",
      description: "Monitor SLA compliance rates across ancillary departments against defined targets.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "department-benchmarking-comparison",
      type: "page",
      label: "Department Benchmarking Comparison",
      description: "Compare ancillary department performance side by side against peer departments and prior periods.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "sla-breach-escalation-tracking",
      type: "page",
      label: "SLA Breach Escalation Tracking",
      description: "Track SLA breaches and their escalation and resolution status across ancillary departments.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "ancillary-cost-allocation-dashboard",
      type: "page",
      label: "Ancillary Cost Allocation Dashboard",
      description: "Monitor how ancillary service costs are allocated across clinical departments and cost centers.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-financial-analyst"],
    },

    {
      id: "budget-variance-analysis",
      type: "page",
      label: "Budget Variance Analysis",
      description: "Analyze actual versus budgeted spend across ancillary service departments.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-financial-analyst"],
    },

    {
      id: "cost-per-unit-benchmarking",
      type: "page",
      label: "Cost per Unit Benchmarking",
      description: "Benchmark ancillary service unit costs against internal targets and external industry data.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-financial-analyst"],
    },

    {
      id: "budget-forecast-planning",
      type: "page",
      label: "Budget Forecast Planning",
      description: "Forecast future ancillary services budget needs based on volume, cost, and capacity trends.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-financial-analyst"],
    },

    {
      id: "executive-ancillary-scorecard",
      type: "page",
      label: "Executive Ancillary Scorecard",
      description: "Present a consolidated executive scorecard summarizing ancillary services performance, cost, and risk.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "ancillary-services-strategic-initiative-tracking",
      type: "page",
      label: "Ancillary Services Strategic Initiative Tracking",
      description: "Track strategic initiatives spanning ancillary service departments through to completion.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "board-reporting-package-generation",
      type: "page",
      label: "Board Reporting Package Generation",
      description: "Assemble and generate the ancillary services reporting package for board and executive review.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    {
      id: "ancillary-services-benchmarking-vs-industry",
      type: "page",
      label: "Ancillary Services Industry Benchmarking",
      description: "Compare enterprise ancillary services performance and cost against external industry benchmarks.",
      parentId: "ancillary-services-analytics",
      moduleId: "ancillary-services-analytics",
      roleIds: ["ancillary-services-analytics-director"],
    },

    // Enterprise Administration Module
    {
      id: "enterprise-administration",
      type: "module",
      label: "Enterprise Administration",
      description: "Enterprise organization structure, department, facility, and business unit administration, calendar management, and contact directory.",
      parentId: "hospital-os",
      moduleId: "enterprise-administration",
    },

    {
      id: "org-hierarchy-explorer",
      type: "page",
      label: "Enterprise Organization Explorer",
      description: "Browse the complete organizational hierarchy from health system down to individual teams.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["organization-administrator"],
    },

    {
      id: "org-chart-builder",
      type: "page",
      label: "Interactive Organization Chart Builder",
      description: "Drag-and-drop restructuring of the organizational hierarchy with real-time validation of reporting relationships.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["organization-administrator"],
    },

    {
      id: "org-change-impact-analysis",
      type: "page",
      label: "Organizational Change Impact Analysis",
      description: "Assess downstream effects of a proposed organizational change on HR, finance, access control, and reporting.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["organization-administrator", "enterprise-administration-manager"],
    },

    {
      id: "org-governance-approval-dashboard",
      type: "page",
      label: "Organization Governance Approval Dashboard",
      description: "Track pending organizational change requests, governance approvals, and implementation status.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-administration-manager"],
    },

    {
      id: "department-administration-workspace",
      type: "page",
      label: "Department Administration Workspace",
      description: "Manage department profiles, ownership, services, operational hours, and administrative settings.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["department-administrator"],
    },

    {
      id: "department-directory",
      type: "page",
      label: "Interactive Department Directory",
      description: "Browse departments by specialty, service, facility, or organizational hierarchy.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["department-administrator"],
    },

    {
      id: "department-service-catalog",
      type: "page",
      label: "Department Service Catalog",
      description: "Present available department services, operating schedules, contact details, and associated facilities.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["department-administrator"],
    },

    {
      id: "department-lifecycle-timeline",
      type: "page",
      label: "Department Lifecycle Timeline",
      description: "View historical department versions, leadership changes, relocations, mergers, and retirements.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["department-administrator"],
    },

    {
      id: "enterprise-facility-registry",
      type: "page",
      label: "Enterprise Facility Registry",
      description: "Maintain a centralized catalog of hospitals, clinics, campuses, and operational sites with standardized master data.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["facility-administrator"],
    },

    {
      id: "interactive-facility-map",
      type: "page",
      label: "Interactive Facility Map",
      description: "Display facilities geographically with operational status, service offerings, capacity, and contact information.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["facility-administrator"],
    },

    {
      id: "facility-administration-workspace",
      type: "page",
      label: "Facility Administration Workspace",
      description: "Manage facility profiles, licensing, ownership, operating hours, and services.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["facility-administrator"],
    },

    {
      id: "facility-regulatory-compliance-dashboard",
      type: "page",
      label: "Facility Regulatory Compliance Dashboard",
      description: "Track facility licenses, accreditation status, inspections, and renewal deadlines.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["facility-administrator"],
    },

    {
      id: "business-unit-administration-workspace",
      type: "page",
      label: "Business Unit Administration Workspace",
      description: "Manage business units, executive ownership, operational scope, financial responsibility, and associated departments.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["business-unit-administrator"],
    },

    {
      id: "enterprise-business-unit-explorer",
      type: "page",
      label: "Enterprise Business Unit Explorer",
      description: "Display business units with hierarchical navigation, associated facilities, departments, and leadership teams.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["business-unit-administrator"],
    },

    {
      id: "business-unit-impact-dashboard",
      type: "page",
      label: "Business Unit Impact Dashboard",
      description: "Show downstream effects of business unit restructuring on finance, HR, clinical operations, and governance.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["business-unit-administrator", "enterprise-administration-manager"],
    },

    {
      id: "executive-business-unit-portfolio-dashboard",
      type: "page",
      label: "Executive Business Unit Portfolio Dashboard",
      description: "Summarize operational scope, financial accountability, workforce size, and strategic initiatives for each business unit.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-administration-manager"],
    },

    {
      id: "enterprise-calendar-workspace",
      type: "page",
      label: "Enterprise Calendar Workspace",
      description: "Centralized administration of business calendars, holidays, financial periods, and operational calendars.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-calendar-administrator"],
    },

    {
      id: "multi-layer-calendar-view",
      type: "page",
      label: "Multi-Layer Calendar View",
      description: "Overlay business, workforce, financial, maintenance, regulatory, and governance calendars.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-calendar-administrator"],
    },

    {
      id: "holiday-management-console",
      type: "page",
      label: "Holiday Management Console",
      description: "Support bulk holiday imports, regional holiday configuration, and automated validation.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-calendar-administrator"],
    },

    {
      id: "calendar-impact-dashboard",
      type: "page",
      label: "Calendar Impact Dashboard",
      description: "Show how calendar changes affect payroll, scheduling, SLAs, finance, and clinical operations.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["enterprise-calendar-administrator"],
    },

    {
      id: "enterprise-directory-workspace",
      type: "page",
      label: "Enterprise Directory Workspace",
      description: "Centralized management of staff, department, facility, executive, vendor, and partner contacts.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["directory-administrator"],
    },

    {
      id: "smart-directory-search",
      type: "page",
      label: "Smart Directory Search",
      description: "Search the enterprise directory by name, department, specialty, service, facility, phone, or role.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["directory-administrator"],
    },

    {
      id: "emergency-contact-dashboard",
      type: "page",
      label: "Emergency Contact Dashboard",
      description: "Highlight critical contacts, on-call personnel, incident response teams, and escalation chains.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["directory-administrator"],
    },

    {
      id: "directory-verification-dashboard",
      type: "page",
      label: "Directory Verification Dashboard",
      description: "Track contacts requiring periodic verification or approval.",
      parentId: "enterprise-administration",
      moduleId: "enterprise-administration",
      roleIds: ["directory-administrator"],
    },
  ],

  edges: [
    // Hospital OS to Modules
    {
      id: "hospital-os-patient-management",
      source: "hospital-os",
      target: "patient-management",
      type: "contains",
    },

    {
      id: "hospital-os-clinical",
      source: "hospital-os",
      target: "clinical",
      type: "contains",
    },

    {
      id: "hospital-os-diagnostics",
      source: "hospital-os",
      target: "diagnostics",
      type: "contains",
    },

    {
      id: "hospital-os-pharmacy",
      source: "hospital-os",
      target: "pharmacy",
      type: "contains",
    },

    {
      id: "hospital-os-billing",
      source: "hospital-os",
      target: "billing",
      type: "contains",
    },

    {
      id: "hospital-os-administration",
      source: "hospital-os",
      target: "administration",
      type: "contains",
    },

    // Patient Management Edges
    {
      id: "patient-management-registration",
      source: "patient-management",
      target: "patient-registration",
      type: "contains",
    },

    {
      id: "patient-management-search",
      source: "patient-management",
      target: "patient-search",
      type: "contains",
    },

    {
      id: "patient-management-profile",
      source: "patient-management",
      target: "patient-profile",
      type: "contains",
    },

    {
      id: "patient-management-appointments",
      source: "patient-management",
      target: "appointments",
      type: "contains",
    },

    {
      id: "patient-management-appointment-details",
      source: "patient-management",
      target: "appointment-details",
      type: "contains",
    },

    {
      id: "patient-management-admission",
      source: "patient-management",
      target: "admission",
      type: "contains",
    },

    {
      id: "patient-management-discharge",
      source: "patient-management",
      target: "discharge",
      type: "contains",
    },

    {
      id: "patient-management-emergency-registration",
      source: "patient-management",
      target: "emergency-registration",
      type: "contains",
    },

    // Clinical Edges
    {
      id: "clinical-dashboard",
      source: "clinical",
      target: "clinical-dashboard",
      type: "contains",
    },

    {
      id: "clinical-encounter",
      source: "clinical",
      target: "encounter",
      type: "contains",
    },

    {
      id: "clinical-notes",
      source: "clinical",
      target: "clinical-notes",
      type: "contains",
    },

    {
      id: "clinical-orders",
      source: "clinical",
      target: "orders",
      type: "contains",
    },

    {
      id: "clinical-diagnosis",
      source: "clinical",
      target: "diagnosis",
      type: "contains",
    },

    {
      id: "clinical-vital-signs",
      source: "clinical",
      target: "vital-signs",
      type: "contains",
    },

    {
      id: "clinical-care-plan",
      source: "clinical",
      target: "care-plan",
      type: "contains",
    },

    {
      id: "clinical-inpatient-ward",
      source: "clinical",
      target: "inpatient-ward",
      type: "contains",
    },

    {
      id: "clinical-discharge-summary",
      source: "clinical",
      target: "discharge-summary",
      type: "contains",
    },

    // Diagnostics Edges
    {
      id: "diagnostics-orders",
      source: "diagnostics",
      target: "diagnostic-orders",
      type: "contains",
    },

    {
      id: "diagnostics-lab-results",
      source: "diagnostics",
      target: "lab-results",
      type: "contains",
    },

    {
      id: "diagnostics-radiology-results",
      source: "diagnostics",
      target: "radiology-results",
      type: "contains",
    },

    {
      id: "diagnostics-lab-worklist",
      source: "diagnostics",
      target: "lab-worklist",
      type: "contains",
    },

    {
      id: "diagnostics-radiology-worklist",
      source: "diagnostics",
      target: "radiology-worklist",
      type: "contains",
    },

    {
      id: "diagnostics-report",
      source: "diagnostics",
      target: "diagnostic-report",
      type: "contains",
    },

    // Pharmacy Edges
    {
      id: "pharmacy-medication-orders",
      source: "pharmacy",
      target: "medication-orders",
      type: "contains",
    },

    {
      id: "pharmacy-prescription",
      source: "pharmacy",
      target: "prescription",
      type: "contains",
    },

    {
      id: "pharmacy-dispensing",
      source: "pharmacy",
      target: "dispensing",
      type: "contains",
    },

    {
      id: "pharmacy-worklist",
      source: "pharmacy",
      target: "pharmacy-worklist",
      type: "contains",
    },

    {
      id: "pharmacy-medication-administration",
      source: "pharmacy",
      target: "medication-administration",
      type: "contains",
    },

    // Billing Edges
    {
      id: "billing-dashboard",
      source: "billing",
      target: "billing-dashboard",
      type: "contains",
    },

    {
      id: "billing-invoice",
      source: "billing",
      target: "invoice",
      type: "contains",
    },

    {
      id: "billing-payment",
      source: "billing",
      target: "payment",
      type: "contains",
    },

    {
      id: "billing-insurance",
      source: "billing",
      target: "insurance",
      type: "contains",
    },

    {
      id: "billing-claims",
      source: "billing",
      target: "claims",
      type: "contains",
    },

    {
      id: "billing-claim-details",
      source: "billing",
      target: "claim-details",
      type: "contains",
    },

    // Administration Edges
    {
      id: "administration-dashboard",
      source: "administration",
      target: "administration-dashboard",
      type: "contains",
    },

    {
      id: "administration-user-management",
      source: "administration",
      target: "user-management",
      type: "contains",
    },

    {
      id: "administration-reports",
      source: "administration",
      target: "reports",
      type: "contains",
    },

    {
      id: "administration-configuration",
      source: "administration",
      target: "configuration",
      type: "contains",
    },

    {
      id: "administration-audit-log",
      source: "administration",
      target: "audit-log",
      type: "contains",
    },

    // Hospital OS to Scheduling Module
    {
      id: "hospital-os-scheduling",
      source: "hospital-os",
      target: "scheduling",
      type: "contains",
    },

    // Scheduling & Access Edges
    {
      id: "scheduling-patient-self-service-portal",
      source: "scheduling",
      target: "patient-self-service-portal",
      type: "contains",
    },
    {
      id: "scheduling-call-centre-console",
      source: "scheduling",
      target: "call-centre-console",
      type: "contains",
    },
    {
      id: "scheduling-whatsapp-booking-chat",
      source: "scheduling",
      target: "whatsapp-booking-chat",
      type: "contains",
    },
    {
      id: "scheduling-kiosk-booking",
      source: "scheduling",
      target: "kiosk-booking",
      type: "contains",
    },
    {
      id: "scheduling-doctor-slot-search",
      source: "scheduling",
      target: "doctor-slot-search",
      type: "contains",
    },
    {
      id: "scheduling-booking-review-confirm",
      source: "scheduling",
      target: "booking-review-confirm",
      type: "contains",
    },
    {
      id: "scheduling-referral-intake",
      source: "scheduling",
      target: "referral-intake",
      type: "contains",
    },
    {
      id: "scheduling-referral-validation",
      source: "scheduling",
      target: "referral-validation",
      type: "contains",
    },
    {
      id: "scheduling-corporate-eligibility",
      source: "scheduling",
      target: "corporate-eligibility",
      type: "contains",
    },
    {
      id: "scheduling-teleconsultation-setup",
      source: "scheduling",
      target: "teleconsultation-setup",
      type: "contains",
    },
    {
      id: "scheduling-home-visit-request",
      source: "scheduling",
      target: "home-visit-request",
      type: "contains",
    },
    {
      id: "scheduling-appointment-reschedule",
      source: "scheduling",
      target: "appointment-reschedule",
      type: "contains",
    },
    {
      id: "scheduling-appointment-cancellation",
      source: "scheduling",
      target: "appointment-cancellation",
      type: "contains",
    },
    {
      id: "scheduling-doctor-change",
      source: "scheduling",
      target: "doctor-change",
      type: "contains",
    },
    {
      id: "scheduling-department-change",
      source: "scheduling",
      target: "department-change",
      type: "contains",
    },
    {
      id: "scheduling-follow-up-scheduling",
      source: "scheduling",
      target: "follow-up-scheduling",
      type: "contains",
    },
    {
      id: "scheduling-provider-schedule-management",
      source: "scheduling",
      target: "provider-schedule-management",
      type: "contains",
    },
    {
      id: "scheduling-emergency-slot-allocation",
      source: "scheduling",
      target: "emergency-slot-allocation",
      type: "contains",
    },
    {
      id: "scheduling-waitlist-management",
      source: "scheduling",
      target: "waitlist-management",
      type: "contains",
    },
    {
      id: "scheduling-priority-vip-scheduling",
      source: "scheduling",
      target: "priority-vip-scheduling",
      type: "contains",
    },
    {
      id: "scheduling-emergency-override",
      source: "scheduling",
      target: "emergency-override",
      type: "contains",
    },
    {
      id: "billing-insurance-eligibility-check",
      source: "billing",
      target: "insurance-eligibility-check",
      type: "contains",
    },
    {
      id: "patient-management-duplicate-patient-review",
      source: "patient-management",
      target: "duplicate-patient-review",
      type: "contains",
    },

    // Cross-module scheduling relationships
    {
      id: "doctor-slot-search-booking-review",
      source: "doctor-slot-search",
      target: "booking-review-confirm",
      type: "navigates",
    },
    {
      id: "booking-review-confirm-appointment-details",
      source: "booking-review-confirm",
      target: "appointment-details",
      type: "navigates",
    },
    {
      id: "referral-intake-referral-validation",
      source: "referral-intake",
      target: "referral-validation",
      type: "navigates",
    },
    {
      id: "referral-validation-doctor-slot-search",
      source: "referral-validation",
      target: "doctor-slot-search",
      type: "navigates",
    },
    {
      id: "appointment-cancellation-waitlist-management",
      source: "appointment-cancellation",
      target: "waitlist-management",
      type: "navigates",
    },
    {
      id: "emergency-slot-allocation-emergency-override",
      source: "emergency-slot-allocation",
      target: "emergency-override",
      type: "navigates",
    },
    {
      id: "insurance-eligibility-check-doctor-slot-search",
      source: "insurance-eligibility-check",
      target: "doctor-slot-search",
      type: "navigates",
    },
    {
      id: "patient-search-duplicate-patient-review",
      source: "patient-search",
      target: "duplicate-patient-review",
      type: "related",
    },

    // Hospital OS to Outpatient Care Module
    {
      id: "hospital-os-outpatient-care",
      source: "hospital-os",
      target: "outpatient-care",
      type: "contains",
    },

    // Outpatient Care Edges
    {
      id: "outpatient-care-opd-check-in",
      source: "outpatient-care",
      target: "opd-check-in",
      type: "contains",
    },
    {
      id: "outpatient-care-opd-self-check-in",
      source: "outpatient-care",
      target: "opd-self-check-in",
      type: "contains",
    },
    {
      id: "outpatient-care-queue-token-board",
      source: "outpatient-care",
      target: "queue-token-board",
      type: "contains",
    },
    {
      id: "outpatient-care-queue-assignment",
      source: "outpatient-care",
      target: "queue-assignment",
      type: "contains",
    },
    {
      id: "outpatient-care-waiting-list-monitor",
      source: "outpatient-care",
      target: "waiting-list-monitor",
      type: "contains",
    },
    {
      id: "outpatient-care-nurse-assessment",
      source: "outpatient-care",
      target: "nurse-assessment",
      type: "contains",
    },
    {
      id: "outpatient-care-chief-complaint-capture",
      source: "outpatient-care",
      target: "chief-complaint-capture",
      type: "contains",
    },
    {
      id: "outpatient-care-allergy-verification",
      source: "outpatient-care",
      target: "allergy-verification",
      type: "contains",
    },
    {
      id: "outpatient-care-medication-reconciliation",
      source: "outpatient-care",
      target: "medication-reconciliation",
      type: "contains",
    },
    {
      id: "outpatient-care-clinical-documentation-soap",
      source: "outpatient-care",
      target: "clinical-documentation-soap",
      type: "contains",
    },
    {
      id: "outpatient-care-clinical-decision-support",
      source: "outpatient-care",
      target: "clinical-decision-support",
      type: "contains",
    },
    {
      id: "outpatient-care-procedure-ordering",
      source: "outpatient-care",
      target: "procedure-ordering",
      type: "contains",
    },
    {
      id: "outpatient-care-patient-education",
      source: "outpatient-care",
      target: "patient-education",
      type: "contains",
    },
    {
      id: "outpatient-care-internal-referral",
      source: "outpatient-care",
      target: "internal-referral",
      type: "contains",
    },
    {
      id: "outpatient-care-external-referral",
      source: "outpatient-care",
      target: "external-referral",
      type: "contains",
    },
    {
      id: "outpatient-care-opd-visit-completion",
      source: "outpatient-care",
      target: "opd-visit-completion",
      type: "contains",
    },
    {
      id: "outpatient-care-opd-visit-closure",
      source: "outpatient-care",
      target: "opd-visit-closure",
      type: "contains",
    },

    // Cross-module OPD relationships
    {
      id: "opd-check-in-queue-token-board",
      source: "opd-check-in",
      target: "queue-token-board",
      type: "navigates",
    },
    {
      id: "nurse-assessment-vital-signs",
      source: "nurse-assessment",
      target: "vital-signs",
      type: "navigates",
    },
    {
      id: "nurse-assessment-encounter",
      source: "nurse-assessment",
      target: "encounter",
      type: "navigates",
    },
    {
      id: "clinical-documentation-soap-diagnosis",
      source: "clinical-documentation-soap",
      target: "diagnosis",
      type: "navigates",
    },
    {
      id: "internal-referral-follow-up-scheduling",
      source: "internal-referral",
      target: "follow-up-scheduling",
      type: "navigates",
    },
    {
      id: "opd-visit-completion-opd-visit-closure",
      source: "opd-visit-completion",
      target: "opd-visit-closure",
      type: "navigates",
    },

    // Hospital OS to Emergency & Trauma Module
    {
      id: "hospital-os-emergency-trauma",
      source: "hospital-os",
      target: "emergency-trauma",
      type: "contains",
    },

    // Emergency & Trauma Edges
    {
      id: "emergency-trauma-emergency-arrival",
      source: "emergency-trauma",
      target: "emergency-arrival",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-triage",
      source: "emergency-trauma",
      target: "emergency-triage",
      type: "contains",
    },
    {
      id: "emergency-trauma-trauma-activation",
      source: "emergency-trauma",
      target: "trauma-activation",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-check-in",
      source: "emergency-trauma",
      target: "emergency-check-in",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-nursing-assessment",
      source: "emergency-trauma",
      target: "emergency-nursing-assessment",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-physician-assessment",
      source: "emergency-trauma",
      target: "emergency-physician-assessment",
      type: "contains",
    },
    {
      id: "emergency-trauma-primary-survey",
      source: "emergency-trauma",
      target: "primary-survey",
      type: "contains",
    },
    {
      id: "emergency-trauma-secondary-survey",
      source: "emergency-trauma",
      target: "secondary-survey",
      type: "contains",
    },
    {
      id: "emergency-trauma-blood-bank-request",
      source: "emergency-trauma",
      target: "blood-bank-request",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-procedure",
      source: "emergency-trauma",
      target: "emergency-procedure",
      type: "contains",
    },
    {
      id: "emergency-trauma-specialist-consultation",
      source: "emergency-trauma",
      target: "specialist-consultation",
      type: "contains",
    },
    {
      id: "emergency-trauma-continuous-monitoring",
      source: "emergency-trauma",
      target: "continuous-monitoring",
      type: "contains",
    },
    {
      id: "emergency-trauma-observation-unit",
      source: "emergency-trauma",
      target: "observation-unit",
      type: "contains",
    },
    {
      id: "emergency-trauma-bed-request-admission",
      source: "emergency-trauma",
      target: "bed-request-admission",
      type: "contains",
    },
    {
      id: "emergency-trauma-care-transfer",
      source: "emergency-trauma",
      target: "care-transfer",
      type: "contains",
    },
    {
      id: "emergency-trauma-interfacility-transfer",
      source: "emergency-trauma",
      target: "interfacility-transfer",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-discharge-planning",
      source: "emergency-trauma",
      target: "emergency-discharge-planning",
      type: "contains",
    },
    {
      id: "emergency-trauma-death-documentation",
      source: "emergency-trauma",
      target: "death-documentation",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-encounter-completion",
      source: "emergency-trauma",
      target: "emergency-encounter-completion",
      type: "contains",
    },
    {
      id: "emergency-trauma-emergency-visit-closure",
      source: "emergency-trauma",
      target: "emergency-visit-closure",
      type: "contains",
    },

    // Cross-module Emergency & Trauma relationships
    {
      id: "emergency-arrival-emergency-registration",
      source: "emergency-arrival",
      target: "emergency-registration",
      type: "navigates",
    },
    {
      id: "emergency-arrival-emergency-triage",
      source: "emergency-arrival",
      target: "emergency-triage",
      type: "navigates",
    },
    {
      id: "emergency-triage-emergency-check-in",
      source: "emergency-triage",
      target: "emergency-check-in",
      type: "navigates",
    },
    {
      id: "emergency-check-in-emergency-nursing-assessment",
      source: "emergency-check-in",
      target: "emergency-nursing-assessment",
      type: "navigates",
    },
    {
      id: "emergency-nursing-assessment-vital-signs",
      source: "emergency-nursing-assessment",
      target: "vital-signs",
      type: "navigates",
    },
    {
      id: "emergency-physician-assessment-clinical-decision-support",
      source: "emergency-physician-assessment",
      target: "clinical-decision-support",
      type: "navigates",
    },
    {
      id: "emergency-physician-assessment-diagnostic-orders",
      source: "emergency-physician-assessment",
      target: "diagnostic-orders",
      type: "navigates",
    },
    {
      id: "primary-survey-secondary-survey",
      source: "primary-survey",
      target: "secondary-survey",
      type: "navigates",
    },
    {
      id: "bed-request-admission-care-transfer",
      source: "bed-request-admission",
      target: "care-transfer",
      type: "navigates",
    },
    {
      id: "emergency-encounter-completion-emergency-visit-closure",
      source: "emergency-encounter-completion",
      target: "emergency-visit-closure",
      type: "navigates",
    },

    // Hospital OS to Inpatient Care & Ward Management Module
    {
      id: "hospital-os-inpatient-care",
      source: "hospital-os",
      target: "inpatient-care",
      type: "contains",
    },

    // Inpatient Care & Ward Management Module contains
    {
      id: "inpatient-care-ward-reception",
      source: "inpatient-care",
      target: "ward-reception",
      type: "contains",
    },
    {
      id: "inpatient-care-ward-check-in",
      source: "inpatient-care",
      target: "ward-check-in",
      type: "contains",
    },
    {
      id: "inpatient-care-admission-nursing-assessment",
      source: "inpatient-care",
      target: "admission-nursing-assessment",
      type: "contains",
    },
    {
      id: "inpatient-care-admission-physician-assessment",
      source: "inpatient-care",
      target: "admission-physician-assessment",
      type: "contains",
    },
    {
      id: "inpatient-care-ward-round",
      source: "inpatient-care",
      target: "ward-round",
      type: "contains",
    },
    {
      id: "inpatient-care-nursing-care-management",
      source: "inpatient-care",
      target: "nursing-care-management",
      type: "contains",
    },
    {
      id: "inpatient-care-inpatient-procedure",
      source: "inpatient-care",
      target: "inpatient-procedure",
      type: "contains",
    },
    {
      id: "inpatient-care-allied-health-referral",
      source: "inpatient-care",
      target: "allied-health-referral",
      type: "contains",
    },
    {
      id: "inpatient-care-rehabilitation-plan",
      source: "inpatient-care",
      target: "rehabilitation-plan",
      type: "contains",
    },
    {
      id: "inpatient-care-nutrition-assessment",
      source: "inpatient-care",
      target: "nutrition-assessment",
      type: "contains",
    },
    {
      id: "inpatient-care-diet-order",
      source: "inpatient-care",
      target: "diet-order",
      type: "contains",
    },
    {
      id: "inpatient-care-infection-isolation-management",
      source: "inpatient-care",
      target: "infection-isolation-management",
      type: "contains",
    },
    {
      id: "inpatient-care-patient-safety-management",
      source: "inpatient-care",
      target: "patient-safety-management",
      type: "contains",
    },
    {
      id: "inpatient-care-rapid-response-activation",
      source: "inpatient-care",
      target: "rapid-response-activation",
      type: "contains",
    },
    {
      id: "inpatient-care-icu-transfer-decision",
      source: "inpatient-care",
      target: "icu-transfer-decision",
      type: "contains",
    },
    {
      id: "inpatient-care-internal-ward-transfer",
      source: "inpatient-care",
      target: "internal-ward-transfer",
      type: "contains",
    },
    {
      id: "inpatient-care-temporary-leave-pass",
      source: "inpatient-care",
      target: "temporary-leave-pass",
      type: "contains",
    },
    {
      id: "inpatient-care-discharge-planning",
      source: "inpatient-care",
      target: "discharge-planning",
      type: "contains",
    },
    {
      id: "inpatient-care-inpatient-encounter-completion",
      source: "inpatient-care",
      target: "inpatient-encounter-completion",
      type: "contains",
    },
    {
      id: "inpatient-care-inpatient-visit-closure",
      source: "inpatient-care",
      target: "inpatient-visit-closure",
      type: "contains",
    },

    // Inpatient Care & Ward Management cross-references
    {
      id: "ward-reception-admission",
      source: "ward-reception",
      target: "admission",
      type: "navigates",
    },
    {
      id: "ward-check-in-inpatient-ward",
      source: "ward-check-in",
      target: "inpatient-ward",
      type: "navigates",
    },
    {
      id: "admission-nursing-assessment-vital-signs",
      source: "admission-nursing-assessment",
      target: "vital-signs",
      type: "navigates",
    },
    {
      id: "admission-nursing-assessment-patient-safety-management",
      source: "admission-nursing-assessment",
      target: "patient-safety-management",
      type: "navigates",
    },
    {
      id: "admission-physician-assessment-care-plan",
      source: "admission-physician-assessment",
      target: "care-plan",
      type: "navigates",
    },
    {
      id: "admission-physician-assessment-diagnostic-orders",
      source: "admission-physician-assessment",
      target: "diagnostic-orders",
      type: "navigates",
    },
    {
      id: "ward-round-care-plan",
      source: "ward-round",
      target: "care-plan",
      type: "navigates",
    },
    {
      id: "ward-round-medication-orders",
      source: "ward-round",
      target: "medication-orders",
      type: "navigates",
    },
    {
      id: "nursing-care-management-medication-administration",
      source: "nursing-care-management",
      target: "medication-administration",
      type: "navigates",
    },
    {
      id: "inpatient-procedure-specialist-consultation",
      source: "inpatient-procedure",
      target: "specialist-consultation",
      type: "navigates",
    },
    {
      id: "allied-health-referral-rehabilitation-plan",
      source: "allied-health-referral",
      target: "rehabilitation-plan",
      type: "navigates",
    },
    {
      id: "rehabilitation-plan-discharge-planning",
      source: "rehabilitation-plan",
      target: "discharge-planning",
      type: "navigates",
    },
    {
      id: "nutrition-assessment-diet-order",
      source: "nutrition-assessment",
      target: "diet-order",
      type: "navigates",
    },
    {
      id: "infection-isolation-management-internal-ward-transfer",
      source: "infection-isolation-management",
      target: "internal-ward-transfer",
      type: "navigates",
    },
    {
      id: "rapid-response-activation-icu-transfer-decision",
      source: "rapid-response-activation",
      target: "icu-transfer-decision",
      type: "navigates",
    },
    {
      id: "icu-transfer-decision-internal-ward-transfer",
      source: "icu-transfer-decision",
      target: "internal-ward-transfer",
      type: "navigates",
    },
    {
      id: "internal-ward-transfer-inpatient-ward",
      source: "internal-ward-transfer",
      target: "inpatient-ward",
      type: "navigates",
    },
    {
      id: "discharge-planning-discharge",
      source: "discharge-planning",
      target: "discharge",
      type: "navigates",
    },
    {
      id: "discharge-inpatient-encounter-completion",
      source: "discharge",
      target: "inpatient-encounter-completion",
      type: "navigates",
    },
    {
      id: "inpatient-encounter-completion-inpatient-visit-closure",
      source: "inpatient-encounter-completion",
      target: "inpatient-visit-closure",
      type: "navigates",
    },

    // Hospital OS to Surgical & Critical Care Module
    {
      id: "hospital-os-surgical-critical-care",
      source: "hospital-os",
      target: "surgical-critical-care",
      type: "contains",
    },

    // Surgical & Critical Care Module contains
    {
      id: "surgical-critical-care-surgical-referral",
      source: "surgical-critical-care",
      target: "surgical-referral",
      type: "contains",
    },
    {
      id: "surgical-critical-care-surgical-procedure-planning",
      source: "surgical-critical-care",
      target: "surgical-procedure-planning",
      type: "contains",
    },
    {
      id: "surgical-critical-care-ot-scheduling",
      source: "surgical-critical-care",
      target: "ot-scheduling",
      type: "contains",
    },
    {
      id: "surgical-critical-care-preoperative-assessment",
      source: "surgical-critical-care",
      target: "preoperative-assessment",
      type: "contains",
    },
    {
      id: "surgical-critical-care-preoperative-preparation",
      source: "surgical-critical-care",
      target: "preoperative-preparation",
      type: "contains",
    },
    {
      id: "surgical-critical-care-surgical-consent",
      source: "surgical-critical-care",
      target: "surgical-consent",
      type: "contains",
    },
    {
      id: "surgical-critical-care-ot-patient-transfer",
      source: "surgical-critical-care",
      target: "ot-patient-transfer",
      type: "contains",
    },
    {
      id: "surgical-critical-care-or-preparation",
      source: "surgical-critical-care",
      target: "or-preparation",
      type: "contains",
    },
    {
      id: "surgical-critical-care-surgical-safety-checklist",
      source: "surgical-critical-care",
      target: "surgical-safety-checklist",
      type: "contains",
    },
    {
      id: "surgical-critical-care-anesthesia-management",
      source: "surgical-critical-care",
      target: "anesthesia-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-intraoperative-management",
      source: "surgical-critical-care",
      target: "intraoperative-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-implant-device-management",
      source: "surgical-critical-care",
      target: "implant-device-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-specimen-management",
      source: "surgical-critical-care",
      target: "specimen-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-pacu-management",
      source: "surgical-critical-care",
      target: "pacu-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-icu-bed-allocation",
      source: "surgical-critical-care",
      target: "icu-bed-allocation",
      type: "contains",
    },
    {
      id: "surgical-critical-care-icu-reception-handover",
      source: "surgical-critical-care",
      target: "icu-reception-handover",
      type: "contains",
    },
    {
      id: "surgical-critical-care-critical-care-assessment",
      source: "surgical-critical-care",
      target: "critical-care-assessment",
      type: "contains",
    },
    {
      id: "surgical-critical-care-ventilator-management",
      source: "surgical-critical-care",
      target: "ventilator-management",
      type: "contains",
    },
    {
      id: "surgical-critical-care-hemodynamic-support",
      source: "surgical-critical-care",
      target: "hemodynamic-support",
      type: "contains",
    },
    {
      id: "surgical-critical-care-icu-multidisciplinary-rounds",
      source: "surgical-critical-care",
      target: "icu-multidisciplinary-rounds",
      type: "contains",
    },
    {
      id: "surgical-critical-care-icu-procedure",
      source: "surgical-critical-care",
      target: "icu-procedure",
      type: "contains",
    },
    {
      id: "surgical-critical-care-icu-nutrition-support",
      source: "surgical-critical-care",
      target: "icu-nutrition-support",
      type: "contains",
    },
    {
      id: "surgical-critical-care-goals-of-care",
      source: "surgical-critical-care",
      target: "goals-of-care",
      type: "contains",
    },

    // Surgical & Critical Care cross-references
    {
      id: "surgical-referral-surgical-procedure-planning",
      source: "surgical-referral",
      target: "surgical-procedure-planning",
      type: "navigates",
    },
    {
      id: "surgical-procedure-planning-ot-scheduling",
      source: "surgical-procedure-planning",
      target: "ot-scheduling",
      type: "navigates",
    },
    {
      id: "ot-scheduling-preoperative-assessment",
      source: "ot-scheduling",
      target: "preoperative-assessment",
      type: "navigates",
    },
    {
      id: "preoperative-assessment-preoperative-preparation",
      source: "preoperative-assessment",
      target: "preoperative-preparation",
      type: "navigates",
    },
    {
      id: "preoperative-preparation-surgical-consent",
      source: "preoperative-preparation",
      target: "surgical-consent",
      type: "navigates",
    },
    {
      id: "ot-patient-transfer-or-preparation",
      source: "ot-patient-transfer",
      target: "or-preparation",
      type: "navigates",
    },
    {
      id: "or-preparation-surgical-safety-checklist",
      source: "or-preparation",
      target: "surgical-safety-checklist",
      type: "navigates",
    },
    {
      id: "anesthesia-management-pacu-management",
      source: "anesthesia-management",
      target: "pacu-management",
      type: "navigates",
    },
    {
      id: "intraoperative-management-implant-device-management",
      source: "intraoperative-management",
      target: "implant-device-management",
      type: "navigates",
    },
    {
      id: "intraoperative-management-specimen-management",
      source: "intraoperative-management",
      target: "specimen-management",
      type: "navigates",
    },
    {
      id: "pacu-management-internal-ward-transfer",
      source: "pacu-management",
      target: "internal-ward-transfer",
      type: "navigates",
    },
    {
      id: "icu-bed-allocation-icu-reception-handover",
      source: "icu-bed-allocation",
      target: "icu-reception-handover",
      type: "navigates",
    },
    {
      id: "icu-reception-handover-critical-care-assessment",
      source: "icu-reception-handover",
      target: "critical-care-assessment",
      type: "navigates",
    },
    {
      id: "critical-care-assessment-ventilator-management",
      source: "critical-care-assessment",
      target: "ventilator-management",
      type: "navigates",
    },
    {
      id: "critical-care-assessment-continuous-monitoring",
      source: "critical-care-assessment",
      target: "continuous-monitoring",
      type: "navigates",
    },
    {
      id: "icu-multidisciplinary-rounds-icu-nutrition-support",
      source: "icu-multidisciplinary-rounds",
      target: "icu-nutrition-support",
      type: "navigates",
    },
    {
      id: "icu-multidisciplinary-rounds-rehabilitation-plan",
      source: "icu-multidisciplinary-rounds",
      target: "rehabilitation-plan",
      type: "navigates",
    },
    {
      id: "goals-of-care-death-documentation",
      source: "goals-of-care",
      target: "death-documentation",
      type: "navigates",
    },
    {
      id: "icu-bed-allocation-icu-transfer-decision",
      source: "icu-transfer-decision",
      target: "icu-bed-allocation",
      type: "navigates",
    },
    {
      id: "hemodynamic-support-icu-transfer-decision",
      source: "hemodynamic-support",
      target: "icu-transfer-decision",
      type: "navigates",
    },
    {
      id: "critical-care-assessment-infection-isolation-management",
      source: "critical-care-assessment",
      target: "infection-isolation-management",
      type: "navigates",
    },
    {
      id: "goals-of-care-discharge-planning",
      source: "goals-of-care",
      target: "discharge-planning",
      type: "navigates",
    },
    {
      id: "icu-multidisciplinary-rounds-internal-ward-transfer",
      source: "icu-multidisciplinary-rounds",
      target: "internal-ward-transfer",
      type: "navigates",
    },

    // Hospital OS to Clinical Diagnostics & Therapeutics Module
    {
      id: "hospital-os-clinical-diagnostics-therapeutics",
      source: "hospital-os",
      target: "clinical-diagnostics-therapeutics",
      type: "contains",
    },

    // Clinical Diagnostics & Therapeutics Module contains
    {
      id: "clinical-diagnostics-therapeutics-pathology-investigation",
      source: "clinical-diagnostics-therapeutics",
      target: "pathology-investigation",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-microbiology-investigation",
      source: "clinical-diagnostics-therapeutics",
      target: "microbiology-investigation",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-molecular-diagnostics",
      source: "clinical-diagnostics-therapeutics",
      target: "molecular-diagnostics",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-diagnostic-result-review",
      source: "clinical-diagnostics-therapeutics",
      target: "diagnostic-result-review",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-critical-result-management",
      source: "clinical-diagnostics-therapeutics",
      target: "critical-result-management",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-medication-verification",
      source: "clinical-diagnostics-therapeutics",
      target: "medication-verification",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-infusion-therapy",
      source: "clinical-diagnostics-therapeutics",
      target: "infusion-therapy",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-chemotherapy-management",
      source: "clinical-diagnostics-therapeutics",
      target: "chemotherapy-management",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-therapeutic-procedure",
      source: "clinical-diagnostics-therapeutics",
      target: "therapeutic-procedure",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-chronic-disease-management",
      source: "clinical-diagnostics-therapeutics",
      target: "chronic-disease-management",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-personalized-treatment-plan",
      source: "clinical-diagnostics-therapeutics",
      target: "personalized-treatment-plan",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-treatment-response-monitoring",
      source: "clinical-diagnostics-therapeutics",
      target: "treatment-response-monitoring",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-adverse-event-management",
      source: "clinical-diagnostics-therapeutics",
      target: "adverse-event-management",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-therapeutic-drug-monitoring",
      source: "clinical-diagnostics-therapeutics",
      target: "therapeutic-drug-monitoring",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-disease-progress-monitoring",
      source: "clinical-diagnostics-therapeutics",
      target: "disease-progress-monitoring",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-outcome-measurement",
      source: "clinical-diagnostics-therapeutics",
      target: "outcome-measurement",
      type: "contains",
    },
    {
      id: "clinical-diagnostics-therapeutics-follow-up-care-management",
      source: "clinical-diagnostics-therapeutics",
      target: "follow-up-care-management",
      type: "contains",
    },

    // Clinical Diagnostics & Therapeutics cross-references
    {
      id: "diagnostic-orders-pathology-investigation",
      source: "diagnostic-orders",
      target: "pathology-investigation",
      type: "navigates",
    },
    {
      id: "diagnostic-orders-microbiology-investigation",
      source: "diagnostic-orders",
      target: "microbiology-investigation",
      type: "navigates",
    },
    {
      id: "diagnostic-orders-molecular-diagnostics",
      source: "diagnostic-orders",
      target: "molecular-diagnostics",
      type: "navigates",
    },
    {
      id: "lab-results-diagnostic-result-review",
      source: "lab-results",
      target: "diagnostic-result-review",
      type: "navigates",
    },
    {
      id: "radiology-results-diagnostic-result-review",
      source: "radiology-results",
      target: "diagnostic-result-review",
      type: "navigates",
    },
    {
      id: "diagnostic-result-review-critical-result-management",
      source: "diagnostic-result-review",
      target: "critical-result-management",
      type: "navigates",
    },
    {
      id: "diagnostic-result-review-clinical-decision-support",
      source: "diagnostic-result-review",
      target: "clinical-decision-support",
      type: "navigates",
    },
    {
      id: "medication-orders-medication-verification",
      source: "medication-orders",
      target: "medication-verification",
      type: "navigates",
    },
    {
      id: "medication-verification-medication-administration",
      source: "medication-verification",
      target: "medication-administration",
      type: "navigates",
    },
    {
      id: "chemotherapy-management-infusion-therapy",
      source: "chemotherapy-management",
      target: "infusion-therapy",
      type: "navigates",
    },
    {
      id: "chemotherapy-management-adverse-event-management",
      source: "chemotherapy-management",
      target: "adverse-event-management",
      type: "navigates",
    },
    {
      id: "personalized-treatment-plan-molecular-diagnostics",
      source: "personalized-treatment-plan",
      target: "molecular-diagnostics",
      type: "navigates",
    },
    {
      id: "chronic-disease-management-follow-up-care-management",
      source: "chronic-disease-management",
      target: "follow-up-care-management",
      type: "navigates",
    },
    {
      id: "treatment-response-monitoring-disease-progress-monitoring",
      source: "treatment-response-monitoring",
      target: "disease-progress-monitoring",
      type: "navigates",
    },
    {
      id: "treatment-response-monitoring-outcome-measurement",
      source: "treatment-response-monitoring",
      target: "outcome-measurement",
      type: "navigates",
    },
    {
      id: "adverse-event-management-therapeutic-drug-monitoring",
      source: "adverse-event-management",
      target: "therapeutic-drug-monitoring",
      type: "navigates",
    },
    {
      id: "follow-up-care-management-rehabilitation-plan",
      source: "follow-up-care-management",
      target: "rehabilitation-plan",
      type: "navigates",
    },
    {
      id: "therapeutic-procedure-blood-bank-request",
      source: "therapeutic-procedure",
      target: "blood-bank-request",
      type: "navigates",
    },

    // Hospital OS to Pharmacy & Medical Dispensing
    {
      id: "hospital-os-pharmacy-medical-dispensing",
      source: "hospital-os",
      target: "pharmacy-medical-dispensing",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-prescription-intake",
      source: "pharmacy-medical-dispensing",
      target: "prescription-intake",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-clinical-pharmacy-review",
      source: "pharmacy-medical-dispensing",
      target: "clinical-pharmacy-review",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-inpatient-pharmacy-management",
      source: "pharmacy-medical-dispensing",
      target: "inpatient-pharmacy-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-emergency-pharmacy-management",
      source: "pharmacy-medical-dispensing",
      target: "emergency-pharmacy-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-specialty-pharmacy-management",
      source: "pharmacy-medical-dispensing",
      target: "specialty-pharmacy-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-compounding",
      source: "pharmacy-medical-dispensing",
      target: "medication-compounding",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-controlled-substance-management",
      source: "pharmacy-medical-dispensing",
      target: "controlled-substance-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-inventory-management",
      source: "pharmacy-medical-dispensing",
      target: "medication-inventory-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-procurement-management",
      source: "pharmacy-medical-dispensing",
      target: "medication-procurement-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-barcode-verification",
      source: "pharmacy-medical-dispensing",
      target: "medication-barcode-verification",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-labeling-packaging",
      source: "pharmacy-medical-dispensing",
      target: "medication-labeling-packaging",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-counseling",
      source: "pharmacy-medical-dispensing",
      target: "medication-counseling",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-refill-management",
      source: "pharmacy-medical-dispensing",
      target: "medication-refill-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-return-disposal",
      source: "pharmacy-medical-dispensing",
      target: "medication-return-disposal",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-medication-recall-management",
      source: "pharmacy-medical-dispensing",
      target: "medication-recall-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-pharmacy-billing-insurance",
      source: "pharmacy-medical-dispensing",
      target: "pharmacy-billing-insurance",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-pharmacy-quality-management",
      source: "pharmacy-medical-dispensing",
      target: "pharmacy-quality-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-pharmacy-analytics-reporting",
      source: "pharmacy-medical-dispensing",
      target: "pharmacy-analytics-reporting",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-home-medication-management",
      source: "pharmacy-medical-dispensing",
      target: "home-medication-management",
      type: "contains",
    },
    {
      id: "pharmacy-medical-dispensing-automated-dispensing-system-management",
      source: "pharmacy-medical-dispensing",
      target: "automated-dispensing-system-management",
      type: "contains",
    },

    // Pharmacy & Medical Dispensing cross-references
    {
      id: "prescription-intake-medication-verification",
      source: "prescription-intake",
      target: "medication-verification",
      type: "navigates",
    },
    {
      id: "prescription-intake-dispensing",
      source: "prescription-intake",
      target: "dispensing",
      type: "navigates",
    },
    {
      id: "clinical-pharmacy-review-medication-reconciliation",
      source: "clinical-pharmacy-review",
      target: "medication-reconciliation",
      type: "navigates",
    },
    {
      id: "inpatient-pharmacy-management-medication-administration",
      source: "inpatient-pharmacy-management",
      target: "medication-administration",
      type: "navigates",
    },
    {
      id: "emergency-pharmacy-management-medication-administration",
      source: "emergency-pharmacy-management",
      target: "medication-administration",
      type: "navigates",
    },
    {
      id: "medication-refill-management-dispensing",
      source: "medication-refill-management",
      target: "dispensing",
      type: "navigates",
    },
    {
      id: "medication-recall-management-adverse-event-management",
      source: "medication-recall-management",
      target: "adverse-event-management",
      type: "navigates",
    },
    {
      id: "pharmacy-quality-management-adverse-event-management",
      source: "pharmacy-quality-management",
      target: "adverse-event-management",
      type: "navigates",
    },
    {
      id: "automated-dispensing-system-management-medication-barcode-verification",
      source: "automated-dispensing-system-management",
      target: "medication-barcode-verification",
      type: "navigates",
    },
    {
      id: "home-medication-management-medication-counseling",
      source: "home-medication-management",
      target: "medication-counseling",
      type: "navigates",
    },

    // Hospital OS to Financial Operations & RCM
    {
      id: "hospital-os-revenue-cycle-management",
      source: "hospital-os",
      target: "revenue-cycle-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-patient-financial-registration",
      source: "revenue-cycle-management",
      target: "patient-financial-registration",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-patient-financial-counseling",
      source: "revenue-cycle-management",
      target: "patient-financial-counseling",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-healthcare-price-estimation",
      source: "revenue-cycle-management",
      target: "healthcare-price-estimation",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-prior-authorization-management",
      source: "revenue-cycle-management",
      target: "prior-authorization-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-referral-authorization-management",
      source: "revenue-cycle-management",
      target: "referral-authorization-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-medical-necessity-review",
      source: "revenue-cycle-management",
      target: "medical-necessity-review",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-charge-capture-management",
      source: "revenue-cycle-management",
      target: "charge-capture-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-clinical-documentation-improvement",
      source: "revenue-cycle-management",
      target: "clinical-documentation-improvement",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-medical-coding-management",
      source: "revenue-cycle-management",
      target: "medical-coding-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-coding-audit-management",
      source: "revenue-cycle-management",
      target: "coding-audit-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-revenue-integrity-management",
      source: "revenue-cycle-management",
      target: "revenue-integrity-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-claim-submission-management",
      source: "revenue-cycle-management",
      target: "claim-submission-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-claim-validation-scrubbing",
      source: "revenue-cycle-management",
      target: "claim-validation-scrubbing",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-claim-rejection-management",
      source: "revenue-cycle-management",
      target: "claim-rejection-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-payment-posting-management",
      source: "revenue-cycle-management",
      target: "payment-posting-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-era-management",
      source: "revenue-cycle-management",
      target: "era-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-accounts-receivable-management",
      source: "revenue-cycle-management",
      target: "accounts-receivable-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-patient-billing-statement",
      source: "revenue-cycle-management",
      target: "patient-billing-statement",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-payment-plan-management",
      source: "revenue-cycle-management",
      target: "payment-plan-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-denial-management",
      source: "revenue-cycle-management",
      target: "denial-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-claim-appeal-management",
      source: "revenue-cycle-management",
      target: "claim-appeal-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-underpayment-management",
      source: "revenue-cycle-management",
      target: "underpayment-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-bad-debt-management",
      source: "revenue-cycle-management",
      target: "bad-debt-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-payer-contract-management",
      source: "revenue-cycle-management",
      target: "payer-contract-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-fee-schedule-management",
      source: "revenue-cycle-management",
      target: "fee-schedule-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-value-based-payment-management",
      source: "revenue-cycle-management",
      target: "value-based-payment-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-general-ledger-integration",
      source: "revenue-cycle-management",
      target: "general-ledger-integration",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-financial-reconciliation-management",
      source: "revenue-cycle-management",
      target: "financial-reconciliation-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-refund-management",
      source: "revenue-cycle-management",
      target: "refund-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-credit-balance-management",
      source: "revenue-cycle-management",
      target: "credit-balance-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-revenue-cycle-analytics",
      source: "revenue-cycle-management",
      target: "revenue-cycle-analytics",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-denial-analytics-prediction",
      source: "revenue-cycle-management",
      target: "denial-analytics-prediction",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-financial-forecasting-management",
      source: "revenue-cycle-management",
      target: "financial-forecasting-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-rcm-performance-management",
      source: "revenue-cycle-management",
      target: "rcm-performance-management",
      type: "contains",
    },
    {
      id: "revenue-cycle-management-ai-revenue-optimization-management",
      source: "revenue-cycle-management",
      target: "ai-revenue-optimization-management",
      type: "contains",
    },

    // Financial Operations & RCM cross-references
    {
      id: "patient-financial-registration-insurance-eligibility-check",
      source: "patient-financial-registration",
      target: "insurance-eligibility-check",
      type: "navigates",
    },
    {
      id: "patient-financial-counseling-healthcare-price-estimation",
      source: "patient-financial-counseling",
      target: "healthcare-price-estimation",
      type: "navigates",
    },
    {
      id: "healthcare-price-estimation-payment",
      source: "healthcare-price-estimation",
      target: "payment",
      type: "navigates",
    },
    {
      id: "prior-authorization-management-medical-necessity-review",
      source: "prior-authorization-management",
      target: "medical-necessity-review",
      type: "navigates",
    },
    {
      id: "charge-capture-management-medical-coding-management",
      source: "charge-capture-management",
      target: "medical-coding-management",
      type: "navigates",
    },
    {
      id: "medical-coding-management-claims",
      source: "medical-coding-management",
      target: "claims",
      type: "navigates",
    },
    {
      id: "claim-submission-management-claim-validation-scrubbing",
      source: "claim-submission-management",
      target: "claim-validation-scrubbing",
      type: "navigates",
    },
    {
      id: "claim-validation-scrubbing-claims",
      source: "claim-validation-scrubbing",
      target: "claims",
      type: "navigates",
    },
    {
      id: "claim-details-claim-rejection-management",
      source: "claim-details",
      target: "claim-rejection-management",
      type: "navigates",
    },
    {
      id: "claim-details-denial-management",
      source: "claim-details",
      target: "denial-management",
      type: "navigates",
    },
    {
      id: "era-management-payment-posting-management",
      source: "era-management",
      target: "payment-posting-management",
      type: "navigates",
    },
    {
      id: "payment-posting-management-accounts-receivable-management",
      source: "payment-posting-management",
      target: "accounts-receivable-management",
      type: "navigates",
    },
    {
      id: "accounts-receivable-management-bad-debt-management",
      source: "accounts-receivable-management",
      target: "bad-debt-management",
      type: "navigates",
    },
    {
      id: "denial-management-claim-appeal-management",
      source: "denial-management",
      target: "claim-appeal-management",
      type: "navigates",
    },
    {
      id: "denial-management-denial-analytics-prediction",
      source: "denial-management",
      target: "denial-analytics-prediction",
      type: "navigates",
    },
    {
      id: "payment-refund-management",
      source: "payment",
      target: "refund-management",
      type: "navigates",
    },
    {
      id: "refund-management-credit-balance-management",
      source: "refund-management",
      target: "credit-balance-management",
      type: "navigates",
    },
    {
      id: "revenue-cycle-analytics-financial-forecasting-management",
      source: "revenue-cycle-analytics",
      target: "financial-forecasting-management",
      type: "navigates",
    },
    {
      id: "revenue-cycle-analytics-rcm-performance-management",
      source: "revenue-cycle-analytics",
      target: "rcm-performance-management",
      type: "navigates",
    },
    {
      id: "rcm-performance-management-ai-revenue-optimization-management",
      source: "rcm-performance-management",
      target: "ai-revenue-optimization-management",
      type: "navigates",
    },

    {
      id: "hospital-os-supply-chain-procurement",
      source: "hospital-os",
      target: "supply-chain-procurement",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-registration-onboarding",
      source: "supply-chain-procurement",
      target: "supplier-registration-onboarding",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-qualification-credential-management",
      source: "supply-chain-procurement",
      target: "supplier-qualification-credential-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-performance-management",
      source: "supply-chain-procurement",
      target: "supplier-performance-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-vendor-sourcing-management",
      source: "supply-chain-procurement",
      target: "vendor-sourcing-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-rfx-management",
      source: "supply-chain-procurement",
      target: "rfx-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-evaluation-selection",
      source: "supply-chain-procurement",
      target: "supplier-evaluation-selection",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-procurement-contract-management",
      source: "supply-chain-procurement",
      target: "procurement-contract-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-purchase-requisition-management",
      source: "supply-chain-procurement",
      target: "purchase-requisition-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-purchase-approval-workflow",
      source: "supply-chain-procurement",
      target: "purchase-approval-workflow",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-purchase-order-management",
      source: "supply-chain-procurement",
      target: "purchase-order-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-blanket-purchase-order-management",
      source: "supply-chain-procurement",
      target: "blanket-purchase-order-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-emergency-procurement-management",
      source: "supply-chain-procurement",
      target: "emergency-procurement-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-procurement-budget-control",
      source: "supply-chain-procurement",
      target: "procurement-budget-control",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-goods-receipt-management",
      source: "supply-chain-procurement",
      target: "goods-receipt-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-goods-inspection-quality-control",
      source: "supply-chain-procurement",
      target: "goods-inspection-quality-control",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-warehouse-putaway-management",
      source: "supply-chain-procurement",
      target: "warehouse-putaway-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-warehouse-inventory-management",
      source: "supply-chain-procurement",
      target: "warehouse-inventory-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-internal-stock-transfer-management",
      source: "supply-chain-procurement",
      target: "internal-stock-transfer-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-warehouse-picking-dispatch",
      source: "supply-chain-procurement",
      target: "warehouse-picking-dispatch",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-enterprise-inventory-management",
      source: "supply-chain-procurement",
      target: "enterprise-inventory-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-inventory-replenishment-management",
      source: "supply-chain-procurement",
      target: "inventory-replenishment-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-inventory-allocation-management",
      source: "supply-chain-procurement",
      target: "inventory-allocation-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-safety-stock-management",
      source: "supply-chain-procurement",
      target: "safety-stock-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-inventory-adjustment-management",
      source: "supply-chain-procurement",
      target: "inventory-adjustment-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-cycle-counting-management",
      source: "supply-chain-procurement",
      target: "cycle-counting-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-physical-inventory-management",
      source: "supply-chain-procurement",
      target: "physical-inventory-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-inventory-expiry-management",
      source: "supply-chain-procurement",
      target: "inventory-expiry-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-batch-lot-serial-management",
      source: "supply-chain-procurement",
      target: "batch-lot-serial-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-department-inventory-management",
      source: "supply-chain-procurement",
      target: "department-inventory-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-operating-theatre-supply-management",
      source: "supply-chain-procurement",
      target: "operating-theatre-supply-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-laboratory-inventory-management",
      source: "supply-chain-procurement",
      target: "laboratory-inventory-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-pharmacy-inventory-integration",
      source: "supply-chain-procurement",
      target: "pharmacy-inventory-integration",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-medical-consumables-management",
      source: "supply-chain-procurement",
      target: "medical-consumables-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-internal-distribution-management",
      source: "supply-chain-procurement",
      target: "internal-distribution-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-transportation-delivery-management",
      source: "supply-chain-procurement",
      target: "transportation-delivery-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-reverse-logistics-management",
      source: "supply-chain-procurement",
      target: "reverse-logistics-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-three-way-matching-management",
      source: "supply-chain-procurement",
      target: "three-way-matching-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-invoice-management",
      source: "supply-chain-procurement",
      target: "supplier-invoice-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-procurement-financial-reconciliation",
      source: "supply-chain-procurement",
      target: "procurement-financial-reconciliation",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supply-chain-analytics",
      source: "supply-chain-procurement",
      target: "supply-chain-analytics",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-demand-forecasting-management",
      source: "supply-chain-procurement",
      target: "demand-forecasting-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-inventory-optimization-management",
      source: "supply-chain-procurement",
      target: "inventory-optimization-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-supplier-risk-management",
      source: "supply-chain-procurement",
      target: "supplier-risk-management",
      type: "contains",
    },
    {
      id: "supply-chain-procurement-ai-supply-chain-optimization",
      source: "supply-chain-procurement",
      target: "ai-supply-chain-optimization",
      type: "contains",
    },

    {
      id: "supplier-registration-onboarding-supplier-qualification-credential-management",
      source: "supplier-registration-onboarding",
      target: "supplier-qualification-credential-management",
      type: "navigates",
    },
    {
      id: "supplier-qualification-credential-management-supplier-performance-management",
      source: "supplier-qualification-credential-management",
      target: "supplier-performance-management",
      type: "navigates",
    },
    {
      id: "vendor-sourcing-management-rfx-management",
      source: "vendor-sourcing-management",
      target: "rfx-management",
      type: "navigates",
    },
    {
      id: "rfx-management-supplier-evaluation-selection",
      source: "rfx-management",
      target: "supplier-evaluation-selection",
      type: "navigates",
    },
    {
      id: "supplier-evaluation-selection-procurement-contract-management",
      source: "supplier-evaluation-selection",
      target: "procurement-contract-management",
      type: "navigates",
    },
    {
      id: "procurement-contract-management-blanket-purchase-order-management",
      source: "procurement-contract-management",
      target: "blanket-purchase-order-management",
      type: "navigates",
    },
    {
      id: "purchase-requisition-management-purchase-approval-workflow",
      source: "purchase-requisition-management",
      target: "purchase-approval-workflow",
      type: "navigates",
    },
    {
      id: "purchase-approval-workflow-purchase-order-management",
      source: "purchase-approval-workflow",
      target: "purchase-order-management",
      type: "navigates",
    },
    {
      id: "purchase-order-management-blanket-purchase-order-management",
      source: "purchase-order-management",
      target: "blanket-purchase-order-management",
      type: "navigates",
    },
    {
      id: "purchase-order-management-emergency-procurement-management",
      source: "purchase-order-management",
      target: "emergency-procurement-management",
      type: "navigates",
    },
    {
      id: "purchase-requisition-management-procurement-budget-control",
      source: "purchase-requisition-management",
      target: "procurement-budget-control",
      type: "navigates",
    },
    {
      id: "purchase-order-management-goods-receipt-management",
      source: "purchase-order-management",
      target: "goods-receipt-management",
      type: "navigates",
    },
    {
      id: "goods-receipt-management-goods-inspection-quality-control",
      source: "goods-receipt-management",
      target: "goods-inspection-quality-control",
      type: "navigates",
    },
    {
      id: "goods-inspection-quality-control-warehouse-putaway-management",
      source: "goods-inspection-quality-control",
      target: "warehouse-putaway-management",
      type: "navigates",
    },
    {
      id: "warehouse-putaway-management-warehouse-inventory-management",
      source: "warehouse-putaway-management",
      target: "warehouse-inventory-management",
      type: "navigates",
    },
    {
      id: "warehouse-inventory-management-internal-stock-transfer-management",
      source: "warehouse-inventory-management",
      target: "internal-stock-transfer-management",
      type: "navigates",
    },
    {
      id: "warehouse-inventory-management-warehouse-picking-dispatch",
      source: "warehouse-inventory-management",
      target: "warehouse-picking-dispatch",
      type: "navigates",
    },
    {
      id: "warehouse-picking-dispatch-internal-distribution-management",
      source: "warehouse-picking-dispatch",
      target: "internal-distribution-management",
      type: "navigates",
    },
    {
      id: "internal-distribution-management-transportation-delivery-management",
      source: "internal-distribution-management",
      target: "transportation-delivery-management",
      type: "navigates",
    },
    {
      id: "warehouse-inventory-management-enterprise-inventory-management",
      source: "warehouse-inventory-management",
      target: "enterprise-inventory-management",
      type: "navigates",
    },
    {
      id: "enterprise-inventory-management-inventory-replenishment-management",
      source: "enterprise-inventory-management",
      target: "inventory-replenishment-management",
      type: "navigates",
    },
    {
      id: "inventory-replenishment-management-inventory-allocation-management",
      source: "inventory-replenishment-management",
      target: "inventory-allocation-management",
      type: "navigates",
    },
    {
      id: "enterprise-inventory-management-safety-stock-management",
      source: "enterprise-inventory-management",
      target: "safety-stock-management",
      type: "navigates",
    },
    {
      id: "enterprise-inventory-management-inventory-adjustment-management",
      source: "enterprise-inventory-management",
      target: "inventory-adjustment-management",
      type: "navigates",
    },
    {
      id: "cycle-counting-management-inventory-adjustment-management",
      source: "cycle-counting-management",
      target: "inventory-adjustment-management",
      type: "navigates",
    },
    {
      id: "physical-inventory-management-inventory-adjustment-management",
      source: "physical-inventory-management",
      target: "inventory-adjustment-management",
      type: "navigates",
    },
    {
      id: "enterprise-inventory-management-inventory-expiry-management",
      source: "enterprise-inventory-management",
      target: "inventory-expiry-management",
      type: "navigates",
    },
    {
      id: "enterprise-inventory-management-batch-lot-serial-management",
      source: "enterprise-inventory-management",
      target: "batch-lot-serial-management",
      type: "navigates",
    },
    {
      id: "department-inventory-management-operating-theatre-supply-management",
      source: "department-inventory-management",
      target: "operating-theatre-supply-management",
      type: "navigates",
    },
    {
      id: "department-inventory-management-laboratory-inventory-management",
      source: "department-inventory-management",
      target: "laboratory-inventory-management",
      type: "navigates",
    },
    {
      id: "department-inventory-management-pharmacy-inventory-integration",
      source: "department-inventory-management",
      target: "pharmacy-inventory-integration",
      type: "navigates",
    },
    {
      id: "department-inventory-management-medical-consumables-management",
      source: "department-inventory-management",
      target: "medical-consumables-management",
      type: "navigates",
    },
    {
      id: "goods-receipt-management-three-way-matching-management",
      source: "goods-receipt-management",
      target: "three-way-matching-management",
      type: "navigates",
    },
    {
      id: "three-way-matching-management-supplier-invoice-management",
      source: "three-way-matching-management",
      target: "supplier-invoice-management",
      type: "navigates",
    },
    {
      id: "supplier-invoice-management-procurement-financial-reconciliation",
      source: "supplier-invoice-management",
      target: "procurement-financial-reconciliation",
      type: "navigates",
    },
    {
      id: "supply-chain-analytics-demand-forecasting-management",
      source: "supply-chain-analytics",
      target: "demand-forecasting-management",
      type: "navigates",
    },
    {
      id: "demand-forecasting-management-inventory-optimization-management",
      source: "demand-forecasting-management",
      target: "inventory-optimization-management",
      type: "navigates",
    },
    {
      id: "supply-chain-analytics-supplier-risk-management",
      source: "supply-chain-analytics",
      target: "supplier-risk-management",
      type: "navigates",
    },
    {
      id: "supply-chain-analytics-ai-supply-chain-optimization",
      source: "supply-chain-analytics",
      target: "ai-supply-chain-optimization",
      type: "navigates",
    },
    {
      id: "reverse-logistics-management-supplier-performance-management",
      source: "reverse-logistics-management",
      target: "supplier-performance-management",
      type: "navigates",
    },
    {
      id: "pharmacy-inventory-integration-medication-inventory-management",
      source: "pharmacy-inventory-integration",
      target: "medication-inventory-management",
      type: "navigates",
    },
    {
      id: "procurement-financial-reconciliation-general-ledger-integration",
      source: "procurement-financial-reconciliation",
      target: "general-ledger-integration",
      type: "navigates",
    },

    // Hospital OS to Nutrition & Dietary Services module
    {
      id: "hospital-os-nutrition-dietary-services",
      source: "hospital-os",
      target: "nutrition-dietary-services",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-nutrition-screening-management",
      source: "nutrition-dietary-services",
      target: "nutrition-screening-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-nutrition-assessment-workspace",
      source: "nutrition-dietary-services",
      target: "nutrition-assessment-workspace",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-nutrition-diagnosis-care-planning",
      source: "nutrition-dietary-services",
      target: "nutrition-diagnosis-care-planning",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-dietitian-worklist-dashboard",
      source: "nutrition-dietary-services",
      target: "dietitian-worklist-dashboard",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-therapeutic-diet-order-management",
      source: "nutrition-dietary-services",
      target: "therapeutic-diet-order-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-diet-order-validation-workspace",
      source: "nutrition-dietary-services",
      target: "diet-order-validation-workspace",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-food-service-diet-dashboard",
      source: "nutrition-dietary-services",
      target: "food-service-diet-dashboard",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-diet-modification-management",
      source: "nutrition-dietary-services",
      target: "diet-modification-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-meal-production-planning",
      source: "nutrition-dietary-services",
      target: "meal-production-planning",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-recipe-menu-management",
      source: "nutrition-dietary-services",
      target: "recipe-menu-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-ingredient-allocation-management",
      source: "nutrition-dietary-services",
      target: "ingredient-allocation-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-production-quality-assurance",
      source: "nutrition-dietary-services",
      target: "production-quality-assurance",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-meal-delivery-scheduling",
      source: "nutrition-dietary-services",
      target: "meal-delivery-scheduling",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-meal-cart-loading-dispatch",
      source: "nutrition-dietary-services",
      target: "meal-cart-loading-dispatch",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-bedside-meal-verification",
      source: "nutrition-dietary-services",
      target: "bedside-meal-verification",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-meal-delivery-exception-management",
      source: "nutrition-dietary-services",
      target: "meal-delivery-exception-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-haccp-monitoring-management",
      source: "nutrition-dietary-services",
      target: "haccp-monitoring-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-food-safety-inspection-management",
      source: "nutrition-dietary-services",
      target: "food-safety-inspection-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-dietary-compliance-verification",
      source: "nutrition-dietary-services",
      target: "dietary-compliance-verification",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-food-safety-corrective-action-management",
      source: "nutrition-dietary-services",
      target: "food-safety-corrective-action-management",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-nutrition-analytics-dashboard",
      source: "nutrition-dietary-services",
      target: "nutrition-analytics-dashboard",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-dietary-demand-forecasting",
      source: "nutrition-dietary-services",
      target: "dietary-demand-forecasting",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-nutrition-outcome-benchmarking",
      source: "nutrition-dietary-services",
      target: "nutrition-outcome-benchmarking",
      type: "contains",
    },
    {
      id: "nutrition-dietary-services-executive-nutrition-dashboard",
      source: "nutrition-dietary-services",
      target: "executive-nutrition-dashboard",
      type: "contains",
    },

    {
      id: "nutrition-screening-management-nutrition-assessment-workspace",
      source: "nutrition-screening-management",
      target: "nutrition-assessment-workspace",
      type: "navigates",
    },
    {
      id: "nutrition-assessment-workspace-nutrition-diagnosis-care-planning",
      source: "nutrition-assessment-workspace",
      target: "nutrition-diagnosis-care-planning",
      type: "navigates",
    },
    {
      id: "nutrition-diagnosis-care-planning-dietitian-worklist-dashboard",
      source: "nutrition-diagnosis-care-planning",
      target: "dietitian-worklist-dashboard",
      type: "navigates",
    },
    {
      id: "dietitian-worklist-dashboard-therapeutic-diet-order-management",
      source: "dietitian-worklist-dashboard",
      target: "therapeutic-diet-order-management",
      type: "navigates",
    },
    {
      id: "therapeutic-diet-order-management-diet-order-validation-workspace",
      source: "therapeutic-diet-order-management",
      target: "diet-order-validation-workspace",
      type: "navigates",
    },
    {
      id: "diet-order-validation-workspace-food-service-diet-dashboard",
      source: "diet-order-validation-workspace",
      target: "food-service-diet-dashboard",
      type: "navigates",
    },
    {
      id: "food-service-diet-dashboard-diet-modification-management",
      source: "food-service-diet-dashboard",
      target: "diet-modification-management",
      type: "navigates",
    },
    {
      id: "food-service-diet-dashboard-meal-production-planning",
      source: "food-service-diet-dashboard",
      target: "meal-production-planning",
      type: "navigates",
    },
    {
      id: "meal-production-planning-recipe-menu-management",
      source: "meal-production-planning",
      target: "recipe-menu-management",
      type: "navigates",
    },
    {
      id: "meal-production-planning-ingredient-allocation-management",
      source: "meal-production-planning",
      target: "ingredient-allocation-management",
      type: "navigates",
    },
    {
      id: "meal-production-planning-production-quality-assurance",
      source: "meal-production-planning",
      target: "production-quality-assurance",
      type: "navigates",
    },
    {
      id: "production-quality-assurance-meal-delivery-scheduling",
      source: "production-quality-assurance",
      target: "meal-delivery-scheduling",
      type: "navigates",
    },
    {
      id: "meal-delivery-scheduling-meal-cart-loading-dispatch",
      source: "meal-delivery-scheduling",
      target: "meal-cart-loading-dispatch",
      type: "navigates",
    },
    {
      id: "meal-cart-loading-dispatch-bedside-meal-verification",
      source: "meal-cart-loading-dispatch",
      target: "bedside-meal-verification",
      type: "navigates",
    },
    {
      id: "bedside-meal-verification-meal-delivery-exception-management",
      source: "bedside-meal-verification",
      target: "meal-delivery-exception-management",
      type: "navigates",
    },
    {
      id: "production-quality-assurance-haccp-monitoring-management",
      source: "production-quality-assurance",
      target: "haccp-monitoring-management",
      type: "navigates",
    },
    {
      id: "haccp-monitoring-management-food-safety-inspection-management",
      source: "haccp-monitoring-management",
      target: "food-safety-inspection-management",
      type: "navigates",
    },
    {
      id: "food-safety-inspection-management-dietary-compliance-verification",
      source: "food-safety-inspection-management",
      target: "dietary-compliance-verification",
      type: "navigates",
    },
    {
      id: "dietary-compliance-verification-food-safety-corrective-action-management",
      source: "dietary-compliance-verification",
      target: "food-safety-corrective-action-management",
      type: "navigates",
    },
    {
      id: "food-safety-corrective-action-management-nutrition-analytics-dashboard",
      source: "food-safety-corrective-action-management",
      target: "nutrition-analytics-dashboard",
      type: "navigates",
    },
    {
      id: "nutrition-analytics-dashboard-dietary-demand-forecasting",
      source: "nutrition-analytics-dashboard",
      target: "dietary-demand-forecasting",
      type: "navigates",
    },
    {
      id: "nutrition-analytics-dashboard-nutrition-outcome-benchmarking",
      source: "nutrition-analytics-dashboard",
      target: "nutrition-outcome-benchmarking",
      type: "navigates",
    },
    {
      id: "nutrition-analytics-dashboard-executive-nutrition-dashboard",
      source: "nutrition-analytics-dashboard",
      target: "executive-nutrition-dashboard",
      type: "navigates",
    },
    {
      id: "nutrition-assessment-workspace-nutrition-assessment",
      source: "nutrition-assessment-workspace",
      target: "nutrition-assessment",
      type: "navigates",
    },
    {
      id: "therapeutic-diet-order-management-diet-order",
      source: "therapeutic-diet-order-management",
      target: "diet-order",
      type: "navigates",
    },

    // Hospital OS to Rehabilitation Services module
    {
      id: "hospital-os-rehabilitation-services",
      source: "hospital-os",
      target: "rehabilitation-services",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-referral-intake",
      source: "rehabilitation-services",
      target: "rehab-referral-intake",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-referral-triage-dashboard",
      source: "rehabilitation-services",
      target: "rehab-referral-triage-dashboard",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-therapist-assignment",
      source: "rehabilitation-services",
      target: "rehab-therapist-assignment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-referral-tracking",
      source: "rehabilitation-services",
      target: "rehab-referral-tracking",
      type: "contains",
    },
    {
      id: "rehabilitation-services-physiotherapy-assessment",
      source: "rehabilitation-services",
      target: "physiotherapy-assessment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-physiotherapy-treatment-planning",
      source: "rehabilitation-services",
      target: "physiotherapy-treatment-planning",
      type: "contains",
    },
    {
      id: "rehabilitation-services-physiotherapy-session-documentation",
      source: "rehabilitation-services",
      target: "physiotherapy-session-documentation",
      type: "contains",
    },
    {
      id: "rehabilitation-services-physiotherapy-outcome-reassessment",
      source: "rehabilitation-services",
      target: "physiotherapy-outcome-reassessment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-occupational-therapy-assessment",
      source: "rehabilitation-services",
      target: "occupational-therapy-assessment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-occupational-therapy-intervention-planning",
      source: "rehabilitation-services",
      target: "occupational-therapy-intervention-planning",
      type: "contains",
    },
    {
      id: "rehabilitation-services-adaptive-equipment-management",
      source: "rehabilitation-services",
      target: "adaptive-equipment-management",
      type: "contains",
    },
    {
      id: "rehabilitation-services-home-safety-assessment",
      source: "rehabilitation-services",
      target: "home-safety-assessment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-speech-language-assessment",
      source: "rehabilitation-services",
      target: "speech-language-assessment",
      type: "contains",
    },
    {
      id: "rehabilitation-services-dysphagia-management",
      source: "rehabilitation-services",
      target: "dysphagia-management",
      type: "contains",
    },
    {
      id: "rehabilitation-services-aac-management-workspace",
      source: "rehabilitation-services",
      target: "aac-management-workspace",
      type: "contains",
    },
    {
      id: "rehabilitation-services-speech-therapy-session-documentation",
      source: "rehabilitation-services",
      target: "speech-therapy-session-documentation",
      type: "contains",
    },
    {
      id: "rehabilitation-services-respiratory-assessment-workspace",
      source: "rehabilitation-services",
      target: "respiratory-assessment-workspace",
      type: "contains",
    },
    {
      id: "rehabilitation-services-respiratory-therapy-plan",
      source: "rehabilitation-services",
      target: "respiratory-therapy-plan",
      type: "contains",
    },
    {
      id: "rehabilitation-services-ventilator-weaning-management",
      source: "rehabilitation-services",
      target: "ventilator-weaning-management",
      type: "contains",
    },
    {
      id: "rehabilitation-services-pulmonary-rehabilitation-dashboard",
      source: "rehabilitation-services",
      target: "pulmonary-rehabilitation-dashboard",
      type: "contains",
    },
    {
      id: "rehabilitation-services-multidisciplinary-rehab-care-plan",
      source: "rehabilitation-services",
      target: "multidisciplinary-rehab-care-plan",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-care-conference-workspace",
      source: "rehabilitation-services",
      target: "rehab-care-conference-workspace",
      type: "contains",
    },
    {
      id: "rehabilitation-services-shared-goal-dashboard",
      source: "rehabilitation-services",
      target: "shared-goal-dashboard",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-transition-planning",
      source: "rehabilitation-services",
      target: "rehab-transition-planning",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-outcome-measurement",
      source: "rehabilitation-services",
      target: "rehab-outcome-measurement",
      type: "contains",
    },
    {
      id: "rehabilitation-services-rehab-benchmark-dashboard",
      source: "rehabilitation-services",
      target: "rehab-benchmark-dashboard",
      type: "contains",
    },
    {
      id: "rehabilitation-services-prom-prem-portal",
      source: "rehabilitation-services",
      target: "prom-prem-portal",
      type: "contains",
    },
    {
      id: "rehabilitation-services-executive-rehabilitation-dashboard",
      source: "rehabilitation-services",
      target: "executive-rehabilitation-dashboard",
      type: "contains",
    },

    {
      id: "rehab-referral-intake-rehab-referral-triage-dashboard",
      source: "rehab-referral-intake",
      target: "rehab-referral-triage-dashboard",
      type: "navigates",
    },
    {
      id: "rehab-referral-triage-dashboard-rehab-therapist-assignment",
      source: "rehab-referral-triage-dashboard",
      target: "rehab-therapist-assignment",
      type: "navigates",
    },
    {
      id: "rehab-therapist-assignment-rehab-referral-tracking",
      source: "rehab-therapist-assignment",
      target: "rehab-referral-tracking",
      type: "navigates",
    },
    {
      id: "rehab-therapist-assignment-physiotherapy-assessment",
      source: "rehab-therapist-assignment",
      target: "physiotherapy-assessment",
      type: "navigates",
    },
    {
      id: "rehab-therapist-assignment-occupational-therapy-assessment",
      source: "rehab-therapist-assignment",
      target: "occupational-therapy-assessment",
      type: "navigates",
    },
    {
      id: "rehab-therapist-assignment-speech-language-assessment",
      source: "rehab-therapist-assignment",
      target: "speech-language-assessment",
      type: "navigates",
    },
    {
      id: "rehab-therapist-assignment-respiratory-assessment-workspace",
      source: "rehab-therapist-assignment",
      target: "respiratory-assessment-workspace",
      type: "navigates",
    },
    {
      id: "physiotherapy-assessment-physiotherapy-treatment-planning",
      source: "physiotherapy-assessment",
      target: "physiotherapy-treatment-planning",
      type: "navigates",
    },
    {
      id: "physiotherapy-treatment-planning-physiotherapy-session-documentation",
      source: "physiotherapy-treatment-planning",
      target: "physiotherapy-session-documentation",
      type: "navigates",
    },
    {
      id: "physiotherapy-session-documentation-physiotherapy-outcome-reassessment",
      source: "physiotherapy-session-documentation",
      target: "physiotherapy-outcome-reassessment",
      type: "navigates",
    },
    {
      id: "occupational-therapy-assessment-occupational-therapy-intervention-planning",
      source: "occupational-therapy-assessment",
      target: "occupational-therapy-intervention-planning",
      type: "navigates",
    },
    {
      id: "occupational-therapy-intervention-planning-adaptive-equipment-management",
      source: "occupational-therapy-intervention-planning",
      target: "adaptive-equipment-management",
      type: "navigates",
    },
    {
      id: "occupational-therapy-intervention-planning-home-safety-assessment",
      source: "occupational-therapy-intervention-planning",
      target: "home-safety-assessment",
      type: "navigates",
    },
    {
      id: "speech-language-assessment-dysphagia-management",
      source: "speech-language-assessment",
      target: "dysphagia-management",
      type: "navigates",
    },
    {
      id: "speech-language-assessment-aac-management-workspace",
      source: "speech-language-assessment",
      target: "aac-management-workspace",
      type: "navigates",
    },
    {
      id: "speech-language-assessment-speech-therapy-session-documentation",
      source: "speech-language-assessment",
      target: "speech-therapy-session-documentation",
      type: "navigates",
    },
    {
      id: "respiratory-assessment-workspace-respiratory-therapy-plan",
      source: "respiratory-assessment-workspace",
      target: "respiratory-therapy-plan",
      type: "navigates",
    },
    {
      id: "respiratory-therapy-plan-ventilator-weaning-management",
      source: "respiratory-therapy-plan",
      target: "ventilator-weaning-management",
      type: "navigates",
    },
    {
      id: "respiratory-therapy-plan-pulmonary-rehabilitation-dashboard",
      source: "respiratory-therapy-plan",
      target: "pulmonary-rehabilitation-dashboard",
      type: "navigates",
    },
    {
      id: "physiotherapy-outcome-reassessment-multidisciplinary-rehab-care-plan",
      source: "physiotherapy-outcome-reassessment",
      target: "multidisciplinary-rehab-care-plan",
      type: "navigates",
    },
    {
      id: "multidisciplinary-rehab-care-plan-rehab-care-conference-workspace",
      source: "multidisciplinary-rehab-care-plan",
      target: "rehab-care-conference-workspace",
      type: "navigates",
    },
    {
      id: "rehab-care-conference-workspace-shared-goal-dashboard",
      source: "rehab-care-conference-workspace",
      target: "shared-goal-dashboard",
      type: "navigates",
    },
    {
      id: "shared-goal-dashboard-rehab-transition-planning",
      source: "shared-goal-dashboard",
      target: "rehab-transition-planning",
      type: "navigates",
    },
    {
      id: "rehab-transition-planning-rehab-outcome-measurement",
      source: "rehab-transition-planning",
      target: "rehab-outcome-measurement",
      type: "navigates",
    },
    {
      id: "rehab-outcome-measurement-rehab-benchmark-dashboard",
      source: "rehab-outcome-measurement",
      target: "rehab-benchmark-dashboard",
      type: "navigates",
    },
    {
      id: "rehab-benchmark-dashboard-prom-prem-portal",
      source: "rehab-benchmark-dashboard",
      target: "prom-prem-portal",
      type: "navigates",
    },
    {
      id: "rehab-benchmark-dashboard-executive-rehabilitation-dashboard",
      source: "rehab-benchmark-dashboard",
      target: "executive-rehabilitation-dashboard",
      type: "navigates",
    },
    {
      id: "rehab-referral-intake-allied-health-referral",
      source: "rehab-referral-intake",
      target: "allied-health-referral",
      type: "navigates",
    },
    {
      id: "multidisciplinary-rehab-care-plan-rehabilitation-plan",
      source: "multidisciplinary-rehab-care-plan",
      target: "rehabilitation-plan",
      type: "navigates",
    },

    // Hospital OS to Social Work, Care Coordination & Long-Term Care module
    {
      id: "hospital-os-social-care-coordination",
      source: "hospital-os",
      target: "social-care-coordination",
      type: "contains",
    },
    {
      id: "social-care-coordination-social-work-referral-intake",
      source: "social-care-coordination",
      target: "social-work-referral-intake",
      type: "contains",
    },
    {
      id: "social-care-coordination-social-work-referral-triage-dashboard",
      source: "social-care-coordination",
      target: "social-work-referral-triage-dashboard",
      type: "contains",
    },
    {
      id: "social-care-coordination-safeguarding-escalation-console",
      source: "social-care-coordination",
      target: "safeguarding-escalation-console",
      type: "contains",
    },
    {
      id: "social-care-coordination-social-work-referral-tracking",
      source: "social-care-coordination",
      target: "social-work-referral-tracking",
      type: "contains",
    },
    {
      id: "social-care-coordination-psychosocial-assessment-workspace",
      source: "social-care-coordination",
      target: "psychosocial-assessment-workspace",
      type: "contains",
    },
    {
      id: "social-care-coordination-counseling-care-plan",
      source: "social-care-coordination",
      target: "counseling-care-plan",
      type: "contains",
    },
    {
      id: "social-care-coordination-counseling-session-documentation",
      source: "social-care-coordination",
      target: "counseling-session-documentation",
      type: "contains",
    },
    {
      id: "social-care-coordination-crisis-intervention-console",
      source: "social-care-coordination",
      target: "crisis-intervention-console",
      type: "contains",
    },
    {
      id: "social-care-coordination-financial-assistance-eligibility-assessment",
      source: "social-care-coordination",
      target: "financial-assistance-eligibility-assessment",
      type: "contains",
    },
    {
      id: "social-care-coordination-community-resource-matching",
      source: "social-care-coordination",
      target: "community-resource-matching",
      type: "contains",
    },
    {
      id: "social-care-coordination-assistance-application-tracking",
      source: "social-care-coordination",
      target: "assistance-application-tracking",
      type: "contains",
    },
    {
      id: "social-care-coordination-assistance-monitoring-dashboard",
      source: "social-care-coordination",
      target: "assistance-monitoring-dashboard",
      type: "contains",
    },
    {
      id: "social-care-coordination-transition-risk-assessment",
      source: "social-care-coordination",
      target: "transition-risk-assessment",
      type: "contains",
    },
    {
      id: "social-care-coordination-transition-care-plan-composer",
      source: "social-care-coordination",
      target: "transition-care-plan-composer",
      type: "contains",
    },
    {
      id: "social-care-coordination-transition-service-coordination",
      source: "social-care-coordination",
      target: "transition-service-coordination",
      type: "contains",
    },
    {
      id: "social-care-coordination-post-transition-follow-up",
      source: "social-care-coordination",
      target: "post-transition-follow-up",
      type: "contains",
    },
    {
      id: "social-care-coordination-ltc-home-care-enrollment",
      source: "social-care-coordination",
      target: "ltc-home-care-enrollment",
      type: "contains",
    },
    {
      id: "social-care-coordination-longitudinal-care-coordination-plan",
      source: "social-care-coordination",
      target: "longitudinal-care-coordination-plan",
      type: "contains",
    },
    {
      id: "social-care-coordination-home-service-scheduling-dashboard",
      source: "social-care-coordination",
      target: "home-service-scheduling-dashboard",
      type: "contains",
    },
    {
      id: "social-care-coordination-ltc-periodic-review",
      source: "social-care-coordination",
      target: "ltc-periodic-review",
      type: "contains",
    },

    {
      id: "social-work-referral-intake-social-work-referral-triage-dashboard",
      source: "social-work-referral-intake",
      target: "social-work-referral-triage-dashboard",
      type: "navigates",
    },
    {
      id: "social-work-referral-triage-dashboard-safeguarding-escalation-console",
      source: "social-work-referral-triage-dashboard",
      target: "safeguarding-escalation-console",
      type: "navigates",
    },
    {
      id: "social-work-referral-triage-dashboard-social-work-referral-tracking",
      source: "social-work-referral-triage-dashboard",
      target: "social-work-referral-tracking",
      type: "navigates",
    },
    {
      id: "social-work-referral-tracking-psychosocial-assessment-workspace",
      source: "social-work-referral-tracking",
      target: "psychosocial-assessment-workspace",
      type: "navigates",
    },
    {
      id: "psychosocial-assessment-workspace-counseling-care-plan",
      source: "psychosocial-assessment-workspace",
      target: "counseling-care-plan",
      type: "navigates",
    },
    {
      id: "counseling-care-plan-counseling-session-documentation",
      source: "counseling-care-plan",
      target: "counseling-session-documentation",
      type: "navigates",
    },
    {
      id: "counseling-session-documentation-crisis-intervention-console",
      source: "counseling-session-documentation",
      target: "crisis-intervention-console",
      type: "navigates",
    },
    {
      id: "psychosocial-assessment-workspace-financial-assistance-eligibility-assessment",
      source: "psychosocial-assessment-workspace",
      target: "financial-assistance-eligibility-assessment",
      type: "navigates",
    },
    {
      id: "financial-assistance-eligibility-assessment-community-resource-matching",
      source: "financial-assistance-eligibility-assessment",
      target: "community-resource-matching",
      type: "navigates",
    },
    {
      id: "community-resource-matching-assistance-application-tracking",
      source: "community-resource-matching",
      target: "assistance-application-tracking",
      type: "navigates",
    },
    {
      id: "assistance-application-tracking-assistance-monitoring-dashboard",
      source: "assistance-application-tracking",
      target: "assistance-monitoring-dashboard",
      type: "navigates",
    },
    {
      id: "social-work-referral-tracking-transition-risk-assessment",
      source: "social-work-referral-tracking",
      target: "transition-risk-assessment",
      type: "navigates",
    },
    {
      id: "transition-risk-assessment-transition-care-plan-composer",
      source: "transition-risk-assessment",
      target: "transition-care-plan-composer",
      type: "navigates",
    },
    {
      id: "transition-care-plan-composer-transition-service-coordination",
      source: "transition-care-plan-composer",
      target: "transition-service-coordination",
      type: "navigates",
    },
    {
      id: "transition-service-coordination-post-transition-follow-up",
      source: "transition-service-coordination",
      target: "post-transition-follow-up",
      type: "navigates",
    },
    {
      id: "post-transition-follow-up-ltc-home-care-enrollment",
      source: "post-transition-follow-up",
      target: "ltc-home-care-enrollment",
      type: "navigates",
    },
    {
      id: "ltc-home-care-enrollment-longitudinal-care-coordination-plan",
      source: "ltc-home-care-enrollment",
      target: "longitudinal-care-coordination-plan",
      type: "navigates",
    },
    {
      id: "longitudinal-care-coordination-plan-home-service-scheduling-dashboard",
      source: "longitudinal-care-coordination-plan",
      target: "home-service-scheduling-dashboard",
      type: "navigates",
    },
    {
      id: "home-service-scheduling-dashboard-ltc-periodic-review",
      source: "home-service-scheduling-dashboard",
      target: "ltc-periodic-review",
      type: "navigates",
    },
    {
      id: "transition-care-plan-composer-discharge-planning",
      source: "transition-care-plan-composer",
      target: "discharge-planning",
      type: "navigates",
    },
    {
      id: "ltc-home-care-enrollment-rehab-transition-planning",
      source: "ltc-home-care-enrollment",
      target: "rehab-transition-planning",
      type: "navigates",
    },

    // Hospital OS to Environmental Services & Housekeeping module
    {
      id: "hospital-os-environmental-services",
      source: "hospital-os",
      target: "environmental-services",
      type: "contains",
    },
    {
      id: "environmental-services-housekeeping-request-intake",
      source: "environmental-services",
      target: "housekeeping-request-intake",
      type: "contains",
    },
    {
      id: "environmental-services-housekeeping-request-prioritization",
      source: "environmental-services",
      target: "housekeeping-request-prioritization",
      type: "contains",
    },
    {
      id: "environmental-services-housekeeping-assignment-dispatch",
      source: "environmental-services",
      target: "housekeeping-assignment-dispatch",
      type: "contains",
    },
    {
      id: "environmental-services-housekeeping-quality-verification",
      source: "environmental-services",
      target: "housekeeping-quality-verification",
      type: "contains",
    },
    {
      id: "environmental-services-environmental-cleaning-schedule-management",
      source: "environmental-services",
      target: "environmental-cleaning-schedule-management",
      type: "contains",
    },
    {
      id: "environmental-services-environmental-cleaning-execution-workspace",
      source: "environmental-services",
      target: "environmental-cleaning-execution-workspace",
      type: "contains",
    },
    {
      id: "environmental-services-environmental-cleaning-validation",
      source: "environmental-services",
      target: "environmental-cleaning-validation",
      type: "contains",
    },
    {
      id: "environmental-services-environmental-surveillance-dashboard",
      source: "environmental-services",
      target: "environmental-surveillance-dashboard",
      type: "contains",
    },
    {
      id: "environmental-services-isolation-cleaning-protocol-selection",
      source: "environmental-services",
      target: "isolation-cleaning-protocol-selection",
      type: "contains",
    },
    {
      id: "environmental-services-isolation-cleaning-execution-workspace",
      source: "environmental-services",
      target: "isolation-cleaning-execution-workspace",
      type: "contains",
    },
    {
      id: "environmental-services-isolation-cleaning-validation",
      source: "environmental-services",
      target: "isolation-cleaning-validation",
      type: "contains",
    },
    {
      id: "environmental-services-isolation-room-release-console",
      source: "environmental-services",
      target: "isolation-room-release-console",
      type: "contains",
    },
    {
      id: "environmental-services-waste-classification-segregation",
      source: "environmental-services",
      target: "waste-classification-segregation",
      type: "contains",
    },
    {
      id: "environmental-services-waste-collection-tracking",
      source: "environmental-services",
      target: "waste-collection-tracking",
      type: "contains",
    },
    {
      id: "environmental-services-waste-storage-management",
      source: "environmental-services",
      target: "waste-storage-management",
      type: "contains",
    },
    {
      id: "environmental-services-waste-disposal-chain-of-custody",
      source: "environmental-services",
      target: "waste-disposal-chain-of-custody",
      type: "contains",
    },
    {
      id: "environmental-services-room-turnover-orchestration-dashboard",
      source: "environmental-services",
      target: "room-turnover-orchestration-dashboard",
      type: "contains",
    },
    {
      id: "environmental-services-turnover-task-assignment",
      source: "environmental-services",
      target: "turnover-task-assignment",
      type: "contains",
    },
    {
      id: "environmental-services-turnover-readiness-validation",
      source: "environmental-services",
      target: "turnover-readiness-validation",
      type: "contains",
    },
    {
      id: "environmental-services-bed-release-confirmation",
      source: "environmental-services",
      target: "bed-release-confirmation",
      type: "contains",
    },
    {
      id: "environmental-services-evs-quality-audit-workspace",
      source: "environmental-services",
      target: "evs-quality-audit-workspace",
      type: "contains",
    },
    {
      id: "environmental-services-evs-capa-management",
      source: "environmental-services",
      target: "evs-capa-management",
      type: "contains",
    },
    {
      id: "environmental-services-evs-benchmark-dashboard",
      source: "environmental-services",
      target: "evs-benchmark-dashboard",
      type: "contains",
    },
    {
      id: "environmental-services-executive-evs-dashboard",
      source: "environmental-services",
      target: "executive-evs-dashboard",
      type: "contains",
    },

    {
      id: "housekeeping-request-intake-housekeeping-request-prioritization",
      source: "housekeeping-request-intake",
      target: "housekeeping-request-prioritization",
      type: "navigates",
    },
    {
      id: "housekeeping-request-prioritization-housekeeping-assignment-dispatch",
      source: "housekeeping-request-prioritization",
      target: "housekeeping-assignment-dispatch",
      type: "navigates",
    },
    {
      id: "housekeeping-assignment-dispatch-housekeeping-quality-verification",
      source: "housekeeping-assignment-dispatch",
      target: "housekeeping-quality-verification",
      type: "navigates",
    },
    {
      id: "housekeeping-quality-verification-room-turnover-orchestration-dashboard",
      source: "housekeeping-quality-verification",
      target: "room-turnover-orchestration-dashboard",
      type: "navigates",
    },
    {
      id: "environmental-cleaning-schedule-management-environmental-cleaning-execution-workspace",
      source: "environmental-cleaning-schedule-management",
      target: "environmental-cleaning-execution-workspace",
      type: "navigates",
    },
    {
      id: "environmental-cleaning-execution-workspace-environmental-cleaning-validation",
      source: "environmental-cleaning-execution-workspace",
      target: "environmental-cleaning-validation",
      type: "navigates",
    },
    {
      id: "environmental-cleaning-validation-environmental-surveillance-dashboard",
      source: "environmental-cleaning-validation",
      target: "environmental-surveillance-dashboard",
      type: "navigates",
    },
    {
      id: "isolation-cleaning-protocol-selection-isolation-cleaning-execution-workspace",
      source: "isolation-cleaning-protocol-selection",
      target: "isolation-cleaning-execution-workspace",
      type: "navigates",
    },
    {
      id: "isolation-cleaning-execution-workspace-isolation-cleaning-validation",
      source: "isolation-cleaning-execution-workspace",
      target: "isolation-cleaning-validation",
      type: "navigates",
    },
    {
      id: "isolation-cleaning-validation-isolation-room-release-console",
      source: "isolation-cleaning-validation",
      target: "isolation-room-release-console",
      type: "navigates",
    },
    {
      id: "waste-classification-segregation-waste-collection-tracking",
      source: "waste-classification-segregation",
      target: "waste-collection-tracking",
      type: "navigates",
    },
    {
      id: "waste-collection-tracking-waste-storage-management",
      source: "waste-collection-tracking",
      target: "waste-storage-management",
      type: "navigates",
    },
    {
      id: "waste-storage-management-waste-disposal-chain-of-custody",
      source: "waste-storage-management",
      target: "waste-disposal-chain-of-custody",
      type: "navigates",
    },
    {
      id: "room-turnover-orchestration-dashboard-turnover-task-assignment",
      source: "room-turnover-orchestration-dashboard",
      target: "turnover-task-assignment",
      type: "navigates",
    },
    {
      id: "turnover-task-assignment-turnover-readiness-validation",
      source: "turnover-task-assignment",
      target: "turnover-readiness-validation",
      type: "navigates",
    },
    {
      id: "turnover-readiness-validation-bed-release-confirmation",
      source: "turnover-readiness-validation",
      target: "bed-release-confirmation",
      type: "navigates",
    },
    {
      id: "environmental-surveillance-dashboard-evs-quality-audit-workspace",
      source: "environmental-surveillance-dashboard",
      target: "evs-quality-audit-workspace",
      type: "navigates",
    },
    {
      id: "evs-quality-audit-workspace-evs-capa-management",
      source: "evs-quality-audit-workspace",
      target: "evs-capa-management",
      type: "navigates",
    },
    {
      id: "evs-capa-management-evs-benchmark-dashboard",
      source: "evs-capa-management",
      target: "evs-benchmark-dashboard",
      type: "navigates",
    },
    {
      id: "evs-benchmark-dashboard-executive-evs-dashboard",
      source: "evs-benchmark-dashboard",
      target: "executive-evs-dashboard",
      type: "navigates",
    },
    {
      id: "isolation-room-release-console-infection-isolation-management",
      source: "isolation-room-release-console",
      target: "infection-isolation-management",
      type: "navigates",
    },
    {
      id: "bed-release-confirmation-internal-ward-transfer",
      source: "bed-release-confirmation",
      target: "internal-ward-transfer",
      type: "navigates",
    },

    // Hospital OS to Linen & Laundry Management module
    {
      id: "hospital-os-linen-laundry-services",
      source: "hospital-os",
      target: "linen-laundry-services",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-inventory-dashboard",
      source: "linen-laundry-services",
      target: "linen-inventory-dashboard",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-stock-receiving",
      source: "linen-laundry-services",
      target: "linen-stock-receiving",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-distribution-planning",
      source: "linen-laundry-services",
      target: "linen-distribution-planning",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-inventory-reconciliation",
      source: "linen-laundry-services",
      target: "linen-inventory-reconciliation",
      type: "contains",
    },
    {
      id: "linen-laundry-services-soiled-linen-receiving-sorting",
      source: "linen-laundry-services",
      target: "soiled-linen-receiving-sorting",
      type: "contains",
    },
    {
      id: "linen-laundry-services-laundry-wash-cycle-execution",
      source: "linen-laundry-services",
      target: "laundry-wash-cycle-execution",
      type: "contains",
    },
    {
      id: "linen-laundry-services-laundry-quality-inspection",
      source: "linen-laundry-services",
      target: "laundry-quality-inspection",
      type: "contains",
    },
    {
      id: "linen-laundry-services-clean-linen-release-management",
      source: "linen-laundry-services",
      target: "clean-linen-release-management",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-delivery-scheduling",
      source: "linen-laundry-services",
      target: "linen-delivery-scheduling",
      type: "contains",
    },
    {
      id: "linen-laundry-services-exchange-cart-tracking",
      source: "linen-laundry-services",
      target: "exchange-cart-tracking",
      type: "contains",
    },
    {
      id: "linen-laundry-services-soiled-linen-collection-routes",
      source: "linen-laundry-services",
      target: "soiled-linen-collection-routes",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-logistics-performance-dashboard",
      source: "linen-laundry-services",
      target: "linen-logistics-performance-dashboard",
      type: "contains",
    },
    {
      id: "linen-laundry-services-contaminated-linen-classification",
      source: "linen-laundry-services",
      target: "contaminated-linen-classification",
      type: "contains",
    },
    {
      id: "linen-laundry-services-contaminated-linen-containment-transport",
      source: "linen-laundry-services",
      target: "contaminated-linen-containment-transport",
      type: "contains",
    },
    {
      id: "linen-laundry-services-contaminated-linen-processing-determination",
      source: "linen-laundry-services",
      target: "contaminated-linen-processing-determination",
      type: "contains",
    },
    {
      id: "linen-laundry-services-contaminated-linen-exposure-management",
      source: "linen-laundry-services",
      target: "contaminated-linen-exposure-management",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-asset-registration",
      source: "linen-laundry-services",
      target: "linen-asset-registration",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-utilization-tracking",
      source: "linen-laundry-services",
      target: "linen-utilization-tracking",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-condition-repair-assessment",
      source: "linen-laundry-services",
      target: "linen-condition-repair-assessment",
      type: "contains",
    },
    {
      id: "linen-laundry-services-linen-sustainability-dashboard",
      source: "linen-laundry-services",
      target: "linen-sustainability-dashboard",
      type: "contains",
    },

    {
      id: "linen-inventory-dashboard-linen-stock-receiving",
      source: "linen-inventory-dashboard",
      target: "linen-stock-receiving",
      type: "navigates",
    },
    {
      id: "linen-stock-receiving-linen-distribution-planning",
      source: "linen-stock-receiving",
      target: "linen-distribution-planning",
      type: "navigates",
    },
    {
      id: "linen-distribution-planning-linen-inventory-reconciliation",
      source: "linen-distribution-planning",
      target: "linen-inventory-reconciliation",
      type: "navigates",
    },
    {
      id: "linen-distribution-planning-linen-delivery-scheduling",
      source: "linen-distribution-planning",
      target: "linen-delivery-scheduling",
      type: "navigates",
    },
    {
      id: "linen-delivery-scheduling-exchange-cart-tracking",
      source: "linen-delivery-scheduling",
      target: "exchange-cart-tracking",
      type: "navigates",
    },
    {
      id: "exchange-cart-tracking-soiled-linen-collection-routes",
      source: "exchange-cart-tracking",
      target: "soiled-linen-collection-routes",
      type: "navigates",
    },
    {
      id: "soiled-linen-collection-routes-soiled-linen-receiving-sorting",
      source: "soiled-linen-collection-routes",
      target: "soiled-linen-receiving-sorting",
      type: "navigates",
    },
    {
      id: "soiled-linen-receiving-sorting-laundry-wash-cycle-execution",
      source: "soiled-linen-receiving-sorting",
      target: "laundry-wash-cycle-execution",
      type: "navigates",
    },
    {
      id: "laundry-wash-cycle-execution-laundry-quality-inspection",
      source: "laundry-wash-cycle-execution",
      target: "laundry-quality-inspection",
      type: "navigates",
    },
    {
      id: "laundry-quality-inspection-clean-linen-release-management",
      source: "laundry-quality-inspection",
      target: "clean-linen-release-management",
      type: "navigates",
    },
    {
      id: "clean-linen-release-management-linen-inventory-dashboard",
      source: "clean-linen-release-management",
      target: "linen-inventory-dashboard",
      type: "navigates",
    },
    {
      id: "soiled-linen-collection-routes-linen-logistics-performance-dashboard",
      source: "soiled-linen-collection-routes",
      target: "linen-logistics-performance-dashboard",
      type: "navigates",
    },
    {
      id: "soiled-linen-receiving-sorting-contaminated-linen-classification",
      source: "soiled-linen-receiving-sorting",
      target: "contaminated-linen-classification",
      type: "navigates",
    },
    {
      id: "contaminated-linen-classification-contaminated-linen-containment-transport",
      source: "contaminated-linen-classification",
      target: "contaminated-linen-containment-transport",
      type: "navigates",
    },
    {
      id: "contaminated-linen-containment-transport-contaminated-linen-processing-determination",
      source: "contaminated-linen-containment-transport",
      target: "contaminated-linen-processing-determination",
      type: "navigates",
    },
    {
      id: "contaminated-linen-processing-determination-contaminated-linen-exposure-management",
      source: "contaminated-linen-processing-determination",
      target: "contaminated-linen-exposure-management",
      type: "navigates",
    },
    {
      id: "linen-asset-registration-linen-utilization-tracking",
      source: "linen-asset-registration",
      target: "linen-utilization-tracking",
      type: "navigates",
    },
    {
      id: "linen-utilization-tracking-linen-condition-repair-assessment",
      source: "linen-utilization-tracking",
      target: "linen-condition-repair-assessment",
      type: "navigates",
    },
    {
      id: "linen-condition-repair-assessment-linen-sustainability-dashboard",
      source: "linen-condition-repair-assessment",
      target: "linen-sustainability-dashboard",
      type: "navigates",
    },
    {
      id: "clean-linen-release-management-linen-asset-registration",
      source: "clean-linen-release-management",
      target: "linen-asset-registration",
      type: "navigates",
    },
    {
      id: "contaminated-linen-containment-transport-waste-classification-segregation",
      source: "contaminated-linen-containment-transport",
      target: "waste-classification-segregation",
      type: "navigates",
    },
    {
      id: "contaminated-linen-processing-determination-isolation-cleaning-protocol-selection",
      source: "contaminated-linen-processing-determination",
      target: "isolation-cleaning-protocol-selection",
      type: "navigates",
    },

    // Hospital OS to Biomedical Engineering module
    {
      id: "hospital-os-biomedical-engineering",
      source: "hospital-os",
      target: "biomedical-engineering",
      type: "contains",
    },
    {
      id: "biomedical-engineering-medical-equipment-registration",
      source: "biomedical-engineering",
      target: "medical-equipment-registration",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-commissioning-workspace",
      source: "biomedical-engineering",
      target: "equipment-commissioning-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-deployment-tracking",
      source: "biomedical-engineering",
      target: "equipment-deployment-tracking",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-replacement-planning",
      source: "biomedical-engineering",
      target: "equipment-replacement-planning",
      type: "contains",
    },
    {
      id: "biomedical-engineering-pm-schedule-management",
      source: "biomedical-engineering",
      target: "pm-schedule-management",
      type: "contains",
    },
    {
      id: "biomedical-engineering-pm-work-order-execution",
      source: "biomedical-engineering",
      target: "pm-work-order-execution",
      type: "contains",
    },
    {
      id: "biomedical-engineering-pm-verification-workspace",
      source: "biomedical-engineering",
      target: "pm-verification-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-pm-compliance-dashboard",
      source: "biomedical-engineering",
      target: "pm-compliance-dashboard",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-failure-intake",
      source: "biomedical-engineering",
      target: "equipment-failure-intake",
      type: "contains",
    },
    {
      id: "biomedical-engineering-failure-triage-dashboard",
      source: "biomedical-engineering",
      target: "failure-triage-dashboard",
      type: "contains",
    },
    {
      id: "biomedical-engineering-repair-execution-workspace",
      source: "biomedical-engineering",
      target: "repair-execution-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-post-repair-validation",
      source: "biomedical-engineering",
      target: "post-repair-validation",
      type: "contains",
    },
    {
      id: "biomedical-engineering-calibration-schedule-management",
      source: "biomedical-engineering",
      target: "calibration-schedule-management",
      type: "contains",
    },
    {
      id: "biomedical-engineering-calibration-execution-workspace",
      source: "biomedical-engineering",
      target: "calibration-execution-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-calibration-traceability-workspace",
      source: "biomedical-engineering",
      target: "calibration-traceability-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-calibration-certificate-management",
      source: "biomedical-engineering",
      target: "calibration-certificate-management",
      type: "contains",
    },
    {
      id: "biomedical-engineering-safety-inspection-scheduling",
      source: "biomedical-engineering",
      target: "safety-inspection-scheduling",
      type: "contains",
    },
    {
      id: "biomedical-engineering-safety-inspection-execution-workspace",
      source: "biomedical-engineering",
      target: "safety-inspection-execution-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-inspection-disposition-console",
      source: "biomedical-engineering",
      target: "inspection-disposition-console",
      type: "contains",
    },
    {
      id: "biomedical-engineering-nonconformance-management",
      source: "biomedical-engineering",
      target: "nonconformance-management",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-utilization-dashboard",
      source: "biomedical-engineering",
      target: "equipment-utilization-dashboard",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-availability-locator",
      source: "biomedical-engineering",
      target: "equipment-availability-locator",
      type: "contains",
    },
    {
      id: "biomedical-engineering-fleet-optimization-workspace",
      source: "biomedical-engineering",
      target: "fleet-optimization-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-equipment-demand-forecasting",
      source: "biomedical-engineering",
      target: "equipment-demand-forecasting",
      type: "contains",
    },
    {
      id: "biomedical-engineering-biomedical-analytics-dashboard",
      source: "biomedical-engineering",
      target: "biomedical-analytics-dashboard",
      type: "contains",
    },
    {
      id: "biomedical-engineering-reliability-analytics-workspace",
      source: "biomedical-engineering",
      target: "reliability-analytics-workspace",
      type: "contains",
    },
    {
      id: "biomedical-engineering-vendor-performance-dashboard",
      source: "biomedical-engineering",
      target: "vendor-performance-dashboard",
      type: "contains",
    },
    {
      id: "biomedical-engineering-executive-biomedical-dashboard",
      source: "biomedical-engineering",
      target: "executive-biomedical-dashboard",
      type: "contains",
    },

    // Biomedical Engineering domain navigation flow
    {
      id: "medical-equipment-registration-equipment-commissioning-workspace",
      source: "medical-equipment-registration",
      target: "equipment-commissioning-workspace",
      type: "navigates",
    },
    {
      id: "equipment-commissioning-workspace-equipment-deployment-tracking",
      source: "equipment-commissioning-workspace",
      target: "equipment-deployment-tracking",
      type: "navigates",
    },
    {
      id: "equipment-deployment-tracking-equipment-replacement-planning",
      source: "equipment-deployment-tracking",
      target: "equipment-replacement-planning",
      type: "navigates",
    },
    {
      id: "pm-schedule-management-pm-work-order-execution",
      source: "pm-schedule-management",
      target: "pm-work-order-execution",
      type: "navigates",
    },
    {
      id: "pm-work-order-execution-pm-verification-workspace",
      source: "pm-work-order-execution",
      target: "pm-verification-workspace",
      type: "navigates",
    },
    {
      id: "pm-verification-workspace-pm-compliance-dashboard",
      source: "pm-verification-workspace",
      target: "pm-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "equipment-failure-intake-failure-triage-dashboard",
      source: "equipment-failure-intake",
      target: "failure-triage-dashboard",
      type: "navigates",
    },
    {
      id: "failure-triage-dashboard-repair-execution-workspace",
      source: "failure-triage-dashboard",
      target: "repair-execution-workspace",
      type: "navigates",
    },
    {
      id: "repair-execution-workspace-post-repair-validation",
      source: "repair-execution-workspace",
      target: "post-repair-validation",
      type: "navigates",
    },
    {
      id: "post-repair-validation-equipment-deployment-tracking",
      source: "post-repair-validation",
      target: "equipment-deployment-tracking",
      type: "navigates",
    },
    {
      id: "calibration-schedule-management-calibration-execution-workspace",
      source: "calibration-schedule-management",
      target: "calibration-execution-workspace",
      type: "navigates",
    },
    {
      id: "calibration-execution-workspace-calibration-traceability-workspace",
      source: "calibration-execution-workspace",
      target: "calibration-traceability-workspace",
      type: "navigates",
    },
    {
      id: "calibration-traceability-workspace-calibration-certificate-management",
      source: "calibration-traceability-workspace",
      target: "calibration-certificate-management",
      type: "navigates",
    },
    {
      id: "safety-inspection-scheduling-safety-inspection-execution-workspace",
      source: "safety-inspection-scheduling",
      target: "safety-inspection-execution-workspace",
      type: "navigates",
    },
    {
      id: "safety-inspection-execution-workspace-inspection-disposition-console",
      source: "safety-inspection-execution-workspace",
      target: "inspection-disposition-console",
      type: "navigates",
    },
    {
      id: "inspection-disposition-console-nonconformance-management",
      source: "inspection-disposition-console",
      target: "nonconformance-management",
      type: "navigates",
    },
    {
      id: "equipment-utilization-dashboard-equipment-availability-locator",
      source: "equipment-utilization-dashboard",
      target: "equipment-availability-locator",
      type: "navigates",
    },
    {
      id: "equipment-availability-locator-fleet-optimization-workspace",
      source: "equipment-availability-locator",
      target: "fleet-optimization-workspace",
      type: "navigates",
    },
    {
      id: "fleet-optimization-workspace-equipment-demand-forecasting",
      source: "fleet-optimization-workspace",
      target: "equipment-demand-forecasting",
      type: "navigates",
    },
    {
      id: "biomedical-analytics-dashboard-reliability-analytics-workspace",
      source: "biomedical-analytics-dashboard",
      target: "reliability-analytics-workspace",
      type: "navigates",
    },
    {
      id: "reliability-analytics-workspace-vendor-performance-dashboard",
      source: "reliability-analytics-workspace",
      target: "vendor-performance-dashboard",
      type: "navigates",
    },
    {
      id: "vendor-performance-dashboard-executive-biomedical-dashboard",
      source: "vendor-performance-dashboard",
      target: "executive-biomedical-dashboard",
      type: "navigates",
    },
    {
      id: "equipment-replacement-planning-purchase-requisition-management",
      source: "equipment-replacement-planning",
      target: "purchase-requisition-management",
      type: "navigates",
    },
    {
      id: "vendor-performance-dashboard-supplier-performance-management",
      source: "vendor-performance-dashboard",
      target: "supplier-performance-management",
      type: "navigates",
    },

    // Hospital OS to Facilities Management module
    {
      id: "hospital-os-facilities-management",
      source: "hospital-os",
      target: "facilities-management",
      type: "contains",
    },
    {
      id: "facilities-management-facility-asset-registration",
      source: "facilities-management",
      target: "facility-asset-registration",
      type: "contains",
    },
    {
      id: "facilities-management-building-system-inventory",
      source: "facilities-management",
      target: "building-system-inventory",
      type: "contains",
    },
    {
      id: "facilities-management-asset-condition-assessment",
      source: "facilities-management",
      target: "asset-condition-assessment",
      type: "contains",
    },
    {
      id: "facilities-management-facility-capital-planning",
      source: "facilities-management",
      target: "facility-capital-planning",
      type: "contains",
    },
    {
      id: "facilities-management-work-order-intake",
      source: "facilities-management",
      target: "work-order-intake",
      type: "contains",
    },
    {
      id: "facilities-management-work-order-triage-dashboard",
      source: "facilities-management",
      target: "work-order-triage-dashboard",
      type: "contains",
    },
    {
      id: "facilities-management-work-order-execution-workspace",
      source: "facilities-management",
      target: "work-order-execution-workspace",
      type: "contains",
    },
    {
      id: "facilities-management-work-order-closure-verification",
      source: "facilities-management",
      target: "work-order-closure-verification",
      type: "contains",
    },
    {
      id: "facilities-management-building-pm-schedule-management",
      source: "facilities-management",
      target: "building-pm-schedule-management",
      type: "contains",
    },
    {
      id: "facilities-management-hvac-maintenance-execution",
      source: "facilities-management",
      target: "hvac-maintenance-execution",
      type: "contains",
    },
    {
      id: "facilities-management-electrical-plumbing-maintenance-execution",
      source: "facilities-management",
      target: "electrical-plumbing-maintenance-execution",
      type: "contains",
    },
    {
      id: "facilities-management-building-pm-compliance-dashboard",
      source: "facilities-management",
      target: "building-pm-compliance-dashboard",
      type: "contains",
    },
    {
      id: "facilities-management-space-inventory-management",
      source: "facilities-management",
      target: "space-inventory-management",
      type: "contains",
    },
    {
      id: "facilities-management-room-utilization-dashboard",
      source: "facilities-management",
      target: "room-utilization-dashboard",
      type: "contains",
    },
    {
      id: "facilities-management-space-allocation-request-management",
      source: "facilities-management",
      target: "space-allocation-request-management",
      type: "contains",
    },
    {
      id: "facilities-management-floor-plan-change-management",
      source: "facilities-management",
      target: "floor-plan-change-management",
      type: "contains",
    },
    {
      id: "facilities-management-energy-consumption-dashboard",
      source: "facilities-management",
      target: "energy-consumption-dashboard",
      type: "contains",
    },
    {
      id: "facilities-management-utility-meter-management",
      source: "facilities-management",
      target: "utility-meter-management",
      type: "contains",
    },
    {
      id: "facilities-management-energy-efficiency-initiative-tracking",
      source: "facilities-management",
      target: "energy-efficiency-initiative-tracking",
      type: "contains",
    },
    {
      id: "facilities-management-sustainability-reporting-dashboard",
      source: "facilities-management",
      target: "sustainability-reporting-dashboard",
      type: "contains",
    },
    {
      id: "facilities-management-fire-life-safety-system-inspection",
      source: "facilities-management",
      target: "fire-life-safety-system-inspection",
      type: "contains",
    },
    {
      id: "facilities-management-fire-drill-management",
      source: "facilities-management",
      target: "fire-drill-management",
      type: "contains",
    },
    {
      id: "facilities-management-regulatory-compliance-inspection-management",
      source: "facilities-management",
      target: "regulatory-compliance-inspection-management",
      type: "contains",
    },
    {
      id: "facilities-management-facilities-compliance-corrective-action",
      source: "facilities-management",
      target: "facilities-compliance-corrective-action",
      type: "contains",
    },

    // Facilities Management domain navigation flow
    {
      id: "facility-asset-registration-building-system-inventory",
      source: "facility-asset-registration",
      target: "building-system-inventory",
      type: "navigates",
    },
    {
      id: "building-system-inventory-asset-condition-assessment",
      source: "building-system-inventory",
      target: "asset-condition-assessment",
      type: "navigates",
    },
    {
      id: "asset-condition-assessment-facility-capital-planning",
      source: "asset-condition-assessment",
      target: "facility-capital-planning",
      type: "navigates",
    },
    {
      id: "work-order-intake-work-order-triage-dashboard",
      source: "work-order-intake",
      target: "work-order-triage-dashboard",
      type: "navigates",
    },
    {
      id: "work-order-triage-dashboard-work-order-execution-workspace",
      source: "work-order-triage-dashboard",
      target: "work-order-execution-workspace",
      type: "navigates",
    },
    {
      id: "work-order-execution-workspace-work-order-closure-verification",
      source: "work-order-execution-workspace",
      target: "work-order-closure-verification",
      type: "navigates",
    },
    {
      id: "building-pm-schedule-management-hvac-maintenance-execution",
      source: "building-pm-schedule-management",
      target: "hvac-maintenance-execution",
      type: "navigates",
    },
    {
      id: "hvac-maintenance-execution-electrical-plumbing-maintenance-execution",
      source: "hvac-maintenance-execution",
      target: "electrical-plumbing-maintenance-execution",
      type: "navigates",
    },
    {
      id: "electrical-plumbing-maintenance-execution-building-pm-compliance-dashboard",
      source: "electrical-plumbing-maintenance-execution",
      target: "building-pm-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "space-inventory-management-room-utilization-dashboard",
      source: "space-inventory-management",
      target: "room-utilization-dashboard",
      type: "navigates",
    },
    {
      id: "room-utilization-dashboard-space-allocation-request-management",
      source: "room-utilization-dashboard",
      target: "space-allocation-request-management",
      type: "navigates",
    },
    {
      id: "space-allocation-request-management-floor-plan-change-management",
      source: "space-allocation-request-management",
      target: "floor-plan-change-management",
      type: "navigates",
    },
    {
      id: "energy-consumption-dashboard-utility-meter-management",
      source: "energy-consumption-dashboard",
      target: "utility-meter-management",
      type: "navigates",
    },
    {
      id: "utility-meter-management-energy-efficiency-initiative-tracking",
      source: "utility-meter-management",
      target: "energy-efficiency-initiative-tracking",
      type: "navigates",
    },
    {
      id: "energy-efficiency-initiative-tracking-sustainability-reporting-dashboard",
      source: "energy-efficiency-initiative-tracking",
      target: "sustainability-reporting-dashboard",
      type: "navigates",
    },
    {
      id: "fire-life-safety-system-inspection-fire-drill-management",
      source: "fire-life-safety-system-inspection",
      target: "fire-drill-management",
      type: "navigates",
    },
    {
      id: "fire-drill-management-regulatory-compliance-inspection-management",
      source: "fire-drill-management",
      target: "regulatory-compliance-inspection-management",
      type: "navigates",
    },
    {
      id: "regulatory-compliance-inspection-management-facilities-compliance-corrective-action",
      source: "regulatory-compliance-inspection-management",
      target: "facilities-compliance-corrective-action",
      type: "navigates",
    },
    {
      id: "work-order-intake-housekeeping-request-intake",
      source: "work-order-intake",
      target: "housekeeping-request-intake",
      type: "navigates",
    },
    {
      id: "facilities-compliance-corrective-action-nonconformance-management",
      source: "facilities-compliance-corrective-action",
      target: "nonconformance-management",
      type: "navigates",
    },

    // Hospital OS to Security & Access Control module
    {
      id: "hospital-os-security-access-control",
      source: "hospital-os",
      target: "security-access-control",
      type: "contains",
    },
    {
      id: "security-access-control-badge-issuance-management",
      source: "security-access-control",
      target: "badge-issuance-management",
      type: "contains",
    },
    {
      id: "security-access-control-access-zone-permission-management",
      source: "security-access-control",
      target: "access-zone-permission-management",
      type: "contains",
    },
    {
      id: "security-access-control-access-credential-audit",
      source: "security-access-control",
      target: "access-credential-audit",
      type: "contains",
    },
    {
      id: "security-access-control-access-control-analytics-dashboard",
      source: "security-access-control",
      target: "access-control-analytics-dashboard",
      type: "contains",
    },
    {
      id: "security-access-control-visitor-registration-desk",
      source: "security-access-control",
      target: "visitor-registration-desk",
      type: "contains",
    },
    {
      id: "security-access-control-visitor-pass-issuance",
      source: "security-access-control",
      target: "visitor-pass-issuance",
      type: "contains",
    },
    {
      id: "security-access-control-visitor-watchlist-screening",
      source: "security-access-control",
      target: "visitor-watchlist-screening",
      type: "contains",
    },
    {
      id: "security-access-control-visitor-activity-dashboard",
      source: "security-access-control",
      target: "visitor-activity-dashboard",
      type: "contains",
    },
    {
      id: "security-access-control-security-incident-intake",
      source: "security-access-control",
      target: "security-incident-intake",
      type: "contains",
    },
    {
      id: "security-access-control-incident-response-dispatch",
      source: "security-access-control",
      target: "incident-response-dispatch",
      type: "contains",
    },
    {
      id: "security-access-control-incident-investigation-workspace",
      source: "security-access-control",
      target: "incident-investigation-workspace",
      type: "contains",
    },
    {
      id: "security-access-control-incident-resolution-reporting",
      source: "security-access-control",
      target: "incident-resolution-reporting",
      type: "contains",
    },
    {
      id: "security-access-control-surveillance-monitoring-console",
      source: "security-access-control",
      target: "surveillance-monitoring-console",
      type: "contains",
    },
    {
      id: "security-access-control-camera-health-management",
      source: "security-access-control",
      target: "camera-health-management",
      type: "contains",
    },
    {
      id: "security-access-control-surveillance-event-review",
      source: "security-access-control",
      target: "surveillance-event-review",
      type: "contains",
    },
    {
      id: "security-access-control-surveillance-footage-retention",
      source: "security-access-control",
      target: "surveillance-footage-retention",
      type: "contains",
    },
    {
      id: "security-access-control-patrol-route-scheduling",
      source: "security-access-control",
      target: "patrol-route-scheduling",
      type: "contains",
    },
    {
      id: "security-access-control-patrol-execution-checklist",
      source: "security-access-control",
      target: "patrol-execution-checklist",
      type: "contains",
    },
    {
      id: "security-access-control-patrol-exception-reporting",
      source: "security-access-control",
      target: "patrol-exception-reporting",
      type: "contains",
    },
    {
      id: "security-access-control-patrol-performance-dashboard",
      source: "security-access-control",
      target: "patrol-performance-dashboard",
      type: "contains",
    },
    {
      id: "security-access-control-duress-alarm-monitoring",
      source: "security-access-control",
      target: "duress-alarm-monitoring",
      type: "contains",
    },
    {
      id: "security-access-control-workplace-violence-incident-intake",
      source: "security-access-control",
      target: "workplace-violence-incident-intake",
      type: "contains",
    },
    {
      id: "security-access-control-workplace-violence-case-management",
      source: "security-access-control",
      target: "workplace-violence-case-management",
      type: "contains",
    },
    {
      id: "security-access-control-workplace-violence-prevention-analytics",
      source: "security-access-control",
      target: "workplace-violence-prevention-analytics",
      type: "contains",
    },

    // Security & Access Control domain navigation flow
    {
      id: "badge-issuance-management-access-zone-permission-management",
      source: "badge-issuance-management",
      target: "access-zone-permission-management",
      type: "navigates",
    },
    {
      id: "access-zone-permission-management-access-credential-audit",
      source: "access-zone-permission-management",
      target: "access-credential-audit",
      type: "navigates",
    },
    {
      id: "access-credential-audit-access-control-analytics-dashboard",
      source: "access-credential-audit",
      target: "access-control-analytics-dashboard",
      type: "navigates",
    },
    {
      id: "visitor-registration-desk-visitor-watchlist-screening",
      source: "visitor-registration-desk",
      target: "visitor-watchlist-screening",
      type: "navigates",
    },
    {
      id: "visitor-watchlist-screening-visitor-pass-issuance",
      source: "visitor-watchlist-screening",
      target: "visitor-pass-issuance",
      type: "navigates",
    },
    {
      id: "visitor-pass-issuance-visitor-activity-dashboard",
      source: "visitor-pass-issuance",
      target: "visitor-activity-dashboard",
      type: "navigates",
    },
    {
      id: "security-incident-intake-incident-response-dispatch",
      source: "security-incident-intake",
      target: "incident-response-dispatch",
      type: "navigates",
    },
    {
      id: "incident-response-dispatch-incident-investigation-workspace",
      source: "incident-response-dispatch",
      target: "incident-investigation-workspace",
      type: "navigates",
    },
    {
      id: "incident-investigation-workspace-incident-resolution-reporting",
      source: "incident-investigation-workspace",
      target: "incident-resolution-reporting",
      type: "navigates",
    },
    {
      id: "surveillance-monitoring-console-camera-health-management",
      source: "surveillance-monitoring-console",
      target: "camera-health-management",
      type: "navigates",
    },
    {
      id: "surveillance-monitoring-console-surveillance-event-review",
      source: "surveillance-monitoring-console",
      target: "surveillance-event-review",
      type: "navigates",
    },
    {
      id: "surveillance-event-review-surveillance-footage-retention",
      source: "surveillance-event-review",
      target: "surveillance-footage-retention",
      type: "navigates",
    },
    {
      id: "patrol-route-scheduling-patrol-execution-checklist",
      source: "patrol-route-scheduling",
      target: "patrol-execution-checklist",
      type: "navigates",
    },
    {
      id: "patrol-execution-checklist-patrol-exception-reporting",
      source: "patrol-execution-checklist",
      target: "patrol-exception-reporting",
      type: "navigates",
    },
    {
      id: "patrol-exception-reporting-patrol-performance-dashboard",
      source: "patrol-exception-reporting",
      target: "patrol-performance-dashboard",
      type: "navigates",
    },
    {
      id: "duress-alarm-monitoring-workplace-violence-incident-intake",
      source: "duress-alarm-monitoring",
      target: "workplace-violence-incident-intake",
      type: "navigates",
    },
    {
      id: "workplace-violence-incident-intake-workplace-violence-case-management",
      source: "workplace-violence-incident-intake",
      target: "workplace-violence-case-management",
      type: "navigates",
    },
    {
      id: "workplace-violence-case-management-workplace-violence-prevention-analytics",
      source: "workplace-violence-case-management",
      target: "workplace-violence-prevention-analytics",
      type: "navigates",
    },
    {
      id: "security-incident-intake-work-order-intake",
      source: "security-incident-intake",
      target: "work-order-intake",
      type: "navigates",
    },
    {
      id: "workplace-violence-prevention-analytics-facilities-compliance-corrective-action",
      source: "workplace-violence-prevention-analytics",
      target: "facilities-compliance-corrective-action",
      type: "navigates",
    },

    // Hospital OS to Internal Transportation & Logistics module
    {
      id: "hospital-os-internal-transportation-logistics",
      source: "hospital-os",
      target: "internal-transportation-logistics",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-patient-transport-request-intake",
      source: "internal-transportation-logistics",
      target: "patient-transport-request-intake",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-dispatch-console",
      source: "internal-transportation-logistics",
      target: "transport-dispatch-console",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-execution-workspace",
      source: "internal-transportation-logistics",
      target: "transport-execution-workspace",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-completion-verification",
      source: "internal-transportation-logistics",
      target: "transport-completion-verification",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-specimen-courier-request-intake",
      source: "internal-transportation-logistics",
      target: "specimen-courier-request-intake",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-courier-route-dispatch",
      source: "internal-transportation-logistics",
      target: "courier-route-dispatch",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-chain-of-custody-tracking",
      source: "internal-transportation-logistics",
      target: "chain-of-custody-tracking",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-specimen-delivery-confirmation",
      source: "internal-transportation-logistics",
      target: "specimen-delivery-confirmation",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-internal-delivery-request-management",
      source: "internal-transportation-logistics",
      target: "internal-delivery-request-management",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-delivery-route-optimization",
      source: "internal-transportation-logistics",
      target: "delivery-route-optimization",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-delivery-execution-tracking",
      source: "internal-transportation-logistics",
      target: "delivery-execution-tracking",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-delivery-exception-management",
      source: "internal-transportation-logistics",
      target: "delivery-exception-management",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-fleet-inventory",
      source: "internal-transportation-logistics",
      target: "transport-fleet-inventory",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-equipment-availability-tracking",
      source: "internal-transportation-logistics",
      target: "equipment-availability-tracking",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-fleet-condition-inspection",
      source: "internal-transportation-logistics",
      target: "fleet-condition-inspection",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-fleet-utilization-dashboard",
      source: "internal-transportation-logistics",
      target: "fleet-utilization-dashboard",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-performance-dashboard",
      source: "internal-transportation-logistics",
      target: "transport-performance-dashboard",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-demand-forecasting",
      source: "internal-transportation-logistics",
      target: "transport-demand-forecasting",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-transport-sla-compliance-monitoring",
      source: "internal-transportation-logistics",
      target: "transport-sla-compliance-monitoring",
      type: "contains",
    },
    {
      id: "internal-transportation-logistics-executive-transport-dashboard",
      source: "internal-transportation-logistics",
      target: "executive-transport-dashboard",
      type: "contains",
    },

    // Internal Transportation & Logistics domain navigation flow
    {
      id: "patient-transport-request-intake-transport-dispatch-console",
      source: "patient-transport-request-intake",
      target: "transport-dispatch-console",
      type: "navigates",
    },
    {
      id: "transport-dispatch-console-transport-execution-workspace",
      source: "transport-dispatch-console",
      target: "transport-execution-workspace",
      type: "navigates",
    },
    {
      id: "transport-execution-workspace-transport-completion-verification",
      source: "transport-execution-workspace",
      target: "transport-completion-verification",
      type: "navigates",
    },
    {
      id: "specimen-courier-request-intake-courier-route-dispatch",
      source: "specimen-courier-request-intake",
      target: "courier-route-dispatch",
      type: "navigates",
    },
    {
      id: "courier-route-dispatch-chain-of-custody-tracking",
      source: "courier-route-dispatch",
      target: "chain-of-custody-tracking",
      type: "navigates",
    },
    {
      id: "chain-of-custody-tracking-specimen-delivery-confirmation",
      source: "chain-of-custody-tracking",
      target: "specimen-delivery-confirmation",
      type: "navigates",
    },
    {
      id: "internal-delivery-request-management-delivery-route-optimization",
      source: "internal-delivery-request-management",
      target: "delivery-route-optimization",
      type: "navigates",
    },
    {
      id: "delivery-route-optimization-delivery-execution-tracking",
      source: "delivery-route-optimization",
      target: "delivery-execution-tracking",
      type: "navigates",
    },
    {
      id: "delivery-execution-tracking-delivery-exception-management",
      source: "delivery-execution-tracking",
      target: "delivery-exception-management",
      type: "navigates",
    },
    {
      id: "transport-fleet-inventory-equipment-availability-tracking",
      source: "transport-fleet-inventory",
      target: "equipment-availability-tracking",
      type: "navigates",
    },
    {
      id: "equipment-availability-tracking-fleet-condition-inspection",
      source: "equipment-availability-tracking",
      target: "fleet-condition-inspection",
      type: "navigates",
    },
    {
      id: "fleet-condition-inspection-fleet-utilization-dashboard",
      source: "fleet-condition-inspection",
      target: "fleet-utilization-dashboard",
      type: "navigates",
    },
    {
      id: "transport-performance-dashboard-transport-demand-forecasting",
      source: "transport-performance-dashboard",
      target: "transport-demand-forecasting",
      type: "navigates",
    },
    {
      id: "transport-demand-forecasting-transport-sla-compliance-monitoring",
      source: "transport-demand-forecasting",
      target: "transport-sla-compliance-monitoring",
      type: "navigates",
    },
    {
      id: "transport-sla-compliance-monitoring-executive-transport-dashboard",
      source: "transport-sla-compliance-monitoring",
      target: "executive-transport-dashboard",
      type: "navigates",
    },
    {
      id: "specimen-delivery-confirmation-pathology-investigation",
      source: "specimen-delivery-confirmation",
      target: "pathology-investigation",
      type: "navigates",
    },
    {
      id: "internal-delivery-request-management-purchase-requisition-management",
      source: "internal-delivery-request-management",
      target: "purchase-requisition-management",
      type: "navigates",
    },

    // Hospital OS to Mortuary Services module
    {
      id: "hospital-os-mortuary-services",
      source: "hospital-os",
      target: "mortuary-services",
      type: "contains",
    },
    {
      id: "mortuary-services-deceased-patient-intake",
      source: "mortuary-services",
      target: "deceased-patient-intake",
      type: "contains",
    },
    {
      id: "mortuary-services-body-storage-assignment",
      source: "mortuary-services",
      target: "body-storage-assignment",
      type: "contains",
    },
    {
      id: "mortuary-services-morgue-capacity-dashboard",
      source: "mortuary-services",
      target: "morgue-capacity-dashboard",
      type: "contains",
    },
    {
      id: "mortuary-services-body-identification-verification",
      source: "mortuary-services",
      target: "body-identification-verification",
      type: "contains",
    },
    {
      id: "mortuary-services-autopsy-authorization-management",
      source: "mortuary-services",
      target: "autopsy-authorization-management",
      type: "contains",
    },
    {
      id: "mortuary-services-autopsy-scheduling",
      source: "mortuary-services",
      target: "autopsy-scheduling",
      type: "contains",
    },
    {
      id: "mortuary-services-autopsy-documentation-workspace",
      source: "mortuary-services",
      target: "autopsy-documentation-workspace",
      type: "contains",
    },
    {
      id: "mortuary-services-autopsy-report-finalization",
      source: "mortuary-services",
      target: "autopsy-report-finalization",
      type: "contains",
    },
    {
      id: "mortuary-services-death-certificate-preparation",
      source: "mortuary-services",
      target: "death-certificate-preparation",
      type: "contains",
    },
    {
      id: "mortuary-services-cause-of-death-verification",
      source: "mortuary-services",
      target: "cause-of-death-verification",
      type: "contains",
    },
    {
      id: "mortuary-services-family-notification-management",
      source: "mortuary-services",
      target: "family-notification-management",
      type: "contains",
    },
    {
      id: "mortuary-services-bereavement-support-coordination",
      source: "mortuary-services",
      target: "bereavement-support-coordination",
      type: "contains",
    },
    {
      id: "mortuary-services-body-release-authorization",
      source: "mortuary-services",
      target: "body-release-authorization",
      type: "contains",
    },
    {
      id: "mortuary-services-funeral-home-coordination",
      source: "mortuary-services",
      target: "funeral-home-coordination",
      type: "contains",
    },
    {
      id: "mortuary-services-release-chain-of-custody-tracking",
      source: "mortuary-services",
      target: "release-chain-of-custody-tracking",
      type: "contains",
    },
    {
      id: "mortuary-services-mortuary-operations-analytics",
      source: "mortuary-services",
      target: "mortuary-operations-analytics",
      type: "contains",
    },

    // Mortuary Services domain navigation flow
    {
      id: "deceased-patient-intake-body-storage-assignment",
      source: "deceased-patient-intake",
      target: "body-storage-assignment",
      type: "navigates",
    },
    {
      id: "body-storage-assignment-body-identification-verification",
      source: "body-storage-assignment",
      target: "body-identification-verification",
      type: "navigates",
    },
    {
      id: "body-storage-assignment-morgue-capacity-dashboard",
      source: "body-storage-assignment",
      target: "morgue-capacity-dashboard",
      type: "navigates",
    },
    {
      id: "autopsy-authorization-management-autopsy-scheduling",
      source: "autopsy-authorization-management",
      target: "autopsy-scheduling",
      type: "navigates",
    },
    {
      id: "autopsy-scheduling-autopsy-documentation-workspace",
      source: "autopsy-scheduling",
      target: "autopsy-documentation-workspace",
      type: "navigates",
    },
    {
      id: "autopsy-documentation-workspace-autopsy-report-finalization",
      source: "autopsy-documentation-workspace",
      target: "autopsy-report-finalization",
      type: "navigates",
    },
    {
      id: "autopsy-report-finalization-cause-of-death-verification",
      source: "autopsy-report-finalization",
      target: "cause-of-death-verification",
      type: "navigates",
    },
    {
      id: "cause-of-death-verification-death-certificate-preparation",
      source: "cause-of-death-verification",
      target: "death-certificate-preparation",
      type: "navigates",
    },
    {
      id: "death-certificate-preparation-family-notification-management",
      source: "death-certificate-preparation",
      target: "family-notification-management",
      type: "navigates",
    },
    {
      id: "family-notification-management-bereavement-support-coordination",
      source: "family-notification-management",
      target: "bereavement-support-coordination",
      type: "navigates",
    },
    {
      id: "body-identification-verification-body-release-authorization",
      source: "body-identification-verification",
      target: "body-release-authorization",
      type: "navigates",
    },
    {
      id: "body-release-authorization-funeral-home-coordination",
      source: "body-release-authorization",
      target: "funeral-home-coordination",
      type: "navigates",
    },
    {
      id: "funeral-home-coordination-release-chain-of-custody-tracking",
      source: "funeral-home-coordination",
      target: "release-chain-of-custody-tracking",
      type: "navigates",
    },
    {
      id: "release-chain-of-custody-tracking-mortuary-operations-analytics",
      source: "release-chain-of-custody-tracking",
      target: "mortuary-operations-analytics",
      type: "navigates",
    },
    {
      id: "deceased-patient-intake-patient-transport-request-intake",
      source: "deceased-patient-intake",
      target: "patient-transport-request-intake",
      type: "navigates",
    },
    {
      id: "funeral-home-coordination-visitor-registration-desk",
      source: "funeral-home-coordination",
      target: "visitor-registration-desk",
      type: "navigates",
    },

    // Hospital OS to Patient Support Services & Hospitality module
    {
      id: "hospital-os-patient-support-hospitality",
      source: "hospital-os",
      target: "patient-support-hospitality",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-guest-services-request-intake",
      source: "patient-support-hospitality",
      target: "guest-services-request-intake",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-concierge-service-fulfillment",
      source: "patient-support-hospitality",
      target: "concierge-service-fulfillment",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-wayfinding-assistance-management",
      source: "patient-support-hospitality",
      target: "wayfinding-assistance-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-guest-services-activity-dashboard",
      source: "patient-support-hospitality",
      target: "guest-services-activity-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-amenity-request-intake",
      source: "patient-support-hospitality",
      target: "amenity-request-intake",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-amenity-fulfillment-workspace",
      source: "patient-support-hospitality",
      target: "amenity-fulfillment-workspace",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-amenity-inventory-management",
      source: "patient-support-hospitality",
      target: "amenity-inventory-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-amenity-request-performance-dashboard",
      source: "patient-support-hospitality",
      target: "amenity-request-performance-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-interpreter-request-intake",
      source: "patient-support-hospitality",
      target: "interpreter-request-intake",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-interpreter-dispatch-scheduling",
      source: "patient-support-hospitality",
      target: "interpreter-dispatch-scheduling",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-remote-interpretation-session-management",
      source: "patient-support-hospitality",
      target: "remote-interpretation-session-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-language-services-utilization-dashboard",
      source: "patient-support-hospitality",
      target: "language-services-utilization-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-complaint-grievance-intake",
      source: "patient-support-hospitality",
      target: "complaint-grievance-intake",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-grievance-investigation-workspace",
      source: "patient-support-hospitality",
      target: "grievance-investigation-workspace",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-grievance-resolution-tracking",
      source: "patient-support-hospitality",
      target: "grievance-resolution-tracking",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-grievance-trend-analytics",
      source: "patient-support-hospitality",
      target: "grievance-trend-analytics",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-survey-distribution-management",
      source: "patient-support-hospitality",
      target: "survey-distribution-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-feedback-response-collection",
      source: "patient-support-hospitality",
      target: "feedback-response-collection",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-patient-experience-analytics-dashboard",
      source: "patient-support-hospitality",
      target: "patient-experience-analytics-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-service-recovery-action-tracking",
      source: "patient-support-hospitality",
      target: "service-recovery-action-tracking",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-volunteer-recruitment-onboarding",
      source: "patient-support-hospitality",
      target: "volunteer-recruitment-onboarding",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-volunteer-scheduling-management",
      source: "patient-support-hospitality",
      target: "volunteer-scheduling-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-volunteer-assignment-tracking",
      source: "patient-support-hospitality",
      target: "volunteer-assignment-tracking",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-volunteer-program-performance-dashboard",
      source: "patient-support-hospitality",
      target: "volunteer-program-performance-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-accommodation-request-intake",
      source: "patient-support-hospitality",
      target: "accommodation-request-intake",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-lodging-availability-management",
      source: "patient-support-hospitality",
      target: "lodging-availability-management",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-accommodation-assignment-workspace",
      source: "patient-support-hospitality",
      target: "accommodation-assignment-workspace",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-accommodation-utilization-dashboard",
      source: "patient-support-hospitality",
      target: "accommodation-utilization-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-hospitality-services-dashboard",
      source: "patient-support-hospitality",
      target: "hospitality-services-dashboard",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-service-quality-benchmarking",
      source: "patient-support-hospitality",
      target: "service-quality-benchmarking",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-hospitality-demand-forecasting",
      source: "patient-support-hospitality",
      target: "hospitality-demand-forecasting",
      type: "contains",
    },
    {
      id: "patient-support-hospitality-executive-hospitality-dashboard",
      source: "patient-support-hospitality",
      target: "executive-hospitality-dashboard",
      type: "contains",
    },

    // Patient Support Services & Hospitality domain navigation flow
    {
      id: "guest-services-request-intake-concierge-service-fulfillment",
      source: "guest-services-request-intake",
      target: "concierge-service-fulfillment",
      type: "navigates",
    },
    {
      id: "guest-services-request-intake-wayfinding-assistance-management",
      source: "guest-services-request-intake",
      target: "wayfinding-assistance-management",
      type: "navigates",
    },
    {
      id: "concierge-service-fulfillment-guest-services-activity-dashboard",
      source: "concierge-service-fulfillment",
      target: "guest-services-activity-dashboard",
      type: "navigates",
    },
    {
      id: "amenity-request-intake-amenity-fulfillment-workspace",
      source: "amenity-request-intake",
      target: "amenity-fulfillment-workspace",
      type: "navigates",
    },
    {
      id: "amenity-fulfillment-workspace-amenity-inventory-management",
      source: "amenity-fulfillment-workspace",
      target: "amenity-inventory-management",
      type: "navigates",
    },
    {
      id: "amenity-inventory-management-amenity-request-performance-dashboard",
      source: "amenity-inventory-management",
      target: "amenity-request-performance-dashboard",
      type: "navigates",
    },
    {
      id: "interpreter-request-intake-interpreter-dispatch-scheduling",
      source: "interpreter-request-intake",
      target: "interpreter-dispatch-scheduling",
      type: "navigates",
    },
    {
      id: "interpreter-dispatch-scheduling-remote-interpretation-session-management",
      source: "interpreter-dispatch-scheduling",
      target: "remote-interpretation-session-management",
      type: "navigates",
    },
    {
      id: "remote-interpretation-session-management-language-services-utilization-dashboard",
      source: "remote-interpretation-session-management",
      target: "language-services-utilization-dashboard",
      type: "navigates",
    },
    {
      id: "complaint-grievance-intake-grievance-investigation-workspace",
      source: "complaint-grievance-intake",
      target: "grievance-investigation-workspace",
      type: "navigates",
    },
    {
      id: "grievance-investigation-workspace-grievance-resolution-tracking",
      source: "grievance-investigation-workspace",
      target: "grievance-resolution-tracking",
      type: "navigates",
    },
    {
      id: "grievance-resolution-tracking-grievance-trend-analytics",
      source: "grievance-resolution-tracking",
      target: "grievance-trend-analytics",
      type: "navigates",
    },
    {
      id: "survey-distribution-management-feedback-response-collection",
      source: "survey-distribution-management",
      target: "feedback-response-collection",
      type: "navigates",
    },
    {
      id: "feedback-response-collection-patient-experience-analytics-dashboard",
      source: "feedback-response-collection",
      target: "patient-experience-analytics-dashboard",
      type: "navigates",
    },
    {
      id: "feedback-response-collection-service-recovery-action-tracking",
      source: "feedback-response-collection",
      target: "service-recovery-action-tracking",
      type: "navigates",
    },
    {
      id: "volunteer-recruitment-onboarding-volunteer-scheduling-management",
      source: "volunteer-recruitment-onboarding",
      target: "volunteer-scheduling-management",
      type: "navigates",
    },
    {
      id: "volunteer-scheduling-management-volunteer-assignment-tracking",
      source: "volunteer-scheduling-management",
      target: "volunteer-assignment-tracking",
      type: "navigates",
    },
    {
      id: "volunteer-assignment-tracking-volunteer-program-performance-dashboard",
      source: "volunteer-assignment-tracking",
      target: "volunteer-program-performance-dashboard",
      type: "navigates",
    },
    {
      id: "accommodation-request-intake-lodging-availability-management",
      source: "accommodation-request-intake",
      target: "lodging-availability-management",
      type: "navigates",
    },
    {
      id: "lodging-availability-management-accommodation-assignment-workspace",
      source: "lodging-availability-management",
      target: "accommodation-assignment-workspace",
      type: "navigates",
    },
    {
      id: "accommodation-assignment-workspace-accommodation-utilization-dashboard",
      source: "accommodation-assignment-workspace",
      target: "accommodation-utilization-dashboard",
      type: "navigates",
    },
    {
      id: "hospitality-services-dashboard-service-quality-benchmarking",
      source: "hospitality-services-dashboard",
      target: "service-quality-benchmarking",
      type: "navigates",
    },
    {
      id: "service-quality-benchmarking-hospitality-demand-forecasting",
      source: "service-quality-benchmarking",
      target: "hospitality-demand-forecasting",
      type: "navigates",
    },
    {
      id: "hospitality-demand-forecasting-executive-hospitality-dashboard",
      source: "hospitality-demand-forecasting",
      target: "executive-hospitality-dashboard",
      type: "navigates",
    },
    {
      id: "accommodation-assignment-workspace-housekeeping-request-intake",
      source: "accommodation-assignment-workspace",
      target: "housekeeping-request-intake",
      type: "navigates",
    },
    {
      id: "accommodation-request-intake-social-work-referral-intake",
      source: "accommodation-request-intake",
      target: "social-work-referral-intake",
      type: "navigates",
    },

    // Hospital OS to Infection Prevention Operations module
    {
      id: "hospital-os-infection-prevention-operations",
      source: "hospital-os",
      target: "infection-prevention-operations",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-outbreak-signal-detection",
      source: "infection-prevention-operations",
      target: "outbreak-signal-detection",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-outbreak-investigation-workspace",
      source: "infection-prevention-operations",
      target: "outbreak-investigation-workspace",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-outbreak-containment-management",
      source: "infection-prevention-operations",
      target: "outbreak-containment-management",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-outbreak-resolution-reporting",
      source: "infection-prevention-operations",
      target: "outbreak-resolution-reporting",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-hand-hygiene-observation-capture",
      source: "infection-prevention-operations",
      target: "hand-hygiene-observation-capture",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-hand-hygiene-compliance-dashboard",
      source: "infection-prevention-operations",
      target: "hand-hygiene-compliance-dashboard",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-hand-hygiene-unit-benchmarking",
      source: "infection-prevention-operations",
      target: "hand-hygiene-unit-benchmarking",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-hand-hygiene-improvement-action-tracking",
      source: "infection-prevention-operations",
      target: "hand-hygiene-improvement-action-tracking",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-antimicrobial-prescription-review",
      source: "infection-prevention-operations",
      target: "antimicrobial-prescription-review",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-stewardship-intervention-tracking",
      source: "infection-prevention-operations",
      target: "stewardship-intervention-tracking",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-antibiogram-management",
      source: "infection-prevention-operations",
      target: "antibiogram-management",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-antimicrobial-utilization-dashboard",
      source: "infection-prevention-operations",
      target: "antimicrobial-utilization-dashboard",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-ipc-rounding-checklist",
      source: "infection-prevention-operations",
      target: "ipc-rounding-checklist",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-ipc-audit-finding-management",
      source: "infection-prevention-operations",
      target: "ipc-audit-finding-management",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-ipc-corrective-action-tracking",
      source: "infection-prevention-operations",
      target: "ipc-corrective-action-tracking",
      type: "contains",
    },
    {
      id: "infection-prevention-operations-ipc-program-performance-dashboard",
      source: "infection-prevention-operations",
      target: "ipc-program-performance-dashboard",
      type: "contains",
    },

    // Infection Prevention Operations domain navigation flow
    {
      id: "outbreak-signal-detection-outbreak-investigation-workspace",
      source: "outbreak-signal-detection",
      target: "outbreak-investigation-workspace",
      type: "navigates",
    },
    {
      id: "outbreak-investigation-workspace-outbreak-containment-management",
      source: "outbreak-investigation-workspace",
      target: "outbreak-containment-management",
      type: "navigates",
    },
    {
      id: "outbreak-containment-management-outbreak-resolution-reporting",
      source: "outbreak-containment-management",
      target: "outbreak-resolution-reporting",
      type: "navigates",
    },
    {
      id: "hand-hygiene-observation-capture-hand-hygiene-compliance-dashboard",
      source: "hand-hygiene-observation-capture",
      target: "hand-hygiene-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "hand-hygiene-compliance-dashboard-hand-hygiene-unit-benchmarking",
      source: "hand-hygiene-compliance-dashboard",
      target: "hand-hygiene-unit-benchmarking",
      type: "navigates",
    },
    {
      id: "hand-hygiene-unit-benchmarking-hand-hygiene-improvement-action-tracking",
      source: "hand-hygiene-unit-benchmarking",
      target: "hand-hygiene-improvement-action-tracking",
      type: "navigates",
    },
    {
      id: "antimicrobial-prescription-review-stewardship-intervention-tracking",
      source: "antimicrobial-prescription-review",
      target: "stewardship-intervention-tracking",
      type: "navigates",
    },
    {
      id: "stewardship-intervention-tracking-antibiogram-management",
      source: "stewardship-intervention-tracking",
      target: "antibiogram-management",
      type: "navigates",
    },
    {
      id: "antibiogram-management-antimicrobial-utilization-dashboard",
      source: "antibiogram-management",
      target: "antimicrobial-utilization-dashboard",
      type: "navigates",
    },
    {
      id: "ipc-rounding-checklist-ipc-audit-finding-management",
      source: "ipc-rounding-checklist",
      target: "ipc-audit-finding-management",
      type: "navigates",
    },
    {
      id: "ipc-audit-finding-management-ipc-corrective-action-tracking",
      source: "ipc-audit-finding-management",
      target: "ipc-corrective-action-tracking",
      type: "navigates",
    },
    {
      id: "ipc-corrective-action-tracking-ipc-program-performance-dashboard",
      source: "ipc-corrective-action-tracking",
      target: "ipc-program-performance-dashboard",
      type: "navigates",
    },
    {
      id: "outbreak-containment-management-infection-isolation-management",
      source: "outbreak-containment-management",
      target: "infection-isolation-management",
      type: "navigates",
    },
    {
      id: "ipc-rounding-checklist-environmental-surveillance-dashboard",
      source: "ipc-rounding-checklist",
      target: "environmental-surveillance-dashboard",
      type: "navigates",
    },

    // Hospital OS to Clinical Equipment Operations module
    {
      id: "hospital-os-clinical-equipment-operations",
      source: "hospital-os",
      target: "clinical-equipment-operations",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-equipment-checkout-request",
      source: "clinical-equipment-operations",
      target: "equipment-checkout-request",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-equipment-assignment-workspace",
      source: "clinical-equipment-operations",
      target: "equipment-assignment-workspace",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-ward-equipment-availability-board",
      source: "clinical-equipment-operations",
      target: "ward-equipment-availability-board",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-equipment-return-check-in",
      source: "clinical-equipment-operations",
      target: "equipment-return-check-in",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-pre-use-verification-checklist",
      source: "clinical-equipment-operations",
      target: "pre-use-verification-checklist",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-pre-use-verification-exception-management",
      source: "clinical-equipment-operations",
      target: "pre-use-verification-exception-management",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-pre-use-verification-compliance-dashboard",
      source: "clinical-equipment-operations",
      target: "pre-use-verification-compliance-dashboard",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-equipment-quarantine-management",
      source: "clinical-equipment-operations",
      target: "equipment-quarantine-management",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-reprocessing-request-intake",
      source: "clinical-equipment-operations",
      target: "reprocessing-request-intake",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-reprocessing-execution-workspace",
      source: "clinical-equipment-operations",
      target: "reprocessing-execution-workspace",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-reprocessing-verification-signoff",
      source: "clinical-equipment-operations",
      target: "reprocessing-verification-signoff",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-reprocessing-compliance-dashboard",
      source: "clinical-equipment-operations",
      target: "reprocessing-compliance-dashboard",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-competency-curriculum-management",
      source: "clinical-equipment-operations",
      target: "competency-curriculum-management",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-staff-competency-assessment",
      source: "clinical-equipment-operations",
      target: "staff-competency-assessment",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-competency-expiration-tracking",
      source: "clinical-equipment-operations",
      target: "competency-expiration-tracking",
      type: "contains",
    },
    {
      id: "clinical-equipment-operations-training-program-performance-dashboard",
      source: "clinical-equipment-operations",
      target: "training-program-performance-dashboard",
      type: "contains",
    },

    // Clinical Equipment Operations domain navigation flow
    {
      id: "equipment-checkout-request-equipment-assignment-workspace",
      source: "equipment-checkout-request",
      target: "equipment-assignment-workspace",
      type: "navigates",
    },
    {
      id: "equipment-assignment-workspace-ward-equipment-availability-board",
      source: "equipment-assignment-workspace",
      target: "ward-equipment-availability-board",
      type: "navigates",
    },
    {
      id: "ward-equipment-availability-board-equipment-return-check-in",
      source: "ward-equipment-availability-board",
      target: "equipment-return-check-in",
      type: "navigates",
    },
    {
      id: "pre-use-verification-checklist-pre-use-verification-exception-management",
      source: "pre-use-verification-checklist",
      target: "pre-use-verification-exception-management",
      type: "navigates",
    },
    {
      id: "pre-use-verification-exception-management-equipment-quarantine-management",
      source: "pre-use-verification-exception-management",
      target: "equipment-quarantine-management",
      type: "navigates",
    },
    {
      id: "pre-use-verification-checklist-pre-use-verification-compliance-dashboard",
      source: "pre-use-verification-checklist",
      target: "pre-use-verification-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "reprocessing-request-intake-reprocessing-execution-workspace",
      source: "reprocessing-request-intake",
      target: "reprocessing-execution-workspace",
      type: "navigates",
    },
    {
      id: "reprocessing-execution-workspace-reprocessing-verification-signoff",
      source: "reprocessing-execution-workspace",
      target: "reprocessing-verification-signoff",
      type: "navigates",
    },
    {
      id: "reprocessing-verification-signoff-reprocessing-compliance-dashboard",
      source: "reprocessing-verification-signoff",
      target: "reprocessing-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "competency-curriculum-management-staff-competency-assessment",
      source: "competency-curriculum-management",
      target: "staff-competency-assessment",
      type: "navigates",
    },
    {
      id: "staff-competency-assessment-competency-expiration-tracking",
      source: "staff-competency-assessment",
      target: "competency-expiration-tracking",
      type: "navigates",
    },
    {
      id: "competency-expiration-tracking-training-program-performance-dashboard",
      source: "competency-expiration-tracking",
      target: "training-program-performance-dashboard",
      type: "navigates",
    },
    {
      id: "equipment-checkout-request-equipment-availability-locator",
      source: "equipment-checkout-request",
      target: "equipment-availability-locator",
      type: "navigates",
    },
    {
      id: "pre-use-verification-exception-management-equipment-failure-intake",
      source: "pre-use-verification-exception-management",
      target: "equipment-failure-intake",
      type: "navigates",
    },

    // Hospital OS to Ancillary Services Analytics module
    {
      id: "hospital-os-ancillary-services-analytics",
      source: "hospital-os",
      target: "ancillary-services-analytics",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-unified-performance-dashboard",
      source: "ancillary-services-analytics",
      target: "unified-performance-dashboard",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-cross-department-kpi-configuration",
      source: "ancillary-services-analytics",
      target: "cross-department-kpi-configuration",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-performance-anomaly-detection",
      source: "ancillary-services-analytics",
      target: "performance-anomaly-detection",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-department-performance-drilldown",
      source: "ancillary-services-analytics",
      target: "department-performance-drilldown",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-sla-definition-management",
      source: "ancillary-services-analytics",
      target: "sla-definition-management",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-sla-compliance-benchmarking-dashboard",
      source: "ancillary-services-analytics",
      target: "sla-compliance-benchmarking-dashboard",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-department-benchmarking-comparison",
      source: "ancillary-services-analytics",
      target: "department-benchmarking-comparison",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-sla-breach-escalation-tracking",
      source: "ancillary-services-analytics",
      target: "sla-breach-escalation-tracking",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-ancillary-cost-allocation-dashboard",
      source: "ancillary-services-analytics",
      target: "ancillary-cost-allocation-dashboard",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-budget-variance-analysis",
      source: "ancillary-services-analytics",
      target: "budget-variance-analysis",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-cost-per-unit-benchmarking",
      source: "ancillary-services-analytics",
      target: "cost-per-unit-benchmarking",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-budget-forecast-planning",
      source: "ancillary-services-analytics",
      target: "budget-forecast-planning",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-executive-ancillary-scorecard",
      source: "ancillary-services-analytics",
      target: "executive-ancillary-scorecard",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-ancillary-services-strategic-initiative-tracking",
      source: "ancillary-services-analytics",
      target: "ancillary-services-strategic-initiative-tracking",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-board-reporting-package-generation",
      source: "ancillary-services-analytics",
      target: "board-reporting-package-generation",
      type: "contains",
    },
    {
      id: "ancillary-services-analytics-ancillary-services-benchmarking-vs-industry",
      source: "ancillary-services-analytics",
      target: "ancillary-services-benchmarking-vs-industry",
      type: "contains",
    },

    // Ancillary Services Analytics domain navigation flow
    {
      id: "unified-performance-dashboard-cross-department-kpi-configuration",
      source: "unified-performance-dashboard",
      target: "cross-department-kpi-configuration",
      type: "navigates",
    },
    {
      id: "unified-performance-dashboard-performance-anomaly-detection",
      source: "unified-performance-dashboard",
      target: "performance-anomaly-detection",
      type: "navigates",
    },
    {
      id: "performance-anomaly-detection-department-performance-drilldown",
      source: "performance-anomaly-detection",
      target: "department-performance-drilldown",
      type: "navigates",
    },
    {
      id: "sla-definition-management-sla-compliance-benchmarking-dashboard",
      source: "sla-definition-management",
      target: "sla-compliance-benchmarking-dashboard",
      type: "navigates",
    },
    {
      id: "sla-compliance-benchmarking-dashboard-department-benchmarking-comparison",
      source: "sla-compliance-benchmarking-dashboard",
      target: "department-benchmarking-comparison",
      type: "navigates",
    },
    {
      id: "sla-compliance-benchmarking-dashboard-sla-breach-escalation-tracking",
      source: "sla-compliance-benchmarking-dashboard",
      target: "sla-breach-escalation-tracking",
      type: "navigates",
    },
    {
      id: "ancillary-cost-allocation-dashboard-budget-variance-analysis",
      source: "ancillary-cost-allocation-dashboard",
      target: "budget-variance-analysis",
      type: "navigates",
    },
    {
      id: "budget-variance-analysis-cost-per-unit-benchmarking",
      source: "budget-variance-analysis",
      target: "cost-per-unit-benchmarking",
      type: "navigates",
    },
    {
      id: "cost-per-unit-benchmarking-budget-forecast-planning",
      source: "cost-per-unit-benchmarking",
      target: "budget-forecast-planning",
      type: "navigates",
    },
    {
      id: "executive-ancillary-scorecard-ancillary-services-strategic-initiative-tracking",
      source: "executive-ancillary-scorecard",
      target: "ancillary-services-strategic-initiative-tracking",
      type: "navigates",
    },
    {
      id: "executive-ancillary-scorecard-board-reporting-package-generation",
      source: "executive-ancillary-scorecard",
      target: "board-reporting-package-generation",
      type: "navigates",
    },
    {
      id: "board-reporting-package-generation-ancillary-services-benchmarking-vs-industry",
      source: "board-reporting-package-generation",
      target: "ancillary-services-benchmarking-vs-industry",
      type: "navigates",
    },
    {
      id: "unified-performance-dashboard-hospitality-services-dashboard",
      source: "unified-performance-dashboard",
      target: "hospitality-services-dashboard",
      type: "navigates",
    },
    {
      id: "executive-ancillary-scorecard-executive-biomedical-dashboard",
      source: "executive-ancillary-scorecard",
      target: "executive-biomedical-dashboard",
      type: "navigates",
    },

    // Enterprise Administration contains edges
    {
      id: "hospital-os-enterprise-administration",
      source: "hospital-os",
      target: "enterprise-administration",
      type: "contains",
    },
    {
      id: "enterprise-administration-org-hierarchy-explorer",
      source: "enterprise-administration",
      target: "org-hierarchy-explorer",
      type: "contains",
    },
    {
      id: "enterprise-administration-org-chart-builder",
      source: "enterprise-administration",
      target: "org-chart-builder",
      type: "contains",
    },
    {
      id: "enterprise-administration-org-change-impact-analysis",
      source: "enterprise-administration",
      target: "org-change-impact-analysis",
      type: "contains",
    },
    {
      id: "enterprise-administration-org-governance-approval-dashboard",
      source: "enterprise-administration",
      target: "org-governance-approval-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-department-administration-workspace",
      source: "enterprise-administration",
      target: "department-administration-workspace",
      type: "contains",
    },
    {
      id: "enterprise-administration-department-directory",
      source: "enterprise-administration",
      target: "department-directory",
      type: "contains",
    },
    {
      id: "enterprise-administration-department-service-catalog",
      source: "enterprise-administration",
      target: "department-service-catalog",
      type: "contains",
    },
    {
      id: "enterprise-administration-department-lifecycle-timeline",
      source: "enterprise-administration",
      target: "department-lifecycle-timeline",
      type: "contains",
    },
    {
      id: "enterprise-administration-enterprise-facility-registry",
      source: "enterprise-administration",
      target: "enterprise-facility-registry",
      type: "contains",
    },
    {
      id: "enterprise-administration-interactive-facility-map",
      source: "enterprise-administration",
      target: "interactive-facility-map",
      type: "contains",
    },
    {
      id: "enterprise-administration-facility-administration-workspace",
      source: "enterprise-administration",
      target: "facility-administration-workspace",
      type: "contains",
    },
    {
      id: "enterprise-administration-facility-regulatory-compliance-dashboard",
      source: "enterprise-administration",
      target: "facility-regulatory-compliance-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-business-unit-administration-workspace",
      source: "enterprise-administration",
      target: "business-unit-administration-workspace",
      type: "contains",
    },
    {
      id: "enterprise-administration-enterprise-business-unit-explorer",
      source: "enterprise-administration",
      target: "enterprise-business-unit-explorer",
      type: "contains",
    },
    {
      id: "enterprise-administration-business-unit-impact-dashboard",
      source: "enterprise-administration",
      target: "business-unit-impact-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-executive-business-unit-portfolio-dashboard",
      source: "enterprise-administration",
      target: "executive-business-unit-portfolio-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-enterprise-calendar-workspace",
      source: "enterprise-administration",
      target: "enterprise-calendar-workspace",
      type: "contains",
    },
    {
      id: "enterprise-administration-multi-layer-calendar-view",
      source: "enterprise-administration",
      target: "multi-layer-calendar-view",
      type: "contains",
    },
    {
      id: "enterprise-administration-holiday-management-console",
      source: "enterprise-administration",
      target: "holiday-management-console",
      type: "contains",
    },
    {
      id: "enterprise-administration-calendar-impact-dashboard",
      source: "enterprise-administration",
      target: "calendar-impact-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-enterprise-directory-workspace",
      source: "enterprise-administration",
      target: "enterprise-directory-workspace",
      type: "contains",
    },
    {
      id: "enterprise-administration-smart-directory-search",
      source: "enterprise-administration",
      target: "smart-directory-search",
      type: "contains",
    },
    {
      id: "enterprise-administration-emergency-contact-dashboard",
      source: "enterprise-administration",
      target: "emergency-contact-dashboard",
      type: "contains",
    },
    {
      id: "enterprise-administration-directory-verification-dashboard",
      source: "enterprise-administration",
      target: "directory-verification-dashboard",
      type: "contains",
    },

    // Enterprise Administration navigates edges
    {
      id: "org-hierarchy-explorer-org-chart-builder",
      source: "org-hierarchy-explorer",
      target: "org-chart-builder",
      type: "navigates",
    },
    {
      id: "org-chart-builder-org-change-impact-analysis",
      source: "org-chart-builder",
      target: "org-change-impact-analysis",
      type: "navigates",
    },
    {
      id: "org-change-impact-analysis-org-governance-approval-dashboard",
      source: "org-change-impact-analysis",
      target: "org-governance-approval-dashboard",
      type: "navigates",
    },
    {
      id: "department-administration-workspace-department-directory",
      source: "department-administration-workspace",
      target: "department-directory",
      type: "navigates",
    },
    {
      id: "department-directory-department-service-catalog",
      source: "department-directory",
      target: "department-service-catalog",
      type: "navigates",
    },
    {
      id: "department-service-catalog-department-lifecycle-timeline",
      source: "department-service-catalog",
      target: "department-lifecycle-timeline",
      type: "navigates",
    },
    {
      id: "enterprise-facility-registry-interactive-facility-map",
      source: "enterprise-facility-registry",
      target: "interactive-facility-map",
      type: "navigates",
    },
    {
      id: "interactive-facility-map-facility-administration-workspace",
      source: "interactive-facility-map",
      target: "facility-administration-workspace",
      type: "navigates",
    },
    {
      id: "facility-administration-workspace-facility-regulatory-compliance-dashboard",
      source: "facility-administration-workspace",
      target: "facility-regulatory-compliance-dashboard",
      type: "navigates",
    },
    {
      id: "business-unit-administration-workspace-enterprise-business-unit-explorer",
      source: "business-unit-administration-workspace",
      target: "enterprise-business-unit-explorer",
      type: "navigates",
    },
    {
      id: "enterprise-business-unit-explorer-business-unit-impact-dashboard",
      source: "enterprise-business-unit-explorer",
      target: "business-unit-impact-dashboard",
      type: "navigates",
    },
    {
      id: "business-unit-impact-dashboard-executive-business-unit-portfolio-dashboard",
      source: "business-unit-impact-dashboard",
      target: "executive-business-unit-portfolio-dashboard",
      type: "navigates",
    },
    {
      id: "enterprise-calendar-workspace-multi-layer-calendar-view",
      source: "enterprise-calendar-workspace",
      target: "multi-layer-calendar-view",
      type: "navigates",
    },
    {
      id: "multi-layer-calendar-view-holiday-management-console",
      source: "multi-layer-calendar-view",
      target: "holiday-management-console",
      type: "navigates",
    },
    {
      id: "holiday-management-console-calendar-impact-dashboard",
      source: "holiday-management-console",
      target: "calendar-impact-dashboard",
      type: "navigates",
    },
    {
      id: "enterprise-directory-workspace-smart-directory-search",
      source: "enterprise-directory-workspace",
      target: "smart-directory-search",
      type: "navigates",
    },
    {
      id: "smart-directory-search-emergency-contact-dashboard",
      source: "smart-directory-search",
      target: "emergency-contact-dashboard",
      type: "navigates",
    },
    {
      id: "emergency-contact-dashboard-directory-verification-dashboard",
      source: "emergency-contact-dashboard",
      target: "directory-verification-dashboard",
      type: "navigates",
    },

    // Enterprise Administration cross-module navigates edges
    {
      id: "enterprise-facility-registry-facility-asset-registration",
      source: "enterprise-facility-registry",
      target: "facility-asset-registration",
      type: "navigates",
    },
    {
      id: "department-directory-administration-dashboard",
      source: "department-directory",
      target: "administration-dashboard",
      type: "navigates",
    },
  ],
};

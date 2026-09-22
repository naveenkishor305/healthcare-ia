export interface Role {
  id: string;
  name: string;
  description: string;
}

export const roles: Role[] = [
  {
    id: "receptionist",
    name: "Receptionist",
    description: "Handles registration, appointments, and front-desk workflows.",
  },
  {
    id: "doctor",
    name: "Doctor",
    description: "Handles clinical assessment, diagnosis, orders, and treatment.",
  },
  {
    id: "nurse",
    name: "Nurse",
    description: "Handles nursing workflows, observations, medication, and care.",
  },
  {
    id: "billing",
    name: "Billing Staff",
    description: "Handles billing, payments, invoices, and financial workflows.",
  },
  {
    id: "administrator",
    name: "Administrator",
    description: "Manages hospital operations, users, configuration, and reporting.",
  },
  {
    id: "patient",
    name: "Patient",
    description: "Interacts with patient-facing services and healthcare workflows.",
  },
  {
    id: "call-centre-executive",
    name: "Call Centre Executive",
    description: "Handles phone-based appointment booking, rescheduling, and patient support.",
  },
  {
    id: "scheduling-administrator",
    name: "Scheduling Administrator",
    description: "Manages provider schedules, slots, holidays, leave sync, and queue optimization.",
  },
  {
    id: "referral-coordinator",
    name: "Referral Coordinator",
    description: "Validates and routes referrals from external and internal providers.",
  },
  {
    id: "corporate-coordinator",
    name: "Corporate Coordinator",
    description: "Manages corporate healthcare agreements, employee eligibility, and authorizations.",
  },
  {
    id: "concierge-coordinator",
    name: "Concierge Coordinator",
    description: "Coordinates VIP and concierge scheduling and premium patient services.",
  },
  {
    id: "him-officer",
    name: "Health Information Management Officer",
    description: "Manages patient identity, duplicate detection, and master patient index quality.",
  },
  {
    id: "home-care-coordinator",
    name: "Home Care Coordinator",
    description: "Coordinates home healthcare visits, dispatch, and field clinician scheduling.",
  },
  {
    id: "opd-coordinator",
    name: "OPD Coordinator",
    description: "Manages outpatient check-in, visit readiness, and clinic-floor operations.",
  },
  {
    id: "queue-manager",
    name: "Queue Manager",
    description: "Manages queue assignment, reassignment, and real-time patient flow within the clinic.",
  },
  {
    id: "care-coordinator",
    name: "Care Coordinator",
    description: "Coordinates multidisciplinary care, referrals, and follow-up across the patient's visit.",
  },
  {
    id: "clinical-pharmacist",
    name: "Clinical Pharmacist",
    description: "Reviews medication safety, reconciliation, and prescribing decisions.",
  },
  {
    id: "health-educator",
    name: "Health Educator",
    description: "Delivers personalized patient education and self-care instruction.",
  },
  {
    id: "emergency-physician",
    name: "Emergency Physician",
    description: "Leads emergency medical assessment, diagnosis, treatment, and disposition decisions.",
  },
  {
    id: "triage-nurse",
    name: "Triage Nurse",
    description: "Performs rapid clinical prioritization of patients arriving at the emergency department.",
  },
  {
    id: "emergency-nurse",
    name: "Emergency Nurse",
    description: "Provides emergency nursing assessment, monitoring, and interventions.",
  },
  {
    id: "trauma-surgeon",
    name: "Trauma Surgeon",
    description: "Leads trauma activation, primary/secondary survey, and definitive trauma management.",
  },
  {
    id: "bed-manager",
    name: "Bed Manager",
    description: "Manages bed requests, admission decisions, and transfers to inpatient care.",
  },
  {
    id: "case-manager",
    name: "Case Manager",
    description: "Coordinates discharge planning, follow-up care, and social support after a visit.",
  },
  {
    id: "transfer-coordinator",
    name: "Transfer Coordinator",
    description: "Coordinates inter-facility transfers, transport, and receiving-facility acceptance.",
  },
  {
    id: "hospitalist",
    name: "Hospitalist",
    description: "Leads admission assessment, daily ward rounds, and overall inpatient medical management.",
  },
  {
    id: "charge-nurse",
    name: "Charge Nurse",
    description: "Oversees ward nursing operations, bed assignment, and shift coordination.",
  },
  {
    id: "rehabilitation-therapist",
    name: "Rehabilitation Therapist",
    description: "Delivers physiotherapy, occupational therapy, speech, and respiratory rehabilitation care.",
  },
  {
    id: "dietitian",
    name: "Dietitian",
    description: "Assesses nutritional status and manages therapeutic diet plans.",
  },
  {
    id: "social-worker",
    name: "Social Worker",
    description: "Supports psychosocial needs, discharge barriers, and community coordination.",
  },
  {
    id: "infection-preventionist",
    name: "Infection Preventionist",
    description: "Manages infection surveillance, isolation precautions, and outbreak response.",
  },
  {
    id: "patient-safety-officer",
    name: "Patient Safety Officer",
    description: "Oversees fall risk assessment, safety incident investigation, and improvement actions.",
  },
  {
    id: "rapid-response-nurse",
    name: "Rapid Response Nurse",
    description: "Leads rapid response activation and bedside deterioration management.",
  },
  {
    id: "intensivist",
    name: "Intensivist",
    description: "Reviews critical care needs and decides ICU transfer suitability for deteriorating patients.",
  },
  {
    id: "surgeon",
    name: "Surgeon",
    description: "Leads surgical evaluation, procedure planning, intraoperative execution, and postoperative decisions.",
  },
  {
    id: "anesthesiologist",
    name: "Anesthesiologist",
    description: "Plans and delivers anesthesia care, manages airway and intraoperative physiology, and oversees recovery.",
  },
  {
    id: "surgical-coordinator",
    name: "Surgical Coordinator",
    description: "Coordinates surgical referrals, OT scheduling, resource readiness, and perioperative logistics.",
  },
  {
    id: "ot-nurse",
    name: "Operating Theatre Nurse",
    description: "Prepares the operating room, manages instruments and counts, and supports intraoperative care.",
  },
  {
    id: "pacu-nurse",
    name: "PACU Nurse",
    description: "Delivers post-anesthesia recovery monitoring and manages transition to the next level of care.",
  },
  {
    id: "icu-nurse",
    name: "ICU Nurse",
    description: "Delivers continuous critical care nursing, monitoring, and bedside intervention in the ICU.",
  },
  {
    id: "respiratory-therapist",
    name: "Respiratory Therapist",
    description: "Manages mechanical ventilation, airway care, and respiratory support for critically ill patients.",
  },
  {
    id: "palliative-care-specialist",
    name: "Palliative Care Specialist",
    description: "Supports goals-of-care discussions, symptom management, and end-of-life care coordination.",
  },
  {
    id: "radiologist",
    name: "Radiologist",
    description: "Interprets diagnostic imaging and communicates critical radiology findings.",
  },
  {
    id: "pathologist",
    name: "Pathologist",
    description: "Examines tissue and cellular specimens to provide definitive diagnosis.",
  },
  {
    id: "microbiologist",
    name: "Microbiologist",
    description: "Identifies infectious organisms and guides antimicrobial therapy decisions.",
  },
  {
    id: "lab-technologist",
    name: "Laboratory Technologist",
    description: "Processes specimens and performs diagnostic laboratory testing.",
  },
  {
    id: "oncologist",
    name: "Oncologist",
    description: "Leads cancer treatment planning, protocol selection, and chemotherapy management.",
  },
  {
    id: "geneticist",
    name: "Geneticist",
    description: "Interprets genetic and molecular findings to support precision diagnosis and treatment.",
  },
  {
    id: "pharmacist",
    name: "Pharmacist",
    description: "Verifies, prepares, dispenses, and counsels on medications across pharmacy settings.",
  },
  {
    id: "pharmacy-technician",
    name: "Pharmacy Technician",
    description: "Prepares, packages, labels, and manages medication inventory tasks under pharmacist supervision.",
  },
  {
    id: "pharmacy-manager",
    name: "Pharmacy Manager",
    description: "Oversees pharmacy operations, quality, staffing, and performance.",
  },
  {
    id: "pharmacy-inventory-manager",
    name: "Pharmacy Inventory Manager",
    description: "Manages medication stock, procurement, suppliers, and expiry control.",
  },
  {
    id: "medication-safety-officer",
    name: "Medication Safety Officer",
    description: "Investigates medication-related harm and leads medication safety prevention initiatives.",
  },
  {
    id: "compliance-officer",
    name: "Compliance Officer",
    description: "Oversees controlled-substance handling, recall response, and pharmacy regulatory compliance.",
  },
  {
    id: "pharmacy-billing-coordinator",
    name: "Pharmacy Billing Coordinator",
    description: "Manages pharmacy insurance verification, claims processing, and prior authorization.",
  },
  {
    id: "billing-specialist",
    name: "Billing Specialist",
    description: "Manages charge capture, claim generation, payment posting, statements, and refunds.",
  },
  {
    id: "claims-executive",
    name: "Claims Executive",
    description: "Prepares, validates, submits, and tracks insurance claims through the payer lifecycle.",
  },
  {
    id: "revenue-cycle-officer",
    name: "Revenue Cycle Officer",
    description: "Coordinates cross-functional revenue cycle activities including ERA processing, reconciliation, and performance governance.",
  },
  {
    id: "finance-manager",
    name: "Finance Manager",
    description: "Oversees general ledger integration, financial reconciliation, refunds, and financial forecasting.",
  },
  {
    id: "medical-coder",
    name: "Medical Coder",
    description: "Assigns and audits diagnosis and procedure codes representing patient conditions and services.",
  },
  {
    id: "accounts-receivable-specialist",
    name: "Accounts Receivable Specialist",
    description: "Manages outstanding receivables, collections, credit balances, and bad debt evaluation.",
  },
  {
    id: "patient-financial-counselor",
    name: "Patient Financial Counselor",
    description: "Explains healthcare costs, insurance coverage, and payment options to patients.",
  },
  {
    id: "contract-manager",
    name: "Contract Manager",
    description: "Negotiates and administers payer contracts, fee schedules, and value-based payment agreements.",
  },
  {
    id: "insurance-coordinator",
    name: "Insurance Coordinator",
    description: "Verifies insurance eligibility and manages prior authorization and referral authorization requests.",
  },
  {
    id: "utilization-review-nurse",
    name: "Utilization Review Nurse",
    description: "Reviews clinical documentation against payer criteria to determine medical necessity.",
  },
  {
    id: "clinical-documentation-specialist",
    name: "Clinical Documentation Specialist",
    description: "Reviews clinical records for completeness and queries providers to improve documentation accuracy.",
  },
  {
    id: "revenue-integrity-analyst",
    name: "Revenue Integrity Analyst",
    description: "Monitors charge, coding, and billing accuracy to prevent revenue leakage and underpayment.",
  },
  {
    id: "denial-management-specialist",
    name: "Denial Management Specialist",
    description: "Investigates, corrects, and appeals claims denied after payer adjudication.",
  },
  {
    id: "revenue-cycle-analyst",
    name: "Revenue Cycle Analyst",
    description: "Analyzes revenue cycle performance and builds forecasting and optimization intelligence.",
  },
  {
    id: "procurement-officer",
    name: "Procurement Officer",
    description: "Registers suppliers, issues purchase orders, and executes day-to-day procurement transactions.",
  },
  {
    id: "supplier-administrator",
    name: "Supplier Administrator",
    description: "Coordinates supplier registration and onboarding documentation and profile activation.",
  },
  {
    id: "supplier-qualification-officer",
    name: "Supplier Qualification Officer",
    description: "Manages ongoing supplier credential verification, compliance monitoring, and requalification.",
  },
  {
    id: "supplier-performance-manager",
    name: "Supplier Performance Manager",
    description: "Measures, benchmarks, and governs supplier delivery, quality, cost, and service performance.",
  },
  {
    id: "strategic-sourcing-manager",
    name: "Strategic Sourcing Manager",
    description: "Identifies and evaluates potential vendors and manages competitive procurement events.",
  },
  {
    id: "procurement-manager",
    name: "Procurement Manager",
    description: "Approves procurement requisitions, orders, and exceptions across categories and value thresholds.",
  },
  {
    id: "procurement-contract-manager",
    name: "Procurement Contract Manager",
    description: "Negotiates, executes, and governs procurement contracts and commercial agreements with suppliers.",
  },
  {
    id: "budget-controller",
    name: "Budget Controller",
    description: "Validates procurement budgets, creates financial commitments, and monitors budget utilization.",
  },
  {
    id: "warehouse-manager",
    name: "Warehouse Manager",
    description: "Oversees warehouse storage, put-away, picking, and dispatch operations.",
  },
  {
    id: "receiving-clerk",
    name: "Receiving Clerk",
    description: "Receives, verifies, and documents supplier deliveries at the warehouse dock.",
  },
  {
    id: "quality-inspector",
    name: "Quality Inspector",
    description: "Inspects received goods against acceptance criteria and authorizes release into inventory.",
  },
  {
    id: "inventory-controller",
    name: "Inventory Controller",
    description: "Maintains accurate enterprise and warehouse inventory balances, allocations, and adjustments.",
  },
  {
    id: "logistics-coordinator",
    name: "Logistics Coordinator",
    description: "Coordinates internal stock transfers, internal distribution, and reverse logistics movements.",
  },
  {
    id: "cycle-count-officer",
    name: "Cycle Count Officer",
    description: "Executes scheduled inventory cycle counts and investigates variances.",
  },
  {
    id: "physical-inventory-coordinator",
    name: "Physical Inventory Coordinator",
    description: "Plans and coordinates enterprise-wide physical inventory verification events.",
  },
  {
    id: "department-inventory-coordinator",
    name: "Department Inventory Coordinator",
    description: "Manages par levels, replenishment, and consumption for decentralized department inventory.",
  },
  {
    id: "ot-inventory-coordinator",
    name: "OT Inventory Coordinator",
    description: "Plans and reconciles procedure-specific surgical inventory and implant traceability.",
  },
  {
    id: "laboratory-inventory-coordinator",
    name: "Laboratory Inventory Coordinator",
    description: "Manages reagent, kit, and analyzer-specific laboratory inventory and cold-chain compliance.",
  },
  {
    id: "clinical-supply-coordinator",
    name: "Clinical Supply Coordinator",
    description: "Plans and distributes routine medical consumables across clinical departments.",
  },
  {
    id: "transportation-coordinator",
    name: "Transportation Coordinator",
    description: "Plans and monitors vehicle, driver, and route assignments for healthcare shipments.",
  },
  {
    id: "accounts-payable-officer",
    name: "Accounts Payable Officer",
    description: "Validates supplier invoices against purchase orders and goods receipts before payment.",
  },
  {
    id: "supply-chain-analyst",
    name: "Supply Chain Analyst",
    description: "Builds enterprise supply chain dashboards and AI-driven optimization insights.",
  },
  {
    id: "supply-chain-planner",
    name: "Supply Chain Planner",
    description: "Forecasts demand and optimizes replenishment, safety stock, and inventory policies.",
  },
  {
    id: "supplier-risk-analyst",
    name: "Supplier Risk Analyst",
    description: "Assesses and continuously monitors financial, operational, regulatory, and continuity risk across the supplier base.",
  },
  {
    id: "nutritionist",
    name: "Nutritionist",
    description: "Evaluates dietary intake and nutritional requirements and supports individualized nutrition interventions.",
  },
  {
    id: "nutrition-care-coordinator",
    name: "Nutrition Care Coordinator",
    description: "Coordinates multidisciplinary nutrition assessment, reassessment scheduling, and care plan follow-up.",
  },
  {
    id: "food-service-manager",
    name: "Food Service Manager",
    description: "Oversees dietary operations, menu planning, and coordination between production and meal distribution.",
  },
  {
    id: "kitchen-production-supervisor",
    name: "Kitchen Production Supervisor",
    description: "Supervises daily kitchen production schedules, batch planning, and production quality assurance.",
  },
  {
    id: "food-production-technician",
    name: "Food Production Technician",
    description: "Prepares meals according to standard recipes, therapeutic diet specifications, and food safety standards.",
  },
  {
    id: "dietary-technician",
    name: "Dietary Technician",
    description: "Supports diet order review, meal accuracy checks, and dietary documentation under dietitian supervision.",
  },
  {
    id: "food-service-attendant",
    name: "Food Service Attendant",
    description: "Loads meal carts, delivers patient meals, and performs bedside identity and diet verification.",
  },
  {
    id: "meal-distribution-technician",
    name: "Meal Distribution Technician",
    description: "Executes meal delivery routes and documents delivery confirmation and exceptions.",
  },
  {
    id: "food-safety-officer",
    name: "Food Safety Officer",
    description: "Performs food safety inspections, HACCP monitoring, and dietary compliance verification.",
  },
  {
    id: "dietary-quality-manager",
    name: "Dietary Quality Manager",
    description: "Owns dietary compliance governance, corrective action tracking, and food safety quality performance.",
  },
  {
    id: "nutrition-services-director",
    name: "Nutrition Services Director",
    description: "Leads enterprise nutrition and dietary services strategy, performance, and executive reporting.",
  },
  {
    id: "clinical-nutrition-manager",
    name: "Clinical Nutrition Manager",
    description: "Manages clinical nutrition analytics, malnutrition prevalence tracking, and intervention effectiveness reporting.",
  },
  {
    id: "rehabilitation-coordinator",
    name: "Rehabilitation Coordinator",
    description: "Triages rehabilitation referrals and assigns them to the appropriate discipline and therapist.",
  },
  {
    id: "physiotherapist",
    name: "Physiotherapist",
    description: "Assesses and treats patients to restore movement, strength, and functional mobility.",
  },
  {
    id: "occupational-therapist",
    name: "Occupational Therapist",
    description: "Assesses and treats patients to restore independence in activities of daily living.",
  },
  {
    id: "speech-language-pathologist",
    name: "Speech-Language Pathologist",
    description: "Assesses and treats communication, cognitive-communication, and swallowing disorders.",
  },
  {
    id: "clinical-psychologist",
    name: "Clinical Psychologist",
    description: "Supports psychological and cognitive-behavioral aspects of multidisciplinary rehabilitation care.",
  },
  {
    id: "rehabilitation-assistant",
    name: "Rehabilitation Assistant",
    description: "Supports therapy session delivery and exercise supervision under therapist direction.",
  },
  {
    id: "rehabilitation-nurse",
    name: "Rehabilitation Nurse",
    description: "Provides nursing care integrated with the multidisciplinary rehabilitation care plan.",
  },
  {
    id: "rehabilitation-outcomes-coordinator",
    name: "Rehabilitation Outcomes Coordinator",
    description: "Owns rehabilitation outcome measurement, benchmarking, and quality improvement reporting.",
  },
  {
    id: "social-work-coordinator",
    name: "Social Work Coordinator",
    description: "Supervises social work referral triage, assignment, and safeguarding escalation workflows.",
  },
  {
    id: "licensed-counselor",
    name: "Licensed Counselor",
    description: "Delivers psychosocial counseling and crisis intervention alongside social work and psychology.",
  },
  {
    id: "chaplain",
    name: "Chaplain",
    description: "Provides spiritual and pastoral care support integrated with psychosocial and palliative care.",
  },
  {
    id: "financial-assistance-coordinator",
    name: "Financial Assistance Coordinator",
    description: "Assesses eligibility and coordinates financial assistance and community resource referrals.",
  },
  {
    id: "transitional-care-nurse",
    name: "Transitional Care Nurse",
    description: "Leads clinical transition risk assessment and post-transition follow-up.",
  },
  {
    id: "long-term-care-coordinator",
    name: "Long-Term Care Coordinator",
    description: "Manages enrollment and longitudinal coordination of home and long-term care services.",
  },
  {
    id: "home-health-nurse",
    name: "Home Health Nurse",
    description: "Delivers nursing care and monitoring within the home and long-term care coordination plan.",
  },
  {
    id: "evs-technician",
    name: "Environmental Services Technician",
    description: "Performs cleaning, disinfection, and waste handling tasks across housekeeping operations.",
  },
  {
    id: "evs-supervisor",
    name: "Environmental Services Supervisor",
    description: "Supervises housekeeping staff assignment, workload, and quality verification.",
  },
  {
    id: "evs-quality-manager",
    name: "Environmental Services Quality Manager",
    description: "Governs environmental services quality audits, CAPA, and compliance benchmarking.",
  },
  {
    id: "evs-quality-inspector",
    name: "Environmental Services Quality Inspector",
    description: "Conducts environmental cleaning quality audits, ATP testing, and inspection documentation.",
  },
  {
    id: "waste-management-technician",
    name: "Waste Management Technician",
    description: "Handles healthcare waste segregation, collection, storage, and chain-of-custody documentation.",
  },
  {
    id: "facilities-maintenance-technician",
    name: "Facilities Maintenance Technician",
    description: "Performs maintenance and equipment inspection tasks contributing to room turnover readiness.",
  },
  {
    id: "occupational-health-officer",
    name: "Occupational Health Officer",
    description: "Manages staff exposure incidents arising during isolation cleaning and hazardous waste handling.",
  },
  {
    id: "environmental-services-director",
    name: "Environmental Services Director",
    description: "Oversees enterprise environmental services quality strategy, compliance, and executive reporting.",
  },
  {
    id: "linen-inventory-coordinator",
    name: "Linen Inventory Coordinator",
    description: "Manages linen stock levels, replenishment planning, and inventory reconciliation.",
  },
  {
    id: "laundry-supervisor",
    name: "Laundry Supervisor",
    description: "Supervises laundry batch processing, quality assurance, and production scheduling.",
  },
  {
    id: "laundry-processing-technician",
    name: "Laundry Processing Technician",
    description: "Operates washing, disinfection, drying, and finishing equipment for reusable healthcare linen.",
  },
  {
    id: "linen-distribution-technician",
    name: "Linen Distribution Technician",
    description: "Delivers clean linen to departments and manages exchange cart replenishment.",
  },
  {
    id: "linen-collection-technician",
    name: "Linen Collection Technician",
    description: "Collects soiled and contaminated linen for safe transport to laundry processing.",
  },
  {
    id: "linen-asset-coordinator",
    name: "Linen Asset Coordinator",
    description: "Tracks linen lifecycle, utilization, condition, and repair or retirement decisions.",
  },
  {
    id: "linen-services-supervisor",
    name: "Linen Services Supervisor",
    description: "Oversees enterprise linen services operations, logistics performance, and sustainability governance.",
  },
  {
    id: "biomedical-engineer",
    name: "Biomedical Engineer",
    description: "Commissions medical equipment assets, validates repairs, and governs equipment lifecycle decisions.",
  },
  {
    id: "biomedical-equipment-technician",
    name: "Biomedical Equipment Technician",
    description: "Executes preventive and corrective maintenance work orders on medical equipment.",
  },
  {
    id: "clinical-engineering-supervisor",
    name: "Clinical Engineering Supervisor",
    description: "Supervises preventive and corrective maintenance scheduling, workload, and compliance.",
  },
  {
    id: "calibration-technician",
    name: "Calibration Technician",
    description: "Performs medical equipment calibration and maintains metrology traceability records.",
  },
  {
    id: "biomedical-safety-inspector",
    name: "Biomedical Safety Inspector",
    description: "Conducts electrical and functional safety inspections on medical equipment and manages disposition.",
  },
  {
    id: "biomedical-equipment-coordinator",
    name: "Biomedical Equipment Coordinator",
    description: "Manages equipment utilization tracking, availability, and fleet optimization.",
  },
  {
    id: "clinical-engineering-director",
    name: "Clinical Engineering Director",
    description: "Oversees enterprise biomedical engineering strategy, reliability, and vendor performance reporting.",
  },
  {
    id: "facilities-manager",
    name: "Facilities Manager",
    description: "Oversees enterprise facility operations, work order dispatch, asset strategy, and regulatory compliance.",
  },
  {
    id: "hvac-technician",
    name: "HVAC Technician",
    description: "Performs HVAC system inspection, repair, and preventive maintenance.",
  },
  {
    id: "electrical-technician",
    name: "Electrical Technician",
    description: "Maintains electrical systems, panels, and building power infrastructure.",
  },
  {
    id: "plumbing-technician",
    name: "Plumbing Technician",
    description: "Maintains plumbing, water supply, and drainage systems.",
  },
  {
    id: "fire-life-safety-officer",
    name: "Fire & Life Safety Officer",
    description: "Manages fire and life-safety systems, inspections, and regulatory drills.",
  },
  {
    id: "space-planning-coordinator",
    name: "Space Planning Coordinator",
    description: "Manages space inventory, room utilization, allocation requests, and floor-plan changes.",
  },
  {
    id: "energy-manager",
    name: "Energy Manager",
    description: "Monitors utility consumption, efficiency initiatives, and sustainability reporting.",
  },
  {
    id: "facilities-compliance-inspector",
    name: "Facilities Compliance Inspector",
    description: "Conducts regulatory and accreditation inspections of building systems and manages corrective actions.",
  },
  {
    id: "security-officer",
    name: "Security Officer",
    description: "Patrols premises, responds to incidents, and enforces physical security protocols.",
  },
  {
    id: "security-supervisor",
    name: "Security Supervisor",
    description: "Oversees security staffing, incident escalation, and shift coordination.",
  },
  {
    id: "access-control-administrator",
    name: "Access Control Administrator",
    description: "Manages badge issuance, access credentials, and zone permission assignments.",
  },
  {
    id: "visitor-management-coordinator",
    name: "Visitor Management Coordinator",
    description: "Registers visitors, issues passes, and enforces visitor policy compliance.",
  },
  {
    id: "cctv-monitoring-operator",
    name: "CCTV Monitoring Operator",
    description: "Monitors surveillance feeds and flags security events for response.",
  },
  {
    id: "security-incident-investigator",
    name: "Security Incident Investigator",
    description: "Investigates security incidents, gathers evidence, and documents findings.",
  },
  {
    id: "duress-response-coordinator",
    name: "Duress Response Coordinator",
    description: "Manages panic and duress alarm response and workplace-violence escalation protocols.",
  },
  {
    id: "chief-security-officer",
    name: "Chief Security Officer",
    description: "Oversees enterprise security strategy, access governance, and incident analytics reporting.",
  },
  {
    id: "transport-dispatcher",
    name: "Transport Dispatcher",
    description: "Dispatches patient transport and courier requests and monitors real-time response.",
  },
  {
    id: "patient-transporter",
    name: "Patient Transporter",
    description: "Physically moves patients between departments via wheelchair, gurney, or bed.",
  },
  {
    id: "courier",
    name: "Courier",
    description: "Transports specimens, supplies, and equipment between departments under chain-of-custody protocols.",
  },
  {
    id: "fleet-coordinator",
    name: "Fleet Coordinator",
    description: "Maintains inventory, condition, and availability of transport equipment such as wheelchairs, gurneys, and carts.",
  },
  {
    id: "transport-services-manager",
    name: "Transport Services Manager",
    description: "Oversees enterprise transport operations, performance, and compliance reporting.",
  },
  {
    id: "mortuary-technician",
    name: "Mortuary Technician",
    description: "Manages deceased patient intake, body storage, and morgue operations.",
  },
  {
    id: "mortuary-supervisor",
    name: "Mortuary Supervisor",
    description: "Oversees morgue operations, capacity, autopsy scheduling, and body release authorization.",
  },
  {
    id: "bereavement-coordinator",
    name: "Bereavement Coordinator",
    description: "Coordinates family notification and bereavement support services.",
  },
  {
    id: "death-certification-coordinator",
    name: "Death Certification Coordinator",
    description: "Manages death certificate documentation and regulatory filing.",
  },
  {
    id: "guest-services-coordinator",
    name: "Guest Services Coordinator",
    description: "Coordinates guest services, wayfinding, and hospitality touchpoints for patients and visitors.",
  },
  {
    id: "amenity-services-attendant",
    name: "Amenity Services Attendant",
    description: "Fulfills patient amenity requests such as entertainment, comfort items, and dietary extras.",
  },
  {
    id: "interpreter-services-coordinator",
    name: "Interpreter Services Coordinator",
    description: "Schedules and dispatches interpreters for language and communication access needs.",
  },
  {
    id: "patient-relations-officer",
    name: "Patient Relations Officer",
    description: "Investigates and resolves patient complaints, grievances, and service recovery actions.",
  },
  {
    id: "patient-experience-analyst",
    name: "Patient Experience Analyst",
    description: "Analyzes patient experience survey data and reports satisfaction trends.",
  },
  {
    id: "volunteer-services-coordinator",
    name: "Volunteer Services Coordinator",
    description: "Recruits, schedules, and manages hospital volunteer services.",
  },
  {
    id: "family-accommodation-coordinator",
    name: "Family Accommodation Coordinator",
    description: "Coordinates lodging and accommodation support for patient families.",
  },
  {
    id: "hospitality-services-director",
    name: "Hospitality Services Director",
    description: "Oversees enterprise hospitality services strategy and performance reporting.",
  },
  {
    id: "infection-control-epidemiologist",
    name: "Infection Control Epidemiologist",
    description: "Investigates outbreaks, analyzes infection clusters, and leads epidemiological response.",
  },
  {
    id: "hand-hygiene-auditor",
    name: "Hand Hygiene Auditor",
    description: "Conducts hand hygiene compliance observations and audits.",
  },
  {
    id: "antimicrobial-stewardship-pharmacist",
    name: "Antimicrobial Stewardship Pharmacist",
    description: "Reviews antimicrobial prescribing and drives stewardship interventions.",
  },
  {
    id: "ipc-program-director",
    name: "IPC Program Director",
    description: "Oversees enterprise infection prevention and control program strategy and compliance reporting.",
  },
  {
    id: "clinical-equipment-coordinator",
    name: "Clinical Equipment Coordinator",
    description: "Manages point-of-care equipment check-out, assignment, and ward-level availability.",
  },
  {
    id: "equipment-reprocessing-technician",
    name: "Equipment Reprocessing Technician",
    description: "Cleans and disinfects clinical equipment between patient uses per manufacturer protocol.",
  },
  {
    id: "clinical-education-coordinator",
    name: "Clinical Education Coordinator",
    description: "Manages clinical equipment training curricula and staff competency verification.",
  },
  {
    id: "ward-equipment-champion",
    name: "Ward Equipment Champion",
    description: "Serves as the unit-level point of contact for equipment issues, pre-use checks, and reprocessing compliance.",
  },
  {
    id: "ancillary-services-analytics-director",
    name: "Ancillary Services Analytics Director",
    description: "Oversees enterprise ancillary services analytics strategy, cross-department performance, and executive reporting.",
  },
  {
    id: "ancillary-services-financial-analyst",
    name: "Ancillary Services Financial Analyst",
    description: "Analyzes ancillary services cost, budget variance, and return on investment across support departments.",
  },
  {
    id: "enterprise-administration-manager",
    name: "Enterprise Administration Manager",
    description: "Oversees enterprise organizational, departmental, facility, and business unit master data governance.",
  },
  {
    id: "organization-administrator",
    name: "Organization Administrator",
    description: "Maintains the enterprise organizational hierarchy, entities, and reporting relationships.",
  },
  {
    id: "department-administrator",
    name: "Department Administrator",
    description: "Manages departmental operational configuration, ownership, and service definitions.",
  },
  {
    id: "facility-administrator",
    name: "Facility Administrator",
    description: "Maintains facility master records, licensing, operational profiles, and lifecycle status.",
  },
  {
    id: "business-unit-administrator",
    name: "Business Unit Administrator",
    description: "Manages business unit master data, executive ownership, and operational scope.",
  },
  {
    id: "enterprise-calendar-administrator",
    name: "Enterprise Calendar Administrator",
    description: "Maintains enterprise business calendars, holidays, business hours, and financial periods.",
  },
  {
    id: "directory-administrator",
    name: "Directory Administrator",
    description: "Maintains the enterprise contact directory, publication rules, and emergency contact registries.",
  },
];

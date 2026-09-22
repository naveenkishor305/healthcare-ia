import type { ScreenWireframe } from "../../types/wireframe";

export const screenWireframes: ScreenWireframe[] = [
  {
    screenId: "dashboard",
    title: "Dashboard",
    description: "Primary workspace for hospital workflows",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Hospital OS Dashboard",
        height: "80px",
      },
      {
        type: "search",
        label: "Global Search",
        content: "Search patients, records, workflows...",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Today's Overview",
        content: "4 cards showing key metrics",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Quick Actions",
        items: [
          "Register Patient",
          "Schedule Appointment",
          "Start Encounter",
        ],
      },
      {
        type: "card",
        label: "Today's Appointments",
        items: ["8 scheduled", "2 pending", "1 completed"],
      },
      {
        type: "table",
        label: "Recent Activity",
        columns: ["Time", "Patient", "Action", "Status"],
        rows: 5,
        fullWidth: true,
      },
    ],
    primaryActions: ["Register Patient", "View Appointments"],
  },

  // Patient Management Screens
  {
    screenId: "patient-search",
    title: "Patient Search",
    description: "Search and locate patient records",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Patient Search",
        height: "60px",
      },
      {
        type: "search",
        label: "Search",
        content: "Patient ID, Name, or Phone",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Filter Options",
        items: ["Date of Birth", "Gender", "Status"],
      },
      {
        type: "table",
        label: "Results",
        columns: ["Name", "ID", "DOB", "Status"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Selected Patient",
        content: "Quick summary of selected patient",
        fullWidth: true,
      },
    ],
    primaryActions: ["Search", "Open Profile", "Register New"],
  },

  {
    screenId: "patient-profile",
    title: "Patient Profile",
    description: "View and manage patient information",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Patient: John Doe",
        content: "ID: PID-001234 | DOB: 01/15/1985",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Demographics",
        items: ["Name", "DOB", "Gender", "Contact"],
      },
      {
        type: "card",
        label: "Current Status",
        items: ["Active", "Last Visit: 3 days ago"],
      },
      {
        type: "section",
        label: "Active Encounters",
        content: "Current visit information",
      },
      {
        type: "list",
        label: "Upcoming Appointments",
        items: [
          "2024-08-20: Cardiology",
          "2024-08-25: Follow-up",
        ],
      },
      {
        type: "section",
        label: "Recent Activity",
        content: "Timeline of interactions",
        fullWidth: true,
      },
    ],
    primaryActions: ["Edit", "Create Appointment", "Start Encounter"],
  },

  {
    screenId: "patient-registration",
    title: "Patient Registration",
    description: "Register new patients",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "New Patient Registration",
        height: "60px",
      },
      {
        type: "form",
        label: "Demographics",
        items: [
          "First Name *",
          "Last Name *",
          "Date of Birth *",
          "Gender",
        ],
      },
      {
        type: "form",
        label: "Contact Information",
        items: ["Phone *", "Email", "Address"],
      },
      {
        type: "form",
        label: "Identification",
        items: ["ID Type", "ID Number"],
      },
      {
        type: "section",
        label: "Review Information",
        content: "Summary of entered data",
        fullWidth: true,
      },
    ],
    primaryActions: ["Save Patient", "Cancel"],
  },

  {
    screenId: "appointments",
    title: "Appointments",
    description: "Manage and schedule appointments",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Appointment Calendar",
        height: "60px",
      },
      {
        type: "tabs",
        label: "View Options",
        items: ["Calendar", "List", "By Provider"],
      },
      {
        type: "card",
        label: "Calendar",
        content: "Visual calendar grid",
      },
      {
        type: "form",
        label: "Filters",
        items: ["Date", "Provider", "Status"],
      },
      {
        type: "table",
        label: "Available Slots",
        columns: ["Date", "Time", "Provider", "Type"],
        rows: 6,
        fullWidth: true,
      },
    ],
    primaryActions: ["Create Appointment", "Reschedule"],
  },

  {
    screenId: "appointment-details",
    title: "Appointment Details",
    description: "View appointment details",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Appointment Details",
        content: "08/20/2024 at 2:00 PM - Cardiology",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Patient",
        items: ["John Doe", "PID-001234", "Age: 39"],
      },
      {
        type: "card",
        label: "Provider",
        items: ["Dr. Sarah Smith", "Cardiology Department"],
      },
      {
        type: "card",
        label: "Status",
        content: "Confirmed",
      },
      {
        type: "section",
        label: "Notes",
        content: "Pre-appointment notes and instructions",
        fullWidth: true,
      },
    ],
    primaryActions: ["Confirm", "Reschedule", "Cancel", "Start Encounter"],
  },

  {
    screenId: "admission",
    title: "Admission",
    description: "Admit patients for inpatient care",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Patient Admission",
        height: "60px",
      },
      {
        type: "card",
        label: "Patient",
        items: ["John Doe", "PID-001234"],
      },
      {
        type: "form",
        label: "Admission Details",
        items: [
          "Admission Type",
          "Reason for Admission",
          "Expected Length",
        ],
      },
      {
        type: "form",
        label: "Ward Assignment",
        items: ["Select Ward", "Select Bed", "Room Type"],
      },
      {
        type: "section",
        label: "Review",
        content: "Admission summary",
        fullWidth: true,
      },
    ],
    primaryActions: ["Admit Patient", "Assign Bed"],
  },

  {
    screenId: "discharge",
    title: "Discharge",
    description: "Process patient discharge",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Patient Discharge",
        content: "John Doe - Bed 402",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Readiness Checklist",
        items: [
          "☐ Clinical clearance",
          "☐ Medications ready",
          "☐ Instructions printed",
        ],
      },
      {
        type: "list",
        label: "Outstanding Items",
        items: ["2 pending lab results", "1 pending medication"],
      },
      {
        type: "section",
        label: "Discharge Instructions",
        content: "Post-discharge care plan",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Follow-up",
        items: ["Follow-up Date", "Follow-up Provider"],
      },
    ],
    primaryActions: ["Complete Discharge", "Print Instructions"],
  },

  {
    screenId: "emergency-registration",
    title: "Emergency Registration",
    description: "Quick patient registration for emergency",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Registration",
        height: "60px",
      },
      {
        type: "form",
        label: "Identify Patient",
        items: ["Search existing OR Quick Register"],
      },
      {
        type: "form",
        label: "Chief Complaint",
        items: ["Presenting Problem", "Severity"],
      },
      {
        type: "form",
        label: "Contact Info",
        items: ["Phone", "Emergency Contact"],
      },
      {
        type: "card",
        label: "Triage Level",
        content: "Assigned triage category",
      },
    ],
    primaryActions: ["Register Patient", "Create Encounter"],
  },

  // Clinical Screens
  {
    screenId: "clinical-dashboard",
    title: "Clinical Dashboard",
    description: "Overview of clinical workflows",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Clinical Dashboard",
        height: "60px",
      },
      {
        type: "section",
        label: "My Patients",
        content: "8 active patients assigned",
      },
      {
        type: "table",
        label: "Today's Patients",
        columns: ["Patient", "Status", "Last Update"],
        rows: 5,
      },
      {
        type: "section",
        label: "Pending Orders",
        content: "3 lab orders awaiting processing",
      },
      {
        type: "card",
        label: "Alerts",
        items: ["1 critical alert", "2 warnings"],
      },
      {
        type: "section",
        label: "Recent Activity",
        content: "Timeline of recent events",
        fullWidth: true,
      },
    ],
    primaryActions: ["Open Patient", "Start Encounter", "Review Orders"],
  },

  {
    screenId: "encounter",
    title: "Encounter",
    description: "Document clinical encounter",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Encounter: John Doe",
        content: "08/20/2024 | Outpatient | Dr. Smith",
        fullWidth: true,
      },
      {
        type: "tabs",
        label: "Sections",
        items: ["Summary", "Assessment", "Orders", "Notes"],
      },
      {
        type: "form",
        label: "Chief Complaint",
        items: ["Presenting problem"],
      },
      {
        type: "form",
        label: "Clinical Assessment",
        items: ["Findings", "Diagnosis"],
      },
      {
        type: "section",
        label: "Current Orders",
        content: "Associated orders",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Encounter Notes",
        items: ["Clinical notes"],
      },
    ],
    primaryActions: ["Save Encounter", "Add Diagnosis", "Create Order"],
  },

  {
    screenId: "clinical-notes",
    title: "Clinical Notes",
    description: "View and document notes",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Clinical Notes",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Note History",
        items: [
          "08/20: Cardiology note",
          "08/18: Lab review",
          "08/15: Follow-up",
        ],
      },
      {
        type: "form",
        label: "New Note",
        items: ["Note Type", "Subject", "Content"],
      },
      {
        type: "section",
        label: "Note Details",
        content: "Selected note content",
      },
    ],
    primaryActions: ["Create Note", "Save Draft", "Sign Note"],
  },

  {
    screenId: "orders",
    title: "Orders",
    description: "Create and manage clinical orders",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Orders",
        height: "60px",
      },
      {
        type: "tabs",
        label: "Order Types",
        items: ["Lab", "Imaging", "Medication", "Other"],
      },
      {
        type: "table",
        label: "Active Orders",
        columns: ["Type", "Order", "Status", "Date"],
        rows: 6,
        fullWidth: true,
      },
      {
        type: "table",
        label: "Pending Orders",
        columns: ["Type", "Order", "Owner", "Date"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "table",
        label: "Completed Orders",
        columns: ["Type", "Order", "Result", "Date"],
        rows: 3,
        fullWidth: true,
      },
    ],
    primaryActions: ["Create Order", "View Result"],
  },

  {
    screenId: "diagnosis",
    title: "Diagnosis",
    description: "Record and manage diagnoses",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Patient Diagnoses",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Current Diagnoses",
        items: ["Hypertension", "Type 2 Diabetes", "Obesity"],
      },
      {
        type: "search",
        label: "Add Diagnosis",
        content: "Search diagnosis code or name",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Diagnosis History",
        content: "Timeline of past diagnoses",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Assessment",
        content: "Clinical summary",
      },
    ],
    primaryActions: ["Add Diagnosis", "Edit", "Remove"],
  },

  {
    screenId: "vital-signs",
    title: "Vital Signs",
    description: "Record and monitor observations",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Vital Signs",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Current Observations",
        items: [
          "Temp: 98.6°F",
          "BP: 120/80",
          "HR: 72",
          "RR: 16",
        ],
      },
      {
        type: "table",
        label: "Observation History",
        columns: ["Time", "Temp", "BP", "HR"],
        rows: 5,
      },
      {
        type: "form",
        label: "Record New",
        items: ["Temperature", "Blood Pressure", "Heart Rate"],
      },
      {
        type: "section",
        label: "Trends",
        content: "Visual trend charts",
        fullWidth: true,
      },
    ],
    primaryActions: ["Record Observations", "Update"],
  },

  {
    screenId: "care-plan",
    title: "Care Plan",
    description: "Create and manage care plans",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Care Plan",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Treatment Goals",
        items: [
          "Stabilize blood pressure",
          "Manage blood glucose",
        ],
      },
      {
        type: "list",
        label: "Identified Problems",
        items: ["Hypertension", "Diabetes", "Obesity"],
      },
      {
        type: "list",
        label: "Planned Interventions",
        items: ["Daily monitoring", "Medication therapy", "Diet counseling"],
      },
      {
        type: "table",
        label: "Care Tasks",
        columns: ["Task", "Assigned To", "Status"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Progress",
        content: "Timeline of updates",
        fullWidth: true,
      },
    ],
    primaryActions: ["Add Goal", "Add Intervention", "Update Progress"],
  },

  {
    screenId: "inpatient-ward",
    title: "Inpatient Ward",
    description: "Manage inpatient ward",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Ward 4 - Cardiology",
        content: "18/25 beds occupied",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Ward Census",
        items: ["Total: 25", "Occupied: 18", "Available: 7"],
      },
      {
        type: "section",
        label: "Bed Map",
        content: "Visual layout of beds with patient status",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Patient Status",
        columns: ["Bed", "Patient", "Status", "Last Update"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "list",
        label: "Care Tasks",
        items: ["5 tasks due now", "3 tasks overdue"],
      },
    ],
    primaryActions: ["Open Patient", "Assign Bed", "Review Tasks"],
  },

  {
    screenId: "discharge-summary",
    title: "Discharge Summary",
    description: "Summarize patient care",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Discharge Summary",
        content: "John Doe | Admission: 08/10 - Discharge: 08/20",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Admission Summary",
        content: "Reason and course of admission",
      },
      {
        type: "list",
        label: "Diagnoses",
        items: ["Primary: Hypertension", "Secondary: Diabetes"],
      },
      {
        type: "section",
        label: "Treatment Summary",
        content: "Treatment provided during stay",
      },
      {
        type: "table",
        label: "Discharge Medications",
        columns: ["Medication", "Dose", "Frequency"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Follow-up",
        content: "Follow-up appointments and instructions",
        fullWidth: true,
      },
    ],
    primaryActions: ["Sign Summary", "Complete Discharge"],
  },

  // Diagnostics Screens
  {
    screenId: "diagnostic-orders",
    title: "Diagnostic Orders",
    description: "Order lab and imaging tests",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Diagnostic Orders",
        height: "60px",
      },
      {
        type: "tabs",
        label: "Order Type",
        items: ["Lab", "Radiology", "Other"],
      },
      {
        type: "table",
        label: "Pending Orders",
        columns: ["Date", "Test", "Status", "Priority"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "form",
        label: "New Order",
        items: ["Test Type", "Test Name", "Priority", "Notes"],
      },
      {
        type: "table",
        label: "Order History",
        columns: ["Date", "Test", "Result", "Status"],
        rows: 4,
        fullWidth: true,
      },
    ],
    primaryActions: ["Create Order", "View Results", "Cancel"],
  },

  {
    screenId: "lab-results",
    title: "Lab Results",
    description: "View laboratory results",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Lab Results",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Result Summary",
        items: ["12 total results", "3 abnormal values"],
      },
      {
        type: "table",
        label: "Results",
        columns: ["Test", "Value", "Normal", "Status"],
        rows: 6,
      },
      {
        type: "section",
        label: "Reference Ranges",
        content: "Normal value information",
      },
      {
        type: "section",
        label: "Result Details",
        content: "Full result information",
        fullWidth: true,
      },
    ],
    primaryActions: ["View Result", "Review Trend"],
  },

  {
    screenId: "radiology-results",
    title: "Radiology Results",
    description: "View imaging results",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Radiology Results",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Studies",
        items: [
          "Chest X-ray: 08/20/2024",
          "Abdominal CT: 08/15/2024",
        ],
      },
      {
        type: "section",
        label: "Study Summary",
        content: "Overview of selected study",
      },
      {
        type: "section",
        label: "Findings",
        content: "Detailed radiologic findings",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Impression",
        content: "Radiologist's clinical impression",
        fullWidth: true,
      },
    ],
    primaryActions: ["Open Study", "View Report"],
  },

  {
    screenId: "lab-worklist",
    title: "Lab Worklist",
    description: "Track pending lab tests",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Lab Worklist",
        height: "60px",
      },
      {
        type: "card",
        label: "Queue Status",
        items: ["12 pending", "3 in progress", "5 high priority"],
      },
      {
        type: "table",
        label: "Pending Samples",
        columns: ["Time", "Patient", "Test", "Priority"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Filters",
        items: ["Priority", "Test Type", "Status"],
      },
    ],
    primaryActions: ["Open Order", "Record Result"],
  },

  {
    screenId: "radiology-worklist",
    title: "Radiology Worklist",
    description: "Track pending imaging",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Radiology Worklist",
        height: "60px",
      },
      {
        type: "card",
        label: "Queue Status",
        items: ["8 pending", "2 in progress", "3 urgent"],
      },
      {
        type: "table",
        label: "Study Queue",
        columns: ["Time", "Patient", "Study", "Modality"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Filters",
        items: ["Modality", "Priority", "Status"],
      },
    ],
    primaryActions: ["Open Study", "Assign Study", "Update Status"],
  },

  {
    screenId: "diagnostic-report",
    title: "Diagnostic Report",
    description: "Generate diagnostic reports",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Diagnostic Report",
        content: "Chest X-ray - John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Study Info",
        items: ["Date: 08/20/2024", "Type: Chest X-ray", "Status: Draft"],
      },
      {
        type: "form",
        label: "Findings",
        items: ["Detailed findings text area"],
      },
      {
        type: "form",
        label: "Impression",
        items: ["Clinical impression text area"],
      },
      {
        type: "section",
        label: "Report Preview",
        content: "Preview of formatted report",
        fullWidth: true,
      },
    ],
    primaryActions: ["Save Report", "Finalize", "Send Result"],
  },

  // Pharmacy Screens
  {
    screenId: "medication-orders",
    title: "Medication Orders",
    description: "Create and manage medication orders",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Medication Orders",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Active Medications",
        items: [
          "Lisinopril 10mg daily",
          "Metformin 500mg twice daily",
        ],
      },
      {
        type: "form",
        label: "New Order",
        items: ["Medication", "Dosage", "Frequency", "Duration"],
      },
      {
        type: "card",
        label: "Medication Details",
        content: "Information about selected medication",
      },
      {
        type: "table",
        label: "Order History",
        columns: ["Date", "Medication", "Status"],
        rows: 5,
        fullWidth: true,
      },
    ],
    primaryActions: ["Create Order", "Modify", "Discontinue"],
  },

  {
    screenId: "prescription",
    title: "Prescription",
    description: "Manage prescriptions",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Prescription",
        content: "John Doe | Rx#: 54321",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Medications",
        items: [
          "Lisinopril 10mg",
          "Metformin 500mg",
          "Aspirin 81mg",
        ],
      },
      {
        type: "table",
        label: "Dosage Instructions",
        columns: ["Medication", "Dose", "Frequency", "Duration"],
        rows: 3,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Status",
        content: "Active | Expires: 12/20/2024",
      },
      {
        type: "section",
        label: "Special Instructions",
        content: "Additional notes or warnings",
        fullWidth: true,
      },
    ],
    primaryActions: ["Add Medication", "Sign", "Send to Pharmacy"],
  },

  {
    screenId: "dispensing",
    title: "Dispensing",
    description: "Process medication dispensing",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Medication Dispensing",
        height: "60px",
      },
      {
        type: "card",
        label: "Current Prescription",
        items: [
          "Patient: John Doe",
          "Rx#: 54321",
          "3 medications",
        ],
      },
      {
        type: "table",
        label: "Medications to Dispense",
        columns: ["Medication", "Qty", "Lot#", "Expiry"],
        rows: 3,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Status",
        content: "Awaiting verification",
      },
      {
        type: "form",
        label: "Verification",
        items: ["Verify prescription", "Confirm quantities"],
      },
    ],
    primaryActions: ["Verify", "Dispense", "Mark Unavailable"],
  },

  {
    screenId: "pharmacy-worklist",
    title: "Pharmacy Worklist",
    description: "Track medication orders",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Pharmacy Worklist",
        height: "60px",
      },
      {
        type: "card",
        label: "Queue Status",
        items: ["24 pending", "8 in progress", "3 urgent"],
      },
      {
        type: "table",
        label: "Pending Prescriptions",
        columns: ["Time", "Patient", "Medications", "Status"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Filters",
        items: ["Priority", "Status"],
      },
      {
        type: "list",
        label: "Patient Queue",
        items: ["3 patients waiting"],
      },
    ],
    primaryActions: ["Open Prescription", "Assign Work", "Update Status"],
  },

  {
    screenId: "medication-administration",
    title: "Medication Administration",
    description: "Record medication administration",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Medication Administration",
        content: "John Doe - Ward 4",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Due Medications",
        content: "3 medications due now",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Schedule",
        columns: ["Time", "Medication", "Dose", "Route"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Administration History",
        content: "Timeline of administered medications",
        fullWidth: true,
      },
    ],
    primaryActions: ["Record Administration", "Mark Missed"],
  },

  // Billing Screens
  {
    screenId: "billing-dashboard",
    title: "Billing Dashboard",
    description: "Overview of billing workflows",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Billing Dashboard",
        height: "60px",
      },
      {
        type: "card",
        label: "Outstanding Balances",
        items: ["Total: $45,230", "Overdue: $12,450"],
      },
      {
        type: "table",
        label: "Today's Transactions",
        columns: ["Time", "Patient", "Amount", "Type"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Pending Claims",
        items: ["24 pending", "3 rejected", "5 approved"],
      },
      {
        type: "list",
        label: "Recent Invoices",
        items: [
          "INV-0001234: $2,450",
          "INV-0001233: $1,200",
        ],
      },
    ],
    primaryActions: ["Open Invoice", "Record Payment", "Review Claim"],
  },

  {
    screenId: "invoice",
    title: "Invoice",
    description: "View and manage invoices",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Invoice",
        content: "INV-0001234 | John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Account",
        items: ["John Doe", "Insurance: Blue Cross"],
      },
      {
        type: "table",
        label: "Charges",
        columns: ["Service", "Date", "Amount"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "table",
        label: "Adjustments",
        columns: ["Type", "Amount", "Reason"],
        rows: 2,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Balance",
        content: "Total Due: $2,450 | Due Date: 09/20/2024",
      },
    ],
    primaryActions: ["Add Charge", "Adjust", "Send Invoice", "Record Payment"],
  },

  {
    screenId: "payment",
    title: "Payment",
    description: "Process payments",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Payment",
        content: "John Doe - INV-0001234",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Account Balance",
        content: "Outstanding: $2,450",
      },
      {
        type: "form",
        label: "Payment Details",
        items: ["Amount", "Payment Method", "Reference"],
      },
      {
        type: "table",
        label: "Payment History",
        columns: ["Date", "Amount", "Method", "Status"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Receipt",
        content: "Payment confirmation details",
        fullWidth: true,
      },
    ],
    primaryActions: ["Record Payment", "Print Receipt"],
  },

  {
    screenId: "insurance",
    title: "Insurance",
    description: "Manage insurance information",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Insurance",
        content: "John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Coverage",
        items: ["Active | Blue Cross", "Group: 12345"],
      },
      {
        type: "section",
        label: "Policy Details",
        content: "Policy number, co-pay, deductible",
      },
      {
        type: "card",
        label: "Eligibility",
        content: "Coverage verified through 12/31/2024",
      },
      {
        type: "section",
        label: "Payer Information",
        content: "Insurance company contact details",
        fullWidth: true,
      },
    ],
    primaryActions: ["Add Insurance", "Verify Coverage", "Update Policy"],
  },

  {
    screenId: "claims",
    title: "Claims",
    description: "Submit and track insurance claims",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Insurance Claims",
        height: "60px",
      },
      {
        type: "card",
        label: "Status Summary",
        items: ["24 pending", "8 approved", "3 rejected"],
      },
      {
        type: "table",
        label: "Claims",
        columns: ["Date", "Patient", "Amount", "Status"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Filters",
        items: ["Status", "Date Range"],
      },
    ],
    primaryActions: ["Create Claim", "Submit Claim", "Review Claim"],
  },

  {
    screenId: "claim-details",
    title: "Claim Details",
    description: "View detailed claim information",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Claim Details",
        content: "CLM-0001234 | John Doe",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Claim Summary",
        items: ["Submitted: 08/15/2024", "Status: Pending"],
      },
      {
        type: "card",
        label: "Payer",
        items: ["Blue Cross", "Claim Ref: BC-12345"],
      },
      {
        type: "table",
        label: "Claimed Services",
        columns: ["Service", "Amount", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Submission History",
        content: "Timeline of submissions",
        fullWidth: true,
      },
    ],
    primaryActions: ["Submit", "Correct Claim", "Resubmit", "Close"],
  },

  // Administration Screens
  {
    screenId: "administration-dashboard",
    title: "Administration Dashboard",
    description: "Hospital administration overview",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Administration Dashboard",
        height: "60px",
      },
      {
        type: "section",
        label: "Operational Metrics",
        content: "Key performance indicators",
      },
      {
        type: "card",
        label: "System Status",
        items: ["All systems online", "24 active users"],
      },
      {
        type: "card",
        label: "Alerts",
        items: ["1 configuration alert", "No critical issues"],
      },
      {
        type: "list",
        label: "Available Reports",
        items: ["Daily Activity", "Financial Summary", "User Activity"],
      },
      {
        type: "section",
        label: "Recent Activity",
        content: "System activity log",
        fullWidth: true,
      },
    ],
    primaryActions: ["Manage Users", "Open Reports", "Configuration"],
  },

  {
    screenId: "user-management",
    title: "User Management",
    description: "Manage system users",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "User Management",
        height: "60px",
      },
      {
        type: "search",
        label: "Search Users",
        content: "Find user by name or email",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Users",
        columns: ["Name", "Email", "Role", "Status"],
        rows: 8,
        fullWidth: true,
      },
      {
        type: "section",
        label: "User Details",
        content: "Selected user information",
        fullWidth: true,
      },
    ],
    primaryActions: ["Create User", "Edit User", "Disable User"],
  },

  {
    screenId: "reports",
    title: "Reports",
    description: "Generate operational reports",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Reports",
        height: "60px",
      },
      {
        type: "tabs",
        label: "Categories",
        items: ["Clinical", "Financial", "Operational", "User Activity"],
      },
      {
        type: "list",
        label: "Saved Reports",
        items: [
          "Daily Census Report",
          "Monthly Revenue Summary",
          "User Activity Log",
        ],
      },
      {
        type: "form",
        label: "Generate Report",
        items: ["Report Type", "Date Range", "Filters"],
      },
      {
        type: "section",
        label: "Results",
        content: "Report data and charts",
        fullWidth: true,
      },
    ],
    primaryActions: ["Run Report", "Export Report", "Save Report"],
  },

  {
    screenId: "configuration",
    title: "Configuration",
    description: "Configure hospital system",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "System Configuration",
        height: "60px",
      },
      {
        type: "form",
        label: "Organization Settings",
        items: ["Hospital Name", "Contact", "Address"],
      },
      {
        type: "form",
        label: "Workflow Settings",
        items: ["Appointment slots", "Discharge rules"],
      },
      {
        type: "table",
        label: "Reference Data",
        columns: ["Category", "Item", "Value"],
        rows: 5,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Notification Settings",
        items: ["Email alerts", "SMS alerts"],
      },
    ],
    primaryActions: ["Edit Configuration", "Save Changes", "Restore Defaults"],
  },

  {
    screenId: "audit-log",
    title: "Audit Log",
    description: "Review system activity",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Audit Log",
        height: "60px",
      },
      {
        type: "form",
        label: "Filters",
        items: ["User", "Action", "Date Range"],
      },
      {
        type: "table",
        label: "Activity",
        columns: ["Time", "User", "Action", "Details"],
        rows: 10,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Event Details",
        content: "Selected event information",
        fullWidth: true,
      },
    ],
    primaryActions: ["Filter Activity", "Export Log"],
  },

  // Scheduling & Access — Booking Channels
  {
    screenId: "patient-self-service-portal",
    title: "Patient Self-Service Booking",
    description: "Patient-facing entry point for discovering care and booking appointments",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Book Your Visit",
        content: "Search doctors, specialties, or symptoms",
        fullWidth: true,
      },
      {
        type: "search",
        label: "Service Search",
        content: "Doctor, specialty, department, or symptom",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Recommended Doctors",
        items: ["Dr. Sarah Smith — Cardiology", "Dr. Amit Rao — Orthopedics"],
      },
      {
        type: "list",
        label: "Upcoming Appointments",
        items: ["08/20 — Cardiology, 2:00 PM"],
      },
      {
        type: "form",
        label: "Authentication",
        items: ["Mobile Number", "OTP"],
      },
    ],
    primaryActions: ["Book Appointment"],
    secondaryActions: ["Manage Appointment", "Join Teleconsultation"],
  },

  {
    screenId: "call-centre-console",
    title: "Call Centre Booking Console",
    description: "Agent workspace for phone-based appointment booking",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Call Centre Console",
        height: "60px",
      },
      {
        type: "form",
        label: "Caller Information",
        items: ["Caller Name", "Relationship to Patient", "Contact Number"],
      },
      {
        type: "search",
        label: "Patient Lookup",
        content: "Mobile, UHID, name, or date of birth",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Call Notes",
        items: ["Reason for Visit", "Requested Doctor"],
      },
      {
        type: "list",
        label: "Call Log",
        items: ["Previous call — 06/12", "Previous call — 03/02"],
      },
    ],
    primaryActions: ["Search Patient", "Find Appointment Slots"],
    secondaryActions: ["Send Payment Link"],
  },

  {
    screenId: "whatsapp-booking-chat",
    title: "WhatsApp Booking Chat",
    description: "Conversational chatbot flow for booking on WhatsApp",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Hospital WhatsApp",
        height: "60px",
      },
      {
        type: "list",
        label: "Quick Reply Menu",
        items: [
          "Book Appointment",
          "Reschedule Appointment",
          "Cancel Appointment",
          "View Upcoming Appointment",
          "Contact Support",
        ],
      },
      {
        type: "form",
        label: "Identity Verification",
        items: ["Mobile Number", "OTP"],
      },
      {
        type: "section",
        label: "Conversation Thread",
        content: "Chat history with the bot or agent",
        fullWidth: true,
      },
    ],
    primaryActions: ["Show Available Slots"],
    secondaryActions: ["Escalate to Agent"],
  },

  {
    screenId: "kiosk-booking",
    title: "Self-Service Kiosk Booking",
    description: "Touchscreen kiosk flow for on-site walk-in booking",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Welcome — Select Language",
        height: "70px",
      },
      {
        type: "tabs",
        label: "Language Selection",
        items: ["English", "Hindi", "Regional"],
      },
      {
        type: "form",
        label: "Identification",
        items: ["UHID", "Mobile Number", "QR Code"],
      },
      {
        type: "summary",
        label: "Session Summary",
        content: "Doctor, date, time, and charges before payment",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Print & Payment Status",
        content: "Token, slip, and receipt printing status",
        fullWidth: true,
      },
    ],
    primaryActions: ["Find Appointment Slots"],
    secondaryActions: ["Register New Patient"],
  },

  {
    screenId: "doctor-slot-search",
    title: "Doctor & Slot Search",
    description: "Search doctors and view real-time slot availability",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Find a Doctor",
        height: "60px",
      },
      {
        type: "form",
        label: "Search Filters",
        items: ["Specialty", "Department", "Doctor", "Branch", "Consultation Mode"],
      },
      {
        type: "card",
        label: "Doctor Results",
        items: [
          "Dr. Sarah Smith — Cardiology, ★4.8",
          "Dr. Amit Rao — Orthopedics, ★4.6",
        ],
      },
      {
        type: "tabs",
        label: "Availability Calendar",
        items: ["Today", "Tomorrow", "This Week"],
      },
      {
        type: "table",
        label: "Available Slots",
        columns: ["Time", "Status"],
        rows: 5,
        fullWidth: true,
      },
    ],
    primaryActions: ["Select Slot"],
    secondaryActions: ["View Doctor Profile"],
  },

  {
    screenId: "booking-review-confirm",
    title: "Booking Review & Confirmation",
    description: "Review, pay, and confirm a new appointment",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Review & Confirm",
        height: "60px",
      },
      {
        type: "summary",
        label: "Appointment Summary",
        content: "Dr. Sarah Smith | 08/20 2:00 PM | Main Branch",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Patient Details",
        items: ["Chief Complaint", "Visit Type"],
      },
      {
        type: "form",
        label: "Document Upload",
        items: ["Referral Letter", "Previous Reports", "Insurance Card"],
      },
      {
        type: "summary",
        label: "Charges",
        content: "Consultation Fee: $80 | Discount: $0",
      },
      {
        type: "form",
        label: "Payment",
        items: ["Payment Method"],
      },
    ],
    primaryActions: ["Confirm Appointment"],
    secondaryActions: ["Change Slot"],
  },

  {
    screenId: "referral-intake",
    title: "Referral Intake",
    description: "Capture a referral before specialist scheduling",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Referral Intake",
        height: "60px",
      },
      {
        type: "form",
        label: "Referral Details",
        items: ["Referral Source", "Referring Doctor", "Requested Specialty", "Priority Level"],
      },
      {
        type: "form",
        label: "Supporting Documents",
        items: ["Referral Letter", "Clinical Reports", "Imaging"],
      },
      {
        type: "search",
        label: "Patient Match",
        content: "Link to an existing or new patient",
        fullWidth: true,
      },
    ],
    primaryActions: ["Submit for Validation"],
    secondaryActions: ["Search Patient"],
  },

  {
    screenId: "referral-validation",
    title: "Referral Validation",
    description: "Verify referral authenticity, eligibility, and completeness",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Referral Validation Queue",
        height: "60px",
      },
      {
        type: "table",
        label: "Referral Queue",
        columns: ["Patient", "Source", "Specialty", "Received"],
        rows: 6,
        fullWidth: true,
      },
      {
        type: "form",
        label: "Validation Checklist",
        items: ["Source Verified", "Not Expired", "Specialty Match", "Documents Complete"],
      },
      {
        type: "summary",
        label: "Referral Status",
        content: "Validated / Rejected / Expired / Pending",
      },
    ],
    primaryActions: ["Approve Referral"],
    secondaryActions: ["Reject Referral", "Request Additional Information"],
  },

  {
    screenId: "corporate-eligibility",
    title: "Corporate Eligibility & Authorization",
    description: "Verify employee eligibility under a corporate agreement",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Corporate Eligibility",
        height: "60px",
      },
      {
        type: "search",
        label: "Employee Lookup",
        content: "Employee ID, corporate email, or UHID",
        fullWidth: true,
      },
      {
        type: "card",
        label: "Contract Details",
        items: ["Employer: Acme Corp", "Plan: Gold", "Covered Services", "Benefit Limit: $2,000"],
      },
      {
        type: "summary",
        label: "Authorization Status",
        content: "Pending / Approved / Denied",
      },
    ],
    primaryActions: ["Verify Eligibility"],
    secondaryActions: ["Request Authorization", "Proceed to Booking"],
  },

  {
    screenId: "teleconsultation-setup",
    title: "Teleconsultation Setup",
    description: "Capture consent and generate a secure meeting link",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Teleconsultation Setup",
        height: "60px",
      },
      {
        type: "section",
        label: "Device & Network Check",
        content: "Camera, microphone, and connectivity status",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Digital Consent",
        items: ["Telemedicine Consent", "Privacy Notice"],
      },
      {
        type: "summary",
        label: "Meeting Details",
        content: "Secure link and joining instructions",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Waiting Room",
        content: "Doctor status and estimated wait time",
        fullWidth: true,
      },
    ],
    primaryActions: ["Accept Consent", "Join Consultation"],
  },

  {
    screenId: "home-visit-request",
    title: "Home Visit Request",
    description: "Validate service location and assign a clinician for a home visit",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Home Visit Request",
        height: "60px",
      },
      {
        type: "form",
        label: "Service Location",
        items: ["Address", "Landmark", "Contact Person"],
      },
      {
        type: "form",
        label: "Service Selection",
        items: ["Service Type", "Specialty", "Urgency Level"],
      },
      {
        type: "summary",
        label: "Clinician Assignment",
        content: "Assigned professional and estimated arrival",
      },
      {
        type: "list",
        label: "Equipment Checklist",
        items: ["Diagnostic Kit", "PPE", "Sample Collection Materials"],
      },
    ],
    primaryActions: ["Confirm Home Visit"],
    secondaryActions: ["Validate Service Area", "Assign Clinician"],
  },

  // Scheduling & Access — Appointment Management
  {
    screenId: "appointment-reschedule",
    title: "Appointment Rescheduling",
    description: "Move an existing appointment to a new date, time, or provider",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Reschedule Appointment",
        height: "60px",
      },
      {
        type: "summary",
        label: "Current Appointment",
        content: "Dr. Sarah Smith | 08/20 2:00 PM",
      },
      {
        type: "section",
        label: "Rescheduling Eligibility",
        content: "Cut-off time and maximum reschedule checks",
        fullWidth: true,
      },
      {
        type: "card",
        label: "New Slot Options",
        items: ["08/22 — 10:00 AM", "08/23 — 3:00 PM"],
      },
      {
        type: "summary",
        label: "Fee Adjustment",
        content: "No additional charge",
      },
    ],
    primaryActions: ["Confirm Reschedule"],
    secondaryActions: ["Select New Slot", "Cancel Instead"],
  },

  {
    screenId: "appointment-cancellation",
    title: "Appointment Cancellation",
    description: "Cancel an appointment and process refund or waitlist promotion",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Cancel Appointment",
        height: "60px",
      },
      {
        type: "summary",
        label: "Appointment Summary",
        content: "Dr. Sarah Smith | 08/20 2:00 PM | Paid",
      },
      {
        type: "section",
        label: "Cancellation Policy",
        content: "Cut-off time and applicable fees",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Cancellation Reason",
        items: ["Reason"],
      },
      {
        type: "summary",
        label: "Refund Status",
        content: "Full refund eligible",
      },
    ],
    primaryActions: ["Confirm Cancellation"],
    secondaryActions: ["Offer Slot to Waitlist"],
  },

  {
    screenId: "doctor-change",
    title: "Doctor Change",
    description: "Reassign an appointment to a different doctor",
    presentation: "modal",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Change Doctor",
        height: "60px",
      },
      {
        type: "summary",
        label: "Current Assignment",
        content: "Dr. Sarah Smith | Cardiology | 08/20 2:00 PM",
      },
      {
        type: "card",
        label: "Replacement Doctors",
        items: ["Dr. Amit Rao — Available 2:00 PM", "Dr. Lisa Chen — Available 2:30 PM"],
      },
      {
        type: "table",
        label: "Fee Comparison",
        columns: ["Doctor", "Fee"],
        rows: 3,
        fullWidth: true,
      },
    ],
    primaryActions: ["Confirm Doctor Change"],
    secondaryActions: ["Select Replacement Doctor"],
  },

  {
    screenId: "department-change",
    title: "Department Change",
    description: "Reassign an appointment to a different department or specialty",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Change Department",
        height: "60px",
      },
      {
        type: "summary",
        label: "Current Department",
        content: "General Medicine | Dr. Sarah Smith",
      },
      {
        type: "form",
        label: "Target Department",
        items: ["Department", "Reason for Change"],
      },
      {
        type: "card",
        label: "Eligible Doctors",
        items: ["Dr. Amit Rao — Orthopedics"],
      },
    ],
    primaryActions: ["Confirm Department Change"],
    secondaryActions: ["Select Department"],
  },

  {
    screenId: "follow-up-scheduling",
    title: "Follow-up Scheduling",
    description: "Schedule a follow-up appointment linked to the care episode",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Schedule Follow-up",
        height: "60px",
      },
      {
        type: "summary",
        label: "Care Episode",
        content: "Consultation 08/01 | Diagnosis: Hypertension",
      },
      {
        type: "form",
        label: "Follow-up Recommendation",
        items: ["Recommended Interval", "Consultation Mode", "Preferred Clinician"],
      },
      {
        type: "list",
        label: "Pending Investigations",
        items: ["Blood Pressure Log", "Lipid Panel"],
      },
    ],
    primaryActions: ["Schedule Follow-up"],
    secondaryActions: ["Update Care Plan"],
  },

  // Scheduling & Access — Provider & Queue Operations
  {
    screenId: "provider-schedule-management",
    title: "Provider Schedule Management",
    description: "Define availability, generate/block slots, and manage holidays and leave",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Provider Schedule Management",
        height: "60px",
      },
      {
        type: "tabs",
        label: "Availability Calendar",
        items: ["Week", "Month", "By Branch"],
      },
      {
        type: "form",
        label: "Slot Generation",
        items: ["Slot Duration", "Buffer Time", "Maximum Patients"],
      },
      {
        type: "table",
        label: "Blocked Slots",
        columns: ["Date", "Reason", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Holiday Calendar",
        items: ["Public Holiday — 10/02", "Branch Closure — 12/25"],
      },
      {
        type: "section",
        label: "Leave Synchronization",
        content: "HRMS leave events and their scheduling impact",
        fullWidth: true,
      },
    ],
    primaryActions: ["Publish Schedule", "Generate Slots"],
    secondaryActions: ["Block Slots", "Add Holiday"],
  },

  {
    screenId: "emergency-slot-allocation",
    title: "Emergency Slot Allocation",
    description: "Triage urgent patients and allocate reserved or overflow capacity",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Slot Allocation",
        height: "60px",
      },
      {
        type: "summary",
        label: "Triage Summary",
        content: "Chief Complaint | Triage Level: High",
      },
      {
        type: "card",
        label: "Emergency Capacity",
        items: ["2 reserved slots available", "1 overflow provider"],
      },
      {
        type: "summary",
        label: "Allocation Status",
        content: "Awaiting assignment",
      },
    ],
    primaryActions: ["Allocate Emergency Slot"],
    secondaryActions: ["Open Overflow Clinic", "Escalate"],
  },

  {
    screenId: "waitlist-management",
    title: "Waitlist Management",
    description: "Match newly available capacity to prioritized waitlisted patients",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Waitlist Management",
        height: "60px",
      },
      {
        type: "table",
        label: "Waitlist Entries",
        columns: ["Patient", "Preference", "Priority", "Waiting Since"],
        rows: 6,
        fullWidth: true,
      },
      {
        type: "card",
        label: "Newly Available Capacity",
        items: ["08/21 — 9:00 AM (Cardiology)"],
      },
      {
        type: "list",
        label: "Reallocation Suggestions",
        items: ["Offer to Patient A (Priority: High)"],
      },
      {
        type: "table",
        label: "Offer Tracking",
        columns: ["Patient", "Offer Sent", "Status"],
        rows: 4,
        fullWidth: true,
      },
    ],
    primaryActions: ["Send Offer", "Apply Reallocation"],
    secondaryActions: ["Remove from Waitlist"],
  },

  {
    screenId: "priority-vip-scheduling",
    title: "Priority & VIP Scheduling",
    description: "Evaluate priority eligibility and coordinate concierge scheduling",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Priority & VIP Scheduling",
        height: "60px",
      },
      {
        type: "form",
        label: "Eligibility Evaluation",
        items: ["Clinical Priority", "VIP Membership"],
      },
      {
        type: "summary",
        label: "Priority Classification",
        content: "Critical / High / Standard",
      },
      {
        type: "list",
        label: "Concierge Services",
        items: ["Interpreter", "Transport", "Lounge Access"],
      },
      {
        type: "card",
        label: "Reserved Capacity",
        items: ["1 VIP slot available — 3:00 PM"],
      },
    ],
    primaryActions: ["Assign Priority Level", "Book VIP Appointment"],
    secondaryActions: ["Coordinate Concierge Services"],
  },

  {
    screenId: "emergency-override",
    title: "Emergency Override",
    description: "Authorize governed exceptions to standard scheduling rules",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Override",
        height: "60px",
      },
      {
        type: "form",
        label: "Override Request",
        items: ["Requesting User", "Role", "Override Level"],
      },
      {
        type: "form",
        label: "Clinical Justification",
        items: ["Override Reason", "Incident Reference"],
      },
      {
        type: "section",
        label: "Overridden Rules",
        content: "Scheduling constraints being bypassed",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Post-Event Review",
        content: "Reconciliation tasks after resolution",
      },
    ],
    primaryActions: ["Authorize Override", "Create Emergency Appointment"],
  },

  // Validation & Eligibility
  {
    screenId: "insurance-eligibility-check",
    title: "Insurance Eligibility Check",
    description: "Verify insurance coverage and financial responsibility before service",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Insurance Eligibility Check",
        height: "60px",
      },
      {
        type: "card",
        label: "Policy Details",
        items: ["Insurer: Acme Health", "Policy #: 8842190", "Member ID: M-5521"],
      },
      {
        type: "summary",
        label: "Coverage Check",
        content: "Covered, excluded, and pre-authorization requirements",
      },
      {
        type: "summary",
        label: "Financial Responsibility",
        content: "Co-payment: $20 | Deductible: $0",
      },
    ],
    primaryActions: ["Verify Eligibility"],
    secondaryActions: ["Request Pre-Authorization", "Proceed to Booking"],
  },

  {
    screenId: "duplicate-patient-review",
    title: "Duplicate Patient Review",
    description: "Investigate and resolve potential duplicate patient records",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Duplicate Patient Review",
        height: "60px",
      },
      {
        type: "table",
        label: "Match Candidates",
        columns: ["Name", "DOB", "Confidence", "Source"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Side-by-Side Comparison",
        content: "Demographics and identifiers compared field by field",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Investigation Decision",
        items: ["Decision", "Notes"],
      },
    ],
    primaryActions: ["Confirm Duplicate"],
    secondaryActions: ["Reject Duplicate", "Escalate Investigation"],
  },

  // Outpatient Care (OPD) — Arrival & Queue
  {
    screenId: "opd-check-in",
    title: "OPD Check-in",
    description: "Confirm arrival and activate the outpatient encounter",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "OPD Check-in",
        height: "60px",
      },
      {
        type: "search",
        label: "Identity Verification",
        content: "UHID, mobile number, QR code, or appointment ID",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Appointment Summary",
        content: "Dr. Sarah Smith | Cardiology | 10:30 AM",
      },
      {
        type: "section",
        label: "Prerequisite Checks",
        content: "Registration, referral, insurance, and documentation status",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Arrival Status",
        content: "Check-in time and encounter activation status",
      },
    ],
    primaryActions: ["Confirm Arrival", "Generate Queue Token"],
    secondaryActions: ["Resolve Outstanding Item"],
  },

  {
    screenId: "opd-self-check-in",
    title: "Self Check-in",
    description: "Kiosk, mobile, or portal arrival confirmation",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Self Check-in",
        height: "60px",
      },
      {
        type: "form",
        label: "Identity Verification",
        items: ["OTP", "QR Code", "Appointment ID", "UHID"],
      },
      {
        type: "section",
        label: "Visit Readiness",
        content: "Registration, referral, insurance, and consent status",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Information Updates",
        items: ["Contact Details", "Emergency Contact", "Consent Acknowledgments"],
      },
      {
        type: "summary",
        label: "Check-in Confirmation",
        content: "Queue number, waiting area, and estimated wait time",
        fullWidth: true,
      },
    ],
    primaryActions: ["Confirm Arrival"],
    secondaryActions: ["Update My Information", "Request Assistance"],
  },

  {
    screenId: "queue-token-board",
    title: "Queue Token Board",
    description: "Generate and publish live queue status",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Queue Token Board",
        height: "60px",
      },
      {
        type: "summary",
        label: "Token Generation",
        content: "OPD-A-027",
      },
      {
        type: "list",
        label: "Priority Rules Applied",
        items: ["Appointment Time", "Senior Citizen Policy", "Follow-up Visit"],
      },
      {
        type: "table",
        label: "Live Queue Board",
        columns: ["Token", "Department", "Physician", "Status"],
        rows: 6,
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Estimated Waiting Time",
        content: "~18 minutes",
      },
    ],
    primaryActions: ["Issue Token"],
    secondaryActions: ["Reprint Token"],
  },

  {
    screenId: "queue-assignment",
    title: "Queue Assignment",
    description: "Route or reassign a patient to the correct queue",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Queue Assignment",
        height: "60px",
      },
      {
        type: "list",
        label: "Eligible Queues",
        items: ["Cardiology — Dr. Smith", "Cardiology — Dr. Rao (Overflow)"],
      },
      {
        type: "section",
        label: "Routing Policy",
        content: "Provider availability, capacity, and department configuration",
      },
      {
        type: "section",
        label: "Priority Evaluation",
        content: "Clinical priority, VIP, senior citizen, accommodation rules",
      },
      {
        type: "form",
        label: "Reassignment Reason",
        items: ["Reason"],
        fullWidth: true,
      },
    ],
    primaryActions: ["Assign Queue"],
    secondaryActions: ["Reassign Queue"],
  },

  {
    screenId: "waiting-list-monitor",
    title: "Waiting List Monitor",
    description: "Real-time tracking of queue progression",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Waiting List Monitor",
        height: "60px",
      },
      {
        type: "table",
        label: "Active Queues",
        columns: ["Patient", "Department", "Position", "Waiting Time"],
        rows: 6,
        fullWidth: true,
      },
      {
        type: "section",
        label: "Operational Changes",
        content: "Provider delays, closures, and added capacity",
      },
      {
        type: "summary",
        label: "Patient Status",
        content: "Waiting / Approaching / Called / In Service",
      },
      {
        type: "summary",
        label: "Congestion Summary",
        content: "Average wait: 22 min | Queue length: 14",
      },
    ],
    primaryActions: ["Call Next Patient"],
    secondaryActions: ["Place on Hold", "Mark Skipped"],
  },

  // Outpatient Care (OPD) — Nursing & Clinical Intake
  {
    screenId: "nurse-assessment",
    title: "Nurse Assessment",
    description: "Standardized nursing intake before physician consultation",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Nurse Assessment",
        height: "60px",
      },
      {
        type: "summary",
        label: "Clinical History Review",
        content: "Previous encounters, chronic conditions, recent investigations",
      },
      {
        type: "form",
        label: "General Assessment",
        items: ["Appearance", "Mobility", "Consciousness", "Functional Status"],
      },
      {
        type: "section",
        label: "Clinical Risk Screening",
        content: "Fall risk, sepsis indicators, high-risk presentations",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Nursing Notes",
        items: ["Observations", "Patient Concerns"],
        fullWidth: true,
      },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Escalate Emergency"],
  },

  {
    screenId: "chief-complaint-capture",
    title: "Chief Complaint Capture",
    description: "Record the patient's primary reason for the visit",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Chief Complaint Capture",
        height: "60px",
      },
      {
        type: "form",
        label: "Patient Narrative",
        items: ["What brings you in today?"],
        fullWidth: true,
      },
      {
        type: "form",
        label: "Symptom Attributes",
        items: ["Onset", "Duration", "Severity", "Location", "Progression"],
      },
      {
        type: "section",
        label: "Terminology Mapping",
        content: "Structured mapping to SNOMED CT / ICD symptom classification",
      },
      {
        type: "section",
        label: "High-Risk Presentation Flag",
        content: "Chest pain, stroke symptoms, and other red-flag alerts",
        fullWidth: true,
      },
    ],
    primaryActions: ["Save Chief Complaint"],
    secondaryActions: ["Escalate High-Risk Symptom"],
  },

  {
    screenId: "allergy-verification",
    title: "Allergy Verification",
    description: "Confirm and validate allergy status before treatment",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Allergy Verification",
        height: "60px",
      },
      {
        type: "list",
        label: "Existing Allergies",
        items: ["Penicillin — Severe", "Shellfish — Moderate"],
      },
      {
        type: "form",
        label: "Reaction Details",
        items: ["Allergen", "Reaction Type", "Severity", "Date Identified"],
      },
      {
        type: "section",
        label: "Safety Alerts",
        content: "Cross-reactivity and duplicate allergy warnings",
        fullWidth: true,
      },
    ],
    primaryActions: ["Add or Update Allergy"],
    secondaryActions: ["Confirm No Known Allergy"],
  },

  {
    screenId: "medication-reconciliation",
    title: "Medication Reconciliation",
    description: "Compare and resolve medication discrepancies",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Medication Reconciliation",
        height: "60px",
      },
      {
        type: "table",
        label: "Recorded Medications",
        columns: ["Drug", "Dose", "Frequency"],
        rows: 4,
      },
      {
        type: "table",
        label: "Patient-Reported Medications",
        columns: ["Drug", "Dose", "Frequency"],
        rows: 4,
      },
      {
        type: "section",
        label: "Discrepancies",
        content: "Missing, duplicate, or mismatched medications highlighted",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Safety Checks",
        content: "Interaction, duplicate therapy, and contraindication results",
        fullWidth: true,
      },
    ],
    primaryActions: ["Finalize Reconciliation"],
    secondaryActions: ["Continue", "Discontinue"],
  },

  // Outpatient Care (OPD) — Consultation & Documentation
  {
    screenId: "clinical-documentation-soap",
    title: "Clinical Documentation (SOAP)",
    description: "Structured Subjective/Objective/Assessment/Plan documentation",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Clinical Documentation (SOAP)",
        height: "60px",
      },
      {
        type: "form",
        label: "Subjective",
        items: ["Chief Complaint", "History of Present Illness"],
      },
      {
        type: "form",
        label: "Objective",
        items: ["Examination Findings", "Vital Signs", "Results"],
      },
      {
        type: "form",
        label: "Assessment",
        items: ["Clinical Impression", "Diagnoses"],
      },
      {
        type: "form",
        label: "Plan",
        items: ["Medications", "Investigations", "Referrals", "Follow-up"],
      },
    ],
    primaryActions: ["Sign & Finalize"],
    secondaryActions: ["Save Draft"],
  },

  {
    screenId: "clinical-decision-support",
    title: "Clinical Decision Support",
    description: "Evidence-based recommendations and safety alerts",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Clinical Decision Support",
        height: "60px",
      },
      {
        type: "summary",
        label: "Recommendation",
        content: "Drug interaction: Warfarin + Ibuprofen — High severity",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Supporting Evidence",
        content: "Guideline source and clinical rationale",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Override Reason",
        items: ["Justification"],
        fullWidth: true,
      },
    ],
    primaryActions: ["Accept"],
    secondaryActions: ["Modify", "Override"],
  },

  // Outpatient Care (OPD) — Orders, Education & Referrals
  {
    screenId: "procedure-ordering",
    title: "Procedure Ordering",
    description: "Request and validate diagnostic or therapeutic procedures",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Procedure Ordering",
        height: "60px",
      },
      {
        type: "search",
        label: "Procedure Catalog",
        content: "Search procedures, e.g. Colonoscopy, Biopsy",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Clinical Indication",
        items: ["Reason for Procedure", "Expected Outcome"],
      },
      {
        type: "section",
        label: "Prerequisites",
        content: "Consent, anesthesia assessment, labs, and imaging needed first",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Order Lifecycle",
        content: "Ordered → Awaiting Approval → Scheduled → Completed",
      },
    ],
    primaryActions: ["Submit Procedure Order"],
    secondaryActions: ["Request Consent"],
  },

  {
    screenId: "patient-education",
    title: "Patient Education",
    description: "Deliver personalized education and confirm understanding",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Patient Education",
        height: "60px",
      },
      {
        type: "list",
        label: "Recommended Topics",
        items: ["Diabetes Management", "Medication Instructions"],
      },
      {
        type: "form",
        label: "Personalization",
        items: ["Language", "Literacy Level", "Accessibility Needs"],
      },
      {
        type: "form",
        label: "Delivery Method",
        items: ["Face-to-Face", "Printed", "Portal", "Video", "SMS"],
      },
      {
        type: "form",
        label: "Understanding Check",
        items: ["Teach-Back Confirmation", "Comprehension Notes"],
        fullWidth: true,
      },
    ],
    primaryActions: ["Deliver Education"],
    secondaryActions: ["Record Understanding"],
  },

  {
    screenId: "internal-referral",
    title: "Internal Referral",
    description: "Request consultation from another internal specialty",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Internal Referral",
        height: "60px",
      },
      {
        type: "search",
        label: "Receiving Specialty",
        content: "Department, specialty, or specific provider",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Referral Reason",
        items: ["Clinical Question", "Urgency", "Expected Outcome"],
      },
      {
        type: "list",
        label: "Attached Clinical Information",
        items: ["Progress Notes", "Laboratory Results", "Medication List"],
      },
      {
        type: "summary",
        label: "Referral Status",
        content: "Submitted / Under Review / Accepted",
      },
    ],
    primaryActions: ["Submit Referral"],
    secondaryActions: ["Redirect"],
  },

  {
    screenId: "external-referral",
    title: "External Referral",
    description: "Refer a patient to an external organization or provider",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "External Referral",
        height: "60px",
      },
      {
        type: "search",
        label: "External Provider Search",
        content: "Specialty, location, insurance network, availability",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Consent Capture",
        items: ["Patient Consent to Share Information"],
      },
      {
        type: "list",
        label: "Referral Package",
        items: ["Referral Letter", "Clinical Summary", "Supporting Reports"],
      },
      {
        type: "summary",
        label: "Transmission Status",
        content: "Sent / Received / Accepted / Report Received",
      },
    ],
    primaryActions: ["Transmit Referral"],
    secondaryActions: ["Capture Consent"],
  },

  // Outpatient Care (OPD) — Visit Completion
  {
    screenId: "opd-visit-completion",
    title: "OPD Visit Completion",
    description: "Verify required activities before the encounter closes",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "OPD Visit Completion",
        height: "60px",
      },
      {
        type: "list",
        label: "Completion Checklist",
        items: ["Documentation Signed", "Diagnosis Recorded", "Prescriptions Finalized", "Follow-up Documented"],
        fullWidth: true,
      },
      {
        type: "section",
        label: "Outstanding Items",
        content: "Unsigned notes and missing required fields",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Downstream Triggers",
        items: ["Coding", "Billing", "Quality Reporting"],
      },
    ],
    primaryActions: ["Complete Encounter"],
    secondaryActions: ["Resolve Outstanding Item"],
  },

  {
    screenId: "opd-visit-closure",
    title: "OPD Visit Closure",
    description: "Deliver the discharge package and close the visit",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "OPD Visit Closure",
        height: "60px",
      },
      {
        type: "list",
        label: "Discharge Package",
        items: ["Visit Summary", "Prescriptions", "Requisitions", "Referrals", "Education Materials"],
        fullWidth: true,
      },
      {
        type: "form",
        label: "Instruction Review",
        items: ["Diagnosis", "Medications", "Warning Signs", "Follow-up"],
      },
      {
        type: "section",
        label: "Administrative Checklist",
        content: "Payment, insurance, and document delivery status",
      },
    ],
    primaryActions: ["Close Visit"],
    secondaryActions: ["Resend Documents"],
  },

  // Emergency & Trauma — Arrival & Triage
  {
    screenId: "emergency-arrival",
    title: "Emergency Arrival",
    description: "Record arrival and trigger immediate response if required",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Arrival",
        height: "60px",
      },
      {
        type: "form",
        label: "Arrival Capture",
        items: ["Arrival Time", "Arrival Mode", "Arrival Source", "Receiving Staff"],
      },
      {
        type: "search",
        label: "Patient Identity",
        content: "Existing patient, new patient, or temporary identifier",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Rapid Visual Assessment",
        content: "Cardiac arrest, airway compromise, massive hemorrhage",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Pathway Triggers",
        items: ["Trauma Activation", "Stroke Alert", "STEMI Alert", "Sepsis Alert"],
      },
    ],
    primaryActions: ["Record Arrival"],
    secondaryActions: ["Bypass to Resuscitation"],
  },

  {
    screenId: "emergency-triage",
    title: "Emergency Triage",
    description: "Assess urgency and route to the right treatment area",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Triage",
        height: "60px",
      },
      {
        type: "form",
        label: "Focused Assessment",
        items: ["Chief Complaint", "Mechanism of Injury", "ABC Assessment", "Mental Status"],
      },
      {
        type: "form",
        label: "Triage Protocol",
        items: ["ESI", "CTAS", "Manchester", "ATS"],
      },
      {
        type: "summary",
        label: "Triage Category",
        content: "ESI Level 2 — High Risk",
      },
      {
        type: "list",
        label: "Treatment Area Routing",
        items: ["Resuscitation Bay", "Trauma Bay", "Fast Track", "Isolation Room"],
      },
      {
        type: "section",
        label: "Reassessment Timer",
        content: "Next re-triage due in 12 minutes",
        fullWidth: true,
      },
    ],
    primaryActions: ["Assign Triage Category"],
    secondaryActions: ["Activate Emergency Pathway"],
  },

  {
    screenId: "trauma-activation",
    title: "Trauma Activation",
    description: "Activate trauma protocol and mobilize the team",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Trauma Activation",
        height: "60px",
      },
      {
        type: "form",
        label: "Activation Criteria",
        items: ["Mechanism of Injury", "Physiological Instability", "Anatomical Criteria"],
      },
      {
        type: "summary",
        label: "Activation Level",
        content: "Level I — Full Team",
      },
      {
        type: "section",
        label: "Resource Readiness",
        content: "Trauma bay, MTP readiness, OT, CT scanner, blood products",
        fullWidth: true,
      },
    ],
    primaryActions: ["Activate Trauma Team"],
    secondaryActions: ["Downgrade Activation"],
  },

  {
    screenId: "emergency-check-in",
    title: "Emergency Check-in",
    description: "Assign treatment area and clinical team",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Check-in",
        height: "60px",
      },
      {
        type: "summary",
        label: "Triage Outcome",
        content: "ESI Level 2 | Trauma pathway active",
      },
      {
        type: "form",
        label: "Treatment Area Assignment",
        items: ["Bay", "Room", "Chair"],
      },
      {
        type: "form",
        label: "Clinical Team Assignment",
        items: ["Physician", "Nurse", "Specialty Team"],
      },
      {
        type: "section",
        label: "Structured Handoff",
        content: "SBAR handoff from triage to receiving team",
        fullWidth: true,
      },
    ],
    primaryActions: ["Assign Treatment Area"],
    secondaryActions: ["Confirm Patient Arrived"],
  },

  // Emergency & Trauma — Clinical Assessment
  {
    screenId: "emergency-nursing-assessment",
    title: "Emergency Nursing Assessment",
    description: "Comprehensive nursing evaluation and interventions",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Nursing Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "Systems Assessment",
        items: ["Airway", "Respiratory", "Cardiovascular", "Neurological", "Skin"],
      },
      {
        type: "form",
        label: "History Supplement",
        items: ["Allergies", "Medications", "Recent Procedures"],
      },
      {
        type: "list",
        label: "Immediate Interventions",
        items: ["Oxygen", "IV Access", "Cardiac Monitoring", "Specimen Collection"],
      },
      {
        type: "summary",
        label: "Baseline Monitoring Plan",
        content: "ECG, pulse oximetry, intake/output, pain reassessment",
      },
    ],
    primaryActions: ["Initiate Standing Order"],
    secondaryActions: ["Notify Physician of Findings"],
  },

  {
    screenId: "emergency-physician-assessment",
    title: "Emergency Physician Assessment",
    description: "Initial medical evaluation, diagnosis, and management plan",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Physician Assessment",
        height: "60px",
      },
      {
        type: "summary",
        label: "Unified Workspace",
        content: "Triage, nursing assessment, vitals, EMS handover, prior encounters",
        fullWidth: true,
      },
      {
        type: "form",
        label: "History & Examination",
        items: ["History of Present Illness", "Examination Findings"],
      },
      {
        type: "form",
        label: "Differential Diagnosis",
        items: ["Working Diagnosis", "Differentials", "Severity"],
      },
      {
        type: "form",
        label: "Management Plan",
        items: ["Investigations", "Medications", "Procedures", "Consultations"],
      },
      {
        type: "section",
        label: "Disposition Decision",
        content: "Continue / Observation / Admit / ICU / OT / Transfer / Discharge",
        fullWidth: true,
      },
    ],
    primaryActions: ["Initiate Orders", "Set Disposition"],
  },

  {
    screenId: "primary-survey",
    title: "Primary Survey",
    description: "ABCDE assessment for life-threatening conditions",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Primary Survey (ABCDE)",
        height: "60px",
      },
      {
        type: "form",
        label: "A — Airway",
        items: ["Patency", "C-Spine Protection"],
      },
      {
        type: "form",
        label: "B — Breathing",
        items: ["Respiratory Rate", "Breath Sounds", "SpO2"],
      },
      {
        type: "form",
        label: "C — Circulation",
        items: ["Pulse", "Bleeding Control", "IV/IO Access"],
      },
      {
        type: "form",
        label: "D — Disability",
        items: ["GCS", "Pupils", "Blood Glucose"],
      },
      {
        type: "form",
        label: "E — Exposure",
        items: ["Full Body Inspection", "Temperature Management"],
      },
    ],
    primaryActions: ["Proceed to Secondary Survey"],
    secondaryActions: ["Activate Massive Transfusion Protocol"],
  },

  {
    screenId: "secondary-survey",
    title: "Secondary Survey",
    description: "Systematic head-to-toe examination after stabilization",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Secondary Survey",
        height: "60px",
      },
      {
        type: "form",
        label: "AMPLE History",
        items: ["Allergies", "Medications", "Past History", "Last Meal", "Events"],
      },
      {
        type: "form",
        label: "Head-to-Toe Examination",
        items: ["Head/Face", "Chest", "Abdomen", "Pelvis", "Extremities", "Spine"],
      },
      {
        type: "list",
        label: "Identified Injuries",
        items: ["Right femur fracture", "Scalp laceration"],
      },
      {
        type: "summary",
        label: "Updated Management Plan",
        content: "Orthopedic consultation requested",
      },
    ],
    primaryActions: ["Order Additional Imaging"],
    secondaryActions: ["Return to Primary Survey"],
  },

  // Emergency & Trauma — Orders & Treatment
  {
    screenId: "blood-bank-request",
    title: "Blood Bank Request",
    description: "Request blood products and track compatibility testing",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Blood Bank Request",
        height: "60px",
      },
      {
        type: "form",
        label: "Blood Product Selection",
        items: ["PRBCs", "FFP", "Platelets", "Cryoprecipitate"],
      },
      {
        type: "form",
        label: "Clinical Indication",
        items: ["Estimated Blood Loss", "Hemodynamic Status", "MTP Status"],
      },
      {
        type: "section",
        label: "Compatibility Testing Status",
        content: "Crossmatch in progress",
      },
      {
        type: "summary",
        label: "Request Lifecycle",
        content: "Requested → Compatibility Testing → Issued",
      },
    ],
    primaryActions: ["Submit Blood Request"],
    secondaryActions: ["Activate Emergency Release"],
  },

  {
    screenId: "emergency-procedure",
    title: "Emergency Procedure",
    description: "Prepare, perform, and document a bedside procedure",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Procedure",
        height: "60px",
      },
      {
        type: "search",
        label: "Procedure Selection",
        content: "Intubation, central line, chest tube, lumbar puncture",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Readiness Verification",
        content: "Consent, equipment, medications, monitoring",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Procedural Timeout",
        items: ["Patient ID", "Site Verification", "Team Confirmation"],
      },
      {
        type: "form",
        label: "Procedure Record",
        items: ["Technique", "Devices", "Findings", "Complications"],
      },
      {
        type: "summary",
        label: "Post-Procedure Monitoring",
        content: "Vital signs, confirmatory imaging, observation",
      },
    ],
    primaryActions: ["Start Procedure"],
    secondaryActions: ["Finalize Procedure Note"],
  },

  {
    screenId: "specialist-consultation",
    title: "Specialist Consultation",
    description: "Request, route, and track a real-time consultation",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Specialist Consultation",
        height: "60px",
      },
      {
        type: "search",
        label: "Specialty Selection",
        content: "Cardiology, Neurosurgery, Orthopedics, General Surgery",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Clinical Question",
        items: ["Reason for Consultation", "Required Response Time"],
      },
      {
        type: "summary",
        label: "Consultation Status",
        content: "Requested — SLA: 18 min remaining",
      },
      {
        type: "section",
        label: "Specialist Recommendations",
        content: "Assessment, recommendations, responsibility for ongoing care",
        fullWidth: true,
      },
    ],
    primaryActions: ["Request Consultation"],
    secondaryActions: ["Escalate Consultation"],
  },

  // Emergency & Trauma — Monitoring & Disposition
  {
    screenId: "continuous-monitoring",
    title: "Continuous Monitoring & Reassessment",
    description: "Track patient status, trends, and treatment response",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Continuous Monitoring & Reassessment",
        height: "60px",
      },
      {
        type: "section",
        label: "Physiological Trends",
        content: "Vital signs, ECG, SpO2, early warning score over time",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Treatment Response",
        content: "Improving after IV fluids and analgesia",
      },
      {
        type: "section",
        label: "Scheduled Reassessment",
        content: "Next reassessment due in 15 minutes",
      },
      {
        type: "section",
        label: "Clinical Trajectory",
        content: "Stable, improving trend",
      },
    ],
    primaryActions: ["Record Reassessment"],
    secondaryActions: ["Escalate Deterioration"],
  },

  {
    screenId: "observation-unit",
    title: "Observation Unit Management",
    description: "Short-term observation with structured care plan",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Observation Unit Management",
        height: "60px",
      },
      {
        type: "section",
        label: "Eligibility Check",
        content: "Admission criteria, exclusion criteria, bed availability",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Observation Care Plan",
        items: ["Monitoring Schedule", "Repeat Labs/Imaging", "Goals"],
      },
      {
        type: "section",
        label: "Progress Tracking",
        content: "Reassessments against observation goals",
      },
      {
        type: "summary",
        label: "Disposition Outcome",
        content: "Discharge / Admit / ICU / OT",
      },
    ],
    primaryActions: ["Admit to Observation"],
    secondaryActions: ["Finalize Disposition"],
  },

  {
    screenId: "bed-request-admission",
    title: "Bed Request & Admission Decision",
    description: "Determine level of care and request an inpatient bed",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Bed Request & Admission Decision",
        height: "60px",
      },
      {
        type: "form",
        label: "Admission Justification",
        items: ["Diagnosis", "Reason for Admission", "Expected Treatment"],
      },
      {
        type: "form",
        label: "Level of Care",
        items: ["Ward", "HDU", "ICU", "CCU", "Isolation"],
      },
      {
        type: "search",
        label: "Admitting Specialty",
        content: "Internal Medicine, Surgery, Cardiology, Neurology",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Hospital Capacity",
        content: "3 ICU beds, 8 ward beds available",
      },
    ],
    primaryActions: ["Submit Bed Request"],
    secondaryActions: ["Escalate Bed Request"],
  },

  // Emergency & Trauma — Transfer & Closure
  {
    screenId: "care-transfer",
    title: "Transfer to Ward / ICU / Operating Theatre",
    description: "Coordinate safe handoff to the receiving inpatient unit",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Transfer to Ward / ICU / OT",
        height: "60px",
      },
      {
        type: "section",
        label: "Transfer Readiness",
        content: "Bed assigned, receiving team accepted, stability confirmed",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Transfer Package",
        items: ["Clinical Summary", "Medications", "Results", "Nursing Handoff"],
      },
      {
        type: "form",
        label: "Transport Coordination",
        items: ["Wheelchair", "Stretcher", "Critical Care Transport"],
      },
      {
        type: "form",
        label: "SBAR Handoff",
        items: ["Situation", "Background", "Assessment", "Recommendation"],
      },
    ],
    primaryActions: ["Initiate Transfer"],
    secondaryActions: ["Confirm Responsibility Transfer"],
  },

  {
    screenId: "interfacility-transfer",
    title: "Inter-facility Transfer",
    description: "Coordinate transfer to another healthcare organization",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Inter-facility Transfer",
        height: "60px",
      },
      {
        type: "search",
        label: "Receiving Facility Search",
        content: "Specialty, capability, proximity, bed availability",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Receiving Acceptance",
        content: "Dr. Patel, City Trauma Center — Accepted",
      },
      {
        type: "list",
        label: "Transfer Package",
        items: ["Clinical Summary", "Results", "Imaging", "Consent"],
      },
      {
        type: "form",
        label: "Transport Mode",
        items: ["Ground ALS", "Critical Care", "Air Ambulance"],
      },
    ],
    primaryActions: ["Request Receiving Acceptance"],
    secondaryActions: ["Confirm Transfer Complete"],
  },

  {
    screenId: "emergency-discharge-planning",
    title: "Emergency Discharge Planning",
    description: "Discharge readiness, medication reconciliation, and follow-up",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Emergency Discharge Planning",
        height: "60px",
      },
      {
        type: "form",
        label: "Discharge Readiness Assessment",
        items: ["Medical Stability", "Functional Status", "Social Support"],
      },
      {
        type: "table",
        label: "Medication Reconciliation",
        columns: ["Medication", "Action"],
        rows: 4,
      },
      {
        type: "list",
        label: "Follow-up Coordination",
        items: ["Primary Care", "Specialist Referral", "Home Healthcare"],
      },
      {
        type: "section",
        label: "Discharge Barriers",
        content: "Transportation, affordability, caregiver support",
        fullWidth: true,
      },
    ],
    primaryActions: ["Approve Discharge Readiness"],
    secondaryActions: ["Flag Unresolved Barrier"],
  },

  {
    screenId: "death-documentation",
    title: "Death Documentation",
    description: "Confirm death and coordinate post-death processes",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Death Documentation",
        height: "60px",
      },
      {
        type: "form",
        label: "Death Confirmation",
        items: ["Date & Time", "Method of Confirmation", "Confirming Clinician"],
      },
      {
        type: "form",
        label: "Cause & Manner of Death",
        items: ["Immediate Cause", "Underlying Cause", "Manner"],
      },
      {
        type: "section",
        label: "Mandatory Reporting",
        content: "Medical examiner and public health notification criteria",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Post-Death Tasks",
        items: ["Donation Screening", "Family Notification", "Mortuary Transfer"],
      },
    ],
    primaryActions: ["Complete Documentation"],
    secondaryActions: ["Confirm Death"],
  },

  {
    screenId: "emergency-encounter-completion",
    title: "Emergency Encounter Completion",
    description: "Validate completeness and confirm disposition",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Encounter Completion",
        height: "60px",
      },
      {
        type: "section",
        label: "Completeness Validation",
        content: "Physician and nursing documentation, diagnoses, consent",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Order Reconciliation",
        columns: ["Order", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Disposition Confirmation",
        content: "Discharged home with follow-up",
      },
      {
        type: "section",
        label: "Encounter Summary",
        content: "Consolidated presenting complaint through disposition",
      },
    ],
    primaryActions: ["Mark Clinically Complete"],
    secondaryActions: ["Resolve Outstanding Task"],
  },

  {
    screenId: "emergency-visit-closure",
    title: "Emergency Visit Closure",
    description: "Enterprise validation, record lock, and formal closure",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Emergency Visit Closure",
        height: "60px",
      },
      {
        type: "section",
        label: "Closure Readiness",
        content: "Clinical completion, documentation, authentication status",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Enterprise Validation",
        columns: ["Requirement", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Lifecycle Status",
        content: "Pending Administrative Closure",
      },
      {
        type: "section",
        label: "Archive Record",
        content: "Closure timestamp, retention schedule, archive location",
      },
    ],
    primaryActions: ["Close Visit"],
    secondaryActions: ["Request Reopening"],
  },

  // Inpatient Care & Ward Management — Admission & Reception
  {
    screenId: "ward-reception",
    title: "Ward Reception",
    description: "Verify identity, validate admission, and accept clinical handoff",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Ward Reception",
        height: "60px",
      },
      {
        type: "form",
        label: "Identity Verification",
        items: ["Patient Name", "UHID/MRN", "Date of Birth", "Wristband Check"],
      },
      {
        type: "section",
        label: "Admission Validation",
        content: "Approved admission, specialty, ward, bed, isolation, level of care",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Bed Readiness",
        content: "Availability, cleanliness, equipment, isolation setup",
      },
      {
        type: "summary",
        label: "Clinical Handoff",
        content: "SBAR/I-PASS handoff from referring team",
      },
      {
        type: "list",
        label: "Acceptance Checklist",
        items: ["Orders", "Medications", "Alerts", "Allergies", "Infection Precautions"],
      },
    ],
    primaryActions: ["Accept Patient"],
    secondaryActions: ["Flag Discrepancy"],
  },

  {
    screenId: "ward-check-in",
    title: "Ward Check-in & Bed Occupancy",
    description: "Confirm bed placement and activate the inpatient location",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Ward Check-in & Bed Occupancy",
        height: "60px",
      },
      {
        type: "section",
        label: "Bed Verification",
        content: "Correct ward, room, bed number, type, isolation suitability",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Patient Positioning",
        items: ["Bed Rails", "Oxygen Supply", "Monitoring", "Call Bell", "Mobility Aids"],
      },
      {
        type: "section",
        label: "Occupancy Status",
        content: "Available / Reserved / Cleaning / Ready / Occupied",
      },
      {
        type: "summary",
        label: "Active Location Record",
        content: "Building, floor, ward, room, bed, effective timestamp",
      },
    ],
    primaryActions: ["Confirm Occupancy"],
    secondaryActions: ["Notify Dependent Services"],
  },

  {
    screenId: "admission-nursing-assessment",
    title: "Admission Nursing Assessment",
    description: "Comprehensive baseline nursing assessment and initial interventions",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Admission Nursing Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "Systems Assessment",
        items: ["Neurological", "Cardiovascular", "Respiratory", "GI/GU", "Skin"],
      },
      {
        type: "form",
        label: "Functional & Social Needs",
        items: ["Mobility", "ADLs", "Cognition", "Nutrition", "Caregiver Support"],
      },
      {
        type: "list",
        label: "Safety Risk Assessments",
        items: ["Fall Risk", "Pressure Injury", "Aspiration", "VTE", "Delirium"],
      },
      {
        type: "list",
        label: "Nursing Diagnoses & Priorities",
        items: ["Acute Pain", "Impaired Mobility", "Risk for Falls"],
      },
      {
        type: "list",
        label: "Initial Interventions",
        items: ["Pain Management", "Fall Precautions", "Positioning", "Orientation"],
      },
    ],
    primaryActions: ["Save Assessment"],
    secondaryActions: ["Notify Physician"],
  },

  {
    screenId: "admission-physician-assessment",
    title: "Admission Physician Assessment",
    description: "Comprehensive medical evaluation and initial management plan",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Admission Physician Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "History & Physical",
        items: ["HPI", "Past/Surgical/Family History", "Social History", "Review of Systems"],
      },
      {
        type: "form",
        label: "Diagnosis & Severity",
        items: ["Principal Diagnosis", "Differentials", "Comorbidities", "Severity"],
      },
      {
        type: "form",
        label: "Treatment Strategy",
        items: ["Medications", "Fluids", "Investigations", "Consultations"],
      },
      {
        type: "list",
        label: "Initial Orders",
        items: ["Laboratory", "Radiology", "Medication", "Diet", "Monitoring"],
      },
      {
        type: "summary",
        label: "Initial Medical Management Plan",
        content: "Objectives, escalation criteria, follow-up strategy",
      },
    ],
    primaryActions: ["Finalize Assessment", "Submit Orders"],
  },

  // Inpatient Care & Ward Management — Daily Care & Procedures
  {
    screenId: "ward-round",
    title: "Daily Ward Round",
    description: "Structured daily bedside review and plan updates",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Daily Ward Round",
        height: "60px",
      },
      {
        type: "summary",
        label: "Pre-round Summary",
        content: "Vitals, nursing notes, medications, labs, imaging since last round",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Bedside Review",
        items: ["Patient Interview", "Symptom Review", "Physical Examination"],
      },
      {
        type: "section",
        label: "Clinical Progress",
        content: "Improvement, complications, treatment response",
      },
      {
        type: "table",
        label: "Investigation Review",
        columns: ["Investigation", "Trend"],
        rows: 4,
      },
      {
        type: "form",
        label: "Plan Updates",
        items: ["Medication Changes", "New Orders", "Discharge Milestones"],
      },
    ],
    primaryActions: ["Update Care Plan", "Modify Orders"],
  },

  {
    screenId: "nursing-care-management",
    title: "Nursing Care Management",
    description: "Ongoing nursing interventions and shift handover",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Nursing Care Management",
        height: "60px",
      },
      {
        type: "list",
        label: "Assigned Patients",
        items: ["Bed 12 — High Acuity", "Bed 14 — Stable", "Bed 18 — Post-op"],
      },
      {
        type: "list",
        label: "Nursing Task List",
        items: ["Medication Round", "Wound Care", "Reassessment Due"],
      },
      {
        type: "form",
        label: "Intervention Delivery",
        items: ["Hygiene", "Wound Care", "Mobility Assistance", "Comfort Measures"],
      },
      {
        type: "section",
        label: "Patient Response",
        content: "Symptom improvement, adverse reactions, compliance",
      },
      {
        type: "summary",
        label: "Shift Handover",
        content: "SBAR/I-PASS handover to incoming team",
      },
    ],
    primaryActions: ["Document Intervention", "Complete Handover"],
  },

  {
    screenId: "inpatient-procedure",
    title: "Inpatient Procedure Management",
    description: "Request, prepare for, and document an inpatient procedure",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Inpatient Procedure Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Procedure Request",
        items: ["Procedure Type", "Indication", "Priority", "Sedation Requirement"],
      },
      {
        type: "section",
        label: "Scheduling & Resources",
        content: "Room/theatre booking, staff, equipment, transport",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Pre-procedure Checklist",
        items: ["Consent", "Fasting", "Labs", "Medication Adjustment", "Site Marking"],
      },
      {
        type: "section",
        label: "Execution Tracking",
        content: "Procedural milestones and technical documentation",
      },
      {
        type: "summary",
        label: "Recovery Monitoring",
        content: "Vital signs, pain, bleeding, complication monitoring",
      },
    ],
    primaryActions: ["Schedule Procedure", "Complete Procedure Note"],
  },

  // Inpatient Care & Ward Management — Allied Health & Nutrition
  {
    screenId: "allied-health-referral",
    title: "Allied Health Referral",
    description: "Refer to physiotherapy, occupational therapy, speech, or respiratory therapy",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Allied Health Referral",
        height: "60px",
      },
      {
        type: "form",
        label: "Referral Details",
        items: ["Discipline", "Reason for Referral", "Clinical Question", "Priority"],
      },
      {
        type: "section",
        label: "Discipline Assignment",
        content: "Assigned professional based on discipline, workload, competency",
      },
      {
        type: "section",
        label: "Assessment Status",
        content: "Pending / In Progress / Completed",
      },
    ],
    primaryActions: ["Create Referral"],
    secondaryActions: ["Assign Discipline"],
  },

  {
    screenId: "rehabilitation-plan",
    title: "Rehabilitation Plan & Progress",
    description: "Functional baseline, goals, and therapy progress tracking",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Rehabilitation Plan & Progress",
        height: "60px",
      },
      {
        type: "form",
        label: "Functional Baseline",
        items: ["Mobility", "ADLs", "Communication", "Swallowing", "Respiratory Status"],
      },
      {
        type: "list",
        label: "Rehabilitation Goals",
        items: ["Walk 20m with aid", "Transfer independently", "Tolerate oral intake"],
      },
      {
        type: "table",
        label: "Intervention Schedule",
        columns: ["Therapy", "Frequency", "Assigned"],
        rows: 4,
      },
      {
        type: "section",
        label: "Progress Tracking",
        content: "Baseline, interim, and current functional performance",
      },
      {
        type: "list",
        label: "Equipment & Education",
        items: ["Assistive Devices", "Home Modifications", "Caregiver Training"],
      },
    ],
    primaryActions: ["Update Plan", "Record Session"],
  },

  {
    screenId: "nutrition-assessment",
    title: "Nutrition Assessment",
    description: "Assess nutritional risk and establish a nutrition care plan",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Nutrition Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "Anthropometric Assessment",
        items: ["Weight", "Height", "BMI", "Weight Trend"],
      },
      {
        type: "form",
        label: "Dietary Assessment",
        items: ["Food Intake", "Appetite", "Meal Tolerance", "Preferences"],
      },
      {
        type: "section",
        label: "Nutrition Diagnosis",
        content: "Malnutrition risk, inadequate intake, disease-specific imbalance",
      },
      {
        type: "summary",
        label: "Nutrition Care Plan",
        content: "Calorie/protein/fluid targets, diet type, monitoring parameters",
      },
    ],
    primaryActions: ["Save Assessment"],
    secondaryActions: ["Refer for Diet Order"],
  },

  {
    screenId: "diet-order",
    title: "Therapeutic Diet Order",
    description: "Order a therapeutic diet coordinated with food service",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Therapeutic Diet Order",
        height: "60px",
      },
      {
        type: "form",
        label: "Diet Selection",
        items: ["Diet Category", "Texture", "Calorie Level", "Feeding Route"],
      },
      {
        type: "section",
        label: "Restrictions & Allergies",
        content: "Food allergies, intolerances, fluid restrictions",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Meal Delivery Status",
        content: "Preparation, delivery schedule, patient acceptance",
      },
    ],
    primaryActions: ["Submit Diet Order"],
    secondaryActions: ["Update Restrictions"],
  },

  // Inpatient Care & Ward Management — Safety & Escalation
  {
    screenId: "infection-isolation-management",
    title: "Infection Prevention & Isolation",
    description: "Assess infection risk and assign isolation precautions",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Infection Prevention & Isolation",
        height: "60px",
      },
      {
        type: "form",
        label: "Infection Risk Assessment",
        items: ["Infection Type", "Transmission Risk", "Exposure History"],
      },
      {
        type: "form",
        label: "Precaution Assignment",
        items: ["Contact", "Droplet", "Airborne", "Protective Isolation"],
      },
      {
        type: "list",
        label: "PPE Requirements",
        items: ["Gloves", "Gown", "Mask", "Eye Protection"],
      },
      {
        type: "table",
        label: "Surveillance Tracking",
        columns: ["Infection Type", "Status"],
        rows: 4,
      },
    ],
    primaryActions: ["Initiate Isolation"],
    secondaryActions: ["Discontinue Precautions"],
  },

  {
    screenId: "patient-safety-management",
    title: "Patient Safety & Fall Risk",
    description: "Screen for safety risks and manage safety events",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Patient Safety & Fall Risk",
        height: "60px",
      },
      {
        type: "form",
        label: "Risk Screening",
        items: ["Fall Risk", "Pressure Injury", "Delirium", "Aspiration"],
      },
      {
        type: "list",
        label: "Safety Plan",
        items: ["Assisted Mobility", "Bed Alarm", "Repositioning", "Medication Review"],
      },
      {
        type: "list",
        label: "Intervention Tracking",
        items: ["Assigned Team", "Completion Status", "Effectiveness"],
      },
      {
        type: "form",
        label: "Incident Report",
        items: ["Event Type", "Circumstances", "Outcome", "Immediate Actions"],
      },
    ],
    primaryActions: ["Create Safety Plan"],
    secondaryActions: ["Report Incident"],
  },

  {
    screenId: "rapid-response-activation",
    title: "Rapid Response Activation",
    description: "Activate the rapid response team for a deteriorating patient",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Rapid Response Activation",
        height: "60px",
      },
      {
        type: "section",
        label: "Trigger Details",
        content: "Early Warning Score, physiological trigger, or clinical concern",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Team Mobilization",
        items: ["Rapid Response Team", "Attending Physician", "ICU Team"],
      },
      {
        type: "form",
        label: "Rapid Assessment",
        items: ["Airway", "Breathing", "Circulation", "Disability", "Exposure"],
      },
      {
        type: "list",
        label: "Immediate Intervention",
        items: ["Oxygen", "Fluids", "Vasopressors", "Emergency Medications"],
      },
      {
        type: "summary",
        label: "Disposition Decision",
        content: "Continue ward care, higher monitoring, or ICU transfer",
      },
    ],
    primaryActions: ["Activate Rapid Response"],
    secondaryActions: ["Document Outcome"],
  },

  {
    screenId: "icu-transfer-decision",
    title: "ICU Transfer Decision",
    description: "Assess critical care needs and decide on ICU acceptance",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Transfer Decision",
        height: "60px",
      },
      {
        type: "form",
        label: "Clinical Assessment",
        items: ["Airway", "Breathing", "Circulation", "Neurological", "Organ Support"],
      },
      {
        type: "section",
        label: "ICU Suitability Review",
        content: "Expected benefit, treatment goals, prognosis",
      },
      {
        type: "summary",
        label: "Acceptance Decision",
        content: "ICU accepted / Step-down accepted / Continue current care",
      },
      {
        type: "section",
        label: "Resource Prioritization",
        content: "Clinical urgency versus current ICU occupancy and staffing",
      },
    ],
    primaryActions: ["Accept Transfer"],
    secondaryActions: ["Decline with Rationale"],
  },

  // Inpatient Care & Ward Management — Transfer & Discharge
  {
    screenId: "internal-ward-transfer",
    title: "Internal Ward Transfer",
    description: "Request and coordinate movement between hospital units",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Internal Ward Transfer",
        height: "60px",
      },
      {
        type: "form",
        label: "Transfer Request",
        items: ["Reason", "Priority", "Required Monitoring Level"],
      },
      {
        type: "section",
        label: "Destination Bed Assessment",
        content: "Ward type, isolation fit, staffing, equipment",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Receiving Acceptance",
        content: "Receiving unit and clinician acceptance confirmation",
      },
      {
        type: "list",
        label: "Transfer Checklist",
        items: ["Clinical Preparation", "Nursing Preparation", "Safety Preparation"],
      },
    ],
    primaryActions: ["Request Transfer"],
    secondaryActions: ["Confirm Acceptance"],
  },

  {
    screenId: "temporary-leave-pass",
    title: "Temporary Leave / Pass",
    description: "Evaluate, approve, and track a patient's temporary leave",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Temporary Leave / Pass",
        height: "60px",
      },
      {
        type: "form",
        label: "Leave Request",
        items: ["Reason", "Destination", "Departure Time", "Expected Return"],
      },
      {
        type: "section",
        label: "Clinical Suitability",
        content: "Medical stability, functional ability, treatment continuity",
      },
      {
        type: "section",
        label: "Risk Assessment",
        content: "Fall risk, deterioration risk, mental health considerations",
      },
      {
        type: "list",
        label: "Leave Conditions",
        items: ["Restrictions", "Accompaniment Required", "Safety Instructions"],
      },
      {
        type: "section",
        label: "Return Tracking",
        content: "Expected return, overdue alerts, return assessment",
      },
    ],
    primaryActions: ["Approve Leave"],
    secondaryActions: ["Record Return"],
  },

  {
    screenId: "discharge-planning",
    title: "Discharge Planning",
    description: "Identify discharge needs and resolve barriers before discharge",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Discharge Planning",
        height: "60px",
      },
      {
        type: "form",
        label: "Discharge Needs Assessment",
        items: ["Clinical Needs", "Functional Needs", "Social Needs", "Equipment Needs"],
      },
      {
        type: "section",
        label: "Discharge Barriers",
        content: "Clinical, functional, and operational barriers",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Multidisciplinary Coordination",
        items: ["Physician Clearance", "Pharmacy Reconciliation", "Rehabilitation Plan"],
      },
      {
        type: "list",
        label: "Follow-up Services",
        items: ["Home Care", "Rehabilitation", "Specialist Follow-up", "Equipment"],
      },
    ],
    primaryActions: ["Update Discharge Plan"],
    secondaryActions: ["Resolve Barrier"],
  },

  {
    screenId: "inpatient-encounter-completion",
    title: "Inpatient Encounter Completion",
    description: "Validate documentation completeness and coding/billing readiness",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Inpatient Encounter Completion",
        height: "60px",
      },
      {
        type: "table",
        label: "Completeness Review",
        columns: ["Documentation", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "list",
        label: "Outstanding Activities",
        items: ["Open Orders", "Pending Results", "Unresolved Tasks"],
      },
      {
        type: "section",
        label: "Coding & Billing Readiness",
        content: "Diagnosis completeness, authentication, required coding data",
      },
      {
        type: "summary",
        label: "Finalization Approval",
        content: "Confirmation that closure is permitted",
      },
    ],
    primaryActions: ["Mark Complete"],
    secondaryActions: ["Assign Pending Result Owner"],
  },

  {
    screenId: "inpatient-visit-closure",
    title: "Inpatient Visit Closure",
    description: "Final closure readiness checks and archival",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Inpatient Visit Closure",
        height: "60px",
      },
      {
        type: "section",
        label: "Closure Readiness",
        content: "Clinical completion, documentation, and operational status",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Documentation Validation",
        columns: ["Discipline", "Status"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "section",
        label: "System Synchronization",
        content: "EMR, billing, coding, and analytics platform updates",
      },
      {
        type: "summary",
        label: "Archive Record",
        content: "Closure timestamp, retention schedule, audit trail",
      },
    ],
    primaryActions: ["Close Visit"],
    secondaryActions: ["Request Reopening"],
  },

  // Surgical & Critical Care — Referral & Planning
  {
    screenId: "surgical-referral",
    title: "Surgical Referral & Evaluation",
    description: "Create a referral and document the surgical evaluation decision",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Surgical Referral & Evaluation",
        height: "60px",
      },
      {
        type: "form",
        label: "Referral Details",
        items: ["Clinical Summary", "Reason", "Surgical Specialty", "Priority"],
      },
      {
        type: "section",
        label: "Completeness Review",
        content: "Demographics, notes, investigations, and imaging availability",
      },
      {
        type: "form",
        label: "Surgical Evaluation",
        items: ["Clinical Findings", "Risk Factors", "Diagnostic Review"],
      },
      {
        type: "summary",
        label: "Surgical Suitability",
        content: "Suitable for surgery / Needs further evaluation / Not suitable",
      },
    ],
    primaryActions: ["Create Referral", "Record Surgical Decision"],
  },

  {
    screenId: "surgical-procedure-planning",
    title: "Surgical Decision & Procedure Planning",
    description: "Select procedure and approach, assess risk, and plan resources",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Surgical Decision & Procedure Planning",
        height: "60px",
      },
      {
        type: "form",
        label: "Procedure Selection",
        items: ["Procedure", "Technique", "Surgical Approach"],
      },
      {
        type: "form",
        label: "Patient-Specific Risk Assessment",
        items: ["Medical Risk", "Surgical Risk", "Anesthesia Risk", "Recovery Risk"],
      },
      {
        type: "list",
        label: "Resource Planning",
        items: ["OT Requirements", "Team", "Equipment", "Implants", "Blood Needs"],
      },
      {
        type: "section",
        label: "Patient Counseling & Decision",
        content: "Discussion outcome and patient agreement",
      },
    ],
    primaryActions: ["Create Surgical Plan"],
    secondaryActions: ["Request Additional Evaluation"],
  },

  {
    screenId: "ot-scheduling",
    title: "Surgical Scheduling & OT Booking",
    description: "Allocate theatre time, team, and resources for an approved surgical plan",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Surgical Scheduling & OT Booking",
        height: "60px",
      },
      {
        type: "form",
        label: "Booking Request",
        items: ["Patient", "Procedure", "Surgeon", "Priority", "Expected Duration"],
      },
      {
        type: "section",
        label: "Theatre Allocation",
        content: "Suitable OT, date, start time, and expected completion",
      },
      {
        type: "list",
        label: "Team & Resource Assignment",
        items: ["Surgical Team", "Anesthesia Team", "Nursing Team", "Equipment/Implants"],
      },
      {
        type: "summary",
        label: "Final Schedule",
        content: "Locked schedule confirmation",
      },
    ],
    primaryActions: ["Allocate OT Slot", "Confirm Schedule"],
  },

  // Surgical & Critical Care — Preoperative
  {
    screenId: "preoperative-assessment",
    title: "Preoperative Assessment",
    description: "Evaluate medical fitness and anesthesia risk before surgery",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Preoperative Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "Medical History Review",
        items: ["Comorbidities", "Previous Surgeries", "Medication Review"],
      },
      {
        type: "form",
        label: "Clinical & Anesthesia Assessment",
        items: ["Functional Status", "Airway Risk", "Anesthesia Plan"],
      },
      {
        type: "section",
        label: "Risk Classification",
        content: "ASA classification and expected complications",
      },
      {
        type: "summary",
        label: "Clearance Decision",
        content: "Cleared / Cleared with conditions / Deferred / Cancelled",
      },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Request Specialist Clearance"],
  },

  {
    screenId: "preoperative-preparation",
    title: "Preoperative Preparation & Optimization",
    description: "Complete final medical optimization and readiness checks",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Preoperative Preparation & Optimization",
        height: "60px",
      },
      {
        type: "form",
        label: "Medical Optimization",
        items: ["Cardiovascular", "Respiratory", "Metabolic", "Hematology"],
      },
      {
        type: "form",
        label: "Medication & Fasting Management",
        items: ["Continue/Stop Medications", "Fasting Confirmation"],
      },
      {
        type: "list",
        label: "Infection Prevention & Site Verification",
        items: ["Antibiotic Prophylaxis", "Skin Prep", "Site Marking"],
      },
      {
        type: "section",
        label: "Final Readiness Checklist",
        content: "Multidisciplinary confirmation that surgery can proceed",
        fullWidth: true,
      },
    ],
    primaryActions: ["Complete Readiness Checklist", "Release Patient to OT"],
  },

  {
    screenId: "surgical-consent",
    title: "Surgical Consent",
    description: "Capture informed consent for a planned procedure",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Surgical Consent",
        height: "60px",
      },
      {
        type: "section",
        label: "Capacity & Identity Verification",
        content: "Decision-making capacity and representative authorization",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Procedure & Risk Discussion",
        items: ["Procedure Details", "Risks", "Benefits", "Alternatives"],
      },
      {
        type: "summary",
        label: "Consent Decision",
        content: "Consent given / declined / deferred",
      },
      {
        type: "form",
        label: "Signature Capture",
        items: ["Patient", "Representative", "Surgeon", "Witness"],
      },
    ],
    primaryActions: ["Capture Consent"],
    secondaryActions: ["Record Declined Consent"],
  },

  // Surgical & Critical Care — Intraoperative
  {
    screenId: "ot-patient-transfer",
    title: "Patient Transfer to Operating Theatre",
    description: "Verify readiness and hand over into the operating theatre",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Patient Transfer to Operating Theatre",
        height: "60px",
      },
      {
        type: "section",
        label: "Readiness Verification",
        content: "Clinical stability, preparation status, and documentation",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Transfer Safety Checklist",
        items: ["Patient Identity", "Procedure", "Surgical Site", "Equipment"],
      },
      {
        type: "section",
        label: "Transport Tracking",
        content: "Departure, in-transit, and arrival status",
      },
      {
        type: "summary",
        label: "OT Reception & Handover",
        content: "Structured handover to the receiving OT team",
      },
    ],
    primaryActions: ["Initiate Transfer", "Confirm OT Acceptance"],
  },

  {
    screenId: "or-preparation",
    title: "Operating Room Preparation",
    description: "Prepare the theatre environment, equipment, and team briefing",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Operating Room Preparation",
        height: "60px",
      },
      {
        type: "section",
        label: "Environment & Sterility",
        content: "Room readiness and sterile instrument/supply verification",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Equipment & Implant Check",
        items: ["Surgical Devices", "Technology Systems", "Implant Availability"],
      },
      {
        type: "form",
        label: "Surgical Team Briefing",
        items: ["Patient", "Surgical Plan", "Safety Concerns"],
      },
      {
        type: "summary",
        label: "Preparation Status",
        content: "In Progress / Preparation Complete",
      },
    ],
    primaryActions: ["Confirm OR Readiness", "Release Theatre for Surgery"],
  },

  {
    screenId: "surgical-safety-checklist",
    title: "Surgical Safety Checklist",
    description: "Sign-In, Time-Out, and Sign-Out verification phases",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Surgical Safety Checklist",
        height: "60px",
      },
      {
        type: "form",
        label: "Sign-In",
        items: ["Identity", "Procedure", "Consent", "Site Marking", "Anesthesia Safety"],
      },
      {
        type: "form",
        label: "Time-Out",
        items: ["Team Introduction", "Critical Steps", "Antibiotic Confirmation"],
      },
      {
        type: "form",
        label: "Sign-Out",
        items: ["Counts", "Specimen Handling", "Postoperative Plan"],
      },
      {
        type: "section",
        label: "Checklist Status",
        content: "Phase completion and any documented exceptions",
        fullWidth: true,
      },
    ],
    primaryActions: ["Complete Phase"],
    secondaryActions: ["Flag Safety Concern"],
  },

  {
    screenId: "anesthesia-management",
    title: "Anesthesia Management",
    description: "Plan, administer, and monitor anesthesia through emergence",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Anesthesia Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Anesthesia Plan",
        items: ["Technique", "Airway Plan", "Monitoring Plan", "Pain Plan"],
      },
      {
        type: "form",
        label: "Induction & Maintenance",
        items: ["Medications", "Airway Management", "Depth Control"],
      },
      {
        type: "section",
        label: "Intraoperative Monitoring",
        content: "Vital signs, capnography, and hemodynamic trends",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Emergence & Handover",
        content: "Recovery readiness and post-anesthesia transfer summary",
      },
    ],
    primaryActions: ["Record Medication", "Complete Handover"],
  },

  {
    screenId: "intraoperative-management",
    title: "Intraoperative Surgical Management",
    description: "Track surgical execution, counts, and closure through procedure completion",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Intraoperative Surgical Management",
        height: "60px",
      },
      {
        type: "section",
        label: "Procedure Progress",
        content: "Surgical steps, findings, and intraoperative decisions",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Instrument & Material Counts",
        items: ["Instruments", "Needles", "Sponges"],
      },
      {
        type: "section",
        label: "Complication Management",
        content: "Bleeding, organ injury, or anesthesia events and response",
      },
      {
        type: "summary",
        label: "Closure & Outcome",
        content: "Closure technique, drains, findings, and recovery destination",
      },
    ],
    primaryActions: ["Document Operative Note", "Complete Sign-Out"],
  },

  // Surgical & Critical Care — Postoperative
  {
    screenId: "implant-device-management",
    title: "Surgical Implant & Device Management",
    description: "Select, verify, and record usage of implants and devices",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Surgical Implant & Device Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Device Selection",
        items: ["Category", "Manufacturer", "Model", "Size"],
      },
      {
        type: "section",
        label: "Availability & Reservation",
        content: "Stock availability, sterility, and expiry status",
      },
      {
        type: "list",
        label: "Pre-Use Verification",
        items: ["Patient Match", "Device Match", "Sterility Confirmed"],
      },
      {
        type: "summary",
        label: "Traceability Record",
        content: "Placement location, lot number, and implant history",
      },
    ],
    primaryActions: ["Reserve Implant", "Record Usage"],
  },

  {
    screenId: "specimen-management",
    title: "Specimen Management",
    description: "Collect, label, and track a specimen through pathology",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Specimen Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Specimen Collection",
        items: ["Specimen Type", "Anatomical Location", "Collection Time"],
      },
      {
        type: "section",
        label: "Labeling & Verification",
        content: "Patient and specimen identity confirmed before release",
      },
      {
        type: "form",
        label: "Pathology Request",
        items: ["Clinical Indication", "Requested Examination"],
      },
      {
        type: "section",
        label: "Tracking Status",
        content: "Collected / In Transit / Received / Processing / Reported",
      },
    ],
    primaryActions: ["Label Specimen", "Submit Pathology Request"],
  },

  {
    screenId: "pacu-management",
    title: "PACU Management",
    description: "Monitor post-anesthesia recovery and determine disposition",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "PACU Management",
        height: "60px",
      },
      {
        type: "summary",
        label: "PACU Admission & Handover",
        content: "Surgical, anesthesia, and clinical handover summary",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Recovery Monitoring",
        content: "Airway, breathing, circulation, and neurological status",
      },
      {
        type: "form",
        label: "Pain & Nausea Management",
        items: ["Pain Score", "Antiemetics", "Interventions"],
      },
      {
        type: "summary",
        label: "Disposition Decision",
        content: "Ward transfer / ICU transfer / Extended observation",
      },
    ],
    primaryActions: ["Calculate Recovery Score", "Confirm Disposition"],
  },

  // Surgical & Critical Care — ICU Admission
  {
    screenId: "icu-bed-allocation",
    title: "ICU Bed Allocation & Admission",
    description: "Assign an ICU bed and prepare the critical care environment",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Bed Allocation & Admission",
        height: "60px",
      },
      {
        type: "form",
        label: "Bed Requirement Assessment",
        items: ["Monitoring Needs", "Organ Support", "Isolation Needs"],
      },
      {
        type: "section",
        label: "ICU Capacity Check",
        content: "Available beds, resources, and staffing by ICU type",
      },
      {
        type: "summary",
        label: "Bed Assignment",
        content: "Allocated location, monitoring configuration, and care team",
      },
      {
        type: "list",
        label: "Environment Preparation",
        items: ["Equipment", "Medications", "Supplies"],
      },
    ],
    primaryActions: ["Allocate ICU Bed", "Assign Care Team"],
  },

  {
    screenId: "icu-reception-handover",
    title: "ICU Patient Reception & Handover",
    description: "Receive a critically ill patient and complete structured handover",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Patient Reception & Handover",
        height: "60px",
      },
      {
        type: "form",
        label: "Identity & Monitoring Connection",
        items: ["Identity Verification", "Monitoring Activation"],
      },
      {
        type: "summary",
        label: "Structured Handover",
        content: "Diagnosis, treatment summary, and current concerns",
        fullWidth: true,
      },
      {
        type: "list",
        label: "Device & Medication Verification",
        items: ["Lines", "Tubes", "Drains", "Infusion Reconciliation"],
      },
      {
        type: "form",
        label: "Initial ICU Assessment",
        items: ["Neurological", "Respiratory", "Cardiovascular", "Renal"],
      },
    ],
    primaryActions: ["Confirm Reception", "Activate ICU Care Plan"],
  },

  {
    screenId: "critical-care-assessment",
    title: "Critical Care Assessment",
    description: "ABCDE and organ-system assessment with severity scoring",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Critical Care Assessment",
        height: "60px",
      },
      {
        type: "form",
        label: "ABCDE Assessment",
        items: ["Airway", "Breathing", "Circulation", "Disability", "Exposure"],
      },
      {
        type: "form",
        label: "Organ System Review",
        items: ["Respiratory", "Cardiovascular", "Neurological", "Renal", "Infection"],
      },
      {
        type: "section",
        label: "Severity Scoring",
        content: "APACHE, SOFA, and organ-specific severity scores",
      },
      {
        type: "list",
        label: "Problem List & Care Plan",
        items: ["Prioritized Problems", "Individualized ICU Plan"],
      },
    ],
    primaryActions: ["Save Assessment", "Create ICU Care Plan"],
  },

  // Surgical & Critical Care — ICU Critical Care Management
  {
    screenId: "ventilator-management",
    title: "Mechanical Ventilation Management",
    description: "Initiate, configure, monitor, and wean mechanical ventilation",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Mechanical Ventilation Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Ventilation Strategy",
        items: ["Invasive / Non-Invasive", "Mode", "Oxygen Target"],
      },
      {
        type: "form",
        label: "Ventilator Settings",
        items: ["FiO2", "Tidal Volume", "PEEP", "Pressure Parameters"],
      },
      {
        type: "section",
        label: "Respiratory Monitoring",
        content: "Blood gases, waveforms, and lung mechanics trends",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Weaning & Extubation",
        content: "Spontaneous breathing trial and extubation readiness",
      },
    ],
    primaryActions: ["Adjust Settings", "Record Extubation"],
  },

  {
    screenId: "hemodynamic-support",
    title: "Hemodynamic Support Management",
    description: "Assess shock and titrate cardiovascular support therapy",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Hemodynamic Support Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Hemodynamic Assessment",
        items: ["Cause of Instability", "Perfusion Indicators"],
      },
      {
        type: "form",
        label: "Fluid & Vasopressor Therapy",
        items: ["Fluid Resuscitation", "Vasopressor Dose", "Inotrope Dose"],
      },
      {
        type: "section",
        label: "Perfusion Monitoring",
        content: "Lactate, urine output, and mental status trends",
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Weaning Support",
        content: "Criteria and progress toward reducing support",
      },
    ],
    primaryActions: ["Titrate Therapy", "Record Perfusion Response"],
  },

  {
    screenId: "icu-multidisciplinary-rounds",
    title: "ICU Multidisciplinary Rounds",
    description: "Structured system-based review and daily goal alignment",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Multidisciplinary Rounds",
        height: "60px",
      },
      {
        type: "summary",
        label: "Overnight Events",
        content: "Deterioration, procedures, and new concerns since last round",
        fullWidth: true,
      },
      {
        type: "form",
        label: "System-Based Review",
        items: ["Neurological", "Respiratory", "Cardiovascular", "Renal", "Infection"],
      },
      {
        type: "list",
        label: "Daily Care Goals",
        items: ["Clinical Goals", "Treatment Goals", "Safety Goals"],
      },
      {
        type: "list",
        label: "Task Assignment",
        items: ["Repeat Labs", "Adjust Medication", "Remove Catheter", "Consult"],
      },
    ],
    primaryActions: ["Update Care Plan", "Assign Tasks"],
  },

  {
    screenId: "icu-procedure",
    title: "ICU Procedure Management",
    description: "Plan, prepare for, perform, and monitor recovery from an ICU procedure",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Procedure Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Procedure Indication",
        items: ["Clinical Problem", "Procedure Type", "Expected Benefit"],
      },
      {
        type: "section",
        label: "Safety Verification",
        content: "Patient, procedure, and site confirmation before starting",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Execution Record",
        items: ["Technique", "Equipment Used", "Findings"],
      },
      {
        type: "summary",
        label: "Post-Procedure Monitoring",
        content: "Vital signs, site assessment, and complication monitoring",
      },
    ],
    primaryActions: ["Perform Safety Checklist", "Complete Procedure Note"],
  },

  // Surgical & Critical Care — ICU Support & Transition
  {
    screenId: "icu-nutrition-support",
    title: "ICU Nutrition Support",
    description: "Select feeding route and manage enteral or parenteral nutrition",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "ICU Nutrition Support",
        height: "60px",
      },
      {
        type: "form",
        label: "Nutrition Risk Assessment",
        items: ["Weight", "Disease Severity", "ICU Risk Factors"],
      },
      {
        type: "section",
        label: "Feeding Route Selection",
        content: "Oral, enteral, or parenteral nutrition decision",
      },
      {
        type: "section",
        label: "Feeding Tolerance Monitoring",
        content: "GI tolerance, delivery achievement, and complications",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Metabolic Monitoring",
        content: "Glucose, electrolytes, and refeeding risk parameters",
      },
    ],
    primaryActions: ["Create Nutrition Plan", "Adjust Feeding Therapy"],
  },

  {
    screenId: "goals-of-care",
    title: "Goals of Care & Family Communication",
    description: "Facilitate family meetings and document treatment goals",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Goals of Care & Family Communication",
        height: "60px",
      },
      {
        type: "section",
        label: "Capacity & Preference Review",
        content: "Decision-making capacity and advance directives",
      },
      {
        type: "form",
        label: "Family Meeting",
        items: ["Clinical Update", "Prognosis", "Treatment Options"],
      },
      {
        type: "summary",
        label: "Goals of Care Decision",
        content: "Full treatment / Time-limited trial / Comfort-focused care",
      },
      {
        type: "section",
        label: "Care Plan Update",
        content: "Resuscitation status and escalation limits communicated",
        fullWidth: true,
      },
    ],
    primaryActions: ["Document Goals of Care"],
    secondaryActions: ["Refer to Palliative Care"],
  },

  // Clinical Diagnostics & Therapeutics — Specialized Investigations
  {
    screenId: "pathology-investigation",
    title: "Pathology Investigation",
    description: "Examine a specimen and generate a definitive pathology diagnosis",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Pathology Investigation",
        height: "60px",
      },
      {
        type: "form",
        label: "Gross Examination",
        items: ["Specimen Size", "Appearance", "Sampling Plan"],
      },
      {
        type: "form",
        label: "Microscopic Examination",
        items: ["Cellular Features", "Tissue Architecture", "Disease Characteristics"],
      },
      {
        type: "list",
        label: "Additional Testing",
        items: ["Immunohistochemistry", "Molecular Testing", "Special Stains"],
      },
      {
        type: "summary",
        label: "Diagnosis & Report",
        content: "Final interpretation, severity, and recommendations",
      },
    ],
    primaryActions: ["Finalize Diagnosis"],
    secondaryActions: ["Request Additional Testing"],
  },

  {
    screenId: "microbiology-investigation",
    title: "Microbiology Investigation",
    description: "Identify infectious organisms and determine antimicrobial susceptibility",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Microbiology Investigation",
        height: "60px",
      },
      {
        type: "form",
        label: "Initial Examination",
        items: ["Gram Stain", "Microscopy", "Rapid Antigen Detection"],
      },
      {
        type: "section",
        label: "Culture & Organism Identification",
        content: "Culture growth, colony identification, and methods used",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Antimicrobial Susceptibility",
        columns: ["Antibiotic", "Result", "MIC"],
        rows: 4,
      },
      {
        type: "section",
        label: "Resistance Alerts",
        content: "Multi-drug resistant organisms and infection prevention notification",
      },
    ],
    primaryActions: ["Release Result"],
    secondaryActions: ["Notify Infection Prevention"],
  },

  {
    screenId: "molecular-diagnostics",
    title: "Molecular Diagnostics",
    description: "Analyze genetic/genomic data and interpret variants for clinical significance",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Molecular Diagnostics",
        height: "60px",
      },
      {
        type: "form",
        label: "Test Selection & Consent",
        items: ["Molecular Test Type", "Specimen Requirement", "Genetic Consent"],
      },
      {
        type: "section",
        label: "Molecular Data",
        content: "Sequence information, detected variants, and mutation profile",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Variant Classification",
        columns: ["Variant", "Classification"],
        rows: 4,
      },
      {
        type: "summary",
        label: "Clinical Significance",
        content: "Disease association, treatment relevance, prognostic impact",
      },
    ],
    primaryActions: ["Finalize Report"],
    secondaryActions: ["Recommend Genetic Counseling"],
  },

  // Clinical Diagnostics & Therapeutics — Result Management
  {
    screenId: "diagnostic-result-review",
    title: "Diagnostic Result Review",
    description: "Review, interpret, and acknowledge a diagnostic result",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Diagnostic Result Review",
        height: "60px",
      },
      {
        type: "section",
        label: "Result Priority",
        content: "Critical, urgent, or routine classification",
      },
      {
        type: "summary",
        label: "Clinical Context",
        content: "Symptoms, history, previous investigations, current treatment",
        fullWidth: true,
      },
      {
        type: "table",
        label: "Trend Comparison",
        columns: ["Date", "Value"],
        rows: 4,
      },
      {
        type: "form",
        label: "Acknowledgment & Action",
        items: ["Interpretation", "Care Plan Update", "Follow-up Action"],
      },
    ],
    primaryActions: ["Acknowledge Result"],
    secondaryActions: ["Create Follow-up Action"],
  },

  {
    screenId: "critical-result-management",
    title: "Critical Result Management",
    description: "Escalate a life-threatening diagnostic finding to clinical acknowledgment",
    presentation: "modal",
    layout: "single",
    elements: [
      {
        type: "header",
        label: "Critical Result Management",
        height: "60px",
      },
      {
        type: "section",
        label: "Criticality Classification",
        content: "Immediate emergency, urgent, or important",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Responsible Clinician",
        content: "Ordering physician, current care team, and unit location",
      },
      {
        type: "form",
        label: "Alert & Acknowledgment",
        items: ["Notification Method", "Receiver Identity", "Acknowledgment Time"],
      },
      {
        type: "section",
        label: "Escalation Status",
        content: "Escalation chain progress when acknowledgment is delayed",
      },
    ],
    primaryActions: ["Acknowledge Alert"],
    secondaryActions: ["Escalate Alert"],
  },

  // Clinical Diagnostics & Therapeutics — Medication & Infusion Therapy
  {
    screenId: "medication-verification",
    title: "Medication Verification & Safety Checking",
    description: "Pharmacist verification of a medication order before dispensing",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Medication Verification & Safety Checking",
        height: "60px",
      },
      {
        type: "section",
        label: "Automated Safety Screening",
        content: "Allergy, interaction, contraindication, and dose alerts",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Clinical Review",
        items: ["Indication", "Patient Condition", "Medication Appropriateness"],
      },
      {
        type: "section",
        label: "Clarification Process",
        content: "Communication with the prescriber to resolve concerns",
      },
      {
        type: "summary",
        label: "Override Record",
        content: "Reason, justification, and authorizing user",
      },
    ],
    primaryActions: ["Approve Order"],
    secondaryActions: ["Request Clarification"],
  },

  {
    screenId: "infusion-therapy",
    title: "Infusion Therapy",
    description: "Prepare, administer, and monitor an infusion-based therapy",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Infusion Therapy",
        height: "60px",
      },
      {
        type: "form",
        label: "Infusion Order",
        items: ["Medication", "Concentration", "Rate", "Duration"],
      },
      {
        type: "section",
        label: "Preparation & Verification",
        content: "Pharmacy compatibility, dilution, and pump programming",
      },
      {
        type: "section",
        label: "Real-Time Monitoring",
        content: "Vital signs, flow rate, and patient tolerance",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Reaction Management",
        content: "Infusion reaction detection and emergency response",
      },
    ],
    primaryActions: ["Start Infusion"],
    secondaryActions: ["Stop Infusion"],
  },

  {
    screenId: "chemotherapy-management",
    title: "Chemotherapy Management",
    description: "Select protocol, calculate dose, administer, and monitor toxicity",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Chemotherapy Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Protocol Selection",
        items: ["Cancer Type", "Stage", "Biomarkers", "Regimen"],
      },
      {
        type: "section",
        label: "Dose Calculation",
        content: "Body surface area, weight, and organ function-based dosing",
      },
      {
        type: "form",
        label: "Administration Record",
        items: ["Drug Verification", "Infusion Monitoring", "Completion"],
      },
      {
        type: "summary",
        label: "Toxicity & Response",
        content: "Toxicity grading and treatment response assessment",
      },
    ],
    primaryActions: ["Approve Cycle"],
    secondaryActions: ["Record Toxicity"],
  },

  // Clinical Diagnostics & Therapeutics — Procedures & Chronic Care
  {
    screenId: "therapeutic-procedure",
    title: "Procedure-Based Therapy",
    description: "Plan, execute, and follow up a non-surgical therapeutic procedure",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Procedure-Based Therapy",
        height: "60px",
      },
      {
        type: "form",
        label: "Procedure Planning",
        items: ["Approach", "Technique", "Required Equipment"],
      },
      {
        type: "list",
        label: "Consent & Preparation",
        items: ["Consent", "Fasting Status", "Medication Review"],
      },
      {
        type: "form",
        label: "Execution Record",
        items: ["Technique", "Findings", "Device/Specimen Handling"],
      },
      {
        type: "summary",
        label: "Outcome & Follow-up",
        content: "Clinical improvement and need for repeat intervention",
      },
    ],
    primaryActions: ["Complete Safety Verification", "Document Outcome"],
  },

  {
    screenId: "chronic-disease-management",
    title: "Chronic Disease Management",
    description: "Assess disease status and coordinate ongoing chronic disease care",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Chronic Disease Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Disease Status Assessment",
        items: ["Severity", "Stage", "Progression", "Complication Risk"],
      },
      {
        type: "list",
        label: "Treatment Goals",
        items: ["Clinical Targets", "Functional Goals", "Patient-Centered Goals"],
      },
      {
        type: "summary",
        label: "Chronic Care Plan",
        content: "Medication, lifestyle, and monitoring strategy",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Monitoring Schedule",
        content: "Laboratory testing, follow-up, and remote monitoring cadence",
      },
    ],
    primaryActions: ["Update Care Plan"],
    secondaryActions: ["Refer Specialist"],
  },

  {
    screenId: "personalized-treatment-plan",
    title: "Personalized Treatment Plan",
    description: "Build a patient-specific treatment strategy using precision data",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Personalized Treatment Plan",
        height: "60px",
      },
      {
        type: "form",
        label: "Patient Profile",
        items: ["Clinical Data", "Genetic Data", "Biomarkers", "Lifestyle"],
      },
      {
        type: "section",
        label: "Personalized Risk Assessment",
        content: "Disease risk, treatment risk, and outcome prediction",
      },
      {
        type: "summary",
        label: "Treatment Recommendation",
        content: "Therapy selection, dose optimization, and monitoring plan",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Shared Decision Record",
        content: "Patient discussion, preferences, and agreed plan",
      },
    ],
    primaryActions: ["Approve Plan"],
    secondaryActions: ["Request Multidisciplinary Review"],
  },

  // Clinical Diagnostics & Therapeutics — Monitoring & Outcomes
  {
    screenId: "treatment-response-monitoring",
    title: "Treatment Response Monitoring",
    description: "Track response to therapy and support adjustment decisions",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Treatment Response Monitoring",
        height: "60px",
      },
      {
        type: "section",
        label: "Response Criteria",
        content: "Clinical targets, measurement parameters, and timeline",
      },
      {
        type: "table",
        label: "Response Data",
        columns: ["Measure", "Baseline", "Current"],
        rows: 4,
      },
      {
        type: "summary",
        label: "Response Classification",
        content: "Positive / Partial / No Response / Treatment Failure",
      },
      {
        type: "form",
        label: "Adjustment Decision",
        items: ["Continue", "Modify", "Switch", "Stop"],
      },
    ],
    primaryActions: ["Record Assessment", "Adjust Treatment"],
  },

  {
    screenId: "adverse-event-management",
    title: "Adverse Event Management",
    description: "Detect, assess, manage, and report a treatment-related complication",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Adverse Event Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Event Classification",
        items: ["Severity", "Causality", "Clinical Relationship"],
      },
      {
        type: "list",
        label: "Immediate Intervention",
        items: ["Medication Changes", "Emergency Management", "Monitoring"],
      },
      {
        type: "section",
        label: "Reporting Status",
        content: "Internal, pharmacovigilance, and regulatory reporting",
      },
      {
        type: "summary",
        label: "Root Cause & Actions",
        content: "Contributing factors and corrective action plan",
      },
    ],
    primaryActions: ["Report Event"],
    secondaryActions: ["Close Event"],
  },

  {
    screenId: "therapeutic-drug-monitoring",
    title: "Therapeutic Drug Monitoring",
    description: "Measure and interpret medication concentrations to optimize dosing",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Therapeutic Drug Monitoring",
        height: "60px",
      },
      {
        type: "form",
        label: "Monitoring Order",
        items: ["Medication", "Current Dose", "Sampling Timing"],
      },
      {
        type: "section",
        label: "Drug Concentration Result",
        content: "Measured level against therapeutic reference range",
      },
      {
        type: "summary",
        label: "Pharmacokinetic Interpretation",
        content: "Patient factors and concentration trend analysis",
        fullWidth: true,
      },
      {
        type: "form",
        label: "Dose Recommendation",
        items: ["Continue", "Increase", "Reduce", "Change Therapy"],
      },
    ],
    primaryActions: ["Submit Recommendation"],
    secondaryActions: ["Schedule Repeat Level"],
  },

  {
    screenId: "disease-progress-monitoring",
    title: "Disease Progress Monitoring",
    description: "Track disease evolution against baseline over time",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Disease Progress Monitoring",
        height: "60px",
      },
      {
        type: "section",
        label: "Disease Baseline",
        content: "Initial symptoms, functional status, and treatment history",
      },
      {
        type: "form",
        label: "Monitoring Plan",
        items: ["Frequency", "Parameters", "Expected Targets"],
      },
      {
        type: "table",
        label: "Trend Analysis",
        columns: ["Date", "Indicator", "Value"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Status Classification",
        content: "Improving / Stable / Progressive / Recurrent",
      },
    ],
    primaryActions: ["Record Assessment"],
    secondaryActions: ["Adjust Treatment Strategy"],
  },

  {
    screenId: "outcome-measurement",
    title: "Outcome Measurement",
    description: "Collect and analyze outcomes to evaluate treatment effectiveness",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Outcome Measurement",
        height: "60px",
      },
      {
        type: "form",
        label: "Outcome Framework",
        items: ["Clinical Goals", "Measurement Indicators", "Evaluation Timeline"],
      },
      {
        type: "table",
        label: "Outcome Data Collection",
        columns: ["Indicator", "Baseline", "Result"],
        rows: 4,
        fullWidth: true,
      },
      {
        type: "summary",
        label: "Outcome Analysis",
        content: "Improvement scores, success rate, and benchmark comparison",
      },
      {
        type: "list",
        label: "Improvement Actions",
        items: ["Protocol Changes", "Pathway Updates", "Training Needs"],
      },
    ],
    primaryActions: ["Generate Outcome Report"],
    secondaryActions: ["Flag Poor Outcome"],
  },

  {
    screenId: "follow-up-care-management",
    title: "Follow-up Care Management",
    description: "Coordinate a structured follow-up plan after treatment",
    layout: "two-column",
    elements: [
      {
        type: "header",
        label: "Follow-up Care Management",
        height: "60px",
      },
      {
        type: "form",
        label: "Follow-up Plan",
        items: ["Objectives", "Schedule", "Responsible Team"],
      },
      {
        type: "list",
        label: "Patient Engagement",
        items: ["Reminders", "Preparation Instructions", "Channel Preferences"],
      },
      {
        type: "summary",
        label: "Follow-up Assessment",
        content: "Treatment outcome, recovery status, and disease status",
        fullWidth: true,
      },
      {
        type: "section",
        label: "Care Gap Tracking",
        content: "Missed appointments and escalation for high-risk patients",
      },
    ],
    primaryActions: ["Schedule Follow-up"],
    secondaryActions: ["Close Care Gap"],
  },

  {
    screenId: "prescription-intake",
    title: "Prescription Intake & Processing",
    description: "Capture, validate, and prioritize incoming prescriptions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Prescription Intake & Processing", height: "60px" },
      { type: "section", label: "Intake Source", content: "Electronic, paper, discharge, refill, or transfer" },
      { type: "form", label: "Prescription Data Capture", items: ["Medication", "Dose", "Route", "Frequency", "Duration", "Quantity"] },
      { type: "section", label: "Completeness Validation", content: "Missing fields, invalid dosing, duplicate detection" },
      { type: "summary", label: "Priority Classification", content: "Emergency, urgent, routine, or scheduled", fullWidth: true },
    ],
    primaryActions: ["Route for Review"],
    secondaryActions: ["Request Clarification"],
  },

  {
    screenId: "clinical-pharmacy-review",
    title: "Clinical Pharmacy Review",
    description: "Pharmacist-led evaluation of a patient's complete medication therapy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Clinical Pharmacy Review", height: "60px" },
      { type: "table", label: "Medication History Review", content: "Current, previous, OTC, and supplement use" },
      { type: "form", label: "Therapy Appropriateness", items: ["Indication", "Effectiveness", "Dose Optimization"] },
      { type: "list", label: "Medication-Related Problems", items: ["Unnecessary Medication", "Missing Medication", "Dose Problem", "Adverse Reaction"] },
      { type: "summary", label: "Pharmacist Recommendation", content: "Start, stop, change, or monitor with evidence", fullWidth: true },
    ],
    primaryActions: ["Send Recommendation"],
    secondaryActions: ["Document Intervention"],
  },

  {
    screenId: "inpatient-pharmacy-management",
    title: "Inpatient Pharmacy Management",
    description: "Ward-level medication supply from clinical review through delivery",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inpatient Pharmacy Management", height: "60px" },
      { type: "list", label: "Priority Queue", items: ["STAT Requests", "Urgent Requests", "Routine Requests"] },
      { type: "form", label: "Preparation & Packaging", items: ["Unit-Dose Selection", "Counting", "Labeling"] },
      { type: "table", label: "Ward Delivery Tracking", content: "Delivery method, receiving nurse, confirmation" },
      { type: "section", label: "Medication Monitoring", content: "Effectiveness, toxicity, and change alerts" },
    ],
    primaryActions: ["Dispatch to Ward"],
    secondaryActions: ["Flag Shortage"],
  },

  {
    screenId: "emergency-pharmacy-management",
    title: "Emergency Pharmacy Management",
    description: "Rapid, safety-checked access to critical medications",
    layout: "two-column",
    elements: [
      { type: "header", label: "Emergency Pharmacy Management", height: "60px" },
      { type: "list", label: "Emergency Request Queue", items: ["Immediate", "Urgent", "Stock Replacement"] },
      { type: "section", label: "Rapid Safety Check", content: "Allergy, dose, and major interaction screening" },
      { type: "table", label: "Emergency Stock Status", content: "Code cart, ADC, and emergency pharmacy availability" },
      { type: "summary", label: "Restocking", content: "Post-use replenishment and expiry verification", fullWidth: true },
    ],
    primaryActions: ["Dispense Immediately"],
    secondaryActions: ["Document Override"],
  },

  {
    screenId: "specialty-pharmacy-management",
    title: "Specialty Pharmacy Management",
    description: "Eligibility, authorization, procurement, education, and monitoring for specialty therapies",
    layout: "two-column",
    elements: [
      { type: "header", label: "Specialty Pharmacy Management", height: "60px" },
      { type: "form", label: "Eligibility & Authorization", items: ["Clinical Criteria", "Insurance", "Prior Authorization"] },
      { type: "section", label: "Procurement & Storage", content: "Cold-chain, supplier coordination, secure storage" },
      { type: "list", label: "Patient Education", items: ["Administration Training", "Storage Guidance", "Side-Effect Management"] },
      { type: "summary", label: "Therapy Monitoring", content: "Clinical response, safety, and adherence tracking", fullWidth: true },
    ],
    primaryActions: ["Approve Dispensing"],
    secondaryActions: ["Escalate Adverse Reaction"],
  },

  {
    screenId: "medication-compounding",
    title: "Medication Compounding Management",
    description: "Prepare customized medication formulations with full traceability",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Compounding Management", height: "60px" },
      { type: "form", label: "Compounding Request", items: ["Formulation Type", "Indication", "Required Preparation"] },
      { type: "table", label: "Formula & Ingredient Verification", content: "Formula selection, ingredient identity, batch, expiry" },
      { type: "section", label: "Preparation Quality Checks", content: "Appearance, weight, volume, and sterility checks" },
      { type: "summary", label: "Batch Release", content: "Final pharmacist verification and beyond-use dating", fullWidth: true },
    ],
    primaryActions: ["Release Batch"],
    secondaryActions: ["Reject Preparation"],
  },

  {
    screenId: "controlled-substance-management",
    title: "Controlled Substance Management",
    description: "Track regulated medications with complete chain-of-custody",
    layout: "two-column",
    elements: [
      { type: "header", label: "Controlled Substance Management", height: "60px" },
      { type: "table", label: "Secure Inventory", content: "Restricted-access stock by location and quantity" },
      { type: "form", label: "Authorization Verification", items: ["Prescriber", "Dispenser", "Approval"] },
      { type: "section", label: "Chain of Custody", content: "Handling, transfer, and waste witnessing timeline" },
      { type: "section", label: "Reconciliation & Discrepancy", content: "Expected versus actual stock and investigation status" },
    ],
    primaryActions: ["Record Waste"],
    secondaryActions: ["Flag Discrepancy"],
  },

  {
    screenId: "medication-inventory-management",
    title: "Medication Inventory Management",
    description: "Maintain accurate, optimized medication stock across pharmacy locations",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Inventory Management", height: "60px" },
      { type: "table", label: "Stock Overview", content: "Current, reserved, and available quantity by location" },
      { type: "section", label: "Batch & Expiry Tracking", content: "Short-dated stock and FEFO prioritization" },
      { type: "summary", label: "Replenishment Forecast", content: "Consumption trend and predicted reorder timing" },
      { type: "form", label: "Inventory Reconciliation", items: ["System Stock", "Physical Stock", "Variance"] },
    ],
    primaryActions: ["Generate Reorder"],
    secondaryActions: ["Quarantine Stock"],
  },

  {
    screenId: "medication-procurement-management",
    title: "Medication Procurement Management",
    description: "Manage the medication purchasing lifecycle",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Procurement Management", height: "60px" },
      { type: "form", label: "Procurement Request", items: ["Medication", "Quantity", "Justification", "Priority"] },
      { type: "table", label: "Supplier Selection", content: "Availability, cost, quality certification, lead time" },
      { type: "section", label: "Purchase Order", content: "Order details, delivery requirements, confirmation status" },
      { type: "summary", label: "Receiving & Quality Check", content: "Identity, batch, expiry, packaging integrity", fullWidth: true },
    ],
    primaryActions: ["Approve Purchase Order"],
    secondaryActions: ["Reject Shipment"],
  },

  {
    screenId: "medication-barcode-verification",
    title: "Medication Barcode Verification",
    description: "Validate medication identity via barcode scan",
    presentation: "modal",
    layout: "single",
    elements: [
      { type: "header", label: "Medication Barcode Verification", height: "50px" },
      { type: "form", label: "Scan Capture", items: ["Barcode Identifier", "Product Data", "Timestamp"] },
      { type: "section", label: "Medication Match Result", content: "Verified, warning, or rejected outcome" },
      { type: "list", label: "Five Rights Check", items: ["Right Patient", "Right Medication", "Right Dose", "Right Route", "Right Time"] },
      { type: "summary", label: "Exception Handling", content: "Override reason and pharmacist review requirement" },
    ],
    primaryActions: ["Confirm Verified"],
    secondaryActions: ["Block Transaction"],
  },

  {
    screenId: "medication-labeling-packaging",
    title: "Medication Labeling & Packaging",
    description: "Generate accurate labels and select appropriate packaging",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Labeling & Packaging", height: "60px" },
      { type: "form", label: "Label Generation", items: ["Patient", "Medication", "Instructions", "Warnings"] },
      { type: "section", label: "Packaging Selection", content: "Bottle, blister, sachet, syringe, or infusion bag" },
      { type: "section", label: "Label Content Validation", content: "Medication match, dose instructions, expiry" },
      { type: "summary", label: "Final Verification", content: "Pharmacist check of label, packaging, and medication", fullWidth: true },
    ],
    primaryActions: ["Approve Release"],
    secondaryActions: ["Regenerate Label"],
  },

  {
    screenId: "medication-counseling",
    title: "Medication Counseling Management",
    description: "Structured patient education on medication therapy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Counseling Management", height: "60px" },
      { type: "form", label: "Patient Needs Assessment", items: ["Health Literacy", "Language", "Communication Needs"] },
      { type: "list", label: "Medication Education", items: ["Purpose", "Administration", "Side Effects", "Interactions"] },
      { type: "section", label: "Understanding Verification", content: "Teach-back and demonstration results" },
      { type: "summary", label: "Follow-up Plan", content: "Adherence support and next counseling checkpoint", fullWidth: true },
    ],
    primaryActions: ["Document Session"],
    secondaryActions: ["Schedule Follow-up"],
  },

  {
    screenId: "medication-refill-management",
    title: "Medication Refill Management",
    description: "Process recurring medication renewal requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Refill Management", height: "60px" },
      { type: "form", label: "Refill Eligibility", items: ["Prescription Validity", "Remaining Refills", "Timing"] },
      { type: "section", label: "Clinical Refill Review", content: "Interactions, duplicate therapy, status changes" },
      { type: "table", label: "Refill History", content: "Previous dispensing pattern and adherence signal" },
      { type: "summary", label: "Adherence Monitoring", content: "Refill consistency and missed-refill tracking", fullWidth: true },
    ],
    primaryActions: ["Approve Refill"],
    secondaryActions: ["Escalate to Prescriber"],
  },

  {
    screenId: "medication-return-disposal",
    title: "Medication Return & Disposal",
    description: "Evaluate, quarantine, and destroy unusable or returned medications",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Return & Disposal", height: "60px" },
      { type: "form", label: "Return Intake", items: ["Source", "Reason", "Quantity"] },
      { type: "section", label: "Condition Assessment", content: "Packaging, storage, and expiry status" },
      { type: "summary", label: "Disposition Decision", content: "Return to stock, quarantine, or dispose" },
      { type: "list", label: "Disposal Documentation", items: ["Method", "Witness", "Destruction Record"] },
    ],
    primaryActions: ["Approve Disposal"],
    secondaryActions: ["Return to Stock"],
  },

  {
    screenId: "medication-recall-management",
    title: "Medication Recall Management",
    description: "Identify, quarantine, and remove recalled medication",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medication Recall Management", height: "60px" },
      { type: "section", label: "Recall Notification", content: "Medication, manufacturer, batch, and recall reason" },
      { type: "table", label: "Affected Inventory Search", content: "Stock and distribution locations matching the recall" },
      { type: "section", label: "Patient Exposure Assessment", content: "Dispensed and administered doses requiring review" },
      { type: "summary", label: "Closure & Reporting", content: "Actions completed and regulatory submission status", fullWidth: true },
    ],
    primaryActions: ["Quarantine Stock"],
    secondaryActions: ["Notify Affected Patients"],
  },

  {
    screenId: "pharmacy-billing-insurance",
    title: "Pharmacy Billing & Insurance Management",
    description: "Verify coverage, process claims, and manage patient financial responsibility",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pharmacy Billing & Insurance Management", height: "60px" },
      { type: "form", label: "Eligibility Verification", items: ["Coverage Status", "Benefits", "Formulary Tier"] },
      { type: "section", label: "Claim Submission", content: "Patient, medication, and billing code details" },
      { type: "summary", label: "Adjudication Result", content: "Approved, rejected, or pending payer decision" },
      { type: "list", label: "Payment Collection", items: ["Copayment", "Deductible", "Patient Balance"] },
    ],
    primaryActions: ["Submit Claim"],
    secondaryActions: ["Resolve Denial"],
  },

  {
    screenId: "pharmacy-quality-management",
    title: "Pharmacy Quality Management",
    description: "Monitor, investigate, and improve medication safety and performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pharmacy Quality Management", height: "60px" },
      { type: "table", label: "Quality Metrics", content: "Error rates, turnaround time, and audit compliance" },
      { type: "section", label: "Safety Event Review", content: "Errors, near misses, and safety interventions" },
      { type: "section", label: "Root Cause Analysis", content: "Workflow, human factor, and system contributors" },
      { type: "summary", label: "Improvement Tracking", content: "Corrective action owner, timeline, and status", fullWidth: true },
    ],
    primaryActions: ["Open Investigation"],
    secondaryActions: ["Close Corrective Action"],
  },

  {
    screenId: "pharmacy-analytics-reporting",
    title: "Pharmacy Analytics & Reporting",
    description: "Operational, clinical, financial, and safety dashboards",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pharmacy Analytics & Reporting", height: "60px" },
      { type: "table", label: "Operations Dashboard", content: "Volume, turnaround time, and workload" },
      { type: "summary", label: "Safety Analytics", content: "Error trends, risk patterns, and intervention impact" },
      { type: "table", label: "Financial Analytics", content: "Revenue, claim acceptance, and cost trends" },
      { type: "list", label: "Predictive Insights", items: ["Demand Forecasts", "Emerging Risk Signals"] },
    ],
    primaryActions: ["Generate Report"],
    secondaryActions: ["Export Dashboard"],
  },

  {
    screenId: "home-medication-management",
    title: "Home Medication Management",
    description: "Support patients organizing, administering, and adhering to medications at home",
    layout: "two-column",
    elements: [
      { type: "header", label: "Home Medication Management", height: "60px" },
      { type: "form", label: "Home Medication Plan", items: ["Schedule", "Administration Instructions", "Monitoring Needs"] },
      { type: "table", label: "Adherence Monitoring", content: "Refill history, patient reports, and device data" },
      { type: "section", label: "Remote Alerts", content: "Missed doses, side effects, and storage problems" },
      { type: "summary", label: "Intervention Tracking", content: "Counseling, medication adjustment, and outcomes", fullWidth: true },
    ],
    primaryActions: ["Update Care Plan"],
    secondaryActions: ["Initiate Intervention"],
  },

  {
    screenId: "automated-dispensing-system-management",
    title: "Automated Dispensing System Management",
    description: "Configure, stock, and govern automated dispensing cabinets and robotics",
    layout: "two-column",
    elements: [
      { type: "header", label: "Automated Dispensing System Management", height: "60px" },
      { type: "table", label: "Device Inventory Status", content: "Cabinet and robot stock levels by location" },
      { type: "form", label: "Replenishment & Loading", items: ["Medication Scanning", "Quantity Entry", "Storage Assignment"] },
      { type: "section", label: "Access & Security Log", content: "User authentication and unauthorized access attempts" },
      { type: "summary", label: "Reconciliation & Performance", content: "Stock accuracy, device uptime, and transaction success", fullWidth: true },
    ],
    primaryActions: ["Authorize Replenishment"],
    secondaryActions: ["Lock Device"],
  },

  {
    screenId: "patient-financial-registration",
    title: "Patient Financial Registration Management",
    description: "Establish a complete financial identity for each patient",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patient Financial Registration Management", height: "60px" },
      { type: "form", label: "Demographic Capture", items: ["Name", "Contact Details", "Communication Preferences"] },
      { type: "form", label: "Insurance & Guarantor Capture", items: ["Primary Insurance", "Secondary Insurance", "Responsible Party"] },
      { type: "summary", label: "Financial Responsibility Assignment", content: "Patient, guarantor, and insurance responsibility split" },
      { type: "section", label: "Registration Validation", content: "Completeness, duplicate, and accuracy checks" },
    ],
    primaryActions: ["Activate Financial Profile"],
    secondaryActions: ["Request Missing Information"],
  },

  {
    screenId: "patient-financial-counseling",
    title: "Patient Financial Counseling",
    description: "Help patients understand costs, coverage, and payment options",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patient Financial Counseling", height: "60px" },
      { type: "summary", label: "Financial Summary", content: "Expected charges, insurance contribution, and patient responsibility" },
      { type: "section", label: "Insurance Benefit Review", content: "Deductible, copayment, coinsurance, and limitations" },
      { type: "form", label: "Assistance Eligibility", items: ["Income Criteria", "Charity Care", "Discount Program"] },
      { type: "list", label: "Payment Options", items: ["Upfront Payment", "Payment Plan", "Financing Program"] },
    ],
    primaryActions: ["Capture Financial Agreement"],
    secondaryActions: ["Submit Assistance Application"],
  },

  {
    screenId: "healthcare-price-estimation",
    title: "Healthcare Price Estimation",
    description: "Generate accurate, patient-specific cost estimates before care",
    layout: "two-column",
    elements: [
      { type: "header", label: "Healthcare Price Estimation", height: "60px" },
      { type: "form", label: "Service Selection", items: ["Planned Procedure", "Diagnosis", "Provider"] },
      { type: "section", label: "Pricing & Insurance Analysis", content: "Charge master rates, contracted rates, and benefits" },
      { type: "summary", label: "Patient Responsibility Estimate", content: "Estimated out-of-pocket cost and remaining deductible" },
      { type: "section", label: "Estimate Acknowledgment", content: "Patient review and financial decision" },
    ],
    primaryActions: ["Generate Estimate"],
    secondaryActions: ["Send Estimate to Patient"],
  },

  {
    screenId: "prior-authorization-management",
    title: "Prior Authorization Management",
    description: "Obtain payer approval before delivering a service",
    layout: "two-column",
    elements: [
      { type: "header", label: "Prior Authorization Management", height: "60px" },
      { type: "form", label: "Authorization Request", items: ["Patient", "Payer", "Service", "Clinical Justification"] },
      { type: "list", label: "Clinical Documentation Package", items: ["Diagnosis", "Treatment History", "Supporting Evidence"] },
      { type: "table", label: "Payer Submission Tracking", content: "Submitted, under review, pending, and decision status" },
      { type: "summary", label: "Decision Record", content: "Approved, partially approved, or denied outcome", fullWidth: true },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Respond to Payer Request"],
  },

  {
    screenId: "referral-authorization-management",
    title: "Referral Authorization Management",
    description: "Obtain and track payer-approved referrals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Referral Authorization Management", height: "60px" },
      { type: "form", label: "Referral Request", items: ["Specialty Requested", "Priority", "Clinical Reason"] },
      { type: "section", label: "Network & Payer Validation", content: "In-network status and referral necessity rules" },
      { type: "table", label: "Authorization Tracking", content: "Draft, submitted, pending, approved, denied, or expired" },
      { type: "summary", label: "Specialist Coordination", content: "Provider matching and appointment scheduling", fullWidth: true },
    ],
    primaryActions: ["Submit Referral Authorization"],
    secondaryActions: ["Schedule Referral Appointment"],
  },

  {
    screenId: "medical-necessity-review",
    title: "Medical Necessity Review",
    description: "Evaluate whether a proposed service meets payer coverage criteria",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medical Necessity Review", height: "60px" },
      { type: "table", label: "Clinical Documentation Review", content: "Diagnosis, symptoms, and treatment history" },
      { type: "section", label: "Guideline & Criteria Evaluation", content: "Payer policy and evidence-based guideline comparison" },
      { type: "summary", label: "Necessity Decision", content: "Approved, approved with conditions, pending, or not necessary" },
      { type: "list", label: "Appeal Support", items: ["Peer-to-Peer Review", "Reconsideration"] },
    ],
    primaryActions: ["Record Decision"],
    secondaryActions: ["Request Peer-to-Peer Review"],
  },

  {
    screenId: "charge-capture-management",
    title: "Charge Capture Management",
    description: "Identify, validate, and record every billable service",
    layout: "two-column",
    elements: [
      { type: "header", label: "Charge Capture Management", height: "60px" },
      { type: "table", label: "Billable Service Identification", content: "Procedures, diagnostics, medications, and supplies" },
      { type: "section", label: "Documentation Validation", content: "Confirmation that services are supported by clinical records" },
      { type: "form", label: "Charge & Coding Mapping", items: ["CPT Code", "HCPCS Code", "Revenue Code"] },
      { type: "summary", label: "Charge Reconciliation", content: "Clinical activity versus captured charges comparison", fullWidth: true },
    ],
    primaryActions: ["Submit Charges to Billing"],
    secondaryActions: ["Resolve Missing Charge"],
  },

  {
    screenId: "clinical-documentation-improvement",
    title: "Clinical Documentation Improvement",
    description: "Close documentation gaps to reflect severity and complexity",
    layout: "two-column",
    elements: [
      { type: "header", label: "Clinical Documentation Improvement", height: "60px" },
      { type: "table", label: "Documentation Completeness Review", content: "Diagnosis specificity and severity capture" },
      { type: "section", label: "Gap Identification", content: "Missing diagnosis, unclear condition, or missing severity" },
      { type: "form", label: "Physician Query", items: ["Clinical Indicators", "Documentation Issue", "Clarification Options"] },
      { type: "summary", label: "Documentation Outcome", content: "Updated documentation and coding impact", fullWidth: true },
    ],
    primaryActions: ["Send Physician Query"],
    secondaryActions: ["Validate Update"],
  },

  {
    screenId: "medical-coding-management",
    title: "Medical Coding Management",
    description: "Translate clinical documentation into billing codes",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medical Coding Management", height: "60px" },
      { type: "table", label: "Documentation Review", content: "Provider notes, procedures, and clinical indicators" },
      { type: "form", label: "Code Assignment", items: ["ICD Code", "CPT Code", "HCPCS Code", "Revenue Code"] },
      { type: "section", label: "Coding Validation", content: "Documentation support and guideline compliance checks" },
      { type: "summary", label: "Claim-Ready Dataset", content: "Approved coding set transferred to billing", fullWidth: true },
    ],
    primaryActions: ["Finalize Coding Record"],
    secondaryActions: ["Send CDI Query"],
  },

  {
    screenId: "coding-audit-management",
    title: "Coding Audit Management",
    description: "Evaluate coded encounters for accuracy and compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Coding Audit Management", height: "60px" },
      { type: "list", label: "Encounter Selection", items: ["Random Sample", "Risk-Based", "Denial-Driven"] },
      { type: "table", label: "Documentation & Code Validation", content: "Code accuracy against clinical documentation" },
      { type: "section", label: "Findings Classification", content: "Coding error, documentation issue, or compliance risk" },
      { type: "summary", label: "Corrective Action Tracking", content: "Resolution status and coder education needs", fullWidth: true },
    ],
    primaryActions: ["Generate Audit Report"],
    secondaryActions: ["Assign Coder Education"],
  },

  {
    screenId: "revenue-integrity-management",
    title: "Revenue Integrity Management",
    description: "Ensure every service is accurately captured, coded, and billed",
    layout: "two-column",
    elements: [
      { type: "header", label: "Revenue Integrity Management", height: "60px" },
      { type: "table", label: "Charge, Coding & Billing Alignment", content: "Cross-validation across capture, coding, and billing" },
      { type: "section", label: "Leakage Detection", content: "Missing charges, incorrect pricing, and billing gaps" },
      { type: "summary", label: "Reimbursement Comparison", content: "Expected versus actual payment analysis" },
      { type: "list", label: "Corrective Action Plan", items: ["Workflow Fixes", "Process Improvements"] },
    ],
    primaryActions: ["Open Review"],
    secondaryActions: ["Close Finding"],
  },

  {
    screenId: "claim-submission-management",
    title: "Claim Submission Management",
    description: "Package, validate, and transmit an insurance claim",
    layout: "two-column",
    elements: [
      { type: "header", label: "Claim Submission Management", height: "60px" },
      { type: "table", label: "Claim Package Assembly", content: "Electronic claim, clinical documents, and attachments" },
      { type: "form", label: "Submission Channel", items: ["Payer Gateway", "Clearinghouse", "TPA Portal"] },
      { type: "section", label: "Validation Checklist", content: "Mandatory fields, duplicate check, and payer rules" },
      { type: "summary", label: "Acknowledgment Record", content: "Claim ID, timestamp, and payer reference", fullWidth: true },
    ],
    primaryActions: ["Submit Claim"],
    secondaryActions: ["Retry Failed Submission"],
  },

  {
    screenId: "claim-validation-scrubbing",
    title: "Claim Validation & Scrubbing",
    description: "Run comprehensive checks before a claim leaves the organization",
    layout: "two-column",
    elements: [
      { type: "header", label: "Claim Validation & Scrubbing", height: "60px" },
      { type: "section", label: "Eligibility & Authorization Check", content: "Active coverage, benefit availability, and pre-authorization" },
      { type: "table", label: "Documentation & Coding Validation", content: "Missing documentation and invalid or mismatched codes" },
      { type: "section", label: "Billing & Contract Validation", content: "Duplicate charges, package compliance, and contract rules" },
      { type: "summary", label: "Validation Report", content: "Critical, high, medium, and informational issues", fullWidth: true },
    ],
    primaryActions: ["Approve for Submission"],
    secondaryActions: ["Route Issue to Team"],
  },

  {
    screenId: "claim-rejection-management",
    title: "Claim Rejection Management",
    description: "Investigate, correct, and resubmit rejected claims",
    layout: "two-column",
    elements: [
      { type: "header", label: "Claim Rejection Management", height: "60px" },
      { type: "section", label: "Rejection Classification", content: "Documentation, coding, billing, eligibility, or technical category" },
      { type: "list", label: "Assigned Correction Task", items: ["Responsible Team", "Investigation Notes"] },
      { type: "table", label: "Corrected Claim Comparison", content: "Original versus corrected claim version" },
      { type: "summary", label: "Resubmission Tracking", content: "Validation status and resubmission confirmation", fullWidth: true },
    ],
    primaryActions: ["Resubmit Claim"],
    secondaryActions: ["Escalate Rejection"],
  },

  {
    screenId: "payment-posting-management",
    title: "Payment Posting Management",
    description: "Reconcile and post payer and patient payments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Payment Posting Management", height: "60px" },
      { type: "table", label: "Remittance Matching", content: "Claim number, patient, and payer reference matching" },
      { type: "section", label: "Variance Analysis", content: "Underpayment, overpayment, and duplicate payment detection" },
      { type: "form", label: "Contractual Adjustment", items: ["Approved Write-offs", "Payer Agreement Adjustments"] },
      { type: "summary", label: "Posted Balance Summary", content: "Updated receivable, patient, and insurance ledger", fullWidth: true },
    ],
    primaryActions: ["Post Payment"],
    secondaryActions: ["Flag Variance"],
  },

  {
    screenId: "era-management",
    title: "Electronic Remittance Advice (ERA) Management",
    description: "Receive, validate, and interpret payer remittance files",
    layout: "two-column",
    elements: [
      { type: "header", label: "ERA Management", height: "60px" },
      { type: "table", label: "ERA Intake", content: "File source, transmission ID, and processing date" },
      { type: "section", label: "Transmission Validation", content: "File integrity, duplicate detection, and payer authentication" },
      { type: "section", label: "Adjudication Interpretation", content: "Approved, denied, and adjusted service lines" },
      { type: "summary", label: "Routing Summary", content: "Downstream workflow destination and archival status", fullWidth: true },
    ],
    primaryActions: ["Route to Payment Posting"],
    secondaryActions: ["Route to Denial Management"],
  },

  {
    screenId: "accounts-receivable-management",
    title: "Accounts Receivable Management",
    description: "Track and collect outstanding payer and patient balances",
    layout: "two-column",
    elements: [
      { type: "header", label: "Accounts Receivable Management", height: "60px" },
      { type: "table", label: "Receivable Aging", content: "Current through over-120-day aging buckets" },
      { type: "list", label: "Collection Priority", items: ["Outstanding Amount", "Aging", "Payer Risk"] },
      { type: "section", label: "Follow-up Tracking", content: "Reminders, calls, and payment promises" },
      { type: "summary", label: "Receivable Closure", content: "Settlement, adjustment, write-off, or transfer", fullWidth: true },
    ],
    primaryActions: ["Initiate Collection Activity"],
    secondaryActions: ["Escalate Receivable"],
  },

  {
    screenId: "patient-billing-statement",
    title: "Patient Billing Statement Management",
    description: "Generate and deliver an itemized patient statement",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patient Billing Statement Management", height: "60px" },
      { type: "summary", label: "Financial Summary", content: "Charges, insurance payments, adjustments, and balance due" },
      { type: "table", label: "Itemized Services", content: "Line-item service, procedure, and charge detail" },
      { type: "form", label: "Delivery Channel", items: ["Portal", "Email", "SMS", "Postal"] },
      { type: "section", label: "Delivery Tracking", content: "Delivered, opened, or failed delivery status" },
    ],
    primaryActions: ["Generate Statement"],
    secondaryActions: ["Reissue Statement"],
  },

  {
    screenId: "payment-plan-management",
    title: "Payment Plan Management",
    description: "Establish and monitor an installment payment arrangement",
    layout: "two-column",
    elements: [
      { type: "header", label: "Payment Plan Management", height: "60px" },
      { type: "form", label: "Eligibility & Proposal", items: ["Balance Threshold", "Down Payment", "Installment Terms"] },
      { type: "table", label: "Installment Schedule", content: "Due dates, amounts, and payment method" },
      { type: "section", label: "Payment Monitoring", content: "Received, missed, and delinquent installments" },
      { type: "summary", label: "Plan Status", content: "Active, completed, modified, or terminated", fullWidth: true },
    ],
    primaryActions: ["Activate Payment Plan"],
    secondaryActions: ["Modify Payment Plan"],
  },

  {
    screenId: "denial-management",
    title: "Denial Management",
    description: "Investigate, correct, and recover denied claims",
    layout: "two-column",
    elements: [
      { type: "header", label: "Denial Management", height: "60px" },
      { type: "section", label: "Denial Classification", content: "Medical necessity, coding, authorization, or eligibility category" },
      { type: "table", label: "Root Cause Investigation", content: "Payer explanation, documentation, and coding review" },
      { type: "form", label: "Recovery Strategy", items: ["Correction", "Clarification", "Appeal", "Write-off"] },
      { type: "summary", label: "Resolution Tracking", content: "Approved, upheld, adjusted, or closed status", fullWidth: true },
    ],
    primaryActions: ["Submit Corrected Claim"],
    secondaryActions: ["Initiate Appeal"],
  },

  {
    screenId: "claim-appeal-management",
    title: "Claim Appeal Management",
    description: "Prepare, submit, and track a formal claim appeal",
    layout: "two-column",
    elements: [
      { type: "header", label: "Claim Appeal Management", height: "60px" },
      { type: "list", label: "Appeal Evidence Collection", items: ["Clinical Documentation", "Medical Literature", "Policy References"] },
      { type: "form", label: "Appeal Package", items: ["Appeal Letter", "Claim Details", "Denial Explanation"] },
      { type: "table", label: "Appeal Status Timeline", content: "Submitted, under review, peer review, and decision milestones" },
      { type: "summary", label: "Appeal Outcome", content: "Approved, partially approved, denied, or withdrawn", fullWidth: true },
    ],
    primaryActions: ["Submit Appeal"],
    secondaryActions: ["Respond to Payer Request"],
  },

  {
    screenId: "underpayment-management",
    title: "Underpayment Management",
    description: "Identify and recover payments below contracted reimbursement",
    layout: "two-column",
    elements: [
      { type: "header", label: "Underpayment Management", height: "60px" },
      { type: "table", label: "Reimbursement Variance", content: "Expected versus actual payment comparison" },
      { type: "section", label: "Root Cause Classification", content: "Pricing, fee schedule, bundling, or DRG calculation error" },
      { type: "form", label: "Recovery Request", items: ["Payer Inquiry", "Contract Clarification"] },
      { type: "summary", label: "Recovery Status", content: "Additional payment, contract adjustment, or write-off", fullWidth: true },
    ],
    primaryActions: ["Submit Recovery Request"],
    secondaryActions: ["Close Case"],
  },

  {
    screenId: "bad-debt-management",
    title: "Bad Debt Management",
    description: "Evaluate and account for uncollectible receivables",
    layout: "two-column",
    elements: [
      { type: "header", label: "Bad Debt Management", height: "60px" },
      { type: "table", label: "Eligibility Assessment", content: "Aging, collection completion, and financial assistance review" },
      { type: "list", label: "Collection History Review", items: ["Reminders", "Calls", "Settlement Negotiations"] },
      { type: "form", label: "Write-off Approval", items: ["Financial Authority", "Reason Documentation"] },
      { type: "summary", label: "Recovery Monitoring", content: "Post-write-off patient, estate, or insurance recovery", fullWidth: true },
    ],
    primaryActions: ["Approve Write-off"],
    secondaryActions: ["Record Recovery"],
  },

  {
    screenId: "payer-contract-management",
    title: "Payer Contract Management",
    description: "Negotiate, implement, and monitor payer agreements",
    layout: "two-column",
    elements: [
      { type: "header", label: "Payer Contract Management", height: "60px" },
      { type: "form", label: "Contract Negotiation", items: ["Pricing", "Covered Services", "Payment Schedule"] },
      { type: "table", label: "Pricing & Operational Rules", content: "Fee schedules, authorization rules, and billing guidelines" },
      { type: "list", label: "Approval Workflow", items: ["Legal Review", "Compliance Review", "Executive Approval"] },
      { type: "summary", label: "Performance Monitoring", content: "Payment accuracy, denial rate, and SLA compliance", fullWidth: true },
    ],
    primaryActions: ["Execute Contract"],
    secondaryActions: ["Initiate Renewal"],
  },

  {
    screenId: "fee-schedule-management",
    title: "Fee Schedule Management",
    description: "Define, version, and publish approved service pricing",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fee Schedule Management", height: "60px" },
      { type: "form", label: "Pricing Rule Configuration", items: ["Fixed Pricing", "Tiered Pricing", "Package Pricing"] },
      { type: "section", label: "Schedule Validation", content: "Duplicate detection, effective date, and contract alignment" },
      { type: "list", label: "Approval Workflow", items: ["Pricing Committee", "Finance Sign-off"] },
      { type: "summary", label: "Publication Status", content: "Distribution to pricing engine, billing, and patient portal", fullWidth: true },
    ],
    primaryActions: ["Publish Fee Schedule"],
    secondaryActions: ["Retire Fee Schedule"],
  },

  {
    screenId: "value-based-payment-management",
    title: "Value-Based Payment Management",
    description: "Administer quality- and outcome-based reimbursement models",
    layout: "two-column",
    elements: [
      { type: "header", label: "Value-Based Payment Management", height: "60px" },
      { type: "table", label: "Patient Attribution", content: "Attributed population and risk stratification" },
      { type: "summary", label: "Quality Performance Measurement", content: "Clinical quality indicators and outcome measures" },
      { type: "section", label: "Financial Settlement Calculation", content: "Total cost of care, shared savings, and incentives" },
      { type: "list", label: "Reporting Submission", items: ["Government Reports", "Payer Reports"] },
    ],
    primaryActions: ["Submit Quality Report"],
    secondaryActions: ["Record Settlement"],
  },

  {
    screenId: "general-ledger-integration",
    title: "General Ledger Integration",
    description: "Translate financial transactions into accounting journal entries",
    layout: "two-column",
    elements: [
      { type: "header", label: "General Ledger Integration", height: "60px" },
      { type: "table", label: "Financial Event Identification", content: "Invoice, payment, refund, or adjustment triggers" },
      { type: "form", label: "Journal Entry Generation", items: ["Debit Account", "Credit Account", "Cost Center"] },
      { type: "section", label: "Posting Validation", content: "Balanced journal, valid accounts, and open period checks" },
      { type: "summary", label: "ERP Posting Status", content: "Posted, pending, failed, or requires manual review", fullWidth: true },
    ],
    primaryActions: ["Post to ERP"],
    secondaryActions: ["Retry Failed Posting"],
  },

  {
    screenId: "financial-reconciliation-management",
    title: "Financial Reconciliation Management",
    description: "Match transactions against bank, gateway, and ledger records",
    layout: "two-column",
    elements: [
      { type: "header", label: "Financial Reconciliation Management", height: "60px" },
      { type: "table", label: "Transaction Matching", content: "Reference, amount, date, and account matching" },
      { type: "section", label: "Discrepancy Classification", content: "Unmatched, duplicate, overpayment, or timing difference" },
      { type: "form", label: "Exception Investigation", items: ["Root Cause", "Corrective Action"] },
      { type: "summary", label: "Reconciliation Closure", content: "Matched, resolved, and financial period readiness", fullWidth: true },
    ],
    primaryActions: ["Mark Reconciled"],
    secondaryActions: ["Escalate Discrepancy"],
  },

  {
    screenId: "refund-management",
    title: "Refund Management",
    description: "Validate, approve, and process patient and payer refunds",
    layout: "two-column",
    elements: [
      { type: "header", label: "Refund Management", height: "60px" },
      { type: "form", label: "Refund Eligibility", items: ["Payment Verification", "Refundable Amount"] },
      { type: "list", label: "Approval Workflow", items: ["Delegated Financial Authority"] },
      { type: "table", label: "Refund Execution", content: "Original payment reversal, bank transfer, or digital wallet" },
      { type: "summary", label: "Settlement Confirmation", content: "Beneficiary notification and reconciliation status", fullWidth: true },
    ],
    primaryActions: ["Approve Refund"],
    secondaryActions: ["Process Refund"],
  },

  {
    screenId: "credit-balance-management",
    title: "Credit Balance Management",
    description: "Investigate and resolve overpayment credit balances",
    layout: "two-column",
    elements: [
      { type: "header", label: "Credit Balance Management", height: "60px" },
      { type: "table", label: "Credit Balance Detection", content: "Source, amount, and aging of the credit" },
      { type: "section", label: "Root Cause Investigation", content: "Duplicate payment, overpayment, or allocation error" },
      { type: "form", label: "Resolution Decision", items: ["Refund", "Transfer", "Offset", "Write-off"] },
      { type: "summary", label: "Resolution Tracking", content: "Approval, execution, and financial record update", fullWidth: true },
    ],
    primaryActions: ["Approve Resolution"],
    secondaryActions: ["Initiate Refund"],
  },

  {
    screenId: "revenue-cycle-analytics",
    title: "Revenue Cycle Analytics",
    description: "Enterprise dashboards for billing, claims, and collections performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Revenue Cycle Analytics", height: "60px" },
      { type: "table", label: "Revenue Performance Dashboard", content: "Gross revenue, net revenue, and collection rate" },
      { type: "summary", label: "Billing & Claims Analytics", content: "Clean claim rate, denial rate, and turnaround time" },
      { type: "table", label: "Collections Analytics", content: "Days in AR, aging distribution, and recovery rate" },
      { type: "section", label: "Trend & Anomaly Detection", content: "Revenue leakage and operational bottleneck alerts" },
    ],
    primaryActions: ["Publish Dashboard"],
    secondaryActions: ["Generate Executive Report"],
  },

  {
    screenId: "denial-analytics-prediction",
    title: "Denial Analytics & Prediction",
    description: "Predict denial risk to prevent revenue loss before submission",
    layout: "two-column",
    elements: [
      { type: "header", label: "Denial Analytics & Prediction", height: "60px" },
      { type: "table", label: "Denial Pattern Classification", content: "Payer, provider, specialty, and diagnosis-level trends" },
      { type: "summary", label: "Predictive Risk Scoring", content: "Very low through critical denial risk categories" },
      { type: "list", label: "Preventive Recommendation", items: ["Documentation Review", "Coding Review", "Authorization Verification"] },
      { type: "section", label: "Model Performance", content: "Prediction accuracy, precision, and recall" },
    ],
    primaryActions: ["Publish Risk Score"],
    secondaryActions: ["Recommend Preventive Action"],
  },

  {
    screenId: "financial-forecasting-management",
    title: "Financial Forecasting Management",
    description: "Project future revenue, cash flow, and financial performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Financial Forecasting Management", height: "60px" },
      { type: "form", label: "Forecast Assumptions", items: ["Inflation", "Patient Growth", "Payer Mix Changes"] },
      { type: "table", label: "Scenario Modeling", content: "Baseline, optimistic, conservative, and worst-case scenarios" },
      { type: "summary", label: "Forecast Output", content: "Revenue, cash flow, and operating margin projections" },
      { type: "section", label: "Forecast Accuracy Monitoring", content: "Actual versus predicted performance comparison" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Retrain Model"],
  },

  {
    screenId: "rcm-performance-management",
    title: "RCM Performance Management",
    description: "Govern enterprise revenue cycle KPIs and improvement initiatives",
    layout: "two-column",
    elements: [
      { type: "header", label: "RCM Performance Management", height: "60px" },
      { type: "table", label: "KPI Scorecard", content: "Registration, coding, billing, claims, and collection metrics" },
      { type: "summary", label: "Target & Benchmark Comparison", content: "Organizational targets and industry benchmarks" },
      { type: "section", label: "Gap Analysis", content: "Revenue loss, productivity decline, and quality issues" },
      { type: "list", label: "Corrective Action Tracking", items: ["Owner", "Milestone", "Completion Status"] },
    ],
    primaryActions: ["Assign Corrective Action"],
    secondaryActions: ["Publish Governance Report"],
  },

  {
    screenId: "ai-revenue-optimization-management",
    title: "AI Revenue Optimization Management",
    description: "AI-driven detection and prioritization of revenue improvement opportunities",
    layout: "two-column",
    elements: [
      { type: "header", label: "AI Revenue Optimization Management", height: "60px" },
      { type: "table", label: "Opportunity Detection", content: "Missing charges, underpayments, and high-risk claims" },
      { type: "summary", label: "Financial Impact Estimation", content: "Additional revenue, cost savings, and cash acceleration" },
      { type: "list", label: "Prioritized Recommendations", items: ["Financial Value", "Implementation Effort"] },
      { type: "section", label: "Benefit Realization Tracking", content: "Predicted versus actual financial improvement" },
    ],
    primaryActions: ["Approve Initiative"],
    secondaryActions: ["Reject Recommendation"],
  },

  {
    screenId: "supplier-registration-onboarding",
    title: "Supplier Registration & Onboarding",
    description: "Register, validate, and activate new suppliers",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Registration & Onboarding", height: "60px" },
      { type: "form", label: "Registration Intake", content: "Supplier profile, contact, and category capture" },
      { type: "table", label: "Document Verification", content: "Business license, tax, insurance, and certification review" },
      { type: "section", label: "Compliance & Risk Screening", content: "Duplicate detection, sanctions screening, and risk classification" },
      { type: "summary", label: "Approval & Activation", content: "Multi-department approval routing and supplier master creation" },
    ],
    primaryActions: ["Approve Supplier"],
    secondaryActions: ["Request Documentation"],
  },

  {
    screenId: "supplier-qualification-credential-management",
    title: "Supplier Qualification & Credential Management",
    description: "Continuously verify supplier credentials and compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Qualification & Credential Management", height: "60px" },
      { type: "table", label: "Credential Inventory", content: "Certifications, licenses, and insurance with expiration tracking" },
      { type: "form", label: "Compliance Verification", content: "Regulatory, tax, and healthcare licensing verification" },
      { type: "summary", label: "Risk Assessment", content: "Financial, quality, and regulatory risk scoring" },
      { type: "section", label: "Qualification Decision", content: "Qualified, conditional, suspended, or disqualified status history" },
    ],
    primaryActions: ["Approve Qualification"],
    secondaryActions: ["Suspend Supplier"],
  },

  {
    screenId: "supplier-performance-management",
    title: "Supplier Performance Management",
    description: "Measure, benchmark, and govern supplier performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Performance Management", height: "60px" },
      { type: "table", label: "Performance Scorecard", content: "Quality, delivery, cost, service, and compliance ratings" },
      { type: "summary", label: "Benchmark Comparison", content: "SLA, organizational target, and peer supplier comparison" },
      { type: "list", label: "Corrective Action Tracking", items: ["Owner", "Milestone", "Status"] },
      { type: "section", label: "Preferred Supplier Designation", content: "Status history from watch list through preferred supplier" },
    ],
    primaryActions: ["Initiate Corrective Action"],
    secondaryActions: ["Designate Preferred Supplier"],
  },

  {
    screenId: "vendor-sourcing-management",
    title: "Vendor Sourcing Management",
    description: "Discover, assess, and shortlist potential vendors",
    layout: "two-column",
    elements: [
      { type: "header", label: "Vendor Sourcing Management", height: "60px" },
      { type: "summary", label: "Market Intelligence", content: "Industry trends, supplier directories, and pricing intelligence" },
      { type: "table", label: "Vendor Discovery", content: "Candidate vendors from directories, referrals, and self-registration" },
      { type: "form", label: "Preliminary Assessment", content: "Capability, capacity, and regulatory readiness scoring" },
      { type: "list", label: "Sourcing Shortlist", items: ["Vendor", "Category", "Priority"] },
    ],
    primaryActions: ["Approve Shortlist"],
    secondaryActions: ["Request Market Research"],
  },

  {
    screenId: "rfx-management",
    title: "RFI / RFQ / RFP Management",
    description: "Manage competitive procurement events end to end",
    layout: "two-column",
    elements: [
      { type: "header", label: "RFI / RFQ / RFP Management", height: "60px" },
      { type: "form", label: "Event Setup", content: "Event type, scope of work, evaluation criteria, and timeline" },
      { type: "table", label: "Vendor Invitations", content: "Invited vendors, distribution channels, and acknowledgment status" },
      { type: "list", label: "Submission Tracking", items: ["Vendor", "Deadline", "Status"] },
      { type: "summary", label: "Evaluation & Award", content: "Comparative bid analysis and award recommendation" },
    ],
    primaryActions: ["Publish Event"],
    secondaryActions: ["Recommend Award"],
  },

  {
    screenId: "supplier-evaluation-selection",
    title: "Supplier Evaluation & Selection",
    description: "Consolidate evaluations into a weighted selection decision",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Evaluation & Selection", height: "60px" },
      { type: "table", label: "Weighted Scoring", content: "Technical, commercial, quality, and compliance scoring" },
      { type: "summary", label: "Risk Assessment", content: "Financial, operational, and supply continuity risk" },
      { type: "list", label: "Supplier Comparison", items: ["Supplier", "Score", "Rank"] },
      { type: "section", label: "Selection Recommendation", content: "Preferred supplier rationale and approval status" },
    ],
    primaryActions: ["Approve Selection"],
    secondaryActions: ["Reopen Negotiation"],
  },

  {
    screenId: "procurement-contract-management",
    title: "Procurement Contract Management",
    description: "Draft, negotiate, execute, and monitor procurement contracts",
    layout: "two-column",
    elements: [
      { type: "header", label: "Procurement Contract Management", height: "60px" },
      { type: "form", label: "Contract Drafting", content: "Template selection, pricing, deliverables, and SLA terms" },
      { type: "list", label: "Negotiation History", items: ["Topic", "Party", "Outcome"] },
      { type: "summary", label: "Approval & Execution", content: "Legal, finance, and executive approvals and signature status" },
      { type: "section", label: "Obligation Monitoring", content: "Deliverables, renewal dates, and SLA compliance timeline" },
    ],
    primaryActions: ["Execute Contract"],
    secondaryActions: ["Initiate Renewal"],
  },

  {
    screenId: "purchase-requisition-management",
    title: "Purchase Requisition Management",
    description: "Capture and route internal purchasing requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Purchase Requisition Management", height: "60px" },
      { type: "form", label: "Requisition Intake", content: "Items, quantities, cost center, and business justification" },
      { type: "summary", label: "Inventory & Budget Check", content: "Stock availability and budget validation results" },
      { type: "list", label: "Approval Routing", items: ["Approver", "Level", "Status"] },
      { type: "section", label: "Conversion Status", content: "Approved, rejected, converted, or cancelled requisition history" },
    ],
    primaryActions: ["Submit Requisition"],
    secondaryActions: ["Convert to Purchase Order"],
  },

  {
    screenId: "purchase-approval-workflow",
    title: "Purchase Approval Workflow",
    description: "Route requisitions through delegation-of-authority approvals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Purchase Approval Workflow", height: "60px" },
      { type: "list", label: "Approval Queue", items: ["Requisition", "Priority", "SLA"] },
      { type: "section", label: "Requisition Review", content: "Business justification, budget impact, and policy compliance" },
      { type: "table", label: "Delegation Routing", content: "Sequential, parallel, and conditional approval routing rules" },
      { type: "section", label: "Decision History", content: "Approval, rejection, escalation, and delegation events" },
    ],
    primaryActions: ["Approve Requisition"],
    secondaryActions: ["Escalate Approval"],
  },

  {
    screenId: "purchase-order-management",
    title: "Purchase Order Management",
    description: "Create, issue, track, and close purchase orders",
    layout: "two-column",
    elements: [
      { type: "header", label: "Purchase Order Management", height: "60px" },
      { type: "form", label: "PO Creation", content: "Supplier, items, pricing, delivery schedule, and contract reference" },
      { type: "summary", label: "Supplier Acknowledgment", content: "Accepted, accepted-with-changes, or rejected order status" },
      { type: "table", label: "Fulfillment Tracking", content: "Shipment status, delivery milestones, and backorders" },
      { type: "section", label: "Closure Status", content: "Fully received, invoiced, paid, or cancelled status history" },
    ],
    primaryActions: ["Issue Purchase Order"],
    secondaryActions: ["Amend Purchase Order"],
  },

  {
    screenId: "blanket-purchase-order-management",
    title: "Blanket Purchase Order Management",
    description: "Govern long-term purchasing agreements and release orders",
    layout: "two-column",
    elements: [
      { type: "header", label: "Blanket Purchase Order Management", height: "60px" },
      { type: "form", label: "BPO Terms", content: "Validity period, spending limits, item catalog, and pricing" },
      { type: "table", label: "Release Order Tracking", content: "Individual call-off orders consuming the blanket balance" },
      { type: "summary", label: "Utilization Monitoring", content: "Remaining value, quantity, and expiration tracking" },
      { type: "section", label: "Renewal Recommendation", content: "Utilization trend and renewal or amendment guidance" },
    ],
    primaryActions: ["Issue Blanket PO"],
    secondaryActions: ["Create Release Order"],
  },

  {
    screenId: "emergency-procurement-management",
    title: "Emergency Procurement Management",
    description: "Execute expedited, governed procurement for urgent needs",
    layout: "two-column",
    elements: [
      { type: "header", label: "Emergency Procurement Management", height: "60px" },
      { type: "form", label: "Emergency Declaration", content: "Incident reference, severity, and business justification" },
      { type: "table", label: "Expedited Supplier Selection", content: "Emergency contracted, approved, and alternate suppliers" },
      { type: "summary", label: "Fulfillment Tracking", content: "Shipment ETA, escalations, and delivery status" },
      { type: "section", label: "Post-Event Review", content: "Policy compliance, financial reconciliation, and lessons learned" },
    ],
    primaryActions: ["Authorize Emergency Purchase"],
    secondaryActions: ["Initiate Post-Event Review"],
  },

  {
    screenId: "procurement-budget-control",
    title: "Procurement Budget Control",
    description: "Validate procurement budgets and track commitments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Procurement Budget Control", height: "60px" },
      { type: "summary", label: "Budget Availability", content: "Cost center, project, and enterprise budget balances" },
      { type: "table", label: "Commitment Tracking", content: "Encumbrances from requisitions, orders, and releases" },
      { type: "list", label: "Variance Analysis", items: ["Category", "Planned", "Actual"] },
      { type: "form", label: "Budget Adjustment", content: "Transfer, supplemental, and reallocation requests" },
    ],
    primaryActions: ["Approve Commitment"],
    secondaryActions: ["Request Budget Transfer"],
  },

  {
    screenId: "goods-receipt-management",
    title: "Goods Receipt Management",
    description: "Receive and record supplier deliveries",
    layout: "two-column",
    elements: [
      { type: "header", label: "Goods Receipt Management", height: "60px" },
      { type: "form", label: "Shipment Validation", content: "Purchase order reference, supplier identity, and delivery authorization" },
      { type: "table", label: "Receiving Count", content: "Item, quantity, batch, lot, and expiry verification" },
      { type: "section", label: "Discrepancy Documentation", content: "Short delivery, damage, and wrong-item exceptions" },
      { type: "summary", label: "Receipt Confirmation", content: "Goods receipt number, status, and downstream routing" },
    ],
    primaryActions: ["Confirm Receipt"],
    secondaryActions: ["Report Discrepancy"],
  },

  {
    screenId: "goods-inspection-quality-control",
    title: "Goods Inspection & Quality Control",
    description: "Inspect and release goods into operational inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Goods Inspection & Quality Control", height: "60px" },
      { type: "list", label: "Inspection Planning", items: ["Item", "Method", "Criteria"] },
      { type: "form", label: "Physical & Quality Verification", content: "Visual inspection, certificate validation, and cold-chain checks" },
      { type: "section", label: "Non-Conformance Management", content: "Quarantine, supplier notification, and corrective action requests" },
      { type: "summary", label: "Release Authorization", content: "Accepted, conditional, quarantined, or rejected disposition" },
    ],
    primaryActions: ["Release to Inventory"],
    secondaryActions: ["Quarantine Goods"],
  },

  {
    screenId: "warehouse-putaway-management",
    title: "Warehouse Put-away Management",
    description: "Assign storage locations and execute put-away",
    layout: "two-column",
    elements: [
      { type: "header", label: "Warehouse Put-away Management", height: "60px" },
      { type: "summary", label: "Location Recommendation", content: "Zone, capacity, and FEFO/FIFO-driven placement suggestions" },
      { type: "list", label: "Put-away Task Queue", items: ["Item", "Destination", "Priority"] },
      { type: "form", label: "Placement Verification", content: "Barcode, batch, and quantity confirmation at storage location" },
      { type: "table", label: "Storage Confirmation", content: "Rack, shelf, and bin assignment history" },
    ],
    primaryActions: ["Confirm Placement"],
    secondaryActions: ["Reassign Location"],
  },

  {
    screenId: "warehouse-inventory-management",
    title: "Warehouse Inventory Management",
    description: "Maintain real-time warehouse inventory balances",
    layout: "two-column",
    elements: [
      { type: "header", label: "Warehouse Inventory Management", height: "60px" },
      { type: "table", label: "Inventory Status Overview", content: "Available, reserved, quarantined, and blocked balances" },
      { type: "list", label: "Reservation Management", items: ["Item", "Requestor", "Quantity"] },
      { type: "section", label: "Movement History", content: "Bin-to-bin transfers, zone changes, and adjustments" },
      { type: "summary", label: "Replenishment Recommendation", content: "Reorder triggers forwarded to replenishment planning" },
    ],
    primaryActions: ["Reserve Inventory"],
    secondaryActions: ["Adjust Status"],
  },

  {
    screenId: "internal-stock-transfer-management",
    title: "Internal Stock Transfer Management",
    description: "Plan and track inventory movements between locations",
    layout: "two-column",
    elements: [
      { type: "header", label: "Internal Stock Transfer Management", height: "60px" },
      { type: "form", label: "Transfer Request", content: "Source, destination, item, quantity, and priority" },
      { type: "summary", label: "Availability Validation", content: "Source inventory availability and reservation status" },
      { type: "table", label: "Dispatch Tracking", content: "Pick, package, and transport status" },
      { type: "section", label: "Receipt Confirmation", content: "Destination verification and discrepancy reporting" },
    ],
    primaryActions: ["Approve Transfer"],
    secondaryActions: ["Confirm Receipt"],
  },

  {
    screenId: "warehouse-picking-dispatch",
    title: "Warehouse Picking & Dispatch",
    description: "Pick, package, and dispatch inventory to fulfill requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Warehouse Picking & Dispatch", height: "60px" },
      { type: "list", label: "Pick List Generation", items: ["Item", "Location", "Sequence"] },
      { type: "form", label: "Picking Verification", content: "Barcode, batch, and quantity confirmation" },
      { type: "summary", label: "Packaging & Staging", content: "Cold-chain, hazardous, and security packaging requirements" },
      { type: "table", label: "Dispatch Confirmation", content: "Vehicle assignment, chain of custody, and shipment status" },
    ],
    primaryActions: ["Confirm Dispatch"],
    secondaryActions: ["Report Exception"],
  },

  {
    screenId: "enterprise-inventory-management",
    title: "Enterprise Inventory Management",
    description: "Maintain a synchronized enterprise-wide inventory position",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Inventory Management", height: "60px" },
      { type: "summary", label: "Enterprise Inventory Position", content: "Consolidated balances across all organizational locations" },
      { type: "table", label: "Traceability View", content: "Batch, lot, serial, and expiry visibility" },
      { type: "section", label: "Inventory Health Monitoring", content: "Overstock, shortage, and slow-moving inventory alerts" },
      { type: "section", label: "Synchronization Status", content: "Facility and system synchronization health" },
    ],
    primaryActions: ["Synchronize Inventory"],
    secondaryActions: ["Flag Discrepancy"],
  },

  {
    screenId: "inventory-replenishment-management",
    title: "Inventory Replenishment Management",
    description: "Orchestrate replenishment to maintain inventory availability",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inventory Replenishment Management", height: "60px" },
      { type: "summary", label: "Replenishment Evaluation", content: "Reorder points, safety stock, and forecasted demand" },
      { type: "table", label: "Source Recommendation", content: "Internal transfer, warehouse, or supplier procurement options" },
      { type: "list", label: "Replenishment Execution", items: ["Source", "Quantity", "Status"] },
      { type: "section", label: "Performance Monitoring", content: "Fill rate, stockout prevention, and replenishment cycle time" },
    ],
    primaryActions: ["Approve Plan"],
    secondaryActions: ["Override Source"],
  },

  {
    screenId: "inventory-allocation-management",
    title: "Inventory Allocation Management",
    description: "Reserve and prioritize inventory against approved demand",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inventory Allocation Management", height: "60px" },
      { type: "list", label: "Allocation Queue", items: ["Request", "Priority", "SLA"] },
      { type: "summary", label: "Availability Validation", content: "Available quantity, batch, and expiry suitability" },
      { type: "table", label: "Prioritization Rules", content: "Emergency, department, and organizational SLA policies" },
      { type: "section", label: "Reservation Status", content: "Pending, reserved, fulfilled, and released allocations" },
    ],
    primaryActions: ["Approve Allocation"],
    secondaryActions: ["Release Reservation"],
  },

  {
    screenId: "safety-stock-management",
    title: "Safety Stock Management",
    description: "Calculate and optimize buffer inventory levels",
    layout: "two-column",
    elements: [
      { type: "header", label: "Safety Stock Management", height: "60px" },
      { type: "summary", label: "Risk Data Inputs", content: "Demand variability, lead-time variability, and clinical criticality" },
      { type: "table", label: "Safety Stock Calculation", content: "Recommended safety stock and reorder point by item" },
      { type: "form", label: "Policy Validation", content: "Financial limits, storage capacity, and regulatory requirements" },
      { type: "section", label: "Compliance Monitoring", content: "Safety stock breach and stockout risk alerts" },
    ],
    primaryActions: ["Approve Safety Stock"],
    secondaryActions: ["Trigger Replenishment Review"],
  },

  {
    screenId: "inventory-adjustment-management",
    title: "Inventory Adjustment Management",
    description: "Govern authorized correction of inventory records",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inventory Adjustment Management", height: "60px" },
      { type: "form", label: "Discrepancy Intake", content: "Adjustment type, quantity, and reason code" },
      { type: "section", label: "Root Cause Investigation", content: "Counting error, damage, loss, or system issue findings" },
      { type: "list", label: "Approval Workflow", items: ["Approver", "Level", "Status"] },
      { type: "summary", label: "Financial Synchronization", content: "Valuation, cost center, and general ledger updates" },
    ],
    primaryActions: ["Approve Adjustment"],
    secondaryActions: ["Reject Adjustment"],
  },

  {
    screenId: "cycle-counting-management",
    title: "Cycle Counting Management",
    description: "Plan and validate scheduled inventory counts",
    layout: "two-column",
    elements: [
      { type: "header", label: "Cycle Counting Management", height: "60px" },
      { type: "list", label: "Count Schedule", items: ["Location", "Classification", "Date"] },
      { type: "form", label: "Count Execution", content: "Barcode, batch, and quantity capture during counting" },
      { type: "table", label: "Variance Validation", content: "System versus physical count comparison and recounts" },
      { type: "summary", label: "Adjustment Handoff", content: "Confirmed variances routed to inventory adjustment" },
    ],
    primaryActions: ["Approve Count"],
    secondaryActions: ["Initiate Recount"],
  },

  {
    screenId: "physical-inventory-management",
    title: "Physical Inventory Management",
    description: "Plan and execute enterprise-wide physical inventory events",
    layout: "two-column",
    elements: [
      { type: "header", label: "Physical Inventory Management", height: "60px" },
      { type: "form", label: "Event Planning", content: "Scope, counting teams, and freeze window" },
      { type: "section", label: "Inventory Freeze Management", content: "Frozen transactions and emergency exception approvals" },
      { type: "table", label: "Count Reconciliation", content: "Variance investigation and confirmed discrepancies" },
      { type: "summary", label: "Financial Close Readiness", content: "Reconciliation status supporting period-end close" },
    ],
    primaryActions: ["Approve Closure"],
    secondaryActions: ["Activate Freeze"],
  },

  {
    screenId: "inventory-expiry-management",
    title: "Inventory Expiry Management",
    description: "Monitor shelf life and govern expiring inventory disposition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inventory Expiry Management", height: "60px" },
      { type: "section", label: "Expiry Risk Monitoring", content: "Critical, high, moderate, and early-warning expiry categories" },
      { type: "table", label: "FEFO Allocation Recommendation", content: "Prioritized utilization of near-expiry batches" },
      { type: "list", label: "Redistribution Planning", items: ["Item", "Source", "Destination"] },
      { type: "summary", label: "Disposal Authorization", content: "Quarantine, certified disposal, and financial write-off" },
    ],
    primaryActions: ["Approve Disposal"],
    secondaryActions: ["Initiate Redistribution"],
  },

  {
    screenId: "batch-lot-serial-management",
    title: "Batch, Lot & Serial Number Management",
    description: "Maintain complete inventory traceability across the lifecycle",
    layout: "two-column",
    elements: [
      { type: "header", label: "Batch, Lot & Serial Number Management", height: "60px" },
      { type: "form", label: "Traceability Registration", content: "Batch, lot, and serial identifier capture at receipt" },
      { type: "section", label: "Lifecycle Tracking", content: "Storage, allocation, dispensing, and disposal events" },
      { type: "table", label: "Recall & Investigation Support", content: "Affected inventory location and usage lookup" },
      { type: "list", label: "Verification Log", items: ["Scan Type", "Timestamp", "Result"] },
    ],
    primaryActions: ["Initiate Recall Trace"],
    secondaryActions: ["Register Record"],
  },

  {
    screenId: "department-inventory-management",
    title: "Department Inventory Management",
    description: "Monitor par levels and track department consumption",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Inventory Management", height: "60px" },
      { type: "table", label: "Par Level Monitoring", content: "Current, minimum, maximum, and safety stock by department" },
      { type: "form", label: "Replenishment Request", content: "Automatic, scheduled, manual, and emergency requests" },
      { type: "summary", label: "Consumption Tracking", content: "Patient administration, procedures, and wastage" },
      { type: "list", label: "Optimization Recommendation", items: ["Department", "Recommendation", "Impact"] },
    ],
    primaryActions: ["Submit Replenishment"],
    secondaryActions: ["Adjust Par Level"],
  },

  {
    screenId: "operating-theatre-supply-management",
    title: "Operating Theatre Supply Management",
    description: "Plan and reconcile procedure-specific surgical inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Operating Theatre Supply Management", height: "60px" },
      { type: "form", label: "Case Supply Planning", content: "Preference cards, implant list, and case cart requirements" },
      { type: "table", label: "Implant Traceability Verification", content: "Batch, serial, and expiry confirmation before use" },
      { type: "list", label: "Intraoperative Consumption Tracking", items: ["Item", "Quantity", "Case"] },
      { type: "summary", label: "Postoperative Reconciliation", content: "Unused inventory return and instrument count reconciliation" },
    ],
    primaryActions: ["Confirm Case Cart Ready"],
    secondaryActions: ["Record Consumption"],
  },

  {
    screenId: "laboratory-inventory-management",
    title: "Laboratory Inventory Management",
    description: "Manage reagent and analyzer-specific laboratory inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Laboratory Inventory Management", height: "60px" },
      { type: "table", label: "Analyzer Inventory Status", content: "Compatible reagents, calibrators, and quality control materials" },
      { type: "section", label: "Cold-Chain Monitoring", content: "Temperature, humidity, and excursion alerts" },
      { type: "summary", label: "Replenishment Forecast", content: "Test volume and seasonal-demand-driven forecasting" },
      { type: "list", label: "Quality Monitoring", items: ["Lot", "Status", "Action"] },
    ],
    primaryActions: ["Approve Replenishment"],
    secondaryActions: ["Quarantine Reagent Lot"],
  },

  {
    screenId: "pharmacy-inventory-integration",
    title: "Pharmacy Inventory Integration",
    description: "Synchronize pharmacy inventory with enterprise systems",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pharmacy Inventory Integration", height: "60px" },
      { type: "summary", label: "Inventory Synchronization Status", content: "Pharmacy, enterprise, and warehouse inventory alignment" },
      { type: "table", label: "Dispensing Integration", content: "Dispensing and administration events consuming inventory" },
      { type: "section", label: "Controlled Substance Coordination", content: "Discrepancy alerts requiring enhanced reconciliation" },
      { type: "list", label: "Reconciliation Review", items: ["Type", "Status", "Owner"] },
    ],
    primaryActions: ["Synchronize Pharmacy Inventory"],
    secondaryActions: ["Escalate Variance"],
  },

  {
    screenId: "medical-consumables-management",
    title: "Medical Consumables Management",
    description: "Forecast and distribute routine clinical consumables",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medical Consumables Management", height: "60px" },
      { type: "summary", label: "Demand Forecast", content: "Patient census, procedures, and seasonal demand drivers" },
      { type: "table", label: "Distribution Planning", content: "Warehouse dispatch and internal transfer routing" },
      { type: "list", label: "Utilization Monitoring", items: ["Item", "Department", "Fill Rate"] },
      { type: "section", label: "Waste Optimization", content: "Expiry, overstock, and redistribution opportunities" },
    ],
    primaryActions: ["Approve Distribution Plan"],
    secondaryActions: ["Initiate Redistribution"],
  },

  {
    screenId: "internal-distribution-management",
    title: "Internal Distribution Management",
    description: "Plan and confirm delivery of internal inventory shipments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Internal Distribution Management", height: "60px" },
      { type: "form", label: "Distribution Planning", content: "Delivery priority, route optimization, and consolidation" },
      { type: "table", label: "Shipment Preparation", content: "Picking, packing, and documentation status" },
      { type: "summary", label: "Delivery Tracking", content: "In-transit status and estimated arrival time" },
      { type: "section", label: "Confirmation & Reconciliation", content: "Receipt confirmation and inventory synchronization" },
    ],
    primaryActions: ["Confirm Delivery"],
    secondaryActions: ["Escalate Exception"],
  },

  {
    screenId: "transportation-delivery-management",
    title: "Transportation & Delivery Management",
    description: "Plan and monitor transportation resources for shipments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transportation & Delivery Management", height: "60px" },
      { type: "form", label: "Route & Vehicle Planning", content: "Driver, vehicle, carrier, and route assignment" },
      { type: "table", label: "Shipment Monitoring", content: "Live location, ETA, and delay tracking" },
      { type: "section", label: "Environmental Compliance Tracking", content: "Cold-chain temperature and excursion alerts" },
      { type: "summary", label: "Performance Analytics", content: "On-time delivery, fleet utilization, and cost per shipment" },
    ],
    primaryActions: ["Dispatch Shipment"],
    secondaryActions: ["Report Exception"],
  },

  {
    screenId: "reverse-logistics-management",
    title: "Reverse Logistics Management",
    description: "Manage returns, recalls, and disposal of inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reverse Logistics Management", height: "60px" },
      { type: "form", label: "Return Request Intake", content: "Return reason, source location, and eligibility" },
      { type: "table", label: "Inspection & Disposition", content: "Redistribution, repair, recycling, or disposal decision" },
      { type: "summary", label: "Supplier Return Coordination", content: "Return authorization and supplier credit status" },
      { type: "section", label: "Financial Recovery Tracking", content: "Recovery value, write-offs, and disposal cost" },
    ],
    primaryActions: ["Approve Disposition"],
    secondaryActions: ["Initiate Supplier Return"],
  },

  {
    screenId: "three-way-matching-management",
    title: "Three-Way Matching Management",
    description: "Validate procurement transactions before payment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Three-Way Matching Management", height: "60px" },
      { type: "table", label: "Matching Comparison", content: "Ordered, received, and invoiced quantity and price comparison" },
      { type: "section", label: "Discrepancy Classification", content: "Quantity variance, price variance, and duplicate invoice alerts" },
      { type: "list", label: "Exception Resolution", items: ["Discrepancy", "Owner", "Status"] },
      { type: "summary", label: "Payment Authorization", content: "Matched and approved invoices ready for payment" },
    ],
    primaryActions: ["Authorize Payment"],
    secondaryActions: ["Initiate Exception Resolution"],
  },

  {
    screenId: "supplier-invoice-management",
    title: "Supplier Invoice Management",
    description: "Capture, validate, and track supplier invoices",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Invoice Management", height: "60px" },
      { type: "form", label: "Invoice Capture", content: "Electronic, OCR, and manual invoice intake" },
      { type: "table", label: "Validation & Verification", content: "Purchase order, goods receipt, and contract lookup" },
      { type: "list", label: "Approval Routing", items: ["Approver", "Level", "Status"] },
      { type: "summary", label: "Payment Readiness Status", content: "Payment-ready, on-hold, and disputed invoice status" },
    ],
    primaryActions: ["Mark Payment Ready"],
    secondaryActions: ["Flag Exception"],
  },

  {
    screenId: "procurement-financial-reconciliation",
    title: "Procurement Financial Reconciliation",
    description: "Reconcile procurement transactions with financial records",
    layout: "two-column",
    elements: [
      { type: "header", label: "Procurement Financial Reconciliation", height: "60px" },
      { type: "table", label: "Reconciliation Dataset", content: "Purchase orders, receipts, invoices, and ledger postings" },
      { type: "section", label: "Discrepancy Investigation", content: "Missing postings, valuation differences, and tax variances" },
      { type: "form", label: "Financial Adjustment", content: "Journal correction, budget adjustment, and accrual entries" },
      { type: "summary", label: "Close Readiness Summary", content: "Reconciliation completion supporting accounting period close" },
    ],
    primaryActions: ["Finalize Reconciliation"],
    secondaryActions: ["Escalate Variance"],
  },

  {
    screenId: "supply-chain-analytics",
    title: "Supply Chain Analytics",
    description: "Enterprise-wide visibility and predictive supply chain insight",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supply Chain Analytics", height: "60px" },
      { type: "summary", label: "Executive KPI Dashboard", content: "Procurement, inventory, supplier, and logistics KPIs" },
      { type: "table", label: "Supplier & Inventory Performance", content: "Scorecards, turnover, and service-level trends" },
      { type: "section", label: "Anomaly Detection", content: "Cost, delivery, and inventory anomaly alerts" },
      { type: "list", label: "Predictive Insights", items: ["Insight", "Risk Level", "Recommendation"] },
    ],
    primaryActions: ["Publish Executive Report"],
    secondaryActions: ["Configure KPI Alert"],
  },

  {
    screenId: "demand-forecasting-management",
    title: "Demand Forecasting Management",
    description: "Predict future demand and drive procurement planning",
    layout: "two-column",
    elements: [
      { type: "header", label: "Demand Forecasting Management", height: "60px" },
      { type: "table", label: "Historical Demand Analysis", content: "Consumption history, seasonality, and clinical activity trends" },
      { type: "summary", label: "Forecast Generation", content: "Model-generated demand forecasts by item and location" },
      { type: "form", label: "Forecast Review & Adjustment", content: "Planner review, override, and justification capture" },
      { type: "section", label: "Accuracy Monitoring", content: "Forecast variance and bias tracking over time" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Forecast"],
  },

  {
    screenId: "inventory-optimization-management",
    title: "Inventory Optimization Management",
    description: "Continuously optimize enterprise inventory policies",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inventory Optimization Management", height: "60px" },
      { type: "summary", label: "Performance Baseline", content: "Turnover, carrying cost, and service level baselines" },
      { type: "table", label: "Optimization Opportunity Identification", content: "Safety stock, reorder point, and EOQ opportunities" },
      { type: "list", label: "Scenario Simulation", items: ["Scenario", "Impact", "Risk"] },
      { type: "section", label: "Policy Implementation", content: "Approved policy changes and rollout status" },
    ],
    primaryActions: ["Approve Strategy"],
    secondaryActions: ["Simulate Scenario"],
  },

  {
    screenId: "supplier-risk-management",
    title: "Supplier Risk Management",
    description: "Identify and continuously monitor supplier risk",
    layout: "two-column",
    elements: [
      { type: "header", label: "Supplier Risk Management", height: "60px" },
      { type: "summary", label: "Risk Profile Overview", content: "Financial, operational, regulatory, and cybersecurity risk scores" },
      { type: "table", label: "Risk Heat Map", content: "Supplier risk by geography, category, and criticality" },
      { type: "list", label: "Mitigation Planning", items: ["Risk", "Action", "Owner"] },
      { type: "section", label: "Continuous Monitoring Alerts", content: "Performance, financial, and regulatory change alerts" },
    ],
    primaryActions: ["Approve Mitigation Plan"],
    secondaryActions: ["Escalate Critical Risk"],
  },

  {
    screenId: "ai-supply-chain-optimization",
    title: "AI Supply Chain Optimization",
    description: "AI-driven recommendations across the supply chain",
    layout: "two-column",
    elements: [
      { type: "header", label: "AI Supply Chain Optimization", height: "60px" },
      { type: "list", label: "Optimization Recommendations", items: ["Recommendation", "Domain", "Priority"] },
      { type: "summary", label: "Confidence & Impact Assessment", content: "Model confidence and predicted financial impact" },
      { type: "form", label: "Human Approval Workspace", content: "Review, approve, or override AI recommendations" },
      { type: "section", label: "Performance Monitoring", content: "Realized savings and outcome tracking versus prediction" },
    ],
    primaryActions: ["Approve Recommendation"],
    secondaryActions: ["Reject Recommendation"],
  },

  {
    screenId: "nutrition-screening-management",
    title: "Nutrition Screening Management",
    description: "Identify patients requiring nutritional evaluation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nutrition Screening Management", height: "60px" },
      { type: "table", label: "Screening Worklist", content: "Patients pending nutrition screening by admission or referral" },
      { type: "form", label: "Screening Tool", content: "Standardized nutrition risk screening instrument" },
      { type: "summary", label: "Risk Score Summary", content: "Calculated nutritional risk score and category" },
      { type: "section", label: "Referral Triggers", content: "Automatic dietitian consultation triggers for high-risk patients" },
    ],
    primaryActions: ["Submit Screening"],
    secondaryActions: ["Refer to Dietitian"],
  },

  {
    screenId: "nutrition-assessment-workspace",
    title: "Nutrition Assessment Workspace",
    description: "Comprehensive nutrition assessment in a single clinical workspace",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nutrition Assessment Workspace", height: "60px" },
      { type: "summary", label: "Patient Clinical Summary", content: "Diagnosis, medications, comorbidities, and clinical progress" },
      { type: "table", label: "Anthropometric & Laboratory Data", content: "Height, weight, BMI, weight history, and nutrition-relevant lab values" },
      { type: "form", label: "Dietary Intake Assessment", content: "Appetite, feeding method, swallowing status, and food allergies" },
      { type: "section", label: "Assessment History", content: "Previous nutrition assessments and reassessment schedule" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Schedule Reassessment"],
  },

  {
    screenId: "nutrition-diagnosis-care-planning",
    title: "Nutrition Diagnosis & Care Planning",
    description: "Standardized nutrition diagnosis and individualized care plans",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nutrition Diagnosis & Care Planning", height: "60px" },
      { type: "form", label: "Nutrition Diagnosis", content: "Standardized nutrition diagnosis terminology and prioritization" },
      { type: "form", label: "Care Plan Composer", content: "Caloric, protein, fluid, and micronutrient requirements and interventions" },
      { type: "section", label: "Clinical Decision Support", content: "Evidence-based recommendations for nutrition interventions" },
      { type: "list", label: "Goals & Monitoring Parameters", items: ["Goal", "Target", "Monitoring Frequency"] },
    ],
    primaryActions: ["Finalize Care Plan"],
    secondaryActions: ["Request Multidisciplinary Consult"],
  },

  {
    screenId: "dietitian-worklist-dashboard",
    title: "Dietitian Worklist Dashboard",
    description: "Prioritized dietitian workload across the enterprise",
    layout: "two-column",
    elements: [
      { type: "header", label: "Dietitian Worklist Dashboard", height: "60px" },
      { type: "table", label: "Priority Worklist", content: "High-risk patients and pending consultations ranked by urgency" },
      { type: "list", label: "Reassessment Due", items: ["Patient", "Due Date", "Risk Level"] },
      { type: "summary", label: "Caseload Summary", content: "Dietitian caseload distribution across units" },
      { type: "section", label: "Urgent Referrals", content: "New high-priority nutrition referrals requiring same-day action" },
    ],
    primaryActions: ["Accept Case"],
    secondaryActions: ["Reassign Case"],
  },

  {
    screenId: "therapeutic-diet-order-management",
    title: "Therapeutic Diet Order Management",
    description: "Prescribe and manage the complete therapeutic diet order lifecycle",
    layout: "two-column",
    elements: [
      { type: "header", label: "Therapeutic Diet Order Management", height: "60px" },
      { type: "form", label: "Diet Order Composer", content: "Evidence-based therapeutic diet selection with embedded clinical guidelines" },
      { type: "table", label: "Active Diet Orders", content: "Current therapeutic diet orders across the patient census" },
      { type: "section", label: "Order History Timeline", content: "Every diet order modification throughout the episode of care" },
      { type: "section", label: "Clinical Context Panel", content: "Nutrition assessment, allergies, and laboratory results informing the order" },
    ],
    primaryActions: ["Submit Diet Order"],
    secondaryActions: ["Discontinue Order"],
  },

  {
    screenId: "diet-order-validation-workspace",
    title: "Diet Order Validation Workspace",
    description: "Validate therapeutic diet orders before publication",
    layout: "two-column",
    elements: [
      { type: "header", label: "Diet Order Validation Workspace", height: "60px" },
      { type: "list", label: "Validation Checklist", items: ["Allergy Check", "Interaction Check", "Duplicate Check"] },
      { type: "section", label: "Conflict Alerts", content: "Detected allergy conflicts or contraindicated diet combinations" },
      { type: "table", label: "Order Comparison", content: "Side-by-side comparison of current versus previous diet orders" },
      { type: "summary", label: "Validation Outcome", content: "Pass/fail validation result with reviewer notes" },
    ],
    primaryActions: ["Approve Order"],
    secondaryActions: ["Return for Correction"],
  },

  {
    screenId: "food-service-diet-dashboard",
    title: "Food Service Diet Dashboard",
    description: "Production-ready view of approved therapeutic diet orders",
    layout: "two-column",
    elements: [
      { type: "header", label: "Food Service Diet Dashboard", height: "60px" },
      { type: "table", label: "Active Diet Board", content: "Active diet orders grouped by ward and meal period" },
      { type: "list", label: "Special Modifications", items: ["Texture", "Fluid Restriction", "Allergen"] },
      { type: "summary", label: "Meal Schedule Summary", content: "Upcoming meal periods and production deadlines" },
      { type: "section", label: "Diet Change Alerts", content: "Recent diet order changes requiring production updates" },
    ],
    primaryActions: ["Acknowledge Diet Change"],
    secondaryActions: ["Flag Production Issue"],
  },

  {
    screenId: "diet-modification-management",
    title: "Diet Modification Management",
    description: "Process and communicate therapeutic diet modifications",
    layout: "two-column",
    elements: [
      { type: "header", label: "Diet Modification Management", height: "60px" },
      { type: "form", label: "Modification Request", content: "Requested diet change with clinical rationale" },
      { type: "section", label: "Modification History", content: "Chronological record of every diet modification" },
      { type: "summary", label: "Downstream Notification Status", content: "Confirmation that food service has received the change" },
      { type: "table", label: "Pending Modifications", content: "Modifications awaiting dietitian or physician confirmation" },
    ],
    primaryActions: ["Confirm Modification"],
    secondaryActions: ["Cancel Modification"],
  },

  {
    screenId: "meal-production-planning",
    title: "Meal Production Planning",
    description: "Optimized kitchen batch production schedules",
    layout: "two-column",
    elements: [
      { type: "header", label: "Meal Production Planning", height: "60px" },
      { type: "table", label: "Production Schedule", content: "Daily production plan by meal period and diet category" },
      { type: "summary", label: "Demand Summary", content: "Patient meal counts and diet categorization by unit" },
      { type: "list", label: "Resource Allocation", items: ["Equipment", "Workforce", "Station"] },
      { type: "section", label: "Production Timeline", content: "Batch preparation, cooking, and packaging milestones" },
    ],
    primaryActions: ["Finalize Production Plan"],
    secondaryActions: ["Adjust Batch Sequencing"],
  },

  {
    screenId: "recipe-menu-management",
    title: "Recipe & Menu Management",
    description: "Standardized recipes, nutritional values, and menu cycles",
    layout: "two-column",
    elements: [
      { type: "header", label: "Recipe & Menu Management", height: "60px" },
      { type: "table", label: "Recipe Catalog", content: "Standardized recipes with preparation instructions" },
      { type: "summary", label: "Nutritional Value Panel", content: "Calculated nutritional values per recipe and portion" },
      { type: "section", label: "Allergen Information", content: "Allergen tagging and cross-contamination warnings per recipe" },
      { type: "form", label: "Menu Cycle Planner", content: "Rotating menu cycles by diet category and season" },
    ],
    primaryActions: ["Publish Recipe"],
    secondaryActions: ["Retire Recipe"],
  },

  {
    screenId: "ingredient-allocation-management",
    title: "Ingredient Allocation Management",
    description: "Real-time ingredient availability for production",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ingredient Allocation Management", height: "60px" },
      { type: "table", label: "Ingredient Availability", content: "Real-time ingredient stock levels against planned production" },
      { type: "list", label: "Substitution Recommendations", items: ["Ingredient", "Substitute", "Approval Status"] },
      { type: "section", label: "Expiry Tracking", content: "Ingredients nearing expiry requiring priority use" },
      { type: "summary", label: "Procurement Trigger Summary", content: "Shortfalls requiring an emergency procurement request" },
    ],
    primaryActions: ["Reserve Ingredients"],
    secondaryActions: ["Request Emergency Procurement"],
  },

  {
    screenId: "production-quality-assurance",
    title: "Production Quality Assurance",
    description: "Batch quality checks before release to distribution",
    layout: "two-column",
    elements: [
      { type: "header", label: "Production Quality Assurance", height: "60px" },
      { type: "list", label: "Quality Checklist", items: ["Portion", "Recipe Compliance", "Diet Compliance"] },
      { type: "table", label: "Temperature Verification", content: "Food temperature readings against safe holding thresholds" },
      { type: "section", label: "Non-Conforming Batches", content: "Batches flagged for rework or disposal" },
      { type: "summary", label: "Batch Release Summary", content: "Batches approved and released for distribution" },
    ],
    primaryActions: ["Release Batch"],
    secondaryActions: ["Rework Batch"],
  },

  {
    screenId: "meal-delivery-scheduling",
    title: "Meal Delivery Scheduling",
    description: "Optimized meal delivery routes and schedules",
    layout: "two-column",
    elements: [
      { type: "header", label: "Meal Delivery Scheduling", height: "60px" },
      { type: "table", label: "Delivery Route Planner", content: "Optimized delivery sequence by ward and cart" },
      { type: "section", label: "Priority Deliveries", content: "ICU, isolation, and emergency meal requests requiring priority handling" },
      { type: "summary", label: "Cart Assignment Summary", content: "Meal cart assignment and dispatch personnel" },
      { type: "section", label: "Delivery Schedule Timeline", content: "Meal period delivery windows across the enterprise" },
    ],
    primaryActions: ["Publish Delivery Schedule"],
    secondaryActions: ["Reprioritize Route"],
  },

  {
    screenId: "meal-cart-loading-dispatch",
    title: "Meal Cart Loading & Dispatch",
    description: "Verify and dispatch meal carts for delivery",
    layout: "two-column",
    elements: [
      { type: "header", label: "Meal Cart Loading & Dispatch", height: "60px" },
      { type: "list", label: "Cart Loading Checklist", items: ["Patient ID", "Meal Label", "Diet Match"] },
      { type: "table", label: "Temperature & Packaging Check", content: "Meal temperature and packaging integrity verification" },
      { type: "summary", label: "Cart Manifest", content: "Full manifest of meals loaded per cart" },
      { type: "section", label: "Dispatch Confirmation", content: "Confirmation the cart has been dispatched for delivery" },
    ],
    primaryActions: ["Confirm Cart Dispatch"],
    secondaryActions: ["Hold Cart for Correction"],
  },

  {
    screenId: "bedside-meal-verification",
    title: "Bedside Meal Verification",
    description: "Confirm patient identity and diet match before handover",
    layout: "single",
    elements: [
      { type: "header", label: "Bedside Meal Verification", height: "60px" },
      { type: "form", label: "Identity Verification", content: "Wristband scan and bed assignment validation" },
      { type: "section", label: "Meal Label Match", content: "Meal label compared against the patient's current diet order" },
      { type: "section", label: "Allergy Confirmation", content: "Allergy flag confirmation before handover" },
      { type: "summary", label: "Delivery Outcome", content: "Acceptance, refusal, or replacement outcome documentation" },
    ],
    primaryActions: ["Confirm Delivery"],
    secondaryActions: ["Record Refusal"],
  },

  {
    screenId: "meal-delivery-exception-management",
    title: "Meal Delivery Exception Management",
    description: "Resolve meal delivery exceptions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Meal Delivery Exception Management", height: "60px" },
      { type: "table", label: "Exception Queue", content: "Open meal delivery exceptions requiring resolution" },
      { type: "form", label: "Exception Classification", content: "Exception type: transfer, discharge, NPO, contamination, or damage" },
      { type: "list", label: "Replacement Meal Request", items: ["Patient", "Meal", "Status"] },
      { type: "summary", label: "Exception Resolution Summary", content: "Resolved exceptions and time-to-resolution" },
    ],
    primaryActions: ["Resolve Exception"],
    secondaryActions: ["Escalate Exception"],
  },

  {
    screenId: "haccp-monitoring-management",
    title: "HACCP Monitoring Management",
    description: "Continuous monitoring of critical control points",
    layout: "two-column",
    elements: [
      { type: "header", label: "HACCP Monitoring Management", height: "60px" },
      { type: "table", label: "Critical Control Points", content: "Real-time monitoring of temperature and hygiene control points" },
      { type: "list", label: "HACCP Checklist", items: ["Control Point", "Frequency", "Owner"] },
      { type: "section", label: "Deviation Alerts", content: "Control point deviations requiring immediate response" },
      { type: "summary", label: "Compliance Summary", content: "HACCP compliance rate across production stages" },
    ],
    primaryActions: ["Log HACCP Reading"],
    secondaryActions: ["Trigger Corrective Action"],
  },

  {
    screenId: "food-safety-inspection-management",
    title: "Food Safety Inspection Management",
    description: "Standardized food safety inspections and findings",
    layout: "two-column",
    elements: [
      { type: "header", label: "Food Safety Inspection Management", height: "60px" },
      { type: "table", label: "Inspection Schedule", content: "Scheduled and ad hoc food safety inspections" },
      { type: "form", label: "Inspection Checklist", content: "Hygiene, cold chain, and sanitation inspection checklist" },
      { type: "list", label: "Inspection Findings", items: ["Finding", "Severity", "Owner"] },
      { type: "section", label: "Inspection History", content: "Historical inspection results by kitchen and area" },
    ],
    primaryActions: ["Submit Inspection"],
    secondaryActions: ["Flag Critical Finding"],
  },

  {
    screenId: "dietary-compliance-verification",
    title: "Dietary Compliance Verification",
    description: "Verify produced and delivered meals match prescribed diets",
    layout: "two-column",
    elements: [
      { type: "header", label: "Dietary Compliance Verification", height: "60px" },
      { type: "table", label: "Diet Compliance Comparison", content: "Prescribed diet versus produced meal comparison" },
      { type: "list", label: "Allergen Compliance Check", items: ["Meal", "Allergen", "Status"] },
      { type: "summary", label: "Compliance Score Summary", content: "Dietary compliance rate by unit and diet category" },
      { type: "section", label: "Non-Compliance Alerts", content: "Detected dietary compliance failures" },
    ],
    primaryActions: ["Confirm Compliance"],
    secondaryActions: ["Report Non-Compliance"],
  },

  {
    screenId: "food-safety-corrective-action-management",
    title: "Food Safety Corrective Action Management",
    description: "Track and verify food safety corrective actions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Food Safety Corrective Action Management", height: "60px" },
      { type: "table", label: "Corrective Action Register", content: "Open corrective actions with owners and due dates" },
      { type: "form", label: "Root Cause Analysis", content: "Root cause documentation for significant food safety incidents" },
      { type: "summary", label: "Verification Status", content: "Effectiveness verification of completed corrective actions" },
      { type: "section", label: "Overdue Actions", content: "Corrective actions past their due date" },
    ],
    primaryActions: ["Close Corrective Action"],
    secondaryActions: ["Escalate Overdue Action"],
  },

  {
    screenId: "nutrition-analytics-dashboard",
    title: "Nutrition Analytics Dashboard",
    description: "Malnutrition prevalence and intervention performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nutrition Analytics Dashboard", height: "60px" },
      { type: "summary", label: "Malnutrition Prevalence", content: "Malnutrition and nutritional risk prevalence by unit" },
      { type: "table", label: "Intervention Effectiveness", content: "Nutrition intervention outcomes and goal achievement" },
      { type: "list", label: "Reassessment Compliance", items: ["Unit", "Compliance Rate", "Trend"] },
      { type: "section", label: "Trend Analysis", content: "Nutrition outcome trends over time" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Drill Into Unit"],
  },

  {
    screenId: "dietary-demand-forecasting",
    title: "Dietary Demand Forecasting",
    description: "Forecast meal, ingredient, and capacity demand",
    layout: "two-column",
    elements: [
      { type: "header", label: "Dietary Demand Forecasting", height: "60px" },
      { type: "table", label: "Demand Forecast", content: "Predicted meal volumes and diet category demand" },
      { type: "summary", label: "Forecast Confidence", content: "Model confidence and forecast accuracy tracking" },
      { type: "list", label: "Capacity Utilization Projection", items: ["Resource", "Projected Utilization", "Risk"] },
      { type: "section", label: "Seasonal Trend Panel", content: "Seasonal demand patterns influencing forecasts" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Forecast Parameters"],
  },

  {
    screenId: "nutrition-outcome-benchmarking",
    title: "Nutrition Outcome Benchmarking",
    description: "Benchmark nutrition service performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nutrition Outcome Benchmarking", height: "60px" },
      { type: "table", label: "Benchmark Comparison", content: "Department and hospital performance against approved benchmarks" },
      { type: "summary", label: "Outcome Correlation", content: "Correlation of nutrition interventions with clinical outcomes" },
      { type: "list", label: "Improvement Opportunities", items: ["Opportunity", "Impact", "Owner"] },
      { type: "section", label: "Benchmark History", content: "Historical benchmark performance over reporting periods" },
    ],
    primaryActions: ["Publish Benchmark Report"],
    secondaryActions: ["Flag Improvement Initiative"],
  },

  {
    screenId: "executive-nutrition-dashboard",
    title: "Executive Nutrition Dashboard",
    description: "Consolidated enterprise nutrition performance for leadership",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Nutrition Dashboard", height: "60px" },
      { type: "summary", label: "Executive KPI Summary", content: "Enterprise-wide clinical, operational, and quality KPIs" },
      { type: "table", label: "Operational Performance Table", content: "Production efficiency, delivery accuracy, and compliance by facility" },
      { type: "section", label: "Financial Performance Panel", content: "Cost per meal, food waste, and budget variance" },
      { type: "section", label: "Strategic Alerts", content: "KPI threshold breaches requiring executive attention" },
    ],
    primaryActions: ["Export Executive Summary"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "rehab-referral-intake",
    title: "Rehabilitation Referral Intake",
    description: "Create and submit rehabilitation referrals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Referral Intake", height: "60px" },
      { type: "form", label: "Referral Form", content: "Diagnosis, functional limitations, priority, and requested discipline" },
      { type: "list", label: "Supporting Documentation", items: ["Clinical Note", "Assessment", "Imaging"] },
      { type: "summary", label: "Referral Status Summary", content: "Submission and acknowledgement status" },
      { type: "section", label: "Duplicate Referral Check", content: "Flags existing open referrals for the same patient" },
    ],
    primaryActions: ["Submit Referral"],
    secondaryActions: ["Save Draft"],
  },

  {
    screenId: "rehab-referral-triage-dashboard",
    title: "Rehabilitation Referral Triage Dashboard",
    description: "Prioritize pending rehabilitation referrals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Referral Triage Dashboard", height: "60px" },
      { type: "table", label: "Triage Worklist", content: "Pending referrals ranked by urgency and SLA" },
      { type: "form", label: "Eligibility Review", content: "Referral completeness and rehabilitation eligibility check" },
      { type: "summary", label: "Priority Summary", content: "Referral volume by priority category" },
      { type: "section", label: "Urgent Referral Alerts", content: "Referrals requiring immediate triage action" },
    ],
    primaryActions: ["Assign Priority"],
    secondaryActions: ["Return Incomplete Referral"],
  },

  {
    screenId: "rehab-therapist-assignment",
    title: "Rehabilitation Therapist Assignment",
    description: "Match referrals with the appropriate therapist",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Therapist Assignment", height: "60px" },
      { type: "table", label: "Therapist Availability", content: "Therapist workload and availability by discipline" },
      { type: "summary", label: "Assignment Recommendation", content: "Suggested therapist based on specialty and proximity" },
      { type: "form", label: "Assignment Confirmation", content: "Confirm assignment and notify the therapist" },
      { type: "list", label: "Unassigned Queue", items: ["Referral", "Discipline", "Wait Time"] },
    ],
    primaryActions: ["Confirm Assignment"],
    secondaryActions: ["Reassign Referral"],
  },

  {
    screenId: "rehab-referral-tracking",
    title: "Rehabilitation Referral Tracking",
    description: "Track referral progress from submission to service initiation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Referral Tracking", height: "60px" },
      { type: "section", label: "Referral Timeline", content: "Every milestone from creation through service initiation" },
      { type: "section", label: "Delayed Referrals", content: "Referrals exceeding organizational response times" },
      { type: "summary", label: "Referral Outcome Summary", content: "Completed, redirected, and cancelled referral outcomes" },
      { type: "table", label: "Escalation Queue", content: "Referrals requiring supervisor escalation" },
    ],
    primaryActions: ["Close Referral"],
    secondaryActions: ["Escalate Referral"],
  },

  {
    screenId: "physiotherapy-assessment",
    title: "Physiotherapy Assessment",
    description: "Comprehensive physiotherapy assessment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Physiotherapy Assessment", height: "60px" },
      { type: "form", label: "Assessment Form", content: "Pain, posture, range of motion, strength, balance, and gait assessment" },
      { type: "section", label: "Referral Context", content: "Referral information, diagnosis, and imaging" },
      { type: "summary", label: "Baseline Summary", content: "Calculated baseline functional status" },
      { type: "section", label: "Assessment History", content: "Previous physiotherapy assessments for the patient" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Flag Urgent Review"],
  },

  {
    screenId: "physiotherapy-treatment-planning",
    title: "Physiotherapy Treatment Planning",
    description: "Individualized physiotherapy treatment plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Physiotherapy Treatment Planning", height: "60px" },
      { type: "form", label: "Treatment Plan Composer", content: "Rehabilitation goals, therapy frequency, and exercise prescription" },
      { type: "list", label: "Assistive Device Recommendations", items: ["Device", "Justification", "Status"] },
      { type: "summary", label: "Goal Agreement Summary", content: "Patient-agreed rehabilitation goals" },
      { type: "section", label: "Session Scheduling Panel", content: "Therapy session scheduling considering priority and availability" },
    ],
    primaryActions: ["Finalize Treatment Plan"],
    secondaryActions: ["Request Multidisciplinary Input"],
  },

  {
    screenId: "physiotherapy-session-documentation",
    title: "Physiotherapy Session Documentation",
    description: "Document physiotherapy sessions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Physiotherapy Session Documentation", height: "60px" },
      { type: "form", label: "Session Note Composer", content: "Interventions delivered and patient response" },
      { type: "list", label: "Home Exercise Program", items: ["Exercise", "Reps", "Frequency"] },
      { type: "section", label: "Session History", content: "Chronological therapy session record" },
      { type: "summary", label: "Compliance Tracking", content: "Exercise adherence and treatment tolerance tracking" },
    ],
    primaryActions: ["Save Session Note"],
    secondaryActions: ["Issue Home Exercise Program"],
  },

  {
    screenId: "physiotherapy-outcome-reassessment",
    title: "Physiotherapy Outcome Reassessment",
    description: "Reassess functional improvement and discharge readiness",
    layout: "two-column",
    elements: [
      { type: "header", label: "Physiotherapy Outcome Reassessment", height: "60px" },
      { type: "form", label: "Reassessment Form", content: "Functional improvement and goal attainment measures" },
      { type: "summary", label: "Outcome Trend Summary", content: "Functional outcome trend since baseline" },
      { type: "section", label: "Discharge Readiness", content: "Discharge criteria and community follow-up recommendation" },
      { type: "section", label: "Plan Modification History", content: "History of treatment plan modifications" },
    ],
    primaryActions: ["Confirm Discharge Readiness"],
    secondaryActions: ["Modify Treatment Plan"],
  },

  {
    screenId: "occupational-therapy-assessment",
    title: "Occupational Therapy Assessment",
    description: "Assess ADL, IADL, and cognitive performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Occupational Therapy Assessment", height: "60px" },
      { type: "form", label: "ADL/IADL Assessment", content: "Activities and instrumental activities of daily living evaluation" },
      { type: "form", label: "Cognitive & Fine Motor Assessment", content: "Cognitive evaluation, upper extremity, and fine motor skills" },
      { type: "summary", label: "Baseline Performance Summary", content: "Calculated baseline occupational performance" },
      { type: "section", label: "Environmental Context", content: "Home and workplace environment considerations" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Request Home Assessment"],
  },

  {
    screenId: "occupational-therapy-intervention-planning",
    title: "Occupational Therapy Intervention Planning",
    description: "Individualized occupational therapy intervention plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Occupational Therapy Intervention Planning", height: "60px" },
      { type: "form", label: "Intervention Plan Composer", content: "Functional goals, ADL training, and cognitive rehabilitation interventions" },
      { type: "list", label: "Caregiver Education Plan", items: ["Topic", "Method", "Status"] },
      { type: "summary", label: "Goal Summary", content: "Collaboratively established functional goals" },
      { type: "section", label: "Session Scheduling Panel", content: "Therapy and home visit scheduling" },
    ],
    primaryActions: ["Finalize Plan"],
    secondaryActions: ["Schedule Caregiver Training"],
  },

  {
    screenId: "adaptive-equipment-management",
    title: "Adaptive Equipment Management",
    description: "Lifecycle of adaptive equipment recommendations",
    layout: "two-column",
    elements: [
      { type: "header", label: "Adaptive Equipment Management", height: "60px" },
      { type: "form", label: "Equipment Request Form", content: "Clinically justified adaptive equipment recommendation" },
      { type: "table", label: "Equipment Status Tracker", content: "Approval, procurement, and fitting status" },
      { type: "list", label: "Patient Training Log", items: ["Session", "Device", "Competency"] },
      { type: "section", label: "Outstanding Requests", content: "Equipment requests awaiting approval or delivery" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Confirm Fitting & Training"],
  },

  {
    screenId: "home-safety-assessment",
    title: "Home Safety Assessment",
    description: "Digital home safety assessment and modification planning",
    layout: "two-column",
    elements: [
      { type: "header", label: "Home Safety Assessment", height: "60px" },
      { type: "form", label: "Home Safety Checklist", content: "Structured home environment safety assessment" },
      { type: "list", label: "Modification Recommendations", items: ["Area", "Recommendation", "Priority"] },
      { type: "section", label: "Assessment Photos & Measurements", content: "Supporting photographs and measurements" },
      { type: "summary", label: "Assessment Summary", content: "Overall home safety risk summary" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Recommend Modification"],
  },

  {
    screenId: "speech-language-assessment",
    title: "Speech & Language Assessment",
    description: "Assess speech, language, voice, and cognitive communication",
    layout: "two-column",
    elements: [
      { type: "header", label: "Speech & Language Assessment", height: "60px" },
      { type: "form", label: "Communication Assessment Form", content: "Speech, language, voice, and fluency evaluation" },
      { type: "form", label: "Oral Motor & Cognitive Examination", content: "Oral motor examination and cognitive communication assessment" },
      { type: "summary", label: "Baseline Communication Summary", content: "Calculated baseline communication abilities" },
      { type: "section", label: "Referral Context", content: "Referral information, imaging, and neurological findings" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Request Swallowing Evaluation"],
  },

  {
    screenId: "dysphagia-management",
    title: "Dysphagia Management",
    description: "Swallowing assessment and safety recommendations",
    layout: "two-column",
    elements: [
      { type: "header", label: "Dysphagia Management", height: "60px" },
      { type: "form", label: "Swallowing Evaluation Form", content: "Standardized dysphagia evaluation" },
      { type: "section", label: "Aspiration Risk Alerts", content: "Patients identified at aspiration risk requiring precautions" },
      { type: "summary", label: "Diet Recommendation Panel", content: "Texture and fluid consistency recommendations sent to nutrition services" },
      { type: "list", label: "Swallowing Exercise Plan", items: ["Exercise", "Frequency", "Progress"] },
    ],
    primaryActions: ["Publish Diet Recommendation"],
    secondaryActions: ["Escalate Aspiration Risk"],
  },

  {
    screenId: "aac-management-workspace",
    title: "AAC Management Workspace",
    description: "Augmentative and alternative communication device lifecycle",
    layout: "two-column",
    elements: [
      { type: "header", label: "AAC Management Workspace", height: "60px" },
      { type: "form", label: "AAC Needs Assessment", content: "Communication needs and device suitability evaluation" },
      { type: "table", label: "Device Status Tracker", content: "Procurement, configuration, and delivery status" },
      { type: "list", label: "Patient Training Log", items: ["Session", "Device", "Competency"] },
      { type: "summary", label: "Follow-Up Summary", content: "Long-term AAC utilization and follow-up schedule" },
    ],
    primaryActions: ["Recommend Device"],
    secondaryActions: ["Confirm Device Training"],
  },

  {
    screenId: "speech-therapy-session-documentation",
    title: "Speech Therapy Session Documentation",
    description: "Document speech and language therapy sessions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Speech Therapy Session Documentation", height: "60px" },
      { type: "form", label: "Session Note Composer", content: "Interventions delivered and patient response" },
      { type: "summary", label: "Communication Progress Summary", content: "Speech intelligibility, language, and voice progress" },
      { type: "list", label: "Home Practice Program", items: ["Activity", "Frequency", "Notes"] },
      { type: "section", label: "Session History", content: "Chronological therapy session record" },
    ],
    primaryActions: ["Save Session Note"],
    secondaryActions: ["Issue Home Practice Program"],
  },

  {
    screenId: "respiratory-assessment-workspace",
    title: "Respiratory Assessment Workspace",
    description: "Comprehensive respiratory assessment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Respiratory Assessment Workspace", height: "60px" },
      { type: "form", label: "Respiratory Examination Form", content: "Breath sounds, respiratory effort, and airway assessment" },
      { type: "table", label: "Oxygenation & Blood Gas Panel", content: "Oxygen saturation and arterial blood gas trends" },
      { type: "section", label: "Ventilator Assessment", content: "Current ventilator parameters where applicable" },
      { type: "summary", label: "Baseline Summary", content: "Calculated baseline respiratory status" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Escalate Deterioration"],
  },

  {
    screenId: "respiratory-therapy-plan",
    title: "Respiratory Therapy Plan",
    description: "Individualized respiratory therapy plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Respiratory Therapy Plan", height: "60px" },
      { type: "form", label: "Therapy Plan Composer", content: "Oxygen therapy, airway clearance, and ventilation strategy" },
      { type: "list", label: "Monitoring Schedule", items: ["Parameter", "Frequency", "Owner"] },
      { type: "summary", label: "Patient Education Plan", content: "Respiratory therapy patient education activities" },
      { type: "section", label: "Multidisciplinary Goals Panel", content: "Goals established with the broader care team" },
    ],
    primaryActions: ["Finalize Plan"],
    secondaryActions: ["Adjust Oxygen Therapy"],
  },

  {
    screenId: "ventilator-weaning-management",
    title: "Ventilator Weaning Management",
    description: "Ventilator weaning readiness and progression",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ventilator Weaning Management", height: "60px" },
      { type: "list", label: "Weaning Readiness Checklist", items: ["Criterion", "Status", "Owner"] },
      { type: "section", label: "Weaning Protocol Progress", content: "Progression through the weaning protocol" },
      { type: "form", label: "Extubation Plan", content: "Planned extubation timing and contingency plan" },
      { type: "summary", label: "Weaning Status Summary", content: "Current weaning status and risk factors" },
    ],
    primaryActions: ["Advance Weaning Protocol"],
    secondaryActions: ["Pause Weaning Protocol"],
  },

  {
    screenId: "pulmonary-rehabilitation-dashboard",
    title: "Pulmonary Rehabilitation Dashboard",
    description: "Track pulmonary rehabilitation progress",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pulmonary Rehabilitation Dashboard", height: "60px" },
      { type: "table", label: "Rehabilitation Exercise Log", content: "Prescribed respiratory exercises and completion tracking" },
      { type: "summary", label: "Endurance Progress Summary", content: "Endurance and functional capacity trend" },
      { type: "section", label: "Milestone Timeline", content: "Pulmonary rehabilitation milestones achieved" },
      { type: "section", label: "Home Respiratory Care Panel", content: "Home oxygen and equipment coordination status" },
    ],
    primaryActions: ["Record Progress"],
    secondaryActions: ["Coordinate Home Respiratory Care"],
  },

  {
    screenId: "multidisciplinary-rehab-care-plan",
    title: "Multidisciplinary Rehabilitation Care Plan",
    description: "Unified rehabilitation care plan shared across disciplines",
    layout: "two-column",
    elements: [
      { type: "header", label: "Multidisciplinary Rehabilitation Care Plan", height: "60px" },
      { type: "form", label: "Integrated Care Plan", content: "Long-term and short-term goals, milestones, and discipline responsibilities" },
      { type: "table", label: "Discipline Contribution Summary", content: "Physiotherapy, OT, SLP, and respiratory therapy contributions" },
      { type: "list", label: "Review Schedule", items: ["Review Date", "Discipline", "Status"] },
      { type: "section", label: "Plan History", content: "History of care plan revisions" },
    ],
    primaryActions: ["Approve Care Plan"],
    secondaryActions: ["Revise Care Plan"],
  },

  {
    screenId: "rehab-care-conference-workspace",
    title: "Rehabilitation Care Conference Workspace",
    description: "Collaborative multidisciplinary care conference",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Care Conference Workspace", height: "60px" },
      { type: "list", label: "Conference Agenda", items: ["Patient", "Topic", "Presenter"] },
      { type: "form", label: "Conference Notes Composer", content: "Real-time documentation of discussion and decisions" },
      { type: "table", label: "Action Item Tracker", content: "Assigned actions with owners and due dates" },
      { type: "summary", label: "Attendee Summary", content: "Multidisciplinary team attendance record" },
    ],
    primaryActions: ["Finalize Minutes"],
    secondaryActions: ["Assign Action Item"],
  },

  {
    screenId: "shared-goal-dashboard",
    title: "Shared Goal Dashboard",
    description: "Shared multidisciplinary rehabilitation goal progress",
    layout: "two-column",
    elements: [
      { type: "header", label: "Shared Goal Dashboard", height: "60px" },
      { type: "table", label: "Shared Goals Table", content: "Long-term and discipline-specific goals with owners" },
      { type: "summary", label: "Milestone Progress Summary", content: "Goal achievement and completion status" },
      { type: "section", label: "Goal Timeline", content: "Chronological view of goal milestones" },
      { type: "section", label: "At-Risk Goals", content: "Goals falling behind expected trajectory" },
    ],
    primaryActions: ["Update Goal Progress"],
    secondaryActions: ["Revise Goal"],
  },

  {
    screenId: "rehab-transition-planning",
    title: "Rehabilitation Transition Planning",
    description: "Coordinate discharge and community transition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Transition Planning", height: "60px" },
      { type: "form", label: "Transition Plan Composer", content: "Transition destination, follow-up needs, and equipment requirements" },
      { type: "table", label: "Community Referral Tracker", content: "Community and home healthcare referral status" },
      { type: "summary", label: "Caregiver Readiness Summary", content: "Caregiver education and readiness confirmation" },
      { type: "section", label: "Outstanding Transition Items", content: "Unresolved items blocking transition" },
    ],
    primaryActions: ["Confirm Transition Plan"],
    secondaryActions: ["Submit Community Referral"],
  },

  {
    screenId: "rehab-outcome-measurement",
    title: "Rehabilitation Outcome Measurement",
    description: "Standardized functional outcome measure collection",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Outcome Measurement", height: "60px" },
      { type: "form", label: "Outcome Measure Collection", content: "Standardized functional independence and discipline-specific measures" },
      { type: "summary", label: "Data Validation Summary", content: "Completeness and consistency validation results" },
      { type: "table", label: "Outcome Measure Table", content: "Collected outcome measures by patient and discipline" },
      { type: "section", label: "Missing Data Alerts", content: "Incomplete or overdue outcome measurements" },
    ],
    primaryActions: ["Validate Data"],
    secondaryActions: ["Request Missing Measure"],
  },

  {
    screenId: "rehab-benchmark-dashboard",
    title: "Rehabilitation Benchmark Dashboard",
    description: "Benchmark rehabilitation outcomes",
    layout: "two-column",
    elements: [
      { type: "header", label: "Rehabilitation Benchmark Dashboard", height: "60px" },
      { type: "table", label: "Benchmark Comparison Table", content: "Performance against approved organizational and evidence-based benchmarks" },
      { type: "summary", label: "Discipline Performance Summary", content: "Outcome performance by rehabilitation discipline" },
      { type: "list", label: "Improvement Opportunities", items: ["Opportunity", "Impact", "Owner"] },
      { type: "section", label: "Benchmark Trend", content: "Historical benchmark performance over time" },
    ],
    primaryActions: ["Publish Benchmark Report"],
    secondaryActions: ["Flag Quality Initiative"],
  },

  {
    screenId: "prom-prem-portal",
    title: "PROM/PREM Portal",
    description: "Secure patient-reported outcome and experience measures",
    layout: "single",
    elements: [
      { type: "header", label: "PROM/PREM Portal", height: "60px" },
      { type: "form", label: "PROM Questionnaire", content: "Patient-reported functional and quality-of-life questionnaire" },
      { type: "form", label: "PREM Questionnaire", content: "Patient-reported experience and satisfaction questionnaire" },
      { type: "summary", label: "Response Completion Summary", content: "Questionnaire completion rate and response trends" },
      { type: "list", label: "Outstanding Invitations", items: ["Patient", "Invited", "Status"] },
    ],
    primaryActions: ["Submit Response"],
    secondaryActions: ["Send Reminder"],
  },

  {
    screenId: "executive-rehabilitation-dashboard",
    title: "Executive Rehabilitation Dashboard",
    description: "Consolidated enterprise rehabilitation performance for leadership",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Rehabilitation Dashboard", height: "60px" },
      { type: "summary", label: "Executive KPI Summary", content: "Referral volumes, waiting times, and discipline utilization" },
      { type: "table", label: "Capacity Utilization Table", content: "Therapist capacity utilization by discipline and facility" },
      { type: "section", label: "Outcome Performance Panel", content: "Functional outcome and quality performance indicators" },
      { type: "section", label: "Strategic Alerts", content: "KPI threshold breaches requiring executive attention" },
    ],
    primaryActions: ["Export Executive Summary"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "social-work-referral-intake",
    title: "Social Work Referral Intake",
    description: "Submit a social work referral",
    layout: "two-column",
    elements: [
      { type: "header", label: "Social Work Referral Intake", height: "60px" },
      { type: "form", label: "Referral Form", content: "Referral reason, urgency, and referring department" },
      { type: "list", label: "Supporting Documentation", items: ["Clinical Note", "Screening Result"] },
      { type: "section", label: "Safeguarding Indicators", content: "Safeguarding concerns flagged at submission" },
      { type: "summary", label: "Referral Status Summary", content: "Submission and acknowledgement status" },
    ],
    primaryActions: ["Submit Referral"],
    secondaryActions: ["Flag Safeguarding Concern"],
  },

  {
    screenId: "social-work-referral-triage-dashboard",
    title: "Social Work Referral Triage Dashboard",
    description: "Prioritize incoming social work referrals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Social Work Referral Triage Dashboard", height: "60px" },
      { type: "table", label: "Triage Worklist", content: "Pending referrals ranked by urgency and SLA" },
      { type: "form", label: "Completeness Review", content: "Referral completeness and required-documentation check" },
      { type: "summary", label: "Priority Summary", content: "Referral volume by priority category" },
      { type: "section", label: "Duplicate Referral Alerts", content: "Existing open referrals for the same patient" },
    ],
    primaryActions: ["Assign Priority"],
    secondaryActions: ["Return Incomplete Referral"],
  },

  {
    screenId: "safeguarding-escalation-console",
    title: "Safeguarding Escalation Console",
    description: "Escalate urgent safeguarding cases",
    layout: "two-column",
    elements: [
      { type: "header", label: "Safeguarding Escalation Console", height: "60px" },
      { type: "table", label: "Safeguarding Case Queue", content: "Active safeguarding cases requiring urgent action" },
      { type: "form", label: "Escalation Workflow", content: "Escalation pathway to safeguarding leadership and external agencies" },
      { type: "section", label: "Case Notes Timeline", content: "Chronological safeguarding case documentation" },
      { type: "summary", label: "External Agency Coordination", content: "Police, child protection, and adult safeguarding agency coordination status" },
    ],
    primaryActions: ["Escalate Case"],
    secondaryActions: ["Document Action"],
  },

  {
    screenId: "social-work-referral-tracking",
    title: "Social Work Referral Tracking",
    description: "Track referral progress from submission to disposition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Social Work Referral Tracking", height: "60px" },
      { type: "section", label: "Referral Lifecycle Timeline", content: "Submission, validation, triage, assignment, and disposition milestones" },
      { type: "section", label: "Aging Referrals", content: "Referrals exceeding organizational response times" },
      { type: "summary", label: "Disposition Summary", content: "Accepted, redirected, and closed referral outcomes" },
      { type: "table", label: "Supervisor Review Queue", content: "Referrals requiring supervisor review" },
    ],
    primaryActions: ["Close Referral"],
    secondaryActions: ["Escalate Referral"],
  },

  {
    screenId: "psychosocial-assessment-workspace",
    title: "Psychosocial Assessment Workspace",
    description: "Comprehensive psychosocial assessment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Psychosocial Assessment Workspace", height: "60px" },
      { type: "form", label: "Psychosocial Assessment Form", content: "Emotional status, coping mechanisms, and behavioral concerns" },
      { type: "section", label: "Family & Social Support Panel", content: "Family relationships, caregiver availability, and community support" },
      { type: "summary", label: "Risk Assessment Summary", content: "Psychosocial and safety risk classification" },
      { type: "section", label: "Assessment History", content: "Previous psychosocial assessments for the patient" },
    ],
    primaryActions: ["Complete Assessment"],
    secondaryActions: ["Flag Crisis Risk"],
  },

  {
    screenId: "counseling-care-plan",
    title: "Counseling Care Plan",
    description: "Individualized counseling goals and plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Counseling Care Plan", height: "60px" },
      { type: "form", label: "Counseling Plan Composer", content: "Counseling goals, session frequency, and intervention approach" },
      { type: "section", label: "Crisis Management Plan", content: "Documented safety and crisis response plan where applicable" },
      { type: "summary", label: "Family Involvement Summary", content: "Planned family and caregiver counseling involvement" },
      { type: "list", label: "Follow-Up Schedule", items: ["Session", "Date", "Focus"] },
    ],
    primaryActions: ["Finalize Plan"],
    secondaryActions: ["Refer to Psychiatry"],
  },

  {
    screenId: "counseling-session-documentation",
    title: "Counseling Session Documentation",
    description: "Document counseling sessions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Counseling Session Documentation", height: "60px" },
      { type: "form", label: "Session Note Composer", content: "Interventions delivered and patient/family response" },
      { type: "summary", label: "Psychosocial Progress Summary", content: "Emotional well-being and goal achievement trend" },
      { type: "section", label: "Session History", content: "Chronological counseling session record" },
      { type: "section", label: "Risk Reassessment Alerts", content: "Deterioration or new risk factors identified during sessions" },
    ],
    primaryActions: ["Save Session Note"],
    secondaryActions: ["Schedule Follow-Up"],
  },

  {
    screenId: "crisis-intervention-console",
    title: "Crisis Intervention Console",
    description: "Coordinate immediate multidisciplinary crisis response",
    layout: "two-column",
    elements: [
      { type: "header", label: "Crisis Intervention Console", height: "60px" },
      { type: "table", label: "Active Crisis Queue", content: "Patients currently requiring crisis intervention" },
      { type: "form", label: "Safety Plan Composer", content: "Documented safety plan and immediate risk mitigation" },
      { type: "section", label: "Multidisciplinary Response Panel", content: "Coordinated response across counseling, psychiatry, and chaplaincy" },
      { type: "summary", label: "Crisis Resolution Summary", content: "Outcome and follow-up status of the crisis intervention" },
    ],
    primaryActions: ["Activate Crisis Response"],
    secondaryActions: ["Close Crisis Episode"],
  },

  {
    screenId: "financial-assistance-eligibility-assessment",
    title: "Financial Assistance Eligibility Assessment",
    description: "Determine eligibility for assistance programs",
    layout: "two-column",
    elements: [
      { type: "header", label: "Financial Assistance Eligibility Assessment", height: "60px" },
      { type: "form", label: "Eligibility Assessment Form", content: "Income, household, and insurance information" },
      { type: "summary", label: "Eligible Programs Summary", content: "Programs the patient qualifies for based on assessment" },
      { type: "list", label: "Required Documentation Checklist", items: ["Document", "Status"] },
      { type: "section", label: "Eligibility Decision Log", content: "History of eligibility determinations" },
    ],
    primaryActions: ["Confirm Eligibility"],
    secondaryActions: ["Request Additional Documentation"],
  },

  {
    screenId: "community-resource-matching",
    title: "Community Resource Matching",
    description: "Match patients with community resources",
    layout: "two-column",
    elements: [
      { type: "header", label: "Community Resource Matching", height: "60px" },
      { type: "table", label: "Resource Directory", content: "Searchable community organizations, NGOs, and government services" },
      { type: "list", label: "Matched Recommendations", items: ["Resource", "Eligibility", "Capacity"] },
      { type: "form", label: "Referral Composer", content: "Community resource referral submission" },
      { type: "summary", label: "Resource Capacity Summary", content: "Current capacity and eligibility notes for matched resources" },
    ],
    primaryActions: ["Submit Referral"],
    secondaryActions: ["Save Shortlist"],
  },

  {
    screenId: "assistance-application-tracking",
    title: "Assistance Application Tracking",
    description: "Track financial assistance applications",
    layout: "two-column",
    elements: [
      { type: "header", label: "Assistance Application Tracking", height: "60px" },
      { type: "table", label: "Application Pipeline", content: "Applications by stage from submission to approval" },
      { type: "section", label: "Pending Approvals", content: "Applications awaiting financial approval" },
      { type: "section", label: "Application Timeline", content: "Milestones from submission through completion" },
      { type: "summary", label: "Funding Utilization Summary", content: "Available funding and utilization by program" },
    ],
    primaryActions: ["Approve Application"],
    secondaryActions: ["Deny Application"],
  },

  {
    screenId: "assistance-monitoring-dashboard",
    title: "Assistance Monitoring Dashboard",
    description: "Monitor active assistance and community services",
    layout: "two-column",
    elements: [
      { type: "header", label: "Assistance Monitoring Dashboard", height: "60px" },
      { type: "table", label: "Active Assistance Cases", content: "Patients currently receiving financial or community assistance" },
      { type: "summary", label: "Utilization Tracking", content: "Service utilization against the assistance plan" },
      { type: "section", label: "Unmet Needs Alerts", content: "Remaining unresolved social or financial needs" },
      { type: "section", label: "Case Closure History", content: "Completed assistance episodes and outcomes" },
    ],
    primaryActions: ["Close Case"],
    secondaryActions: ["Coordinate Additional Service"],
  },

  {
    screenId: "transition-risk-assessment",
    title: "Transition Risk Assessment",
    description: "Assess transitional care risk",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transition Risk Assessment", height: "60px" },
      { type: "form", label: "Transition Risk Form", content: "Clinical stability, functional status, and caregiver readiness" },
      { type: "summary", label: "Medication Reconciliation Status", content: "Medication reconciliation completion status" },
      { type: "section", label: "High-Risk Flags", content: "Patients flagged for high transition risk" },
      { type: "section", label: "Risk Assessment History", content: "Previous transition risk assessments" },
    ],
    primaryActions: ["Confirm Risk Level"],
    secondaryActions: ["Request Enhanced Support"],
  },

  {
    screenId: "transition-care-plan-composer",
    title: "Transition Care Plan Composer",
    description: "Compose a multidisciplinary transition care plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transition Care Plan Composer", height: "60px" },
      { type: "form", label: "Transition Plan Composer", content: "Follow-up appointments, medication management, and monitoring schedule" },
      { type: "list", label: "Responsibility Assignment", items: ["Activity", "Owner", "Due Date"] },
      { type: "section", label: "Escalation Criteria Panel", content: "Defined escalation criteria for post-transition deterioration" },
      { type: "summary", label: "Plan Approval Summary", content: "Transition plan approval and sign-off status" },
    ],
    primaryActions: ["Approve Plan"],
    secondaryActions: ["Revise Plan"],
  },

  {
    screenId: "transition-service-coordination",
    title: "Transition Service Coordination",
    description: "Coordinate downstream transition services",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transition Service Coordination", height: "60px" },
      { type: "list", label: "Service Coordination Checklist", items: ["Appointment", "Referral", "Transport"] },
      { type: "form", label: "Receiving Provider Handoff", content: "Clinical information shared with the receiving provider" },
      { type: "summary", label: "Coordination Status Summary", content: "Overall readiness of the transition" },
      { type: "section", label: "Outstanding Coordination Items", content: "Unresolved items blocking a safe transition" },
    ],
    primaryActions: ["Confirm Transition Readiness"],
    secondaryActions: ["Notify Receiving Provider"],
  },

  {
    screenId: "post-transition-follow-up",
    title: "Post-Transition Follow-Up",
    description: "Monitor and resolve post-transition care gaps",
    layout: "two-column",
    elements: [
      { type: "header", label: "Post-Transition Follow-Up", height: "60px" },
      { type: "table", label: "Follow-Up Worklist", content: "Patients due for post-transition follow-up contact" },
      { type: "section", label: "Care Gap Alerts", content: "Missed appointments, medication issues, or clinical deterioration" },
      { type: "summary", label: "Follow-Up Outcome Summary", content: "Transition success and readmission avoidance indicators" },
      { type: "section", label: "Episode Timeline", content: "Complete transitional care episode history" },
    ],
    primaryActions: ["Resolve Care Gap"],
    secondaryActions: ["Close Episode"],
  },

  {
    screenId: "ltc-home-care-enrollment",
    title: "Long-Term & Home Care Enrollment",
    description: "Enroll a patient into home or long-term care",
    layout: "two-column",
    elements: [
      { type: "header", label: "Long-Term & Home Care Enrollment", height: "60px" },
      { type: "form", label: "Enrollment Form", content: "Referral review, eligibility confirmation, and program selection" },
      { type: "summary", label: "Responsible Provider Assignment", content: "Assigned coordinator and responsible care providers" },
      { type: "list", label: "Equipment & Service Requirements", items: ["Item", "Status"] },
      { type: "section", label: "Enrollment Status History", content: "Enrollment decisions and status changes" },
    ],
    primaryActions: ["Confirm Enrollment"],
    secondaryActions: ["Decline Enrollment"],
  },

  {
    screenId: "longitudinal-care-coordination-plan",
    title: "Longitudinal Care Coordination Plan",
    description: "Ongoing longitudinal home and long-term care plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Longitudinal Care Coordination Plan", height: "60px" },
      { type: "form", label: "Care Plan Composer", content: "Nursing visits, physician reviews, therapy schedules, and monitoring" },
      { type: "section", label: "Remote Monitoring Panel", content: "Remote patient monitoring enrollment and thresholds" },
      { type: "section", label: "Emergency Escalation Plan", content: "Escalation pathway for clinical deterioration" },
      { type: "summary", label: "Outcome Goals Summary", content: "Longitudinal care outcome goals" },
    ],
    primaryActions: ["Approve Plan"],
    secondaryActions: ["Update Plan"],
  },

  {
    screenId: "home-service-scheduling-dashboard",
    title: "Home Service Scheduling Dashboard",
    description: "Coordinate scheduled home care service delivery",
    layout: "two-column",
    elements: [
      { type: "header", label: "Home Service Scheduling Dashboard", height: "60px" },
      { type: "table", label: "Upcoming Visit Schedule", content: "Scheduled nursing, therapy, and physician home visits" },
      { type: "section", label: "Missed Visit Alerts", content: "Missed or overdue home visits" },
      { type: "summary", label: "Equipment & Supply Status", content: "Home equipment delivery and supply status" },
      { type: "list", label: "Patient Concern Log", items: ["Concern", "Reported By", "Status"] },
    ],
    primaryActions: ["Confirm Visit Completion"],
    secondaryActions: ["Reschedule Visit"],
  },

  {
    screenId: "ltc-periodic-review",
    title: "Long-Term Care Periodic Review",
    description: "Periodic review of the longitudinal care plan",
    layout: "two-column",
    elements: [
      { type: "header", label: "Long-Term Care Periodic Review", height: "60px" },
      { type: "form", label: "Periodic Review Form", content: "Clinical progress, functional status, and caregiver burden review" },
      { type: "summary", label: "Service Adjustment Recommendations", content: "Recommended increase, reduction, or referral of services" },
      { type: "section", label: "Review History", content: "Chronological record of periodic reviews" },
      { type: "list", label: "Episode Conclusion Criteria", items: ["Criterion", "Status"] },
    ],
    primaryActions: ["Approve Service Adjustment"],
    secondaryActions: ["Conclude Care Episode"],
  },

  {
    screenId: "housekeeping-request-intake",
    title: "Housekeeping Request Intake",
    description: "Submit a housekeeping service request",
    layout: "two-column",
    elements: [
      { type: "header", label: "Housekeeping Request Intake", height: "60px" },
      { type: "form", label: "Request Form", content: "Room, cleaning category, priority, and special instructions" },
      { type: "section", label: "Location Details", content: "Building, floor, department, and bed number" },
      { type: "section", label: "Isolation & Biohazard Flags", content: "Isolation category and biohazard indicators" },
      { type: "summary", label: "Request Status Summary", content: "Submission and acknowledgement status" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Emergency Spill"],
  },

  {
    screenId: "housekeeping-request-prioritization",
    title: "Housekeeping Request Prioritization",
    description: "Prioritize pending housekeeping requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Housekeeping Request Prioritization", height: "60px" },
      { type: "table", label: "Prioritization Worklist", content: "Pending requests ranked by priority factors" },
      { type: "section", label: "Priority Rules Panel", content: "Discharge, isolation, and bed-demand priority rules" },
      { type: "summary", label: "SLA Summary", content: "Requests approaching or exceeding SLA targets" },
      { type: "section", label: "Duplicate Request Alerts", content: "Duplicate requests for the same room" },
    ],
    primaryActions: ["Confirm Priority"],
    secondaryActions: ["Merge Duplicate Request"],
  },

  {
    screenId: "housekeeping-assignment-dispatch",
    title: "Housekeeping Assignment & Dispatch",
    description: "Assign and dispatch housekeeping staff",
    layout: "two-column",
    elements: [
      { type: "header", label: "Housekeeping Assignment & Dispatch", height: "60px" },
      { type: "table", label: "Staff Availability", content: "Housekeeping staff workload and availability by zone" },
      { type: "summary", label: "Assignment Recommendation", content: "Suggested staff member based on proximity and competency" },
      { type: "form", label: "Dispatch Confirmation", content: "Confirm assignment and notify the assigned technician" },
      { type: "list", label: "Unassigned Queue", items: ["Request", "Room", "Priority"] },
    ],
    primaryActions: ["Confirm Dispatch"],
    secondaryActions: ["Reassign Request"],
  },

  {
    screenId: "housekeeping-quality-verification",
    title: "Housekeeping Quality Verification",
    description: "Verify housekeeping cleaning completion",
    layout: "two-column",
    elements: [
      { type: "header", label: "Housekeeping Quality Verification", height: "60px" },
      { type: "list", label: "Completion Checklist", items: ["Task", "Status"] },
      { type: "section", label: "Deficiency Alerts", content: "Quality deficiencies requiring rework" },
      { type: "summary", label: "Room Status Summary", content: "Room readiness and bed availability status" },
      { type: "section", label: "Request Closure History", content: "Completed and closed housekeeping requests" },
    ],
    primaryActions: ["Approve Completion"],
    secondaryActions: ["Request Rework"],
  },

  {
    screenId: "environmental-cleaning-schedule-management",
    title: "Environmental Cleaning Schedule Management",
    description: "Establish enterprise preventive cleaning schedules",
    layout: "two-column",
    elements: [
      { type: "header", label: "Environmental Cleaning Schedule Management", height: "60px" },
      { type: "form", label: "Cleaning Schedule Composer", content: "Cleaning frequency by room classification and risk" },
      { type: "section", label: "High-Risk Zone Priority", content: "ICU, OR, and isolation zones requiring enhanced frequency" },
      { type: "table", label: "Schedule Calendar", content: "Published cleaning schedule by area" },
      { type: "summary", label: "Schedule Compliance Summary", content: "Adherence to the published cleaning schedule" },
    ],
    primaryActions: ["Publish Schedule"],
    secondaryActions: ["Adjust Frequency"],
  },

  {
    screenId: "environmental-cleaning-execution-workspace",
    title: "Environmental Cleaning Execution Workspace",
    description: "Execute standardized cleaning protocols",
    layout: "two-column",
    elements: [
      { type: "header", label: "Environmental Cleaning Execution Workspace", height: "60px" },
      { type: "form", label: "Protocol Checklist", content: "Standard operating procedure checklist for the assigned area" },
      { type: "list", label: "Evidence Capture", items: ["Photo", "Timestamp"] },
      { type: "summary", label: "Cleaning Progress Summary", content: "Progress across the assigned cleaning zone" },
      { type: "section", label: "Protocol Library", content: "Reference protocols by room and risk classification" },
    ],
    primaryActions: ["Complete Task"],
    secondaryActions: ["Report Supply Shortage"],
  },

  {
    screenId: "environmental-cleaning-validation",
    title: "Environmental Cleaning Validation",
    description: "Validate cleaning quality objectively",
    layout: "two-column",
    elements: [
      { type: "header", label: "Environmental Cleaning Validation", height: "60px" },
      { type: "form", label: "Validation Method Selector", content: "ATP testing, UV marker, or supervisor inspection method" },
      { type: "table", label: "Validation Results", content: "Pass/fail results by validation method" },
      { type: "section", label: "Failed Validation Alerts", content: "Areas failing validation requiring re-cleaning" },
      { type: "section", label: "Validation History", content: "Historical validation results by area" },
    ],
    primaryActions: ["Record Result"],
    secondaryActions: ["Trigger Re-Cleaning"],
  },

  {
    screenId: "environmental-surveillance-dashboard",
    title: "Environmental Surveillance Dashboard",
    description: "Monitor environmental hygiene surveillance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Environmental Surveillance Dashboard", height: "60px" },
      { type: "summary", label: "Surveillance Trend Summary", content: "Compliance and contamination trend across facility zones" },
      { type: "section", label: "HAI Correlation Panel", content: "Correlation between environmental findings and HAI trends" },
      { type: "table", label: "High-Risk Area Table", content: "Areas with recurring deficiencies or elevated risk" },
      { type: "section", label: "Surveillance Alerts", content: "Emerging environmental risk signals" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Initiate Corrective Action"],
  },

  {
    screenId: "isolation-cleaning-protocol-selection",
    title: "Isolation Cleaning Protocol Selection",
    description: "Select organism-specific decontamination protocol",
    layout: "two-column",
    elements: [
      { type: "header", label: "Isolation Cleaning Protocol Selection", height: "60px" },
      { type: "form", label: "Isolation Category Selector", content: "Contact, droplet, airborne, or protective environment isolation type" },
      { type: "section", label: "Protocol Requirements", content: "Required PPE, disinfectants, and contact times" },
      { type: "summary", label: "Air Exchange Calculator", content: "Required air exchange interval for airborne isolation rooms" },
      { type: "section", label: "Assigned Technician Panel", content: "Technician competency and PPE certification status" },
    ],
    primaryActions: ["Confirm Protocol"],
    secondaryActions: ["Escalate Question"],
  },

  {
    screenId: "isolation-cleaning-execution-workspace",
    title: "Isolation Cleaning Execution Workspace",
    description: "Execute organism-specific terminal decontamination",
    layout: "two-column",
    elements: [
      { type: "header", label: "Isolation Cleaning Execution Workspace", height: "60px" },
      { type: "form", label: "Decontamination Checklist", content: "PPE donning, waste removal, disinfection, and UV-C steps" },
      { type: "summary", label: "Contact Time Tracker", content: "Disinfectant contact time countdown and confirmation" },
      { type: "list", label: "Evidence Capture", items: ["Photo", "Timestamp"] },
      { type: "section", label: "Airborne Waiting Period", content: "Required air clearance waiting period for airborne isolation" },
    ],
    primaryActions: ["Complete Decontamination"],
    secondaryActions: ["Report Exposure Incident"],
  },

  {
    screenId: "isolation-cleaning-validation",
    title: "Isolation Cleaning Validation",
    description: "Validate isolation decontamination",
    layout: "two-column",
    elements: [
      { type: "header", label: "Isolation Cleaning Validation", height: "60px" },
      { type: "list", label: "Validation Checklist", items: ["Item", "Status"] },
      { type: "table", label: "ATP Validation Results", content: "ATP hygiene monitoring test results" },
      { type: "section", label: "Failed Validation Alerts", content: "Rooms failing validation requiring corrective cleaning" },
      { type: "summary", label: "Clearance Summary", content: "Infection prevention clearance status" },
    ],
    primaryActions: ["Grant Clearance"],
    secondaryActions: ["Require Corrective Cleaning"],
  },

  {
    screenId: "isolation-room-release-console",
    title: "Isolation Room Release Console",
    description: "Release an isolation room for occupancy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Isolation Room Release Console", height: "60px" },
      { type: "list", label: "Release Checklist", items: ["Cleaning", "Air Clearance", "IPC Approval"] },
      { type: "summary", label: "Bed Availability Sync", content: "Bed management notification and availability update" },
      { type: "section", label: "Release History", content: "Chronological room release history" },
      { type: "table", label: "Pending Release Queue", content: "Isolation rooms awaiting release approval" },
    ],
    primaryActions: ["Release Room"],
    secondaryActions: ["Hold Room"],
  },

  {
    screenId: "waste-classification-segregation",
    title: "Waste Classification & Segregation",
    description: "Classify and segregate healthcare waste",
    layout: "two-column",
    elements: [
      { type: "header", label: "Waste Classification & Segregation", height: "60px" },
      { type: "section", label: "Waste Classification Guide", content: "Visual classification and color-coding guidance" },
      { type: "form", label: "Segregation Log", content: "Waste category, quantity, and source department" },
      { type: "section", label: "Segregation Error Alerts", content: "Contamination or misclassification alerts" },
      { type: "summary", label: "Generation Summary", content: "Waste generation volume by department and category" },
    ],
    primaryActions: ["Record Waste Generation"],
    secondaryActions: ["Flag Segregation Error"],
  },

  {
    screenId: "waste-collection-tracking",
    title: "Waste Collection Tracking",
    description: "Coordinate timely waste collection",
    layout: "two-column",
    elements: [
      { type: "header", label: "Waste Collection Tracking", height: "60px" },
      { type: "table", label: "Collection Schedule", content: "Pending and scheduled waste collections by department" },
      { type: "summary", label: "Container Capacity Tracker", content: "Sharps and waste container fill-level tracking" },
      { type: "list", label: "Route Assignment", items: ["Route", "Technician", "Stops"] },
      { type: "section", label: "Overfilled Container Alerts", content: "Containers approaching or exceeding capacity" },
    ],
    primaryActions: ["Confirm Collection"],
    secondaryActions: ["Request Emergency Pickup"],
  },

  {
    screenId: "waste-storage-management",
    title: "Waste Storage Management",
    description: "Manage temporary waste storage compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Waste Storage Management", height: "60px" },
      { type: "summary", label: "Storage Occupancy Summary", content: "Temporary storage capacity and occupancy by waste category" },
      { type: "table", label: "Storage Condition Monitoring", content: "Temperature and security condition monitoring where required" },
      { type: "section", label: "Storage Duration Alerts", content: "Waste approaching regulatory storage duration limits" },
      { type: "list", label: "Access Control Log", items: ["User", "Time", "Reason"] },
    ],
    primaryActions: ["Log Storage Inspection"],
    secondaryActions: ["Escalate Violation"],
  },

  {
    screenId: "waste-disposal-chain-of-custody",
    title: "Waste Disposal Chain of Custody",
    description: "Track waste from generation through final disposal",
    layout: "two-column",
    elements: [
      { type: "header", label: "Waste Disposal Chain of Custody", height: "60px" },
      { type: "section", label: "Chain of Custody Timeline", content: "Full custody trail from generation to disposal" },
      { type: "form", label: "Contractor Manifest", content: "Licensed contractor pickup and disposal manifest" },
      { type: "table", label: "Disposal Certificate Log", content: "Received disposal certificates by manifest" },
      { type: "summary", label: "Compliance Summary", content: "Regulatory and chain-of-custody compliance rate" },
    ],
    primaryActions: ["Confirm Disposal Certificate"],
    secondaryActions: ["Flag Manifest Discrepancy"],
  },

  {
    screenId: "room-turnover-orchestration-dashboard",
    title: "Room Turnover Orchestration Dashboard",
    description: "Orchestrate cross-department room turnover",
    layout: "two-column",
    elements: [
      { type: "header", label: "Room Turnover Orchestration Dashboard", height: "60px" },
      { type: "table", label: "Active Turnover Episodes", content: "Rooms currently undergoing turnover with elapsed time" },
      { type: "section", label: "Bottleneck Alerts", content: "Turnovers delayed beyond expected duration" },
      { type: "summary", label: "Turnover Performance Summary", content: "Average turnover time and bed idle time" },
      { type: "section", label: "Estimated Completion Panel", content: "Predicted completion time by active turnover" },
    ],
    primaryActions: ["Initiate Turnover"],
    secondaryActions: ["Escalate Delayed Turnover"],
  },

  {
    screenId: "turnover-task-assignment",
    title: "Turnover Task Assignment",
    description: "Coordinate cross-department turnover tasks",
    layout: "two-column",
    elements: [
      { type: "header", label: "Turnover Task Assignment", height: "60px" },
      { type: "table", label: "Turnover Task Board", content: "Housekeeping, maintenance, and equipment tasks by room" },
      { type: "form", label: "Task Assignment Form", content: "Assign a specific task to a technician or team" },
      { type: "summary", label: "Parallel Task Summary", content: "Tasks that can run concurrently to reduce turnover time" },
      { type: "section", label: "Task Dependency Panel", content: "Task sequencing and dependency constraints" },
    ],
    primaryActions: ["Assign Task"],
    secondaryActions: ["Mark Task Blocked"],
  },

  {
    screenId: "turnover-readiness-validation",
    title: "Turnover Readiness Validation",
    description: "Final multidisciplinary room readiness check",
    layout: "two-column",
    elements: [
      { type: "header", label: "Turnover Readiness Validation", height: "60px" },
      { type: "list", label: "Readiness Checklist", items: ["Cleaning", "Maintenance", "Equipment"] },
      { type: "form", label: "Clinical Readiness Confirmation", content: "Nursing confirmation of clinical readiness" },
      { type: "section", label: "Outstanding Deficiency Alerts", content: "Unresolved deficiencies blocking readiness" },
      { type: "summary", label: "Readiness Summary", content: "Overall room readiness status" },
    ],
    primaryActions: ["Confirm Room Ready"],
    secondaryActions: ["Flag Deficiency"],
  },

  {
    screenId: "bed-release-confirmation",
    title: "Bed Release Confirmation",
    description: "Release a ready room to bed management",
    layout: "two-column",
    elements: [
      { type: "header", label: "Bed Release Confirmation", height: "60px" },
      { type: "form", label: "Release Confirmation Form", content: "Final confirmation that the room is ready for occupancy" },
      { type: "summary", label: "Bed Availability Update", content: "Updated bed availability broadcast to bed management" },
      { type: "section", label: "Turnover Closure History", content: "Completed turnover episodes and durations" },
      { type: "table", label: "Pending Placement Queue", content: "Patients awaiting placement into the released room" },
    ],
    primaryActions: ["Release Bed"],
    secondaryActions: ["Notify Admission Team"],
  },

  {
    screenId: "evs-quality-audit-workspace",
    title: "EVS Quality Audit Workspace",
    description: "Conduct environmental services quality audits",
    layout: "two-column",
    elements: [
      { type: "header", label: "EVS Quality Audit Workspace", height: "60px" },
      { type: "form", label: "Audit Checklist", content: "Standardized environmental services audit checklist" },
      { type: "list", label: "Evidence Capture", items: ["Photo", "ATP Result"] },
      { type: "summary", label: "Audit Findings Summary", content: "Compliant and non-conforming findings" },
      { type: "section", label: "Audit History", content: "Historical audit results by department" },
    ],
    primaryActions: ["Submit Audit"],
    secondaryActions: ["Flag Critical Finding"],
  },

  {
    screenId: "evs-capa-management",
    title: "EVS CAPA Management",
    description: "Manage environmental services corrective actions",
    layout: "two-column",
    elements: [
      { type: "header", label: "EVS CAPA Management", height: "60px" },
      { type: "table", label: "CAPA Register", content: "Open corrective actions with owners and due dates" },
      { type: "form", label: "Root Cause Analysis", content: "Root cause documentation for significant findings" },
      { type: "summary", label: "Verification Status", content: "Effectiveness verification of completed CAPAs" },
      { type: "section", label: "Overdue CAPA Alerts", content: "Corrective actions past their due date" },
    ],
    primaryActions: ["Close CAPA"],
    secondaryActions: ["Escalate Overdue CAPA"],
  },

  {
    screenId: "evs-benchmark-dashboard",
    title: "EVS Benchmark Dashboard",
    description: "Benchmark environmental services performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "EVS Benchmark Dashboard", height: "60px" },
      { type: "table", label: "Benchmark Comparison Table", content: "Performance against organizational and regulatory benchmarks" },
      { type: "summary", label: "Department Performance Summary", content: "Compliance performance by department and shift" },
      { type: "list", label: "Improvement Opportunities", items: ["Opportunity", "Impact", "Owner"] },
      { type: "section", label: "Benchmark Trend", content: "Historical benchmark performance over time" },
    ],
    primaryActions: ["Publish Benchmark Report"],
    secondaryActions: ["Flag Improvement Initiative"],
  },

  {
    screenId: "executive-evs-dashboard",
    title: "Executive EVS Dashboard",
    description: "Consolidated enterprise environmental services performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive EVS Dashboard", height: "60px" },
      { type: "summary", label: "Executive KPI Summary", content: "Enterprise-wide cleaning, compliance, and quality KPIs" },
      { type: "table", label: "Operational Performance Table", content: "Turnover time, audit pass rate, and CAPA closure by facility" },
      { type: "section", label: "HAI & Compliance Panel", content: "HAI correlation and regulatory compliance indicators" },
      { type: "section", label: "Strategic Alerts", content: "KPI threshold breaches requiring executive attention" },
    ],
    primaryActions: ["Export Executive Summary"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "linen-inventory-dashboard",
    title: "Linen Inventory Dashboard",
    description: "Enterprise linen inventory visibility",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Inventory Dashboard", height: "60px" },
      { type: "summary", label: "Stock Level Overview", content: "Current stock levels by linen category and location" },
      { type: "section", label: "Shortage Alerts", content: "Departments below minimum inventory thresholds" },
      { type: "table", label: "Inventory Movement Log", content: "Recent receipts, issues, and transfers" },
      { type: "section", label: "Emergency Reserve Status", content: "Emergency stock reserve levels and activation status" },
    ],
    primaryActions: ["Trigger Replenishment"],
    secondaryActions: ["Activate Emergency Stock"],
  },

  {
    screenId: "linen-stock-receiving",
    title: "Linen Stock Receiving",
    description: "Verify and register incoming linen inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Stock Receiving", height: "60px" },
      { type: "form", label: "Receiving Form", content: "Quantity, item type, batch, and source of received linen" },
      { type: "list", label: "Quality Inspection Checklist", items: ["Damage", "Packaging", "Count"] },
      { type: "section", label: "Rejected Items Alerts", content: "Items failing receiving inspection" },
      { type: "summary", label: "Receiving Summary", content: "Accepted inventory registered this receiving cycle" },
    ],
    primaryActions: ["Accept Receipt"],
    secondaryActions: ["Reject Item"],
  },

  {
    screenId: "linen-distribution-planning",
    title: "Linen Distribution Planning",
    description: "Plan department linen allocation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Distribution Planning", height: "60px" },
      { type: "section", label: "Demand Forecast Panel", content: "Predicted linen demand by department and category" },
      { type: "form", label: "Allocation Plan Composer", content: "Planned allocation quantities by department" },
      { type: "summary", label: "Allocation Summary", content: "Planned versus historical consumption comparison" },
      { type: "section", label: "Imbalance Alerts", content: "Departments with persistent overstock or shortage" },
    ],
    primaryActions: ["Publish Allocation Plan"],
    secondaryActions: ["Adjust Allocation"],
  },

  {
    screenId: "linen-inventory-reconciliation",
    title: "Linen Inventory Reconciliation",
    description: "Reconcile linen inventory counts",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Inventory Reconciliation", height: "60px" },
      { type: "table", label: "Cycle Count Worklist", content: "Scheduled and in-progress inventory counts" },
      { type: "form", label: "Variance Investigation", content: "Discrepancies between recorded and counted inventory" },
      { type: "summary", label: "Reconciliation Summary", content: "Reconciliation accuracy and adjustment totals" },
      { type: "section", label: "Adjustment History", content: "Historical inventory adjustments and approvals" },
    ],
    primaryActions: ["Approve Adjustment"],
    secondaryActions: ["Flag for Investigation"],
  },

  {
    screenId: "soiled-linen-receiving-sorting",
    title: "Soiled Linen Receiving & Sorting",
    description: "Sort soiled linen into processing batches",
    layout: "two-column",
    elements: [
      { type: "header", label: "Soiled Linen Receiving & Sorting", height: "60px" },
      { type: "form", label: "Receiving Log", content: "Soiled linen received by source department and weight" },
      { type: "list", label: "Sorting Classification", items: ["Linen Type", "Contamination Level", "Wash Program"] },
      { type: "section", label: "Isolation Linen Alerts", content: "Linen requiring dedicated isolation processing" },
      { type: "summary", label: "Batch Summary", content: "Processing batches created from this sorting cycle" },
    ],
    primaryActions: ["Create Processing Batch"],
    secondaryActions: ["Flag Contamination Concern"],
  },

  {
    screenId: "laundry-wash-cycle-execution",
    title: "Laundry Wash Cycle Execution",
    description: "Execute standardized wash cycles",
    layout: "two-column",
    elements: [
      { type: "header", label: "Laundry Wash Cycle Execution", height: "60px" },
      { type: "form", label: "Wash Cycle Parameters", content: "Temperature, chemical, and cycle time parameters by batch type" },
      { type: "summary", label: "Cycle Progress Tracker", content: "Real-time progress of active wash cycles" },
      { type: "section", label: "Equipment Status Panel", content: "Washer and dryer availability and health" },
      { type: "section", label: "Cycle Exception Alerts", content: "Wash cycle failures or parameter deviations" },
    ],
    primaryActions: ["Start Wash Cycle"],
    secondaryActions: ["Abort Cycle"],
  },

  {
    screenId: "laundry-quality-inspection",
    title: "Laundry Quality Inspection",
    description: "Inspect processed linen quality",
    layout: "two-column",
    elements: [
      { type: "header", label: "Laundry Quality Inspection", height: "60px" },
      { type: "list", label: "Inspection Checklist", items: ["Cleanliness", "Damage", "Staining"] },
      { type: "section", label: "Rejected Batch Alerts", content: "Batches failing inspection requiring rewash or repair" },
      { type: "summary", label: "Inspection Results Summary", content: "First-pass quality rate for the shift" },
      { type: "section", label: "Inspection History", content: "Historical inspection results by batch" },
    ],
    primaryActions: ["Approve Batch"],
    secondaryActions: ["Reject for Rewash"],
  },

  {
    screenId: "clean-linen-release-management",
    title: "Clean Linen Release Management",
    description: "Release clean linen batches to inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Clean Linen Release Management", height: "60px" },
      { type: "list", label: "Release Checklist", items: ["Packaging", "Labeling", "Quality Approval"] },
      { type: "form", label: "Destination Routing", content: "Warehouse storage or direct department replenishment routing" },
      { type: "summary", label: "Release Summary", content: "Batches released and quantities by linen category" },
      { type: "section", label: "Traceability Log", content: "Batch traceability from processing through release" },
    ],
    primaryActions: ["Release Batch"],
    secondaryActions: ["Hold Batch"],
  },

  {
    screenId: "linen-delivery-scheduling",
    title: "Linen Delivery Scheduling",
    description: "Plan daily linen delivery routes",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Delivery Scheduling", height: "60px" },
      { type: "table", label: "Delivery Route Planner", content: "Optimized delivery sequence by department and priority" },
      { type: "section", label: "Priority Deliveries", content: "Emergency and operating room linen requests requiring priority handling" },
      { type: "summary", label: "Delivery Schedule Summary", content: "Planned deliveries for the current shift" },
      { type: "section", label: "Route Timeline", content: "Delivery windows across the enterprise" },
    ],
    primaryActions: ["Publish Delivery Schedule"],
    secondaryActions: ["Reprioritize Delivery"],
  },

  {
    screenId: "exchange-cart-tracking",
    title: "Exchange Cart Tracking",
    description: "Track exchange cart location and condition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Exchange Cart Tracking", height: "60px" },
      { type: "table", label: "Cart Location Map", content: "Current cart locations across the facility" },
      { type: "list", label: "Cart Condition Log", items: ["Cart ID", "Condition", "Last Serviced"] },
      { type: "summary", label: "Turnaround Summary", content: "Average exchange cart turnaround time" },
      { type: "section", label: "Missing Cart Alerts", content: "Carts overdue for return or unaccounted for" },
    ],
    primaryActions: ["Confirm Cart Exchange"],
    secondaryActions: ["Report Missing Cart"],
  },

  {
    screenId: "soiled-linen-collection-routes",
    title: "Soiled Linen Collection Routes",
    description: "Coordinate soiled linen collection",
    layout: "two-column",
    elements: [
      { type: "header", label: "Soiled Linen Collection Routes", height: "60px" },
      { type: "table", label: "Collection Route Planner", content: "Optimized soiled linen collection routes and schedule" },
      { type: "list", label: "Isolation Segregation Checklist", items: ["Bag Type", "Label", "Verified"] },
      { type: "summary", label: "Collection Weight Log", content: "Collected linen weight by department and route" },
      { type: "section", label: "Delayed Collection Alerts", content: "Departments with overdue soiled linen collection" },
    ],
    primaryActions: ["Confirm Collection"],
    secondaryActions: ["Escalate Delayed Collection"],
  },

  {
    screenId: "linen-logistics-performance-dashboard",
    title: "Linen Logistics Performance Dashboard",
    description: "Enterprise linen logistics performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Logistics Performance Dashboard", height: "60px" },
      { type: "summary", label: "Logistics KPI Summary", content: "On-time delivery, collection compliance, and route efficiency" },
      { type: "table", label: "Department Performance Table", content: "Delivery and collection performance by department" },
      { type: "section", label: "Operational Bottleneck Alerts", content: "Recurring delivery or collection delays" },
      { type: "section", label: "Performance Trend", content: "Logistics performance trend over time" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Flag Operational Issue"],
  },

  {
    screenId: "contaminated-linen-classification",
    title: "Contaminated Linen Classification",
    description: "Classify contaminated linen at point of generation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Contaminated Linen Classification", height: "60px" },
      { type: "form", label: "Contamination Classification Form", content: "Biological, chemical, cytotoxic, or radioactive contamination classification" },
      { type: "section", label: "Handling Requirements Panel", content: "Required PPE, containment, and labeling for the classification" },
      { type: "section", label: "Classification History", content: "Recent contaminated linen classification events" },
      { type: "section", label: "High-Hazard Alerts", content: "Radioactive or highly infectious contamination requiring immediate escalation" },
    ],
    primaryActions: ["Confirm Classification"],
    secondaryActions: ["Escalate High-Hazard Case"],
  },

  {
    screenId: "contaminated-linen-containment-transport",
    title: "Contaminated Linen Containment & Transport",
    description: "Contain and transport contaminated linen safely",
    layout: "two-column",
    elements: [
      { type: "header", label: "Contaminated Linen Containment & Transport", height: "60px" },
      { type: "list", label: "Containment Checklist", items: ["PPE", "Bagging", "Labeling"] },
      { type: "section", label: "Chain of Custody Log", content: "Custody transfer events from collection to receiving" },
      { type: "section", label: "Transport Route Panel", content: "Dedicated transport route and receiving personnel notification" },
      { type: "section", label: "Spill Incident Alerts", content: "Containment failures or spills during transport" },
    ],
    primaryActions: ["Confirm Safe Transport"],
    secondaryActions: ["Report Spill Incident"],
  },

  {
    screenId: "contaminated-linen-processing-determination",
    title: "Contaminated Linen Processing Determination",
    description: "Determine safe disposition of contaminated linen",
    layout: "two-column",
    elements: [
      { type: "header", label: "Contaminated Linen Processing Determination", height: "60px" },
      { type: "form", label: "Disposition Decision Form", content: "Specialized laundering, sterilization, retirement, or disposal decision" },
      { type: "summary", label: "Receiving Evaluation Summary", content: "Contamination classification and processing recommendation" },
      { type: "table", label: "Pending Determination Queue", content: "Contaminated linen awaiting processing determination" },
      { type: "section", label: "Disposal Authorization Alerts", content: "Items requiring disposal authorization before proceeding" },
    ],
    primaryActions: ["Confirm Determination"],
    secondaryActions: ["Authorize Disposal"],
  },

  {
    screenId: "contaminated-linen-exposure-management",
    title: "Contaminated Linen Exposure Management",
    description: "Manage staff exposure incidents",
    layout: "two-column",
    elements: [
      { type: "header", label: "Contaminated Linen Exposure Management", height: "60px" },
      { type: "form", label: "Exposure Incident Form", content: "Exposure event details and affected staff member" },
      { type: "section", label: "Linked Linen Episode", content: "Contaminated linen episode associated with the exposure" },
      { type: "list", label: "Corrective Action Tracker", items: ["Action", "Owner", "Status"] },
      { type: "summary", label: "Exposure Trend Summary", content: "Exposure incident trends across departments" },
    ],
    primaryActions: ["Document Follow-Up"],
    secondaryActions: ["Close Case"],
  },

  {
    screenId: "linen-asset-registration",
    title: "Linen Asset Registration",
    description: "Register a reusable linen asset",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Asset Registration", height: "60px" },
      { type: "form", label: "Asset Registration Form", content: "Category, procurement date, manufacturer, and expected lifespan" },
      { type: "section", label: "Asset Identifier Panel", content: "Batch, RFID, or barcode identifier assignment" },
      { type: "summary", label: "Registration Summary", content: "Assets registered in the current procurement batch" },
      { type: "section", label: "Registration History", content: "Historical asset registration activity" },
    ],
    primaryActions: ["Confirm Registration"],
    secondaryActions: ["Assign Identifier"],
  },

  {
    screenId: "linen-utilization-tracking",
    title: "Linen Utilization Tracking",
    description: "Track linen asset operational utilization",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Utilization Tracking", height: "60px" },
      { type: "table", label: "Utilization Event Log", content: "Wash cycles, distributions, and department assignments" },
      { type: "summary", label: "Wash Cycle Count Summary", content: "Cumulative wash cycle count against expected lifespan" },
      { type: "section", label: "High-Utilization Alerts", content: "Assets approaching lifecycle wash-cycle thresholds" },
      { type: "section", label: "Department Usage Panel", content: "Utilization frequency by department" },
    ],
    primaryActions: ["Log Utilization Event"],
    secondaryActions: ["Flag Lifecycle Threshold"],
  },

  {
    screenId: "linen-condition-repair-assessment",
    title: "Linen Condition & Repair Assessment",
    description: "Assess linen condition and repair decisions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Condition & Repair Assessment", height: "60px" },
      { type: "form", label: "Condition Assessment Form", content: "Fabric integrity, wear, tears, and staining evaluation" },
      { type: "table", label: "Repair Cost Comparison", content: "Repair cost versus replacement cost and remaining life" },
      { type: "summary", label: "Disposition Summary", content: "Continue use, repair, restrict, or retire recommendation" },
      { type: "list", label: "Retirement Queue", items: ["Asset", "Reason", "Status"] },
    ],
    primaryActions: ["Approve Repair"],
    secondaryActions: ["Retire Asset"],
  },

  {
    screenId: "linen-sustainability-dashboard",
    title: "Linen Sustainability Dashboard",
    description: "Enterprise linen lifecycle and sustainability performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Linen Sustainability Dashboard", height: "60px" },
      { type: "summary", label: "Lifecycle Cost Summary", content: "Total cost of ownership across the linen fleet" },
      { type: "table", label: "Sustainability Metrics Table", content: "Reuse rate, recycling rate, and waste diversion by category" },
      { type: "section", label: "Replacement Forecast Panel", content: "Forecasted replacement demand based on lifecycle analytics" },
      { type: "section", label: "Strategic Alerts", content: "Sustainability targets at risk of being missed" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "medical-equipment-registration",
    title: "Medical Equipment Registration",
    description: "Register a new medical equipment asset",
    layout: "two-column",
    elements: [
      { type: "header", label: "Medical Equipment Registration", height: "60px" },
      { type: "form", label: "Equipment Registration Form", content: "Model, serial number, manufacturer, and risk classification" },
      { type: "section", label: "Asset Tag Panel", content: "Barcode or RFID asset tag assignment" },
      { type: "summary", label: "Registration Summary", content: "Equipment registered in the current intake batch" },
      { type: "section", label: "Registration History", content: "Historical equipment registration activity" },
    ],
    primaryActions: ["Confirm Registration"],
    secondaryActions: ["Assign Asset Tag"],
  },

  {
    screenId: "equipment-commissioning-workspace",
    title: "Equipment Commissioning Workspace",
    description: "Verify acceptance testing before an asset enters service",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Commissioning Workspace", height: "60px" },
      { type: "form", label: "Acceptance Test Checklist", content: "Incoming inspection and functional acceptance test items" },
      { type: "summary", label: "Commissioning Status Panel", content: "Pass, fail, or pending status by test item" },
      { type: "section", label: "Vendor Documentation", content: "Manuals, warranty, and service contract records" },
      { type: "section", label: "Commissioning History", content: "Prior commissioning activity for the asset" },
    ],
    primaryActions: ["Approve for Service"],
    secondaryActions: ["Flag Issue"],
  },

  {
    screenId: "equipment-deployment-tracking",
    title: "Equipment Deployment Tracking",
    description: "Track department location and custodian of equipment assets",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Deployment Tracking", height: "60px" },
      { type: "table", label: "Deployment Location Table", content: "Current department, room, and custodian by asset" },
      { type: "search", label: "Deployment Search", content: "Search assets by tag, serial, or department" },
      { type: "section", label: "Relocation Panel", content: "In-progress asset relocation requests" },
      { type: "section", label: "Deployment History", content: "Historical department transfers for an asset" },
    ],
    primaryActions: ["Record Relocation"],
    secondaryActions: ["Update Custodian"],
  },

  {
    screenId: "equipment-replacement-planning",
    title: "Equipment Replacement Planning",
    description: "Plan capital replacement of aging medical equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Replacement Planning", height: "60px" },
      { type: "table", label: "Replacement Priority List", content: "Assets ranked by age, reliability, and clinical risk" },
      { type: "summary", label: "Lifecycle Cost Summary", content: "Total cost of ownership versus replacement cost" },
      { type: "section", label: "Capital Budget Panel", content: "Available capital budget by fiscal year" },
      { type: "form", label: "Replacement Plan Form", content: "Proposed replacement timeline and justification" },
    ],
    primaryActions: ["Submit Replacement Plan"],
    secondaryActions: ["Defer Replacement"],
  },

  {
    screenId: "pm-schedule-management",
    title: "PM Schedule Management",
    description: "Manage preventive maintenance schedules for medical equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "PM Schedule Management", height: "60px" },
      { type: "table", label: "PM Schedule Table", content: "Asset, interval, and next due date" },
      { type: "section", label: "PM Schedule Filters", content: "Filter by department, equipment class, or overdue status" },
      { type: "section", label: "Overdue PM Alerts", content: "Assets past their scheduled maintenance window" },
      { type: "form", label: "Schedule Assignment Form", content: "Assign or adjust a preventive maintenance interval" },
    ],
    primaryActions: ["Generate Work Orders"],
    secondaryActions: ["Adjust Interval"],
  },

  {
    screenId: "pm-work-order-execution",
    title: "PM Work Order Execution",
    description: "Execute a preventive maintenance work order",
    layout: "two-column",
    elements: [
      { type: "header", label: "PM Work Order Execution", height: "60px" },
      { type: "form", label: "PM Checklist", content: "Manufacturer-defined preventive maintenance checklist items" },
      { type: "section", label: "Work Order Details", content: "Asset, location, and assigned technician" },
      { type: "section", label: "Parts Consumed Panel", content: "Parts and consumables used during maintenance" },
      { type: "section", label: "Work Order History", content: "Prior maintenance activity for the asset" },
    ],
    primaryActions: ["Complete Work Order"],
    secondaryActions: ["Log Parts Used"],
  },

  {
    screenId: "pm-verification-workspace",
    title: "PM Verification Workspace",
    description: "Verify a completed preventive maintenance work order",
    layout: "two-column",
    elements: [
      { type: "header", label: "PM Verification Workspace", height: "60px" },
      { type: "form", label: "Verification Checklist", content: "Completeness and quality checks on submitted PM results" },
      { type: "summary", label: "Work Order Summary", content: "Submitted checklist results and technician notes" },
      { type: "section", label: "Verification Exceptions", content: "Incomplete or inconsistent checklist items" },
      { type: "section", label: "Verification History", content: "Prior verification outcomes for the asset" },
    ],
    primaryActions: ["Approve Closure"],
    secondaryActions: ["Return for Rework"],
  },

  {
    screenId: "pm-compliance-dashboard",
    title: "PM Compliance Dashboard",
    description: "Monitor enterprise preventive maintenance compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "PM Compliance Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Rate Summary", content: "Enterprise and departmental PM compliance rate" },
      { type: "table", label: "Compliance Trend Table", content: "Compliance rate trend by equipment class" },
      { type: "section", label: "Compliance Risk Alerts", content: "Equipment classes at risk of falling below target" },
      { type: "section", label: "Compliance Filters", content: "Filter by department, equipment class, or date range" },
    ],
    primaryActions: ["Export Compliance Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "equipment-failure-intake",
    title: "Equipment Failure Intake",
    description: "Log a medical equipment failure or malfunction report",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Failure Intake", height: "60px" },
      { type: "form", label: "Failure Report Form", content: "Asset, symptom, and clinical impact of the failure" },
      { type: "search", label: "Asset Lookup Panel", content: "Search and confirm the affected asset" },
      { type: "summary", label: "Urgency Classification", content: "Clinical urgency and patient safety impact rating" },
      { type: "section", label: "Intake History", content: "Prior failure reports for the asset" },
    ],
    primaryActions: ["Submit Failure Report"],
    secondaryActions: ["Flag Patient Safety Risk"],
  },

  {
    screenId: "failure-triage-dashboard",
    title: "Failure Triage Dashboard",
    description: "Triage incoming corrective maintenance reports",
    layout: "two-column",
    elements: [
      { type: "header", label: "Failure Triage Dashboard", height: "60px" },
      { type: "table", label: "Triage Queue Table", content: "Open failure reports ranked by urgency" },
      { type: "section", label: "Technician Availability Panel", content: "Available technicians by skill and location" },
      { type: "section", label: "Critical Failure Alerts", content: "Failures affecting life-support or critical-care equipment" },
      { type: "form", label: "Assignment Form", content: "Assign a technician and target response time" },
    ],
    primaryActions: ["Assign Technician"],
    secondaryActions: ["Escalate Failure"],
  },

  {
    screenId: "repair-execution-workspace",
    title: "Repair Execution Workspace",
    description: "Diagnose and repair a malfunctioning medical equipment asset",
    layout: "two-column",
    elements: [
      { type: "header", label: "Repair Execution Workspace", height: "60px" },
      { type: "form", label: "Diagnostic Notes", content: "Root cause diagnosis and troubleshooting steps" },
      { type: "section", label: "Repair Work Order Details", content: "Asset, failure report, and assigned technician" },
      { type: "section", label: "Parts & Labor Panel", content: "Parts consumed and labor hours logged" },
      { type: "section", label: "Repair History", content: "Prior repair activity for the asset" },
    ],
    primaryActions: ["Complete Repair"],
    secondaryActions: ["Request Parts"],
  },

  {
    screenId: "post-repair-validation",
    title: "Post-Repair Validation",
    description: "Validate repaired equipment before return to clinical service",
    layout: "two-column",
    elements: [
      { type: "header", label: "Post-Repair Validation", height: "60px" },
      { type: "form", label: "Validation Test Checklist", content: "Functional and electrical safety validation tests" },
      { type: "summary", label: "Repair Summary Panel", content: "Diagnosis, repair actions, and parts replaced" },
      { type: "section", label: "Validation Exceptions", content: "Failed validation tests requiring further repair" },
      { type: "section", label: "Validation History", content: "Prior validation outcomes for the asset" },
    ],
    primaryActions: ["Approve Return to Service"],
    secondaryActions: ["Return for Further Repair"],
  },

  {
    screenId: "calibration-schedule-management",
    title: "Calibration Schedule Management",
    description: "Manage calibration schedules and due dates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Calibration Schedule Management", height: "60px" },
      { type: "table", label: "Calibration Schedule Table", content: "Asset, calibration interval, and next due date" },
      { type: "section", label: "Calibration Schedule Filters", content: "Filter by department, equipment class, or overdue status" },
      { type: "section", label: "Overdue Calibration Alerts", content: "Assets past their scheduled calibration window" },
      { type: "form", label: "Calibration Assignment Form", content: "Assign or adjust a calibration interval" },
    ],
    primaryActions: ["Generate Calibration Orders"],
    secondaryActions: ["Adjust Interval"],
  },

  {
    screenId: "calibration-execution-workspace",
    title: "Calibration Execution Workspace",
    description: "Execute a calibration procedure and record measured deviation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Calibration Execution Workspace", height: "60px" },
      { type: "form", label: "Calibration Procedure Form", content: "Reference standard, measured values, and deviation tolerance" },
      { type: "section", label: "Calibration Order Details", content: "Asset, procedure, and assigned technician" },
      { type: "section", label: "Reference Standard Panel", content: "Reference instrument and its own calibration status" },
      { type: "section", label: "Calibration Execution History", content: "Prior calibration results for the asset" },
    ],
    primaryActions: ["Record Calibration Result"],
    secondaryActions: ["Flag Out of Tolerance"],
  },

  {
    screenId: "calibration-traceability-workspace",
    title: "Calibration Traceability Workspace",
    description: "Maintain metrology traceability chains",
    layout: "two-column",
    elements: [
      { type: "header", label: "Calibration Traceability Workspace", height: "60px" },
      { type: "table", label: "Traceability Chain Table", content: "Calibration result linked to reference standard and accreditation" },
      { type: "list", label: "Reference Standard Registry", content: "Registered reference standards and their accreditation status" },
      { type: "section", label: "Traceability Gap Alerts", content: "Calibration results missing a valid traceability link" },
      { type: "search", label: "Traceability Search", content: "Search traceability records by asset or standard" },
    ],
    primaryActions: ["Link Traceability Record"],
    secondaryActions: ["Resolve Gap"],
  },

  {
    screenId: "calibration-certificate-management",
    title: "Calibration Certificate Management",
    description: "Generate and archive calibration certificates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Calibration Certificate Management", height: "60px" },
      { type: "form", label: "Certificate Generation Form", content: "Certificate details drawn from the calibration result" },
      { type: "table", label: "Certificate Archive Table", content: "Archived certificates by asset and calibration date" },
      { type: "search", label: "Certificate Search", content: "Search certificates by asset, date, or technician" },
      { type: "section", label: "Expiring Certificate Alerts", content: "Certificates approaching expiration" },
    ],
    primaryActions: ["Issue Certificate"],
    secondaryActions: ["Download Certificate"],
  },

  {
    screenId: "safety-inspection-scheduling",
    title: "Safety Inspection Scheduling",
    description: "Schedule periodic electrical and functional safety inspections",
    layout: "two-column",
    elements: [
      { type: "header", label: "Safety Inspection Scheduling", height: "60px" },
      { type: "table", label: "Inspection Schedule Table", content: "Asset, inspection interval, and next due date" },
      { type: "section", label: "Inspection Schedule Filters", content: "Filter by department, equipment class, or overdue status" },
      { type: "section", label: "Overdue Inspection Alerts", content: "Assets past their scheduled safety inspection window" },
      { type: "form", label: "Inspection Assignment Form", content: "Assign or adjust a safety inspection interval" },
    ],
    primaryActions: ["Generate Inspection Orders"],
    secondaryActions: ["Adjust Interval"],
  },

  {
    screenId: "safety-inspection-execution-workspace",
    title: "Safety Inspection Execution Workspace",
    description: "Execute an electrical and functional safety inspection",
    layout: "two-column",
    elements: [
      { type: "header", label: "Safety Inspection Execution Workspace", height: "60px" },
      { type: "form", label: "Safety Test Checklist", content: "Electrical leakage, grounding, and functional test items" },
      { type: "section", label: "Inspection Order Details", content: "Asset, procedure, and assigned inspector" },
      { type: "section", label: "Test Instrument Panel", content: "Test instrument and its own calibration status" },
      { type: "section", label: "Inspection Execution History", content: "Prior safety inspection results for the asset" },
    ],
    primaryActions: ["Record Inspection Result"],
    secondaryActions: ["Flag Safety Failure"],
  },

  {
    screenId: "inspection-disposition-console",
    title: "Inspection Disposition Console",
    description: "Determine equipment disposition following a safety inspection",
    layout: "two-column",
    elements: [
      { type: "header", label: "Inspection Disposition Console", height: "60px" },
      { type: "form", label: "Disposition Decision Form", content: "Pass, quarantine, or remove from service decision and rationale" },
      { type: "summary", label: "Inspection Result Summary", content: "Safety test results supporting the disposition decision" },
      { type: "list", label: "Quarantine Queue", content: "Equipment currently quarantined pending resolution" },
      { type: "section", label: "Disposition History", content: "Prior disposition decisions for the asset" },
    ],
    primaryActions: ["Confirm Disposition"],
    secondaryActions: ["Release from Quarantine"],
  },

  {
    screenId: "nonconformance-management",
    title: "Nonconformance Management",
    description: "Track and resolve safety nonconformances",
    layout: "two-column",
    elements: [
      { type: "header", label: "Nonconformance Management", height: "60px" },
      { type: "table", label: "Nonconformance Table", content: "Open nonconformances by asset and severity" },
      { type: "form", label: "Corrective Action Form", content: "Root cause and corrective action plan" },
      { type: "section", label: "Regulatory Risk Alerts", content: "Nonconformances with regulatory reporting exposure" },
      { type: "section", label: "Nonconformance History", content: "Resolved nonconformance history for the asset" },
    ],
    primaryActions: ["Close Nonconformance"],
    secondaryActions: ["Escalate to Regulatory"],
  },

  {
    screenId: "equipment-utilization-dashboard",
    title: "Equipment Utilization Dashboard",
    description: "Monitor medical equipment utilization rates across departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Utilization Dashboard", height: "60px" },
      { type: "table", label: "Utilization Rate Table", content: "Utilization rate by asset and department" },
      { type: "summary", label: "Utilization Summary", content: "Fleet-wide utilization rate against target" },
      { type: "section", label: "Underutilization Alerts", content: "Assets significantly below target utilization" },
      { type: "section", label: "Utilization Filters", content: "Filter by department, equipment class, or date range" },
    ],
    primaryActions: ["Export Utilization Report"],
    secondaryActions: ["Flag for Reallocation"],
  },

  {
    screenId: "equipment-availability-locator",
    title: "Equipment Availability Locator",
    description: "Locate and reserve available medical equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Availability Locator", height: "60px" },
      { type: "search", label: "Availability Search", content: "Search available equipment by type and location" },
      { type: "table", label: "Availability Map Table", content: "Real-time location and availability status by asset" },
      { type: "form", label: "Reservation Form", content: "Reserve an available asset for a requesting department" },
      { type: "list", label: "Reservation Queue", content: "Active and upcoming equipment reservations" },
    ],
    primaryActions: ["Reserve Equipment"],
    secondaryActions: ["Cancel Reservation"],
  },

  {
    screenId: "fleet-optimization-workspace",
    title: "Fleet Optimization Workspace",
    description: "Analyze fleet size and redistribution opportunities",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fleet Optimization Workspace", height: "60px" },
      { type: "summary", label: "Fleet Sizing Analysis", content: "Recommended fleet size by equipment class and department" },
      { type: "table", label: "Redistribution Opportunities", content: "Assets recommended for transfer between departments" },
      { type: "section", label: "Rental vs. Purchase Panel", content: "Cost comparison of rental versus capital purchase" },
      { type: "form", label: "Optimization Scenario Form", content: "Model a fleet optimization scenario" },
    ],
    primaryActions: ["Approve Redistribution"],
    secondaryActions: ["Model Scenario"],
  },

  {
    screenId: "equipment-demand-forecasting",
    title: "Equipment Demand Forecasting",
    description: "Forecast future medical equipment demand",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Demand Forecasting", height: "60px" },
      { type: "summary", label: "Demand Forecast Chart", content: "Projected demand by equipment class over the planning horizon" },
      { type: "table", label: "Forecast Driver Table", content: "Utilization trend and capacity plan drivers behind the forecast" },
      { type: "section", label: "Forecast Scenario Panel", content: "Adjustable assumptions for demand scenarios" },
      { type: "section", label: "Forecast Filters", content: "Filter by department, equipment class, or time horizon" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Assumptions"],
  },

  {
    screenId: "biomedical-analytics-dashboard",
    title: "Biomedical Analytics Dashboard",
    description: "Enterprise view of maintenance workload, compliance, and cost performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Biomedical Analytics Dashboard", height: "60px" },
      { type: "summary", label: "Program Performance Summary", content: "PM compliance, mean repair time, and cost per asset" },
      { type: "table", label: "Workload Trend Table", content: "Maintenance workload trend by department and technician" },
      { type: "section", label: "Performance Alerts", content: "Metrics trending outside target thresholds" },
      { type: "section", label: "Analytics Filters", content: "Filter by department, equipment class, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "reliability-analytics-workspace",
    title: "Reliability Analytics Workspace",
    description: "Analyze equipment failure rates and MTBF",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reliability Analytics Workspace", height: "60px" },
      { type: "table", label: "MTBF Table", content: "Mean time between failures by equipment class" },
      { type: "summary", label: "Failure Trend Summary", content: "Failure rate trend across the fleet" },
      { type: "section", label: "Reliability Risk Alerts", content: "Equipment classes with declining reliability" },
      { type: "section", label: "Reliability Filters", content: "Filter by equipment class, manufacturer, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag for Replacement Review"],
  },

  {
    screenId: "vendor-performance-dashboard",
    title: "Vendor Performance Dashboard",
    description: "Evaluate equipment vendor and service contract performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Vendor Performance Dashboard", height: "60px" },
      { type: "table", label: "Vendor Scorecard Table", content: "Vendor performance scored on reliability, cost, and response time" },
      { type: "section", label: "Contract Summary Panel", content: "Active service contracts and renewal dates" },
      { type: "section", label: "Vendor Performance Alerts", content: "Vendors trending below contractual service levels" },
      { type: "search", label: "Vendor Search", content: "Search vendors by name or equipment class" },
    ],
    primaryActions: ["Export Scorecard"],
    secondaryActions: ["Flag Contract for Review"],
  },

  {
    screenId: "executive-biomedical-dashboard",
    title: "Executive Biomedical Dashboard",
    description: "Executive summary of biomedical engineering program performance and risk",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Biomedical Dashboard", height: "60px" },
      { type: "summary", label: "Executive Summary Panel", content: "Headline compliance, cost, and reliability metrics" },
      { type: "card", label: "Program Scorecard", content: "Program performance scored against enterprise targets" },
      { type: "section", label: "Risk Exposure Alerts", content: "Compliance or safety risks requiring executive attention" },
      { type: "section", label: "Strategic Initiatives Panel", content: "Active biomedical engineering strategic initiatives" },
    ],
    primaryActions: ["Publish Summary"],
    secondaryActions: ["Schedule Executive Briefing"],
  },

  {
    screenId: "facility-asset-registration",
    title: "Facility Asset Registration",
    description: "Register a building or building system asset",
    layout: "two-column",
    elements: [
      { type: "header", label: "Facility Asset Registration", height: "60px" },
      { type: "form", label: "Facility Asset Form", content: "Location, specification, installation date, and warranty details" },
      { type: "section", label: "Asset Tag Panel", content: "Barcode or asset tag assignment" },
      { type: "summary", label: "Registration Summary", content: "Assets registered in the current intake batch" },
      { type: "section", label: "Registration History", content: "Historical facility asset registration activity" },
    ],
    primaryActions: ["Confirm Registration"],
    secondaryActions: ["Assign Asset Tag"],
  },

  {
    screenId: "building-system-inventory",
    title: "Building System Inventory",
    description: "Inventory of HVAC, electrical, plumbing, and fire/life-safety systems",
    layout: "two-column",
    elements: [
      { type: "header", label: "Building System Inventory", height: "60px" },
      { type: "table", label: "System Inventory Table", content: "Building systems by building, floor, and system type" },
      { type: "search", label: "Inventory Search", content: "Search systems by building, floor, or system type" },
      { type: "summary", label: "Inventory Summary", content: "System counts by category and condition" },
      { type: "section", label: "Inventory Filters", content: "Filter by building, floor, or system category" },
    ],
    primaryActions: ["Export Inventory"],
    secondaryActions: ["Flag for Review"],
  },

  {
    screenId: "asset-condition-assessment",
    title: "Asset Condition Assessment",
    description: "Evaluate condition and remaining useful life of a facility asset",
    layout: "two-column",
    elements: [
      { type: "header", label: "Asset Condition Assessment", height: "60px" },
      { type: "form", label: "Condition Assessment Form", content: "Condition rating, deficiencies, and remaining useful life estimate" },
      { type: "section", label: "Asset Details Panel", content: "Asset specification, age, and maintenance history" },
      { type: "summary", label: "Condition Summary", content: "Condition ratings across the assessed asset portfolio" },
      { type: "section", label: "Assessment History", content: "Prior condition assessments for the asset" },
    ],
    primaryActions: ["Submit Assessment"],
    secondaryActions: ["Flag Deficiency"],
  },

  {
    screenId: "facility-capital-planning",
    title: "Facility Capital Planning",
    description: "Plan capital investment in building replacement or renovation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Facility Capital Planning", height: "60px" },
      { type: "table", label: "Capital Priority List", content: "Assets ranked by condition, age, and risk" },
      { type: "summary", label: "Capital Cost Summary", content: "Estimated capital cost by project" },
      { type: "section", label: "Capital Budget Panel", content: "Available capital budget by fiscal year" },
      { type: "form", label: "Capital Plan Form", content: "Proposed capital project timeline and justification" },
    ],
    primaryActions: ["Submit Capital Plan"],
    secondaryActions: ["Defer Project"],
  },

  {
    screenId: "work-order-intake",
    title: "Work Order Intake",
    description: "Log a facilities maintenance request",
    layout: "two-column",
    elements: [
      { type: "header", label: "Work Order Intake", height: "60px" },
      { type: "form", label: "Work Order Request Form", content: "Location, issue description, and operational impact" },
      { type: "search", label: "Location Lookup Panel", content: "Search and confirm the affected building and room" },
      { type: "summary", label: "Urgency Classification", content: "Operational urgency and safety impact rating" },
      { type: "section", label: "Intake History", content: "Prior work order requests for the location" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Safety Risk"],
  },

  {
    screenId: "work-order-triage-dashboard",
    title: "Work Order Triage Dashboard",
    description: "Triage incoming facilities work order requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Work Order Triage Dashboard", height: "60px" },
      { type: "table", label: "Triage Queue Table", content: "Open work order requests ranked by urgency" },
      { type: "section", label: "Technician Availability Panel", content: "Available technicians by trade and location" },
      { type: "section", label: "Critical Work Order Alerts", content: "Requests affecting patient care or life-safety systems" },
      { type: "form", label: "Assignment Form", content: "Assign a technician and target response time" },
    ],
    primaryActions: ["Assign Technician"],
    secondaryActions: ["Escalate Request"],
  },

  {
    screenId: "work-order-execution-workspace",
    title: "Work Order Execution Workspace",
    description: "Diagnose and resolve a facilities work order",
    layout: "two-column",
    elements: [
      { type: "header", label: "Work Order Execution Workspace", height: "60px" },
      { type: "form", label: "Diagnostic Notes", content: "Root cause diagnosis and troubleshooting steps" },
      { type: "section", label: "Work Order Details", content: "Location, request, and assigned technician" },
      { type: "section", label: "Parts & Labor Panel", content: "Parts consumed and labor hours logged" },
      { type: "section", label: "Work Order History", content: "Prior work order activity for the location" },
    ],
    primaryActions: ["Complete Work Order"],
    secondaryActions: ["Request Parts"],
  },

  {
    screenId: "work-order-closure-verification",
    title: "Work Order Closure Verification",
    description: "Verify a completed facilities work order before closure",
    layout: "two-column",
    elements: [
      { type: "header", label: "Work Order Closure Verification", height: "60px" },
      { type: "form", label: "Closure Checklist", content: "Completeness and quality checks on the completed work order" },
      { type: "summary", label: "Work Order Summary", content: "Completed work order details and technician notes" },
      { type: "section", label: "Closure Exceptions", content: "Incomplete or unsatisfactory work order items" },
      { type: "section", label: "Closure History", content: "Prior closure outcomes for the location" },
    ],
    primaryActions: ["Approve Closure"],
    secondaryActions: ["Return for Rework"],
  },

  {
    screenId: "building-pm-schedule-management",
    title: "Building PM Schedule Management",
    description: "Manage preventive maintenance schedules for building systems",
    layout: "two-column",
    elements: [
      { type: "header", label: "Building PM Schedule Management", height: "60px" },
      { type: "table", label: "Building PM Schedule Table", content: "System, interval, and next due date" },
      { type: "section", label: "Building PM Schedule Filters", content: "Filter by building, system category, or overdue status" },
      { type: "section", label: "Overdue PM Alerts", content: "Systems past their scheduled maintenance window" },
      { type: "form", label: "Schedule Assignment Form", content: "Assign or adjust a preventive maintenance interval" },
    ],
    primaryActions: ["Generate Work Orders"],
    secondaryActions: ["Adjust Interval"],
  },

  {
    screenId: "hvac-maintenance-execution",
    title: "HVAC Maintenance Execution",
    description: "Execute a preventive maintenance work order for an HVAC system",
    layout: "two-column",
    elements: [
      { type: "header", label: "HVAC Maintenance Execution", height: "60px" },
      { type: "form", label: "HVAC Checklist", content: "Filter changes, refrigerant levels, and airflow checks" },
      { type: "section", label: "Work Order Details", content: "System, location, and assigned technician" },
      { type: "section", label: "Parts Consumed Panel", content: "Parts and consumables used during maintenance" },
      { type: "section", label: "Maintenance History", content: "Prior HVAC maintenance activity for the system" },
    ],
    primaryActions: ["Complete Maintenance"],
    secondaryActions: ["Log Parts Used"],
  },

  {
    screenId: "electrical-plumbing-maintenance-execution",
    title: "Electrical & Plumbing Maintenance Execution",
    description: "Execute a preventive maintenance work order for electrical or plumbing systems",
    layout: "two-column",
    elements: [
      { type: "header", label: "Electrical & Plumbing Maintenance Execution", height: "60px" },
      { type: "form", label: "Checklist", content: "Panel, circuit, water pressure, and drainage inspection items" },
      { type: "section", label: "Work Order Details", content: "System, location, and assigned technician" },
      { type: "section", label: "Parts Consumed Panel", content: "Parts and consumables used during maintenance" },
      { type: "section", label: "Maintenance History", content: "Prior electrical or plumbing maintenance activity for the system" },
    ],
    primaryActions: ["Complete Maintenance"],
    secondaryActions: ["Log Parts Used"],
  },

  {
    screenId: "building-pm-compliance-dashboard",
    title: "Building PM Compliance Dashboard",
    description: "Monitor preventive maintenance compliance for building systems",
    layout: "two-column",
    elements: [
      { type: "header", label: "Building PM Compliance Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Rate Summary", content: "Enterprise and building-level PM compliance rate" },
      { type: "table", label: "Compliance Trend Table", content: "Compliance rate trend by system category" },
      { type: "section", label: "Compliance Risk Alerts", content: "System categories at risk of falling below target" },
      { type: "section", label: "Compliance Filters", content: "Filter by building, system category, or date range" },
    ],
    primaryActions: ["Export Compliance Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "space-inventory-management",
    title: "Space Inventory Management",
    description: "Inventory of rooms and spaces by building, floor, and use",
    layout: "two-column",
    elements: [
      { type: "header", label: "Space Inventory Management", height: "60px" },
      { type: "table", label: "Space Inventory Table", content: "Rooms and spaces by building, floor, and designated use" },
      { type: "search", label: "Space Inventory Search", content: "Search spaces by building, floor, or department" },
      { type: "summary", label: "Inventory Summary", content: "Total, occupied, and vacant space by category" },
      { type: "section", label: "Inventory Filters", content: "Filter by building, floor, or department" },
    ],
    primaryActions: ["Export Inventory"],
    secondaryActions: ["Flag for Review"],
  },

  {
    screenId: "room-utilization-dashboard",
    title: "Room Utilization Dashboard",
    description: "Monitor room and space utilization rates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Room Utilization Dashboard", height: "60px" },
      { type: "table", label: "Utilization Rate Table", content: "Utilization rate by room and department" },
      { type: "summary", label: "Utilization Summary", content: "Enterprise-wide space utilization rate against target" },
      { type: "section", label: "Underutilization Alerts", content: "Rooms significantly below target utilization" },
      { type: "section", label: "Utilization Filters", content: "Filter by building, department, or date range" },
    ],
    primaryActions: ["Export Utilization Report"],
    secondaryActions: ["Flag for Reallocation"],
  },

  {
    screenId: "space-allocation-request-management",
    title: "Space Allocation Request Management",
    description: "Manage department requests for new or reallocated space",
    layout: "two-column",
    elements: [
      { type: "header", label: "Space Allocation Request Management", height: "60px" },
      { type: "form", label: "Space Request Form", content: "Requested space, justification, and target timeline" },
      { type: "list", label: "Space Request Queue", content: "Open space allocation requests by department" },
      { type: "section", label: "Approval Status Panel", content: "Approval workflow status by request" },
      { type: "section", label: "Request History", content: "Historical space allocation request activity" },
    ],
    primaryActions: ["Approve Request"],
    secondaryActions: ["Deny Request"],
  },

  {
    screenId: "floor-plan-change-management",
    title: "Floor Plan Change Management",
    description: "Track and approve floor plan changes",
    layout: "two-column",
    elements: [
      { type: "header", label: "Floor Plan Change Management", height: "60px" },
      { type: "form", label: "Floor Plan Change Form", content: "Change description, affected rooms, and target completion date" },
      { type: "table", label: "Floor Plan Version Table", content: "Floor plan revisions by building and floor" },
      { type: "section", label: "Change Approval Panel", content: "Approval status for pending floor plan changes" },
      { type: "section", label: "Change History", content: "Historical floor plan change activity" },
    ],
    primaryActions: ["Publish Change"],
    secondaryActions: ["Reject Change"],
  },

  {
    screenId: "energy-consumption-dashboard",
    title: "Energy Consumption Dashboard",
    description: "Monitor energy consumption across buildings and utility types",
    layout: "two-column",
    elements: [
      { type: "header", label: "Energy Consumption Dashboard", height: "60px" },
      { type: "summary", label: "Consumption Summary", content: "Enterprise energy consumption against budget and target" },
      { type: "table", label: "Consumption Trend Table", content: "Consumption trend by building and utility type" },
      { type: "section", label: "Consumption Alerts", content: "Buildings trending above expected consumption" },
      { type: "section", label: "Consumption Filters", content: "Filter by building, utility type, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag Anomaly"],
  },

  {
    screenId: "utility-meter-management",
    title: "Utility Meter Management",
    description: "Manage utility meters, readings, and billing reconciliation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Utility Meter Management", height: "60px" },
      { type: "table", label: "Meter Registry Table", content: "Meters by building, utility type, and reading interval" },
      { type: "form", label: "Meter Reading Form", content: "Record a manual or automated meter reading" },
      { type: "section", label: "Billing Reconciliation Panel", content: "Reading versus billed consumption variance" },
      { type: "section", label: "Meter Reading History", content: "Historical meter reading activity" },
    ],
    primaryActions: ["Record Reading"],
    secondaryActions: ["Resolve Variance"],
  },

  {
    screenId: "energy-efficiency-initiative-tracking",
    title: "Energy Efficiency Initiative Tracking",
    description: "Track energy efficiency projects and realized performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Energy Efficiency Initiative Tracking", height: "60px" },
      { type: "table", label: "Initiative Table", content: "Efficiency initiatives by building, status, and expected savings" },
      { type: "form", label: "Initiative Form", content: "Proposed initiative scope, cost, and expected savings" },
      { type: "summary", label: "Savings Realization Summary", content: "Realized savings against projected savings" },
      { type: "section", label: "Initiative History", content: "Historical initiative activity and outcomes" },
    ],
    primaryActions: ["Approve Initiative"],
    secondaryActions: ["Close Initiative"],
  },

  {
    screenId: "sustainability-reporting-dashboard",
    title: "Sustainability Reporting Dashboard",
    description: "Report enterprise energy, water, and carbon performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Sustainability Reporting Dashboard", height: "60px" },
      { type: "summary", label: "Sustainability Summary", content: "Energy, water, and carbon performance against targets" },
      { type: "table", label: "Sustainability Trend Table", content: "Sustainability metric trend across the reporting period" },
      { type: "section", label: "Sustainability Alerts", content: "Metrics trending away from sustainability targets" },
      { type: "section", label: "Reporting Filters", content: "Filter by building, metric, or reporting period" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "fire-life-safety-system-inspection",
    title: "Fire & Life Safety System Inspection",
    description: "Inspect fire alarms, suppression systems, and life-safety equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fire & Life Safety System Inspection", height: "60px" },
      { type: "form", label: "Inspection Checklist", content: "Fire alarm, suppression, and egress system test items" },
      { type: "table", label: "Inspection Schedule Table", content: "System, inspection interval, and next due date" },
      { type: "section", label: "Overdue Inspection Alerts", content: "Systems past their scheduled inspection window" },
      { type: "section", label: "Inspection History", content: "Prior fire and life-safety inspection results" },
    ],
    primaryActions: ["Record Inspection Result"],
    secondaryActions: ["Flag Safety Failure"],
  },

  {
    screenId: "fire-drill-management",
    title: "Fire Drill Management",
    description: "Schedule and document fire and evacuation drills",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fire Drill Management", height: "60px" },
      { type: "table", label: "Drill Schedule Table", content: "Drills by building, shift, and scheduled date" },
      { type: "form", label: "Drill Execution Form", content: "Participation, evacuation time, and observations" },
      { type: "summary", label: "Drill Performance Summary", content: "Evacuation time and compliance trend across drills" },
      { type: "section", label: "Drill History", content: "Historical drill records and lessons learned" },
    ],
    primaryActions: ["Complete Drill Record"],
    secondaryActions: ["Schedule Next Drill"],
  },

  {
    screenId: "regulatory-compliance-inspection-management",
    title: "Regulatory Compliance Inspection Management",
    description: "Schedule and execute regulatory and accreditation inspections",
    layout: "two-column",
    elements: [
      { type: "header", label: "Regulatory Compliance Inspection Management", height: "60px" },
      { type: "table", label: "Inspection Schedule Table", content: "Regulatory inspections by building and standard" },
      { type: "form", label: "Inspection Checklist", content: "Regulatory and accreditation standard checklist items" },
      { type: "section", label: "Compliance Alerts", content: "Buildings approaching or past inspection deadlines" },
      { type: "section", label: "Inspection History", content: "Prior regulatory inspection results by building" },
    ],
    primaryActions: ["Record Inspection Result"],
    secondaryActions: ["Flag Finding"],
  },

  {
    screenId: "facilities-compliance-corrective-action",
    title: "Facilities Compliance Corrective Action",
    description: "Track and resolve corrective actions for regulatory findings",
    layout: "two-column",
    elements: [
      { type: "header", label: "Facilities Compliance Corrective Action", height: "60px" },
      { type: "table", label: "Corrective Action Table", content: "Open corrective actions by building and severity" },
      { type: "form", label: "Corrective Action Form", content: "Root cause and corrective action plan" },
      { type: "section", label: "Regulatory Risk Alerts", content: "Findings with regulatory reporting exposure" },
      { type: "section", label: "Corrective Action History", content: "Resolved corrective action history by building" },
    ],
    primaryActions: ["Close Corrective Action"],
    secondaryActions: ["Escalate to Regulatory"],
  },

  {
    screenId: "badge-issuance-management",
    title: "Badge Issuance Management",
    description: "Issue and manage access badges for staff, contractors, and affiliates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Badge Issuance Management", height: "60px" },
      { type: "form", label: "Badge Issuance Form", content: "Badge holder details, badge type, and expiration policy" },
      { type: "search", label: "Badge Lookup Panel", content: "Search existing badge holders by name or badge number" },
      { type: "summary", label: "Active Badge Summary", content: "Count of active badges by type and department" },
      { type: "section", label: "Badge Issuance History", content: "Historical badge issuance and deactivation activity" },
    ],
    primaryActions: ["Issue Badge"],
    secondaryActions: ["Deactivate Badge"],
  },

  {
    screenId: "access-zone-permission-management",
    title: "Access Zone Permission Management",
    description: "Manage badge access permissions for restricted building zones",
    layout: "two-column",
    elements: [
      { type: "header", label: "Access Zone Permission Management", height: "60px" },
      { type: "table", label: "Zone Permission Table", content: "Access zones and the badge groups permitted entry" },
      { type: "form", label: "Permission Assignment Form", content: "Assign or revoke zone access for a badge holder" },
      { type: "section", label: "Zone Map Panel", content: "Building floor plan with restricted zone overlays" },
      { type: "section", label: "Permission Change History", content: "Historical zone permission changes" },
    ],
    primaryActions: ["Grant Access"],
    secondaryActions: ["Revoke Access"],
  },

  {
    screenId: "access-credential-audit",
    title: "Access Credential Audit",
    description: "Audit badge and access credential assignments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Access Credential Audit", height: "60px" },
      { type: "form", label: "Audit Checklist", content: "Credential review checklist items by department" },
      { type: "table", label: "Audit Findings Table", content: "Stale, excessive, or unauthorized credentials identified" },
      { type: "section", label: "Audit Risk Alerts", content: "High-risk credential findings requiring immediate action" },
      { type: "section", label: "Audit History", content: "Historical access credential audit activity" },
    ],
    primaryActions: ["Complete Audit"],
    secondaryActions: ["Flag Finding"],
  },

  {
    screenId: "access-control-analytics-dashboard",
    title: "Access Control Analytics Dashboard",
    description: "Enterprise view of badge issuance, zone access, and audit compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Access Control Analytics Dashboard", height: "60px" },
      { type: "summary", label: "Analytics Summary", content: "Badge counts, zone access trends, and audit compliance rate" },
      { type: "table", label: "Access Pattern Table", content: "Access frequency trend by zone and department" },
      { type: "section", label: "Access Risk Alerts", content: "Zones or credentials trending outside expected access patterns" },
      { type: "section", label: "Analytics Filters", content: "Filter by building, zone, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "visitor-registration-desk",
    title: "Visitor Registration Desk",
    description: "Register an arriving visitor",
    layout: "two-column",
    elements: [
      { type: "header", label: "Visitor Registration Desk", height: "60px" },
      { type: "form", label: "Visitor Registration Form", content: "Visitor identity, host, purpose, and expected duration" },
      { type: "search", label: "Visitor Lookup Panel", content: "Search returning visitors by name or identification" },
      { type: "summary", label: "Checked-In Visitors Summary", content: "Count of visitors currently on-site by department" },
      { type: "section", label: "Registration History", content: "Historical visitor sign-in activity" },
    ],
    primaryActions: ["Check In Visitor"],
    secondaryActions: ["Check Out Visitor"],
  },

  {
    screenId: "visitor-pass-issuance",
    title: "Visitor Pass Issuance",
    description: "Issue a temporary visitor pass with zone-limited access",
    layout: "two-column",
    elements: [
      { type: "header", label: "Visitor Pass Issuance", height: "60px" },
      { type: "form", label: "Pass Issuance Form", content: "Pass type, permitted zones, and expiration time" },
      { type: "list", label: "Active Pass List", content: "Currently issued visitor passes and expiration status" },
      { type: "section", label: "Pass Print Panel", content: "Printable badge preview for the visitor pass" },
      { type: "section", label: "Pass Issuance History", content: "Historical visitor pass issuance activity" },
    ],
    primaryActions: ["Issue Pass"],
    secondaryActions: ["Revoke Pass"],
  },

  {
    screenId: "visitor-watchlist-screening",
    title: "Visitor Watchlist Screening",
    description: "Screen an arriving visitor against restricted-access watchlists",
    layout: "two-column",
    elements: [
      { type: "header", label: "Visitor Watchlist Screening", height: "60px" },
      { type: "form", label: "Watchlist Screening Form", content: "Visitor identity fields submitted for watchlist screening" },
      { type: "summary", label: "Screening Result Summary", content: "Match, no-match, or manual-review screening outcome" },
      { type: "section", label: "Watchlist Match Alerts", content: "Visitors flagged for a potential watchlist match" },
      { type: "section", label: "Screening History", content: "Historical watchlist screening activity" },
    ],
    primaryActions: ["Clear Visitor"],
    secondaryActions: ["Escalate Match"],
  },

  {
    screenId: "visitor-activity-dashboard",
    title: "Visitor Activity Dashboard",
    description: "Monitor visitor volume, dwell time, and policy compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Visitor Activity Dashboard", height: "60px" },
      { type: "summary", label: "Visitor Volume Summary", content: "Daily visitor volume against historical average" },
      { type: "table", label: "Dwell Time Table", content: "Average visitor dwell time by department" },
      { type: "section", label: "Policy Compliance Alerts", content: "Visitors exceeding expected dwell time or unescorted in restricted areas" },
      { type: "section", label: "Activity Filters", content: "Filter by department, date range, or visit purpose" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag Policy Violation"],
  },

  {
    screenId: "security-incident-intake",
    title: "Security Incident Intake",
    description: "Log a security incident report",
    layout: "two-column",
    elements: [
      { type: "header", label: "Security Incident Intake", height: "60px" },
      { type: "form", label: "Incident Report Form", content: "Location, description, and severity of the security incident" },
      { type: "search", label: "Location Lookup Panel", content: "Search and confirm the incident location" },
      { type: "summary", label: "Severity Classification", content: "Incident severity and immediate response requirement rating" },
      { type: "section", label: "Intake History", content: "Prior incident reports for the location" },
    ],
    primaryActions: ["Submit Report"],
    secondaryActions: ["Flag Immediate Response"],
  },

  {
    screenId: "incident-response-dispatch",
    title: "Incident Response Dispatch",
    description: "Dispatch security officers to respond to an open incident",
    layout: "two-column",
    elements: [
      { type: "header", label: "Incident Response Dispatch", height: "60px" },
      { type: "table", label: "Dispatch Queue Table", content: "Open incidents ranked by severity" },
      { type: "section", label: "Officer Availability Panel", content: "Available officers by location and status" },
      { type: "section", label: "Critical Incident Alerts", content: "Incidents requiring immediate multi-officer response" },
      { type: "form", label: "Dispatch Assignment Form", content: "Assign responding officers and target response time" },
    ],
    primaryActions: ["Dispatch Officer"],
    secondaryActions: ["Escalate Incident"],
  },

  {
    screenId: "incident-investigation-workspace",
    title: "Incident Investigation Workspace",
    description: "Investigate a security incident and document findings",
    layout: "two-column",
    elements: [
      { type: "header", label: "Incident Investigation Workspace", height: "60px" },
      { type: "form", label: "Investigation Notes", content: "Findings, witness statements, and evidence log" },
      { type: "section", label: "Incident Details Panel", content: "Original incident report and dispatch history" },
      { type: "section", label: "Evidence Attachment Panel", content: "Photos, footage references, and supporting documents" },
      { type: "section", label: "Investigation History", content: "Prior investigation activity for the incident" },
    ],
    primaryActions: ["Submit Findings"],
    secondaryActions: ["Request Additional Evidence"],
  },

  {
    screenId: "incident-resolution-reporting",
    title: "Incident Resolution & Reporting",
    description: "Close a security incident and generate a resolution report",
    layout: "two-column",
    elements: [
      { type: "header", label: "Incident Resolution & Reporting", height: "60px" },
      { type: "form", label: "Resolution Summary Form", content: "Resolution outcome, corrective actions, and follow-up owner" },
      { type: "summary", label: "Incident Timeline Summary", content: "Full incident timeline from intake through resolution" },
      { type: "table", label: "Resolution Report Table", content: "Closed incidents by category and outcome" },
      { type: "section", label: "Resolution History", content: "Historical incident resolution activity" },
    ],
    primaryActions: ["Close Incident"],
    secondaryActions: ["Publish Report"],
  },

  {
    screenId: "surveillance-monitoring-console",
    title: "Surveillance Monitoring Console",
    description: "Monitor live CCTV camera feeds across facility zones",
    layout: "two-column",
    elements: [
      { type: "header", label: "Surveillance Monitoring Console", height: "60px" },
      { type: "card", label: "Camera Feed Grid", content: "Live camera feeds grouped by zone" },
      { type: "section", label: "Zone Selector Panel", content: "Switch between building zones and camera groups" },
      { type: "summary", label: "Active Alert Summary", content: "Motion, tamper, or loitering alerts currently active" },
      { type: "section", label: "Monitoring Shift Log", content: "Operator observations logged during the shift" },
    ],
    primaryActions: ["Flag Event"],
    secondaryActions: ["Dispatch Officer"],
  },

  {
    screenId: "camera-health-management",
    title: "Camera Health Management",
    description: "Monitor camera operational status and manage maintenance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Camera Health Management", height: "60px" },
      { type: "table", label: "Camera Status Table", content: "Camera status by zone: online, offline, or degraded" },
      { type: "section", label: "Camera Health Filters", content: "Filter by building, zone, or status" },
      { type: "section", label: "Offline Camera Alerts", content: "Cameras offline beyond the acceptable coverage gap window" },
      { type: "form", label: "Maintenance Request Form", content: "Submit a maintenance request for a degraded camera" },
    ],
    primaryActions: ["Submit Maintenance Request"],
    secondaryActions: ["Acknowledge Coverage Gap"],
  },

  {
    screenId: "surveillance-event-review",
    title: "Surveillance Event Review",
    description: "Review flagged surveillance events and archived footage",
    layout: "two-column",
    elements: [
      { type: "header", label: "Surveillance Event Review", height: "60px" },
      { type: "table", label: "Flagged Event Table", content: "Surveillance events flagged for review by camera and time" },
      { type: "search", label: "Footage Review Search", content: "Search archived footage by camera, date, and time range" },
      { type: "section", label: "Event Annotation Panel", content: "Reviewer notes and incident linkage for a flagged event" },
      { type: "section", label: "Review History", content: "Historical footage review activity" },
    ],
    primaryActions: ["Link to Incident"],
    secondaryActions: ["Export Clip"],
  },

  {
    screenId: "surveillance-footage-retention",
    title: "Surveillance Footage Retention",
    description: "Manage footage retention policy and storage utilization",
    layout: "two-column",
    elements: [
      { type: "header", label: "Surveillance Footage Retention", height: "60px" },
      { type: "section", label: "Retention Policy Panel", content: "Configured retention period by camera zone and event type" },
      { type: "summary", label: "Storage Utilization Summary", content: "Storage capacity used against total available" },
      { type: "table", label: "Purge Schedule Table", content: "Upcoming scheduled footage purges by zone" },
      { type: "section", label: "Retention Hold Alerts", content: "Footage under legal or investigative hold, excluded from purge" },
    ],
    primaryActions: ["Approve Purge"],
    secondaryActions: ["Place Retention Hold"],
  },

  {
    screenId: "patrol-route-scheduling",
    title: "Patrol Route Scheduling",
    description: "Plan and schedule security patrol routes and shift coverage",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patrol Route Scheduling", height: "60px" },
      { type: "table", label: "Patrol Route Table", content: "Routes, checkpoints, and assigned officers by shift" },
      { type: "form", label: "Route Assignment Form", content: "Assign an officer and shift to a patrol route" },
      { type: "section", label: "Coverage Map Panel", content: "Facility map with patrol route overlays" },
      { type: "section", label: "Schedule History", content: "Historical patrol scheduling activity" },
    ],
    primaryActions: ["Publish Schedule"],
    secondaryActions: ["Adjust Route"],
  },

  {
    screenId: "patrol-execution-checklist",
    title: "Patrol Execution Checklist",
    description: "Execute a scheduled patrol route and confirm checkpoints",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patrol Execution Checklist", height: "60px" },
      { type: "form", label: "Checkpoint Checklist", content: "Checkpoints on the assigned patrol route" },
      { type: "section", label: "Patrol Route Details", content: "Route, shift, and assigned officer" },
      { type: "section", label: "Checkpoint Status Panel", content: "Completed versus remaining checkpoints on the current patrol" },
      { type: "section", label: "Execution History", content: "Prior patrol execution activity for the route" },
    ],
    primaryActions: ["Confirm Checkpoint"],
    secondaryActions: ["Complete Patrol"],
  },

  {
    screenId: "patrol-exception-reporting",
    title: "Patrol Exception Reporting",
    description: "Report a missed checkpoint, hazard, or observation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patrol Exception Reporting", height: "60px" },
      { type: "form", label: "Exception Report Form", content: "Exception type, location, and description" },
      { type: "table", label: "Exception Queue Table", content: "Open patrol exceptions by route and severity" },
      { type: "section", label: "Exception Risk Alerts", content: "Exceptions requiring immediate follow-up" },
      { type: "section", label: "Exception History", content: "Historical patrol exception activity" },
    ],
    primaryActions: ["Submit Exception"],
    secondaryActions: ["Escalate Exception"],
  },

  {
    screenId: "patrol-performance-dashboard",
    title: "Patrol Performance Dashboard",
    description: "Monitor patrol completion rates and checkpoint compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patrol Performance Dashboard", height: "60px" },
      { type: "summary", label: "Patrol Completion Summary", content: "Enterprise patrol completion rate against target" },
      { type: "table", label: "Compliance Trend Table", content: "Checkpoint compliance trend by route" },
      { type: "section", label: "Patrol Risk Alerts", content: "Routes trending below compliance target" },
      { type: "section", label: "Performance Filters", content: "Filter by building, route, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "duress-alarm-monitoring",
    title: "Duress Alarm Monitoring",
    description: "Monitor active duress and panic alarm triggers in real time",
    layout: "two-column",
    elements: [
      { type: "header", label: "Duress Alarm Monitoring", height: "60px" },
      { type: "section", label: "Active Alarm Panel", content: "Currently active duress or panic alarms by location" },
      { type: "section", label: "Alarm Location Map", content: "Facility map showing alarm origin" },
      { type: "summary", label: "Response Status Summary", content: "Officers dispatched and response status for active alarms" },
      { type: "section", label: "Alarm Activation History", content: "Historical duress alarm activation activity" },
    ],
    primaryActions: ["Acknowledge Alarm"],
    secondaryActions: ["Dispatch Response"],
  },

  {
    screenId: "workplace-violence-incident-intake",
    title: "Workplace Violence Incident Intake",
    description: "Log a workplace violence or threatening behavior incident",
    layout: "two-column",
    elements: [
      { type: "header", label: "Workplace Violence Incident Intake", height: "60px" },
      { type: "form", label: "Incident Report Form", content: "Description, parties involved, and immediate safety status" },
      { type: "section", label: "Reporter Safety Panel", content: "Confirm current safety status of the reporting staff member" },
      { type: "summary", label: "Severity Classification", content: "Incident severity and immediate intervention requirement" },
      { type: "section", label: "Intake History", content: "Prior workplace violence reports for the department" },
    ],
    primaryActions: ["Submit Report"],
    secondaryActions: ["Flag Immediate Intervention"],
  },

  {
    screenId: "workplace-violence-case-management",
    title: "Workplace Violence Case Management",
    description: "Manage a workplace violence case through investigation and resolution",
    layout: "two-column",
    elements: [
      { type: "header", label: "Workplace Violence Case Management", height: "60px" },
      { type: "form", label: "Case Management Notes", content: "Investigation notes, safety plan, and follow-up actions" },
      { type: "section", label: "Case Details Panel", content: "Original report, parties involved, and case status" },
      { type: "section", label: "Safety Plan Panel", content: "Protective measures and accommodations in place" },
      { type: "section", label: "Case History", content: "Historical case activity and status changes" },
    ],
    primaryActions: ["Update Safety Plan"],
    secondaryActions: ["Close Case"],
  },

  {
    screenId: "workplace-violence-prevention-analytics",
    title: "Workplace Violence Prevention Analytics",
    description: "Analyze workplace violence incident trends for prevention",
    layout: "two-column",
    elements: [
      { type: "header", label: "Workplace Violence Prevention Analytics", height: "60px" },
      { type: "summary", label: "Trend Summary", content: "Incident volume and severity trend across the reporting period" },
      { type: "table", label: "Risk Factor Table", content: "Incidents by department, shift, and contributing factor" },
      { type: "section", label: "Hotspot Alerts", content: "Departments or shifts with elevated incident rates" },
      { type: "section", label: "Analytics Filters", content: "Filter by department, shift, or date range" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Recommend Training"],
  },

  {
    screenId: "patient-transport-request-intake",
    title: "Patient Transport Request Intake",
    description: "Log a request to move a patient between departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patient Transport Request Intake", height: "60px" },
      { type: "form", label: "Transport Request Form", content: "Origin, destination, mobility level, and urgency" },
      { type: "search", label: "Patient Lookup Panel", content: "Search and confirm the patient requiring transport" },
      { type: "summary", label: "Urgency Classification", content: "Transport urgency and clinical escort requirement" },
      { type: "section", label: "Intake History", content: "Prior transport requests for the patient" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Urgent"],
  },

  {
    screenId: "transport-dispatch-console",
    title: "Transport Dispatch Console",
    description: "Triage incoming transport requests and assign transporters",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Dispatch Console", height: "60px" },
      { type: "table", label: "Dispatch Queue Table", content: "Open transport requests ranked by urgency" },
      { type: "section", label: "Transporter Availability Panel", content: "Available transporters by location and status" },
      { type: "section", label: "Critical Transport Alerts", content: "Requests involving critical or unstable patients" },
      { type: "form", label: "Dispatch Assignment Form", content: "Assign a transporter and target response time" },
    ],
    primaryActions: ["Assign Transporter"],
    secondaryActions: ["Escalate Request"],
  },

  {
    screenId: "transport-execution-workspace",
    title: "Transport Execution Workspace",
    description: "Guide a transporter through pickup, transit, and drop-off",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Execution Workspace", height: "60px" },
      { type: "form", label: "Execution Steps", content: "Pickup confirmation, transit tracking, and drop-off confirmation" },
      { type: "section", label: "Transport Request Details", content: "Origin, destination, mobility level, and escort notes" },
      { type: "section", label: "Equipment Used Panel", content: "Wheelchair, gurney, or bed used for the transport" },
      { type: "section", label: "Execution History", content: "Prior transport execution activity for the patient" },
    ],
    primaryActions: ["Confirm Pickup"],
    secondaryActions: ["Confirm Drop-off"],
  },

  {
    screenId: "transport-completion-verification",
    title: "Transport Completion Verification",
    description: "Verify a completed patient transport",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Completion Verification", height: "60px" },
      { type: "form", label: "Completion Checklist", content: "Receiving department acknowledgment and handoff confirmation" },
      { type: "summary", label: "Transport Summary", content: "Completed transport details and elapsed time" },
      { type: "section", label: "Completion Exceptions", content: "Delayed, incomplete, or disputed transport completions" },
      { type: "section", label: "Completion History", content: "Prior transport completion outcomes" },
    ],
    primaryActions: ["Approve Completion"],
    secondaryActions: ["Flag Exception"],
  },

  {
    screenId: "specimen-courier-request-intake",
    title: "Specimen Courier Request Intake",
    description: "Log a request to courier a specimen or sample",
    layout: "two-column",
    elements: [
      { type: "header", label: "Specimen Courier Request Intake", height: "60px" },
      { type: "form", label: "Courier Request Form", content: "Specimen type, origin, destination, and handling requirements" },
      { type: "search", label: "Specimen Lookup Panel", content: "Search and confirm the specimen requiring transport" },
      { type: "summary", label: "Handling Requirement Summary", content: "Temperature control, fragility, and time-sensitivity requirements" },
      { type: "section", label: "Request History", content: "Prior specimen courier requests for the department" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Time-Critical"],
  },

  {
    screenId: "courier-route-dispatch",
    title: "Courier Route Dispatch",
    description: "Dispatch a courier along an optimized route",
    layout: "two-column",
    elements: [
      { type: "header", label: "Courier Route Dispatch", height: "60px" },
      { type: "table", label: "Route Queue Table", content: "Pending specimen requests grouped into an optimized route" },
      { type: "section", label: "Courier Availability Panel", content: "Available couriers by location and status" },
      { type: "section", label: "Time-Critical Alerts", content: "Specimens approaching their handling time window" },
      { type: "form", label: "Route Assignment Form", content: "Assign a courier and target collection sequence" },
    ],
    primaryActions: ["Assign Route"],
    secondaryActions: ["Escalate Specimen"],
  },

  {
    screenId: "chain-of-custody-tracking",
    title: "Chain-of-Custody Tracking",
    description: "Record each handoff of a specimen in transit",
    layout: "two-column",
    elements: [
      { type: "header", label: "Chain-of-Custody Tracking", height: "60px" },
      { type: "form", label: "Custody Handoff Form", content: "Handoff timestamp, location, and receiving party signature" },
      { type: "table", label: "Custody Chain Table", content: "Full handoff sequence for the specimen in transit" },
      { type: "section", label: "Custody Gap Alerts", content: "Specimens with a missing or unconfirmed handoff" },
      { type: "section", label: "Custody History", content: "Historical chain-of-custody activity for the specimen" },
    ],
    primaryActions: ["Confirm Handoff"],
    secondaryActions: ["Flag Gap"],
  },

  {
    screenId: "specimen-delivery-confirmation",
    title: "Specimen Delivery Confirmation",
    description: "Confirm final delivery of a specimen to its destination",
    layout: "two-column",
    elements: [
      { type: "header", label: "Specimen Delivery Confirmation", height: "60px" },
      { type: "form", label: "Delivery Confirmation Form", content: "Receiving department, condition on arrival, and receiving signature" },
      { type: "summary", label: "Courier Request Summary", content: "Full request and route details for the delivered specimen" },
      { type: "section", label: "Delivery Exceptions", content: "Delayed, damaged, or rejected specimen deliveries" },
      { type: "section", label: "Confirmation History", content: "Prior specimen delivery confirmation activity" },
    ],
    primaryActions: ["Confirm Delivery"],
    secondaryActions: ["Flag Exception"],
  },

  {
    screenId: "internal-delivery-request-management",
    title: "Internal Delivery Request Management",
    description: "Manage requests to move equipment or supplies between departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Internal Delivery Request Management", height: "60px" },
      { type: "form", label: "Delivery Request Form", content: "Item, quantity, origin, destination, and priority" },
      { type: "list", label: "Delivery Request Queue", content: "Open internal delivery requests by department" },
      { type: "summary", label: "Priority Classification", content: "Delivery urgency and operational impact rating" },
      { type: "section", label: "Request History", content: "Historical internal delivery request activity" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Priority"],
  },

  {
    screenId: "delivery-route-optimization",
    title: "Delivery Route Optimization",
    description: "Group and sequence pending internal delivery requests",
    layout: "two-column",
    elements: [
      { type: "header", label: "Delivery Route Optimization", height: "60px" },
      { type: "table", label: "Route Optimization Table", content: "Delivery requests grouped into proposed routes" },
      { type: "section", label: "Route Map Panel", content: "Facility map with proposed route overlays" },
      { type: "summary", label: "Route Efficiency Summary", content: "Estimated travel time and stop count per route" },
      { type: "form", label: "Route Optimization Form", content: "Adjust route grouping or sequencing manually" },
    ],
    primaryActions: ["Publish Routes"],
    secondaryActions: ["Adjust Route"],
  },

  {
    screenId: "delivery-execution-tracking",
    title: "Delivery Execution Tracking",
    description: "Track real-time progress of an internal delivery route",
    layout: "two-column",
    elements: [
      { type: "header", label: "Delivery Execution Tracking", height: "60px" },
      { type: "table", label: "Delivery Progress Table", content: "Stops completed versus remaining on the active route" },
      { type: "form", label: "Delivery Confirmation Form", content: "Confirm delivery of an item at a stop" },
      { type: "summary", label: "Route Progress Summary", content: "Elapsed time and estimated completion for the active route" },
      { type: "section", label: "Execution History", content: "Prior delivery execution activity for the courier" },
    ],
    primaryActions: ["Confirm Delivery"],
    secondaryActions: ["Complete Route"],
  },

  {
    screenId: "delivery-exception-management",
    title: "Delivery Exception Management",
    description: "Manage delayed, misrouted, or damaged internal delivery exceptions",
    layout: "two-column",
    elements: [
      { type: "header", label: "Delivery Exception Management", height: "60px" },
      { type: "table", label: "Exception Queue Table", content: "Open delivery exceptions by route and severity" },
      { type: "form", label: "Exception Resolution Form", content: "Root cause and resolution action for the exception" },
      { type: "section", label: "Exception Risk Alerts", content: "Exceptions affecting time-critical or clinical deliveries" },
      { type: "section", label: "Exception History", content: "Historical delivery exception activity" },
    ],
    primaryActions: ["Resolve Exception"],
    secondaryActions: ["Escalate Exception"],
  },

  {
    screenId: "transport-fleet-inventory",
    title: "Transport Fleet Inventory",
    description: "Inventory of wheelchairs, gurneys, transport beds, and carts",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Fleet Inventory", height: "60px" },
      { type: "table", label: "Fleet Inventory Table", content: "Transport equipment by type, location, and status" },
      { type: "search", label: "Fleet Inventory Search", content: "Search equipment by type, tag, or location" },
      { type: "summary", label: "Inventory Summary", content: "Total, in-use, and available equipment by category" },
      { type: "section", label: "Inventory Filters", content: "Filter by equipment type, location, or status" },
    ],
    primaryActions: ["Register Item"],
    secondaryActions: ["Retire Item"],
  },

  {
    screenId: "equipment-availability-tracking",
    title: "Transport Equipment Availability Tracking",
    description: "Track real-time location and availability of transport equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Equipment Availability Tracking", height: "60px" },
      { type: "search", label: "Availability Search", content: "Search available equipment by type and location" },
      { type: "table", label: "Availability Map Table", content: "Real-time location and availability status by equipment item" },
      { type: "form", label: "Reservation Form", content: "Reserve an available equipment item for a requesting department" },
      { type: "list", label: "Reservation Queue", content: "Active and upcoming equipment reservations" },
    ],
    primaryActions: ["Reserve Item"],
    secondaryActions: ["Cancel Reservation"],
  },

  {
    screenId: "fleet-condition-inspection",
    title: "Fleet Condition Inspection",
    description: "Inspect transport equipment condition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fleet Condition Inspection", height: "60px" },
      { type: "form", label: "Inspection Checklist", content: "Condition, functionality, and cleanliness checklist items" },
      { type: "table", label: "Inspection Results Table", content: "Inspection outcomes by equipment item and date" },
      { type: "section", label: "Damaged Equipment Alerts", content: "Equipment flagged for repair or retirement" },
      { type: "section", label: "Inspection History", content: "Prior condition inspection activity for the equipment item" },
    ],
    primaryActions: ["Submit Inspection"],
    secondaryActions: ["Flag for Repair"],
  },

  {
    screenId: "fleet-utilization-dashboard",
    title: "Fleet Utilization Dashboard",
    description: "Monitor transport equipment utilization rates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Fleet Utilization Dashboard", height: "60px" },
      { type: "table", label: "Utilization Rate Table", content: "Utilization rate by equipment type and location" },
      { type: "summary", label: "Utilization Summary", content: "Fleet-wide utilization rate against target" },
      { type: "section", label: "Underutilization Alerts", content: "Equipment categories significantly below target utilization" },
      { type: "section", label: "Utilization Filters", content: "Filter by equipment type, location, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag for Reallocation"],
  },

  {
    screenId: "transport-performance-dashboard",
    title: "Transport Performance Dashboard",
    description: "Monitor enterprise transport response times and completion rates",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Performance Dashboard", height: "60px" },
      { type: "summary", label: "Performance Summary", content: "Average response time, completion rate, and workload distribution" },
      { type: "table", label: "Performance Trend Table", content: "Response time trend by request type and department" },
      { type: "section", label: "Performance Alerts", content: "Metrics trending outside target thresholds" },
      { type: "section", label: "Performance Filters", content: "Filter by request type, department, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "transport-demand-forecasting",
    title: "Transport Demand Forecasting",
    description: "Forecast future transport and courier demand",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport Demand Forecasting", height: "60px" },
      { type: "summary", label: "Demand Forecast Chart", content: "Projected transport demand over the planning horizon" },
      { type: "table", label: "Forecast Driver Table", content: "Historical volume and capacity plan drivers behind the forecast" },
      { type: "section", label: "Forecast Scenario Panel", content: "Adjustable assumptions for demand scenarios" },
      { type: "section", label: "Forecast Filters", content: "Filter by request type, department, or time horizon" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Assumptions"],
  },

  {
    screenId: "transport-sla-compliance-monitoring",
    title: "Transport SLA Compliance Monitoring",
    description: "Monitor compliance with transport service-level agreements",
    layout: "two-column",
    elements: [
      { type: "header", label: "Transport SLA Compliance Monitoring", height: "60px" },
      { type: "summary", label: "SLA Compliance Summary", content: "Enterprise SLA compliance rate against target" },
      { type: "table", label: "Compliance Trend Table", content: "SLA compliance trend by request type and department" },
      { type: "section", label: "SLA Risk Alerts", content: "Request types trending below SLA target" },
      { type: "section", label: "Compliance Filters", content: "Filter by request type, department, or date range" },
    ],
    primaryActions: ["Export Compliance Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "executive-transport-dashboard",
    title: "Executive Transport Dashboard",
    description: "Executive summary of transportation and logistics program performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Transport Dashboard", height: "60px" },
      { type: "summary", label: "Executive Summary Panel", content: "Headline response time, compliance, and utilization metrics" },
      { type: "card", label: "Program Scorecard", content: "Program performance scored against enterprise targets" },
      { type: "section", label: "Risk Exposure Alerts", content: "Compliance or capacity risks requiring executive attention" },
      { type: "section", label: "Strategic Initiatives Panel", content: "Active transport and logistics strategic initiatives" },
    ],
    primaryActions: ["Publish Summary"],
    secondaryActions: ["Schedule Executive Briefing"],
  },

  {
    screenId: "deceased-patient-intake",
    title: "Deceased Patient Intake",
    description: "Log the intake of a deceased patient into mortuary care",
    layout: "two-column",
    elements: [
      { type: "header", label: "Deceased Patient Intake", height: "60px" },
      { type: "form", label: "Intake Form", content: "Patient identity, time of death, and referring department" },
      { type: "search", label: "Patient Lookup Panel", content: "Search and confirm the deceased patient's record" },
      { type: "summary", label: "Intake Summary", content: "Deceased patients received in the current shift" },
      { type: "section", label: "Intake History", content: "Historical mortuary intake activity" },
    ],
    primaryActions: ["Confirm Intake"],
    secondaryActions: ["Flag Identity Discrepancy"],
  },

  {
    screenId: "body-storage-assignment",
    title: "Body Storage Assignment",
    description: "Assign a deceased patient to a storage unit",
    layout: "two-column",
    elements: [
      { type: "header", label: "Body Storage Assignment", height: "60px" },
      { type: "form", label: "Storage Assignment Form", content: "Storage unit, compartment, and assignment time" },
      { type: "section", label: "Storage Availability Panel", content: "Available versus occupied storage units" },
      { type: "summary", label: "Custody Confirmation", content: "Chain-of-custody confirmation for the storage handoff" },
      { type: "section", label: "Assignment History", content: "Historical storage assignment activity" },
    ],
    primaryActions: ["Assign Storage Unit"],
    secondaryActions: ["Reassign Unit"],
  },

  {
    screenId: "morgue-capacity-dashboard",
    title: "Morgue Capacity Dashboard",
    description: "Monitor morgue storage capacity and overflow risk",
    layout: "two-column",
    elements: [
      { type: "header", label: "Morgue Capacity Dashboard", height: "60px" },
      { type: "summary", label: "Capacity Summary", content: "Current occupancy against total storage capacity" },
      { type: "table", label: "Occupancy Trend Table", content: "Occupancy trend over the reporting period" },
      { type: "section", label: "Overflow Risk Alerts", content: "Storage capacity approaching or at overflow threshold" },
      { type: "section", label: "Capacity Filters", content: "Filter by storage zone or date range" },
    ],
    primaryActions: ["Activate Overflow Protocol"],
    secondaryActions: ["Export Report"],
  },

  {
    screenId: "body-identification-verification",
    title: "Body Identification Verification",
    description: "Verify deceased patient identity",
    layout: "two-column",
    elements: [
      { type: "header", label: "Body Identification Verification", height: "60px" },
      { type: "form", label: "Identification Checklist", content: "Identity documentation and verification method checklist" },
      { type: "section", label: "Identification Details Panel", content: "Patient identity record and admission documentation" },
      { type: "section", label: "Identification Discrepancy Alerts", content: "Unresolved identity discrepancies requiring escalation" },
      { type: "section", label: "Verification History", content: "Historical identity verification activity" },
    ],
    primaryActions: ["Confirm Identification"],
    secondaryActions: ["Escalate Discrepancy"],
  },

  {
    screenId: "autopsy-authorization-management",
    title: "Autopsy Authorization Management",
    description: "Manage consent or legal authorization for an autopsy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Autopsy Authorization Management", height: "60px" },
      { type: "form", label: "Authorization Form", content: "Consent type, authorizing party, and legal basis" },
      { type: "table", label: "Authorization Status Table", content: "Pending, granted, or denied authorizations" },
      { type: "section", label: "Pending Authorization Alerts", content: "Cases awaiting authorization beyond the target window" },
      { type: "section", label: "Authorization History", content: "Historical autopsy authorization activity" },
    ],
    primaryActions: ["Record Decision"],
    secondaryActions: ["Request Legal Review"],
  },

  {
    screenId: "autopsy-scheduling",
    title: "Autopsy Scheduling",
    description: "Schedule an authorized autopsy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Autopsy Scheduling", height: "60px" },
      { type: "table", label: "Autopsy Schedule Table", content: "Scheduled autopsies by pathologist and facility slot" },
      { type: "section", label: "Pathologist Availability Panel", content: "Available pathologists by date and specialty" },
      { type: "section", label: "Scheduling Conflict Alerts", content: "Facility or pathologist scheduling conflicts" },
      { type: "form", label: "Scheduling Form", content: "Assign a pathologist, facility slot, and priority" },
    ],
    primaryActions: ["Confirm Schedule"],
    secondaryActions: ["Reschedule"],
  },

  {
    screenId: "autopsy-documentation-workspace",
    title: "Autopsy Documentation Workspace",
    description: "Document autopsy findings and specimens collected",
    layout: "two-column",
    elements: [
      { type: "header", label: "Autopsy Documentation Workspace", height: "60px" },
      { type: "form", label: "Autopsy Findings Form", content: "Gross and microscopic findings and specimen log" },
      { type: "section", label: "Case Details Panel", content: "Deceased patient identity, clinical history, and authorization" },
      { type: "section", label: "Specimen Log Panel", content: "Tissue and fluid specimens collected during autopsy" },
      { type: "section", label: "Documentation History", content: "Prior documentation activity for the case" },
    ],
    primaryActions: ["Save Findings"],
    secondaryActions: ["Flag for Review"],
  },

  {
    screenId: "autopsy-report-finalization",
    title: "Autopsy Report Finalization",
    description: "Finalize and sign the autopsy report",
    layout: "two-column",
    elements: [
      { type: "header", label: "Autopsy Report Finalization", height: "60px" },
      { type: "form", label: "Report Finalization Form", content: "Final cause and manner of death and pathologist signature" },
      { type: "summary", label: "Report Summary", content: "Complete autopsy findings summary" },
      { type: "table", label: "Report Distribution Table", content: "Parties the finalized report is routed to" },
      { type: "section", label: "Finalization History", content: "Historical autopsy report finalization activity" },
    ],
    primaryActions: ["Sign Report"],
    secondaryActions: ["Route Report"],
  },

  {
    screenId: "death-certificate-preparation",
    title: "Death Certificate Preparation",
    description: "Prepare a death certificate",
    layout: "two-column",
    elements: [
      { type: "header", label: "Death Certificate Preparation", height: "60px" },
      { type: "form", label: "Certificate Preparation Form", content: "Demographic details, cause of death, and certifying physician" },
      { type: "summary", label: "Certificate Status Summary", content: "Draft, pending signature, or filed status" },
      { type: "section", label: "Discrepancy Alerts", content: "Missing or inconsistent certificate fields" },
      { type: "section", label: "Preparation History", content: "Historical certificate preparation activity" },
    ],
    primaryActions: ["Submit for Signature"],
    secondaryActions: ["Flag Discrepancy"],
  },

  {
    screenId: "cause-of-death-verification",
    title: "Cause of Death Verification",
    description: "Verify and finalize the cause and manner of death",
    layout: "two-column",
    elements: [
      { type: "header", label: "Cause of Death Verification", height: "60px" },
      { type: "form", label: "Cause Verification Form", content: "Immediate, underlying, and contributing causes of death" },
      { type: "section", label: "Supporting Evidence Panel", content: "Autopsy findings and clinical records supporting the cause of death" },
      { type: "summary", label: "Verification Status Summary", content: "Verified, pending, or disputed cause-of-death cases" },
      { type: "section", label: "Verification History", content: "Historical cause-of-death verification activity" },
    ],
    primaryActions: ["Confirm Cause of Death"],
    secondaryActions: ["Dispute Finding"],
  },

  {
    screenId: "family-notification-management",
    title: "Family Notification Management",
    description: "Coordinate and track notification of the next of kin",
    layout: "two-column",
    elements: [
      { type: "header", label: "Family Notification Management", height: "60px" },
      { type: "form", label: "Notification Form", content: "Next of kin contact details and notification method" },
      { type: "table", label: "Notification Status Table", content: "Notified, pending, or unreachable next-of-kin cases" },
      { type: "section", label: "Unreachable Family Alerts", content: "Cases where next of kin has not been reached" },
      { type: "section", label: "Notification History", content: "Historical family notification activity" },
    ],
    primaryActions: ["Confirm Notified"],
    secondaryActions: ["Escalate Unreachable Case"],
  },

  {
    screenId: "bereavement-support-coordination",
    title: "Bereavement Support Coordination",
    description: "Coordinate spiritual, emotional, and practical bereavement support",
    layout: "two-column",
    elements: [
      { type: "header", label: "Bereavement Support Coordination", height: "60px" },
      { type: "form", label: "Support Plan Form", content: "Spiritual, emotional, and practical support needs" },
      { type: "section", label: "Family Details Panel", content: "Next-of-kin contact and cultural or religious preferences" },
      { type: "section", label: "Support Resource Panel", content: "Available chaplaincy, counseling, and community resources" },
      { type: "section", label: "Coordination History", content: "Historical bereavement support activity for the family" },
    ],
    primaryActions: ["Assign Support"],
    secondaryActions: ["Schedule Follow-up"],
  },

  {
    screenId: "body-release-authorization",
    title: "Body Release Authorization",
    description: "Authorize release of a deceased patient's body",
    layout: "two-column",
    elements: [
      { type: "header", label: "Body Release Authorization", height: "60px" },
      { type: "form", label: "Release Clearance Checklist", content: "Identification, autopsy, certificate, and legal clearance status" },
      { type: "summary", label: "Authorization Summary", content: "Overall release readiness status for the case" },
      { type: "section", label: "Release Hold Alerts", content: "Cases on legal, investigative, or clinical hold" },
      { type: "section", label: "Authorization History", content: "Historical body release authorization activity" },
    ],
    primaryActions: ["Authorize Release"],
    secondaryActions: ["Place Hold"],
  },

  {
    screenId: "funeral-home-coordination",
    title: "Funeral Home Coordination",
    description: "Coordinate handoff of the body to the designated funeral home",
    layout: "two-column",
    elements: [
      { type: "header", label: "Funeral Home Coordination", height: "60px" },
      { type: "form", label: "Handoff Form", content: "Funeral home details, pickup time, and receiving representative" },
      { type: "list", label: "Funeral Home Directory", content: "Registered funeral home contacts and service areas" },
      { type: "section", label: "Handoff Confirmation Panel", content: "Signed confirmation of custody transfer" },
      { type: "section", label: "Coordination History", content: "Historical funeral home coordination activity" },
    ],
    primaryActions: ["Confirm Handoff"],
    secondaryActions: ["Reschedule Pickup"],
  },

  {
    screenId: "release-chain-of-custody-tracking",
    title: "Release Chain-of-Custody Tracking",
    description: "Track the complete chain of custody through final release",
    layout: "two-column",
    elements: [
      { type: "header", label: "Release Chain-of-Custody Tracking", height: "60px" },
      { type: "table", label: "Custody Chain Table", content: "Full custody handoff sequence for the case" },
      { type: "form", label: "Custody Verification Form", content: "Verify and sign off the final custody handoff" },
      { type: "section", label: "Custody Gap Alerts", content: "Cases with a missing or unconfirmed custody handoff" },
      { type: "section", label: "Tracking History", content: "Historical custody tracking activity" },
    ],
    primaryActions: ["Confirm Handoff"],
    secondaryActions: ["Flag Gap"],
  },

  {
    screenId: "mortuary-operations-analytics",
    title: "Mortuary Operations Analytics",
    description: "Monitor mortuary operations performance and compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Mortuary Operations Analytics", height: "60px" },
      { type: "summary", label: "Operations Summary", content: "Average turnaround time, occupancy, and compliance rate" },
      { type: "table", label: "Turnaround Trend Table", content: "Intake-to-release turnaround trend over time" },
      { type: "section", label: "Operations Risk Alerts", content: "Metrics trending outside target thresholds" },
      { type: "section", label: "Operations Filters", content: "Filter by case type or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "guest-services-request-intake",
    title: "Guest Services Request Intake",
    description: "Log a guest or patient hospitality request",
    layout: "two-column",
    elements: [
      { type: "header", label: "Guest Services Request Intake", height: "60px" },
      { type: "form", label: "Guest Request Form", content: "Request type, location, and requester details" },
      { type: "search", label: "Guest Lookup Panel", content: "Search and confirm the patient or visitor" },
      { type: "summary", label: "Request Priority Summary", content: "Urgency and service-level rating for the request" },
      { type: "section", label: "Request History", content: "Prior guest services requests for the individual" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Priority"],
  },

  {
    screenId: "concierge-service-fulfillment",
    title: "Concierge Service Fulfillment",
    description: "Fulfill a VIP or concierge-level service request",
    layout: "two-column",
    elements: [
      { type: "header", label: "Concierge Service Fulfillment", height: "60px" },
      { type: "form", label: "Fulfillment Form", content: "Service details, provider, and completion timeline" },
      { type: "section", label: "Request Details", content: "Original request and VIP designation notes" },
      { type: "summary", label: "Status Summary", content: "Fulfillment status across active concierge requests" },
      { type: "section", label: "Fulfillment History", content: "Prior concierge service activity for the guest" },
    ],
    primaryActions: ["Complete Service"],
    secondaryActions: ["Escalate Request"],
  },

  {
    screenId: "wayfinding-assistance-management",
    title: "Wayfinding Assistance Management",
    description: "Coordinate wayfinding and escort assistance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Wayfinding Assistance Management", height: "60px" },
      { type: "form", label: "Wayfinding Request Form", content: "Origin, destination, and mobility assistance needs" },
      { type: "section", label: "Escort Availability Panel", content: "Available guest services staff for escort assistance" },
      { type: "table", label: "Wayfinding Queue Table", content: "Open wayfinding requests ranked by wait time" },
      { type: "section", label: "Assistance History", content: "Historical wayfinding assistance activity" },
    ],
    primaryActions: ["Assign Escort"],
    secondaryActions: ["Complete Request"],
  },

  {
    screenId: "guest-services-activity-dashboard",
    title: "Guest Services Activity Dashboard",
    description: "Monitor guest services request volume and response time",
    layout: "two-column",
    elements: [
      { type: "header", label: "Guest Services Activity Dashboard", height: "60px" },
      { type: "summary", label: "Activity Summary", content: "Request volume and average response time" },
      { type: "table", label: "Activity Trend Table", content: "Request volume trend by service type" },
      { type: "section", label: "Activity Alerts", content: "Requests trending outside target response time" },
      { type: "section", label: "Activity Filters", content: "Filter by service type, department, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "amenity-request-intake",
    title: "Amenity Request Intake",
    description: "Log a patient amenity request",
    layout: "two-column",
    elements: [
      { type: "header", label: "Amenity Request Intake", height: "60px" },
      { type: "form", label: "Amenity Request Form", content: "Amenity type, quantity, and delivery location" },
      { type: "search", label: "Patient Lookup Panel", content: "Search and confirm the requesting patient" },
      { type: "summary", label: "Request Summary", content: "Amenity requests logged in the current shift" },
      { type: "section", label: "Request History", content: "Prior amenity requests for the patient" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Special Need"],
  },

  {
    screenId: "amenity-fulfillment-workspace",
    title: "Amenity Fulfillment Workspace",
    description: "Fulfill and deliver a requested patient amenity",
    layout: "two-column",
    elements: [
      { type: "header", label: "Amenity Fulfillment Workspace", height: "60px" },
      { type: "form", label: "Fulfillment Checklist", content: "Item preparation and delivery confirmation steps" },
      { type: "section", label: "Request Details", content: "Amenity type, quantity, and delivery location" },
      { type: "table", label: "Fulfillment Queue Table", content: "Open amenity requests ranked by wait time" },
      { type: "section", label: "Fulfillment History", content: "Prior amenity fulfillment activity for the patient" },
    ],
    primaryActions: ["Confirm Delivery"],
    secondaryActions: ["Flag Unavailable"],
  },

  {
    screenId: "amenity-inventory-management",
    title: "Amenity Inventory Management",
    description: "Maintain stock levels of hospitality amenity items",
    layout: "two-column",
    elements: [
      { type: "header", label: "Amenity Inventory Management", height: "60px" },
      { type: "table", label: "Inventory Table", content: "Amenity items by category and stock level" },
      { type: "section", label: "Inventory Filters", content: "Filter by category or stock status" },
      { type: "section", label: "Low Stock Alerts", content: "Amenity items below reorder threshold" },
      { type: "form", label: "Restock Request Form", content: "Submit a restock request for a low-stock item" },
    ],
    primaryActions: ["Submit Restock Request"],
    secondaryActions: ["Adjust Stock Count"],
  },

  {
    screenId: "amenity-request-performance-dashboard",
    title: "Amenity Request Performance Dashboard",
    description: "Monitor amenity request volume and fulfillment time",
    layout: "two-column",
    elements: [
      { type: "header", label: "Amenity Request Performance Dashboard", height: "60px" },
      { type: "summary", label: "Performance Summary", content: "Fulfillment time and request volume against target" },
      { type: "table", label: "Performance Trend Table", content: "Fulfillment time trend by amenity category" },
      { type: "section", label: "Stock-Out Alerts", content: "Categories experiencing frequent stock-outs" },
      { type: "section", label: "Performance Filters", content: "Filter by category, department, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag Recurring Stock-Out"],
  },

  {
    screenId: "interpreter-request-intake",
    title: "Interpreter Request Intake",
    description: "Log a request for interpreter or language access support",
    layout: "two-column",
    elements: [
      { type: "header", label: "Interpreter Request Intake", height: "60px" },
      { type: "form", label: "Interpreter Request Form", content: "Language, modality, and encounter urgency" },
      { type: "search", label: "Patient Lookup Panel", content: "Search and confirm the patient requiring interpretation" },
      { type: "summary", label: "Urgency Summary", content: "Request urgency and encounter type rating" },
      { type: "section", label: "Request History", content: "Prior interpreter requests for the patient" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Urgent"],
  },

  {
    screenId: "interpreter-dispatch-scheduling",
    title: "Interpreter Dispatch & Scheduling",
    description: "Schedule or dispatch an interpreter for a requested encounter",
    layout: "two-column",
    elements: [
      { type: "header", label: "Interpreter Dispatch & Scheduling", height: "60px" },
      { type: "table", label: "Dispatch Queue Table", content: "Open interpreter requests ranked by urgency" },
      { type: "section", label: "Interpreter Availability Panel", content: "Available interpreters by language and modality" },
      { type: "section", label: "Urgent Request Alerts", content: "Requests requiring immediate interpreter coverage" },
      { type: "form", label: "Dispatch Assignment Form", content: "Assign an interpreter and modality" },
    ],
    primaryActions: ["Assign Interpreter"],
    secondaryActions: ["Escalate Request"],
  },

  {
    screenId: "remote-interpretation-session-management",
    title: "Remote Interpretation Session Management",
    description: "Manage a live video or phone interpretation session",
    layout: "two-column",
    elements: [
      { type: "header", label: "Remote Interpretation Session Management", height: "60px" },
      { type: "form", label: "Session Control Panel", content: "Connect, monitor, and end the remote interpretation session" },
      { type: "section", label: "Session Details Panel", content: "Language, modality, and connected participants" },
      { type: "summary", label: "Session Quality Summary", content: "Connection quality and session duration" },
      { type: "section", label: "Session History", content: "Prior remote interpretation session activity" },
    ],
    primaryActions: ["End Session"],
    secondaryActions: ["Flag Session Issue"],
  },

  {
    screenId: "language-services-utilization-dashboard",
    title: "Language Services Utilization Dashboard",
    description: "Monitor interpreter request volume and coverage",
    layout: "two-column",
    elements: [
      { type: "header", label: "Language Services Utilization Dashboard", height: "60px" },
      { type: "summary", label: "Utilization Summary", content: "Request volume and coverage rate against target" },
      { type: "table", label: "Language Demand Table", content: "Request volume trend by language and modality" },
      { type: "section", label: "Coverage Gap Alerts", content: "Languages with insufficient interpreter coverage" },
      { type: "section", label: "Utilization Filters", content: "Filter by language, department, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag Coverage Gap"],
  },

  {
    screenId: "complaint-grievance-intake",
    title: "Complaint & Grievance Intake",
    description: "Log a patient or family complaint or formal grievance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Complaint & Grievance Intake", height: "60px" },
      { type: "form", label: "Complaint Intake Form", content: "Complaint category, description, and involved parties" },
      { type: "search", label: "Complainant Lookup Panel", content: "Search and confirm the patient or family member" },
      { type: "summary", label: "Severity Classification", content: "Complaint severity and regulatory reporting requirement" },
      { type: "section", label: "Intake History", content: "Prior complaints or grievances involving the patient" },
    ],
    primaryActions: ["Submit Complaint"],
    secondaryActions: ["Flag as Formal Grievance"],
  },

  {
    screenId: "grievance-investigation-workspace",
    title: "Grievance Investigation Workspace",
    description: "Investigate a formal grievance and document findings",
    layout: "two-column",
    elements: [
      { type: "header", label: "Grievance Investigation Workspace", height: "60px" },
      { type: "form", label: "Investigation Notes", content: "Findings, staff statements, and supporting documentation" },
      { type: "section", label: "Grievance Details Panel", content: "Original complaint and involved parties" },
      { type: "section", label: "Evidence Attachment Panel", content: "Supporting documents and records" },
      { type: "section", label: "Investigation History", content: "Prior investigation activity for the grievance" },
    ],
    primaryActions: ["Submit Findings"],
    secondaryActions: ["Request Additional Statement"],
  },

  {
    screenId: "grievance-resolution-tracking",
    title: "Grievance Resolution Tracking",
    description: "Track resolution actions and closure of a formal grievance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Grievance Resolution Tracking", height: "60px" },
      { type: "form", label: "Resolution Action Form", content: "Resolution outcome and corrective action taken" },
      { type: "table", label: "Resolution Status Table", content: "Open grievances by status and days to deadline" },
      { type: "section", label: "Deadline Alerts", content: "Grievances approaching regulatory resolution deadlines" },
      { type: "section", label: "Resolution History", content: "Historical grievance resolution activity" },
    ],
    primaryActions: ["Close Grievance"],
    secondaryActions: ["Escalate Deadline Risk"],
  },

  {
    screenId: "grievance-trend-analytics",
    title: "Grievance Trend Analytics",
    description: "Analyze complaint and grievance trends",
    layout: "two-column",
    elements: [
      { type: "header", label: "Grievance Trend Analytics", height: "60px" },
      { type: "summary", label: "Trend Summary", content: "Complaint volume and category trend across the reporting period" },
      { type: "table", label: "Category Breakdown Table", content: "Complaints by category, department, and severity" },
      { type: "section", label: "Recurring Issue Alerts", content: "Departments or categories with recurring complaint patterns" },
      { type: "section", label: "Analytics Filters", content: "Filter by category, department, or date range" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Recommend Improvement"],
  },

  {
    screenId: "survey-distribution-management",
    title: "Survey Distribution Management",
    description: "Configure and distribute patient experience surveys",
    layout: "two-column",
    elements: [
      { type: "header", label: "Survey Distribution Management", height: "60px" },
      { type: "form", label: "Survey Configuration Form", content: "Survey template, trigger event, and distribution channel" },
      { type: "table", label: "Distribution Queue Table", content: "Pending survey distributions by episode type" },
      { type: "summary", label: "Distribution Rate Summary", content: "Survey distribution rate against target" },
      { type: "section", label: "Distribution History", content: "Historical survey distribution activity" },
    ],
    primaryActions: ["Publish Distribution"],
    secondaryActions: ["Adjust Trigger"],
  },

  {
    screenId: "feedback-response-collection",
    title: "Feedback Response Collection",
    description: "Collect and review patient experience survey responses",
    layout: "two-column",
    elements: [
      { type: "header", label: "Feedback Response Collection", height: "60px" },
      { type: "table", label: "Response Feed Table", content: "Incoming survey responses by department and score" },
      { type: "search", label: "Response Search", content: "Search responses by patient, department, or score range" },
      { type: "section", label: "Low Score Alerts", content: "Responses scoring below the service recovery threshold" },
      { type: "section", label: "Collection History", content: "Historical feedback response collection activity" },
    ],
    primaryActions: ["Flag for Service Recovery"],
    secondaryActions: ["Archive Response"],
  },

  {
    screenId: "patient-experience-analytics-dashboard",
    title: "Patient Experience Analytics Dashboard",
    description: "Analyze patient experience survey results and satisfaction trends",
    layout: "two-column",
    elements: [
      { type: "header", label: "Patient Experience Analytics Dashboard", height: "60px" },
      { type: "summary", label: "Satisfaction Summary", content: "Overall satisfaction score against target" },
      { type: "table", label: "Satisfaction Trend Table", content: "Satisfaction score trend by department and survey dimension" },
      { type: "section", label: "Satisfaction Risk Alerts", content: "Departments trending below satisfaction target" },
      { type: "section", label: "Analytics Filters", content: "Filter by department, survey dimension, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "service-recovery-action-tracking",
    title: "Service Recovery Action Tracking",
    description: "Track outreach and resolution actions for low experience scores",
    layout: "two-column",
    elements: [
      { type: "header", label: "Service Recovery Action Tracking", height: "60px" },
      { type: "form", label: "Recovery Action Form", content: "Outreach method, outcome, and follow-up owner" },
      { type: "table", label: "Recovery Queue Table", content: "Open service recovery cases ranked by score severity" },
      { type: "section", label: "Deadline Alerts", content: "Cases approaching the target outreach window" },
      { type: "section", label: "Recovery History", content: "Historical service recovery activity" },
    ],
    primaryActions: ["Close Case"],
    secondaryActions: ["Escalate Case"],
  },

  {
    screenId: "volunteer-recruitment-onboarding",
    title: "Volunteer Recruitment & Onboarding",
    description: "Recruit, screen, and onboard new hospital volunteers",
    layout: "two-column",
    elements: [
      { type: "header", label: "Volunteer Recruitment & Onboarding", height: "60px" },
      { type: "form", label: "Onboarding Checklist", content: "Background check, orientation, and training completion" },
      { type: "table", label: "Applicant Pipeline Table", content: "Volunteer applicants by onboarding stage" },
      { type: "summary", label: "Onboarding Status Summary", content: "Applicants pending versus activated" },
      { type: "section", label: "Onboarding History", content: "Historical volunteer onboarding activity" },
    ],
    primaryActions: ["Activate Volunteer"],
    secondaryActions: ["Reject Application"],
  },

  {
    screenId: "volunteer-scheduling-management",
    title: "Volunteer Scheduling Management",
    description: "Schedule volunteer shifts across departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Volunteer Scheduling Management", height: "60px" },
      { type: "table", label: "Schedule Table", content: "Volunteer shifts by department and time slot" },
      { type: "form", label: "Shift Assignment Form", content: "Assign a volunteer to a shift and service area" },
      { type: "section", label: "Coverage Gap Panel", content: "Shifts with insufficient volunteer coverage" },
      { type: "section", label: "Scheduling History", content: "Historical volunteer scheduling activity" },
    ],
    primaryActions: ["Publish Schedule"],
    secondaryActions: ["Adjust Shift"],
  },

  {
    screenId: "volunteer-assignment-tracking",
    title: "Volunteer Assignment Tracking",
    description: "Track volunteer hours and assignment completion",
    layout: "two-column",
    elements: [
      { type: "header", label: "Volunteer Assignment Tracking", height: "60px" },
      { type: "table", label: "Assignment Log Table", content: "Completed volunteer assignments by service area" },
      { type: "summary", label: "Hours Summary", content: "Total volunteer hours logged by period" },
      { type: "form", label: "Assignment Completion Form", content: "Confirm hours and completion for a volunteer shift" },
      { type: "section", label: "Assignment History", content: "Historical volunteer assignment activity" },
    ],
    primaryActions: ["Confirm Completion"],
    secondaryActions: ["Flag Missed Shift"],
  },

  {
    screenId: "volunteer-program-performance-dashboard",
    title: "Volunteer Program Performance Dashboard",
    description: "Monitor volunteer program participation and coverage",
    layout: "two-column",
    elements: [
      { type: "header", label: "Volunteer Program Performance Dashboard", height: "60px" },
      { type: "summary", label: "Program Performance Summary", content: "Active volunteers, total hours, and coverage rate" },
      { type: "table", label: "Participation Trend Table", content: "Volunteer participation trend by service area" },
      { type: "section", label: "Program Risk Alerts", content: "Service areas with declining volunteer coverage" },
      { type: "section", label: "Performance Filters", content: "Filter by service area or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Recruit for Coverage Gap"],
  },

  {
    screenId: "accommodation-request-intake",
    title: "Accommodation Request Intake",
    description: "Log a request for lodging or accommodation support",
    layout: "two-column",
    elements: [
      { type: "header", label: "Accommodation Request Intake", height: "60px" },
      { type: "form", label: "Accommodation Request Form", content: "Family size, duration, and financial need details" },
      { type: "search", label: "Family Lookup Panel", content: "Search and confirm the requesting family and associated patient" },
      { type: "summary", label: "Eligibility Summary", content: "Financial assistance and eligibility rating for the request" },
      { type: "section", label: "Request History", content: "Prior accommodation requests for the family" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Urgent"],
  },

  {
    screenId: "lodging-availability-management",
    title: "Lodging Availability Management",
    description: "Manage available lodging units and partner accommodation inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Lodging Availability Management", height: "60px" },
      { type: "table", label: "Lodging Inventory Table", content: "Lodging units by location, type, and availability" },
      { type: "search", label: "Lodging Search", content: "Search lodging by location, type, or availability window" },
      { type: "summary", label: "Availability Summary", content: "Total, occupied, and available lodging units" },
      { type: "section", label: "Lodging Filters", content: "Filter by location, type, or partner status" },
    ],
    primaryActions: ["Reserve Unit"],
    secondaryActions: ["Release Unit"],
  },

  {
    screenId: "accommodation-assignment-workspace",
    title: "Accommodation Assignment Workspace",
    description: "Assign a family to an available lodging unit",
    layout: "two-column",
    elements: [
      { type: "header", label: "Accommodation Assignment Workspace", height: "60px" },
      { type: "form", label: "Assignment Form", content: "Lodging unit, check-in date, and stay duration" },
      { type: "section", label: "Accommodation Details", content: "Family details and accommodation request context" },
      { type: "section", label: "Check-In Confirmation Panel", content: "Confirmed check-in status and key handoff" },
      { type: "section", label: "Assignment History", content: "Historical accommodation assignment activity" },
    ],
    primaryActions: ["Confirm Check-In"],
    secondaryActions: ["Extend Stay"],
  },

  {
    screenId: "accommodation-utilization-dashboard",
    title: "Accommodation Utilization Dashboard",
    description: "Monitor lodging occupancy and unmet accommodation demand",
    layout: "two-column",
    elements: [
      { type: "header", label: "Accommodation Utilization Dashboard", height: "60px" },
      { type: "summary", label: "Occupancy Summary", content: "Current occupancy rate against total lodging capacity" },
      { type: "table", label: "Stay Duration Table", content: "Average stay duration by lodging type" },
      { type: "section", label: "Unmet Demand Alerts", content: "Periods of unmet accommodation demand" },
      { type: "section", label: "Utilization Filters", content: "Filter by location, lodging type, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Request Capacity Expansion"],
  },

  {
    screenId: "hospitality-services-dashboard",
    title: "Hospitality Services Dashboard",
    description: "Enterprise view of hospitality program performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hospitality Services Dashboard", height: "60px" },
      { type: "summary", label: "Program Summary", content: "Headline performance across all hospitality service programs" },
      { type: "table", label: "Program Trend Table", content: "Performance trend by program and service area" },
      { type: "section", label: "Program Risk Alerts", content: "Programs trending outside target thresholds" },
      { type: "section", label: "Program Filters", content: "Filter by program, department, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "service-quality-benchmarking",
    title: "Service Quality Benchmarking",
    description: "Benchmark hospitality service quality against standards",
    layout: "two-column",
    elements: [
      { type: "header", label: "Service Quality Benchmarking", height: "60px" },
      { type: "table", label: "Benchmark Comparison Table", content: "Service quality metrics against internal and external benchmarks" },
      { type: "summary", label: "Benchmark Summary", content: "Overall benchmark performance rating" },
      { type: "section", label: "Benchmark Gap Alerts", content: "Metrics falling below benchmark targets" },
      { type: "section", label: "Benchmark Filters", content: "Filter by program, metric, or benchmark source" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Set Improvement Target"],
  },

  {
    screenId: "hospitality-demand-forecasting",
    title: "Hospitality Demand Forecasting",
    description: "Forecast future demand for hospitality services",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hospitality Demand Forecasting", height: "60px" },
      { type: "summary", label: "Demand Forecast Chart", content: "Projected demand by service program over the planning horizon" },
      { type: "table", label: "Forecast Driver Table", content: "Historical volume and capacity plan drivers behind the forecast" },
      { type: "section", label: "Forecast Scenario Panel", content: "Adjustable assumptions for demand scenarios" },
      { type: "section", label: "Forecast Filters", content: "Filter by program, department, or time horizon" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Assumptions"],
  },

  {
    screenId: "executive-hospitality-dashboard",
    title: "Executive Hospitality Dashboard",
    description: "Executive summary of hospitality services program performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Hospitality Dashboard", height: "60px" },
      { type: "summary", label: "Executive Summary Panel", content: "Headline satisfaction, response time, and program compliance metrics" },
      { type: "card", label: "Program Scorecard", content: "Program performance scored against enterprise targets" },
      { type: "section", label: "Risk Exposure Alerts", content: "Compliance or satisfaction risks requiring executive attention" },
      { type: "section", label: "Strategic Initiatives Panel", content: "Active hospitality services strategic initiatives" },
    ],
    primaryActions: ["Publish Summary"],
    secondaryActions: ["Schedule Executive Briefing"],
  },

  {
    screenId: "outbreak-signal-detection",
    title: "Outbreak Signal Detection",
    description: "Monitor infection surveillance data for early outbreak signals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Outbreak Signal Detection", height: "60px" },
      { type: "table", label: "Signal Detection Table", content: "Infection counts trending above expected baseline by unit" },
      { type: "section", label: "Signal Detection Filters", content: "Filter by unit, organism, or date range" },
      { type: "section", label: "Signal Alerts", content: "Units or organisms exceeding outbreak threshold" },
      { type: "section", label: "Detection History", content: "Historical signal detection activity" },
    ],
    primaryActions: ["Open Investigation"],
    secondaryActions: ["Dismiss Signal"],
  },

  {
    screenId: "outbreak-investigation-workspace",
    title: "Outbreak Investigation Workspace",
    description: "Investigate a suspected outbreak and map cases",
    layout: "two-column",
    elements: [
      { type: "header", label: "Outbreak Investigation Workspace", height: "60px" },
      { type: "table", label: "Case Mapping Table", content: "Cases linked to the outbreak by time, location, and exposure" },
      { type: "form", label: "Investigation Notes", content: "Hypothesis, findings, and suspected transmission route" },
      { type: "section", label: "Case Timeline Panel", content: "Chronological onset timeline across linked cases" },
      { type: "section", label: "Investigation History", content: "Prior investigation activity for the outbreak" },
    ],
    primaryActions: ["Confirm Outbreak"],
    secondaryActions: ["Add Linked Case"],
  },

  {
    screenId: "outbreak-containment-management",
    title: "Outbreak Containment Management",
    description: "Coordinate containment measures for a confirmed outbreak",
    layout: "two-column",
    elements: [
      { type: "header", label: "Outbreak Containment Management", height: "60px" },
      { type: "form", label: "Containment Measure Form", content: "Cohorting, enhanced precautions, or unit closure actions" },
      { type: "table", label: "Containment Status Table", content: "Active containment measures by unit and status" },
      { type: "section", label: "Containment Risk Alerts", content: "Units where containment measures are not yet effective" },
      { type: "section", label: "Containment History", content: "Historical containment measure activity" },
    ],
    primaryActions: ["Activate Measure"],
    secondaryActions: ["Lift Measure"],
  },

  {
    screenId: "outbreak-resolution-reporting",
    title: "Outbreak Resolution & Reporting",
    description: "Close an outbreak investigation and generate a final report",
    layout: "two-column",
    elements: [
      { type: "header", label: "Outbreak Resolution & Reporting", height: "60px" },
      { type: "form", label: "Resolution Summary Form", content: "Root cause, containment outcome, and lessons learned" },
      { type: "summary", label: "Outbreak Timeline Summary", content: "Full outbreak timeline from detection through resolution" },
      { type: "table", label: "Resolution Report Table", content: "Closed outbreaks by organism and unit" },
      { type: "section", label: "Resolution History", content: "Historical outbreak resolution activity" },
    ],
    primaryActions: ["Close Outbreak"],
    secondaryActions: ["Publish Report"],
  },

  {
    screenId: "hand-hygiene-observation-capture",
    title: "Hand Hygiene Observation Capture",
    description: "Record a direct observation of hand hygiene compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hand Hygiene Observation Capture", height: "60px" },
      { type: "form", label: "Observation Form", content: "WHO moment, compliance outcome, and staff role observed" },
      { type: "section", label: "Unit Selector Panel", content: "Select the unit and shift being observed" },
      { type: "summary", label: "Observation Session Summary", content: "Observations logged in the current session" },
      { type: "section", label: "Observation History", content: "Historical hand hygiene observation activity" },
    ],
    primaryActions: ["Submit Observation"],
    secondaryActions: ["Flag Noncompliance"],
  },

  {
    screenId: "hand-hygiene-compliance-dashboard",
    title: "Hand Hygiene Compliance Dashboard",
    description: "Monitor hand hygiene compliance rates and trends by unit",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hand Hygiene Compliance Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Rate Summary", content: "Enterprise and unit-level compliance rate against target" },
      { type: "table", label: "Compliance Trend Table", content: "Compliance rate trend by unit and shift" },
      { type: "section", label: "Compliance Risk Alerts", content: "Units trending below compliance target" },
      { type: "section", label: "Compliance Filters", content: "Filter by unit, shift, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "hand-hygiene-unit-benchmarking",
    title: "Hand Hygiene Unit Benchmarking",
    description: "Compare hand hygiene compliance performance across units",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hand Hygiene Unit Benchmarking", height: "60px" },
      { type: "table", label: "Benchmark Ranking Table", content: "Units ranked by compliance rate" },
      { type: "summary", label: "Benchmark Summary", content: "Enterprise average compliance against top-performer benchmark" },
      { type: "section", label: "Underperforming Unit Alerts", content: "Units consistently ranking below benchmark" },
      { type: "section", label: "Benchmark Filters", content: "Filter by unit type or reporting period" },
    ],
    primaryActions: ["Publish Ranking"],
    secondaryActions: ["Recognize Top Performer"],
  },

  {
    screenId: "hand-hygiene-improvement-action-tracking",
    title: "Hand Hygiene Improvement Action Tracking",
    description: "Track improvement actions for underperforming units",
    layout: "two-column",
    elements: [
      { type: "header", label: "Hand Hygiene Improvement Action Tracking", height: "60px" },
      { type: "form", label: "Improvement Action Form", content: "Education, coaching, or process change action taken" },
      { type: "table", label: "Action Status Table", content: "Open improvement actions by unit and status" },
      { type: "section", label: "Deadline Alerts", content: "Improvement actions approaching their target completion date" },
      { type: "section", label: "Action History", content: "Historical improvement action activity" },
    ],
    primaryActions: ["Close Action"],
    secondaryActions: ["Escalate Action"],
  },

  {
    screenId: "antimicrobial-prescription-review",
    title: "Antimicrobial Prescription Review",
    description: "Review an active antimicrobial prescription for appropriateness",
    layout: "two-column",
    elements: [
      { type: "header", label: "Antimicrobial Prescription Review", height: "60px" },
      { type: "form", label: "Prescription Review Form", content: "Indication, dosing, and de-escalation assessment" },
      { type: "table", label: "Prescription Queue Table", content: "Active antimicrobial prescriptions flagged for review" },
      { type: "section", label: "Review Priority Alerts", content: "Prescriptions exceeding recommended duration or spectrum" },
      { type: "section", label: "Review History", content: "Historical prescription review activity" },
    ],
    primaryActions: ["Approve Prescription"],
    secondaryActions: ["Recommend De-escalation"],
  },

  {
    screenId: "stewardship-intervention-tracking",
    title: "Stewardship Intervention Tracking",
    description: "Track pharmacist stewardship interventions and outcomes",
    layout: "two-column",
    elements: [
      { type: "header", label: "Stewardship Intervention Tracking", height: "60px" },
      { type: "form", label: "Intervention Form", content: "Intervention type, rationale, and prescriber response" },
      { type: "table", label: "Intervention Log Table", content: "Logged interventions by type and acceptance status" },
      { type: "summary", label: "Intervention Summary", content: "Acceptance rate across intervention types" },
      { type: "section", label: "Intervention History", content: "Historical stewardship intervention activity" },
    ],
    primaryActions: ["Log Outcome"],
    secondaryActions: ["Escalate Intervention"],
  },

  {
    screenId: "antibiogram-management",
    title: "Antibiogram Management",
    description: "Maintain the facility antibiogram",
    layout: "two-column",
    elements: [
      { type: "header", label: "Antibiogram Management", height: "60px" },
      { type: "table", label: "Antibiogram Table", content: "Organism susceptibility rates by antimicrobial agent" },
      { type: "section", label: "Antibiogram Filters", content: "Filter by organism, specimen source, or reporting period" },
      { type: "summary", label: "Resistance Trend Summary", content: "Resistance pattern trend across reporting periods" },
      { type: "section", label: "Publication History", content: "Historical antibiogram publication activity" },
    ],
    primaryActions: ["Publish Antibiogram"],
    secondaryActions: ["Flag Emerging Resistance"],
  },

  {
    screenId: "antimicrobial-utilization-dashboard",
    title: "Antimicrobial Utilization Dashboard",
    description: "Monitor antimicrobial utilization rates and stewardship impact",
    layout: "two-column",
    elements: [
      { type: "header", label: "Antimicrobial Utilization Dashboard", height: "60px" },
      { type: "summary", label: "Utilization Summary", content: "Days of therapy per patient-day against target" },
      { type: "table", label: "Utilization Trend Table", content: "Utilization trend by antimicrobial class and unit" },
      { type: "section", label: "Utilization Risk Alerts", content: "Units or classes trending above expected utilization" },
      { type: "section", label: "Utilization Filters", content: "Filter by unit, antimicrobial class, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "ipc-rounding-checklist",
    title: "IPC Rounding Checklist",
    description: "Conduct a structured infection prevention and control rounding visit",
    layout: "two-column",
    elements: [
      { type: "header", label: "IPC Rounding Checklist", height: "60px" },
      { type: "form", label: "Rounding Checklist", content: "PPE availability, precaution signage, and hygiene station checks" },
      { type: "table", label: "Unit Rounding Schedule", content: "Scheduled rounding visits by unit and date" },
      { type: "summary", label: "Rounding Summary", content: "Rounding visits completed in the current cycle" },
      { type: "section", label: "Rounding History", content: "Historical IPC rounding activity for the unit" },
    ],
    primaryActions: ["Submit Checklist"],
    secondaryActions: ["Flag Finding"],
  },

  {
    screenId: "ipc-audit-finding-management",
    title: "IPC Audit Finding Management",
    description: "Manage findings identified during IPC audits",
    layout: "two-column",
    elements: [
      { type: "header", label: "IPC Audit Finding Management", height: "60px" },
      { type: "table", label: "Finding Table", content: "Open IPC audit findings by unit and severity" },
      { type: "form", label: "Finding Detail Form", content: "Finding description, root cause, and severity rating" },
      { type: "section", label: "Finding Risk Alerts", content: "Findings with elevated patient safety risk" },
      { type: "section", label: "Finding History", content: "Historical IPC audit finding activity" },
    ],
    primaryActions: ["Assign Owner"],
    secondaryActions: ["Close Finding"],
  },

  {
    screenId: "ipc-corrective-action-tracking",
    title: "IPC Corrective Action Tracking",
    description: "Track corrective actions for infection prevention audit findings",
    layout: "two-column",
    elements: [
      { type: "header", label: "IPC Corrective Action Tracking", height: "60px" },
      { type: "form", label: "Corrective Action Form", content: "Corrective action plan and verification method" },
      { type: "table", label: "Corrective Action Table", content: "Open corrective actions by unit and deadline" },
      { type: "section", label: "Deadline Alerts", content: "Corrective actions approaching or past their deadline" },
      { type: "section", label: "Corrective Action History", content: "Historical corrective action activity" },
    ],
    primaryActions: ["Verify Effectiveness"],
    secondaryActions: ["Escalate Overdue Action"],
  },

  {
    screenId: "ipc-program-performance-dashboard",
    title: "IPC Program Performance Dashboard",
    description: "Monitor infection prevention and control program performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "IPC Program Performance Dashboard", height: "60px" },
      { type: "summary", label: "Program Performance Summary", content: "Outbreak rate, hand hygiene compliance, and audit closure rate" },
      { type: "table", label: "Program Trend Table", content: "Program performance trend across reporting periods" },
      { type: "section", label: "Program Risk Alerts", content: "Metrics trending outside target thresholds" },
      { type: "section", label: "Program Filters", content: "Filter by unit, program area, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "equipment-checkout-request",
    title: "Equipment Check-Out Request",
    description: "Request check-out of a shared clinical equipment item",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Check-Out Request", height: "60px" },
      { type: "form", label: "Check-Out Request Form", content: "Equipment type, patient, and expected duration of use" },
      { type: "search", label: "Equipment Lookup Panel", content: "Search available equipment by type and location" },
      { type: "summary", label: "Priority Summary", content: "Clinical urgency rating for the check-out request" },
      { type: "section", label: "Request History", content: "Prior check-out requests for the unit" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag Urgent"],
  },

  {
    screenId: "equipment-assignment-workspace",
    title: "Equipment Assignment Workspace",
    description: "Assign a checked-out equipment item to a patient",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Assignment Workspace", height: "60px" },
      { type: "form", label: "Assignment Form", content: "Equipment item, patient, and assigning staff member" },
      { type: "section", label: "Request Details", content: "Original check-out request and equipment type" },
      { type: "section", label: "Assignment Confirmation Panel", content: "Confirmed handoff status and location" },
      { type: "section", label: "Assignment History", content: "Historical equipment assignment activity" },
    ],
    primaryActions: ["Confirm Assignment"],
    secondaryActions: ["Reassign Equipment"],
  },

  {
    screenId: "ward-equipment-availability-board",
    title: "Ward Equipment Availability Board",
    description: "Monitor real-time equipment availability by ward",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ward Equipment Availability Board", height: "60px" },
      { type: "table", label: "Availability Board Table", content: "Equipment status by ward: available, in-use, or in-reprocessing" },
      { type: "search", label: "Availability Search", content: "Search equipment by type or ward" },
      { type: "summary", label: "Availability Summary", content: "Total, available, and in-use equipment counts" },
      { type: "section", label: "Availability Filters", content: "Filter by ward, equipment type, or status" },
    ],
    primaryActions: ["Request Transfer"],
    secondaryActions: ["Flag Shortage"],
  },

  {
    screenId: "equipment-return-check-in",
    title: "Equipment Return Check-In",
    description: "Check in a returned equipment item",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Return Check-In", height: "60px" },
      { type: "form", label: "Return Check-In Form", content: "Returning ward, condition on return, and next routing step" },
      { type: "table", label: "Return Queue Table", content: "Items awaiting check-in by ward" },
      { type: "section", label: "Return Condition Alerts", content: "Items returned with visible damage or contamination" },
      { type: "section", label: "Check-In History", content: "Historical equipment return activity" },
    ],
    primaryActions: ["Confirm Check-In"],
    secondaryActions: ["Route to Reprocessing"],
  },

  {
    screenId: "pre-use-verification-checklist",
    title: "Pre-Use Verification Checklist",
    description: "Complete a functional and safety pre-use check",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pre-Use Verification Checklist", height: "60px" },
      { type: "form", label: "Pre-Use Checklist", content: "Power-on, alarm, and physical integrity checks" },
      { type: "section", label: "Equipment Details Panel", content: "Equipment identity, last maintenance, and calibration status" },
      { type: "summary", label: "Pass Rate Summary", content: "Pre-use checks completed and pass rate for the shift" },
      { type: "section", label: "Check History", content: "Prior pre-use verification activity for the equipment item" },
    ],
    primaryActions: ["Confirm Pass"],
    secondaryActions: ["Flag Failure"],
  },

  {
    screenId: "pre-use-verification-exception-management",
    title: "Pre-Use Verification Exception Management",
    description: "Manage equipment that fails pre-use verification",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pre-Use Verification Exception Management", height: "60px" },
      { type: "form", label: "Exception Form", content: "Failure description and immediate disposition" },
      { type: "table", label: "Exception Queue Table", content: "Open pre-use failures by ward and equipment type" },
      { type: "section", label: "Exception Risk Alerts", content: "Failures affecting critical or life-support equipment" },
      { type: "section", label: "Exception History", content: "Historical pre-use exception activity" },
    ],
    primaryActions: ["Route for Repair"],
    secondaryActions: ["Remove from Service"],
  },

  {
    screenId: "pre-use-verification-compliance-dashboard",
    title: "Pre-Use Verification Compliance Dashboard",
    description: "Monitor pre-use verification completion rates and failure trends",
    layout: "two-column",
    elements: [
      { type: "header", label: "Pre-Use Verification Compliance Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Summary", content: "Enterprise pre-use check completion rate against target" },
      { type: "table", label: "Compliance Trend Table", content: "Completion and failure rate trend by ward" },
      { type: "section", label: "Compliance Risk Alerts", content: "Wards trending below verification compliance target" },
      { type: "section", label: "Compliance Filters", content: "Filter by ward, equipment type, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Escalate Noncompliance"],
  },

  {
    screenId: "equipment-quarantine-management",
    title: "Equipment Quarantine Management",
    description: "Manage equipment removed from service pending disposition",
    layout: "two-column",
    elements: [
      { type: "header", label: "Equipment Quarantine Management", height: "60px" },
      { type: "table", label: "Quarantine Queue Table", content: "Equipment currently quarantined by reason and ward" },
      { type: "form", label: "Quarantine Status Form", content: "Update quarantine status and disposition decision" },
      { type: "section", label: "Duration Alerts", content: "Equipment quarantined beyond the expected resolution window" },
      { type: "section", label: "Quarantine History", content: "Historical equipment quarantine activity" },
    ],
    primaryActions: ["Release from Quarantine"],
    secondaryActions: ["Extend Quarantine"],
  },

  {
    screenId: "reprocessing-request-intake",
    title: "Reprocessing Request Intake",
    description: "Log a request to clean and disinfect clinical equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reprocessing Request Intake", height: "60px" },
      { type: "form", label: "Reprocessing Request Form", content: "Equipment type, contamination level, and requesting ward" },
      { type: "search", label: "Equipment Lookup Panel", content: "Search and confirm the equipment requiring reprocessing" },
      { type: "summary", label: "Contamination Level Summary", content: "Contamination and precaution category for the item" },
      { type: "section", label: "Request History", content: "Prior reprocessing requests for the equipment item" },
    ],
    primaryActions: ["Submit Request"],
    secondaryActions: ["Flag High-Risk Contamination"],
  },

  {
    screenId: "reprocessing-execution-workspace",
    title: "Reprocessing Execution Workspace",
    description: "Execute cleaning and disinfection of a clinical equipment item",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reprocessing Execution Workspace", height: "60px" },
      { type: "form", label: "Reprocessing Checklist", content: "Cleaning agent, contact time, and disinfection method steps" },
      { type: "section", label: "Request Details", content: "Equipment type, contamination level, and requesting ward" },
      { type: "section", label: "Supplies Panel", content: "Cleaning and disinfection supplies used" },
      { type: "section", label: "Execution History", content: "Prior reprocessing activity for the equipment item" },
    ],
    primaryActions: ["Complete Reprocessing"],
    secondaryActions: ["Flag Issue"],
  },

  {
    screenId: "reprocessing-verification-signoff",
    title: "Reprocessing Verification Sign-Off",
    description: "Verify completed reprocessing before equipment returns to inventory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reprocessing Verification Sign-Off", height: "60px" },
      { type: "form", label: "Sign-Off Checklist", content: "Visual inspection and reprocessing completeness checks" },
      { type: "summary", label: "Reprocessing Summary", content: "Completed reprocessing steps and supplies used" },
      { type: "section", label: "Sign-Off Exceptions", content: "Incomplete or failed reprocessing requiring rework" },
      { type: "section", label: "Sign-Off History", content: "Prior sign-off outcomes for the equipment item" },
    ],
    primaryActions: ["Approve Sign-Off"],
    secondaryActions: ["Return for Rework"],
  },

  {
    screenId: "reprocessing-compliance-dashboard",
    title: "Reprocessing Compliance Dashboard",
    description: "Monitor equipment reprocessing turnaround time and compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Reprocessing Compliance Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Summary", content: "Average reprocessing turnaround time against target" },
      { type: "table", label: "Trend Table", content: "Turnaround and compliance trend by equipment type" },
      { type: "section", label: "Risk Alerts", content: "Equipment types trending above target turnaround time" },
      { type: "section", label: "Compliance Filters", content: "Filter by equipment type, ward, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Escalate Delay"],
  },

  {
    screenId: "competency-curriculum-management",
    title: "Competency Curriculum Management",
    description: "Define and maintain training curricula for equipment competency",
    layout: "two-column",
    elements: [
      { type: "header", label: "Competency Curriculum Management", height: "60px" },
      { type: "table", label: "Curriculum Table", content: "Training modules by equipment category and required role" },
      { type: "form", label: "Curriculum Form", content: "Module content, renewal interval, and assessment method" },
      { type: "summary", label: "Coverage Summary", content: "Equipment categories with an active training curriculum" },
      { type: "section", label: "Curriculum History", content: "Historical curriculum change activity" },
    ],
    primaryActions: ["Publish Curriculum"],
    secondaryActions: ["Retire Module"],
  },

  {
    screenId: "staff-competency-assessment",
    title: "Staff Competency Assessment",
    description: "Assess and record staff competency on clinical equipment",
    layout: "two-column",
    elements: [
      { type: "header", label: "Staff Competency Assessment", height: "60px" },
      { type: "form", label: "Assessment Form", content: "Skill checklist and assessor sign-off" },
      { type: "search", label: "Staff Lookup Panel", content: "Search and confirm the staff member being assessed" },
      { type: "summary", label: "Outcome Summary", content: "Pass, remediation needed, or fail outcome" },
      { type: "section", label: "Assessment History", content: "Prior competency assessments for the staff member" },
    ],
    primaryActions: ["Certify Competency"],
    secondaryActions: ["Require Remediation"],
  },

  {
    screenId: "competency-expiration-tracking",
    title: "Competency Expiration Tracking",
    description: "Track upcoming and overdue competency renewals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Competency Expiration Tracking", height: "60px" },
      { type: "table", label: "Expiration Table", content: "Staff competencies by expiration date and equipment category" },
      { type: "section", label: "Expiration Filters", content: "Filter by department, equipment category, or expiration window" },
      { type: "section", label: "Overdue Alerts", content: "Staff with expired or soon-to-expire competencies" },
      { type: "form", label: "Renewal Reminder Form", content: "Send a renewal reminder to affected staff" },
    ],
    primaryActions: ["Send Reminder"],
    secondaryActions: ["Restrict Access"],
  },

  {
    screenId: "training-program-performance-dashboard",
    title: "Training Program Performance Dashboard",
    description: "Monitor clinical equipment training completion and competency compliance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Training Program Performance Dashboard", height: "60px" },
      { type: "summary", label: "Performance Summary", content: "Training completion and competency compliance rate" },
      { type: "table", label: "Trend Table", content: "Completion rate trend by department and equipment category" },
      { type: "section", label: "Risk Alerts", content: "Departments trending below training compliance target" },
      { type: "section", label: "Performance Filters", content: "Filter by department, equipment category, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "unified-performance-dashboard",
    title: "Unified Performance Dashboard",
    description: "Consolidated performance metrics across ancillary departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Unified Performance Dashboard", height: "60px" },
      { type: "summary", label: "Unified Summary", content: "Headline performance indicators across all ancillary departments" },
      { type: "table", label: "Department Performance Table", content: "Key metrics by department against target" },
      { type: "section", label: "Performance Alerts", content: "Departments trending outside target thresholds" },
      { type: "section", label: "Dashboard Filters", content: "Filter by department, metric category, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Schedule Leadership Review"],
  },

  {
    screenId: "cross-department-kpi-configuration",
    title: "Cross-Department KPI Configuration",
    description: "Define the standardized KPI set for ancillary departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Cross-Department KPI Configuration", height: "60px" },
      { type: "table", label: "KPI Registry Table", content: "Defined KPIs by category and applicable department" },
      { type: "form", label: "KPI Definition Form", content: "KPI formula, target, and reporting cadence" },
      { type: "summary", label: "Coverage Summary", content: "Departments with a fully configured KPI set" },
      { type: "section", label: "Configuration History", content: "Historical KPI configuration changes" },
    ],
    primaryActions: ["Publish KPI"],
    secondaryActions: ["Retire KPI"],
  },

  {
    screenId: "performance-anomaly-detection",
    title: "Performance Anomaly Detection",
    description: "Detect unusual performance shifts across ancillary metrics",
    layout: "two-column",
    elements: [
      { type: "header", label: "Performance Anomaly Detection", height: "60px" },
      { type: "table", label: "Anomaly Detection Table", content: "Metrics trending outside expected statistical range by department" },
      { type: "section", label: "Detection Filters", content: "Filter by department, metric, or severity" },
      { type: "section", label: "Anomaly Alerts", content: "Metrics exceeding the anomaly detection threshold" },
      { type: "section", label: "Detection History", content: "Historical anomaly detection activity" },
    ],
    primaryActions: ["Investigate Anomaly"],
    secondaryActions: ["Dismiss Anomaly"],
  },

  {
    screenId: "department-performance-drilldown",
    title: "Department Performance Drilldown",
    description: "Drill into a single department's detailed performance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Performance Drilldown", height: "60px" },
      { type: "table", label: "Department Metric Table", content: "All configured KPIs for the selected department" },
      { type: "search", label: "Department Search", content: "Search and select an ancillary department" },
      { type: "summary", label: "Department Summary", content: "Overall performance rating for the selected department" },
      { type: "section", label: "Department History", content: "Historical performance trend for the selected department" },
    ],
    primaryActions: ["Add Annotation"],
    secondaryActions: ["Export Drilldown"],
  },

  {
    screenId: "sla-definition-management",
    title: "SLA Definition Management",
    description: "Define service level agreements for ancillary departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "SLA Definition Management", height: "60px" },
      { type: "table", label: "SLA Registry Table", content: "Defined SLAs by department and service category" },
      { type: "form", label: "SLA Definition Form", content: "SLA target, measurement method, and review cadence" },
      { type: "summary", label: "Coverage Summary", content: "Departments with a current, active SLA" },
      { type: "section", label: "Definition History", content: "Historical SLA definition changes" },
    ],
    primaryActions: ["Publish SLA"],
    secondaryActions: ["Revise SLA"],
  },

  {
    screenId: "sla-compliance-benchmarking-dashboard",
    title: "SLA Compliance Benchmarking Dashboard",
    description: "Monitor SLA compliance rates across ancillary departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "SLA Compliance Benchmarking Dashboard", height: "60px" },
      { type: "summary", label: "Compliance Summary", content: "Enterprise SLA compliance rate against target" },
      { type: "table", label: "Compliance Trend Table", content: "SLA compliance trend by department" },
      { type: "section", label: "Compliance Risk Alerts", content: "Departments trending below SLA compliance target" },
      { type: "section", label: "Compliance Filters", content: "Filter by department, SLA category, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Escalate Risk"],
  },

  {
    screenId: "department-benchmarking-comparison",
    title: "Department Benchmarking Comparison",
    description: "Compare ancillary department performance side by side",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Benchmarking Comparison", height: "60px" },
      { type: "table", label: "Benchmark Comparison Table", content: "Departments ranked side by side on selected metrics" },
      { type: "section", label: "Comparison Filters", content: "Filter by metric, department group, or reporting period" },
      { type: "section", label: "Outlier Alerts", content: "Departments significantly above or below the peer average" },
      { type: "summary", label: "Comparison Summary", content: "Overall ranking summary across compared departments" },
    ],
    primaryActions: ["Publish Comparison"],
    secondaryActions: ["Flag Outlier"],
  },

  {
    screenId: "sla-breach-escalation-tracking",
    title: "SLA Breach Escalation Tracking",
    description: "Track SLA breaches and escalation status",
    layout: "two-column",
    elements: [
      { type: "header", label: "SLA Breach Escalation Tracking", height: "60px" },
      { type: "table", label: "Breach Queue Table", content: "Open SLA breaches by department and severity" },
      { type: "form", label: "Escalation Form", content: "Escalation path and resolution owner" },
      { type: "section", label: "Deadline Alerts", content: "Breaches approaching their resolution deadline" },
      { type: "section", label: "Breach History", content: "Historical SLA breach and resolution activity" },
    ],
    primaryActions: ["Close Breach"],
    secondaryActions: ["Escalate Breach"],
  },

  {
    screenId: "ancillary-cost-allocation-dashboard",
    title: "Ancillary Cost Allocation Dashboard",
    description: "Monitor how ancillary costs are allocated across departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ancillary Cost Allocation Dashboard", height: "60px" },
      { type: "summary", label: "Cost Allocation Summary", content: "Total ancillary cost allocated by department" },
      { type: "table", label: "Cost Allocation Table", content: "Cost allocation detail by service category and cost center" },
      { type: "section", label: "Allocation Alerts", content: "Cost centers with unusual allocation patterns" },
      { type: "section", label: "Allocation Filters", content: "Filter by department, cost center, or date range" },
    ],
    primaryActions: ["Export Report"],
    secondaryActions: ["Flag Anomaly"],
  },

  {
    screenId: "budget-variance-analysis",
    title: "Budget Variance Analysis",
    description: "Analyze actual versus budgeted spend across departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Budget Variance Analysis", height: "60px" },
      { type: "summary", label: "Variance Summary", content: "Aggregate budget variance against plan" },
      { type: "table", label: "Variance Trend Table", content: "Actual versus budget trend by department" },
      { type: "section", label: "Variance Risk Alerts", content: "Departments trending significantly over budget" },
      { type: "form", label: "Variance Explanation Form", content: "Document the driver behind a significant variance" },
    ],
    primaryActions: ["Submit Explanation"],
    secondaryActions: ["Escalate Variance"],
  },

  {
    screenId: "cost-per-unit-benchmarking",
    title: "Cost per Unit Benchmarking",
    description: "Benchmark ancillary service unit costs",
    layout: "two-column",
    elements: [
      { type: "header", label: "Cost per Unit Benchmarking", height: "60px" },
      { type: "table", label: "Unit Cost Table", content: "Cost per unit of service by department and service type" },
      { type: "summary", label: "Benchmark Summary", content: "Unit costs against internal target and external benchmark" },
      { type: "section", label: "Cost Gap Alerts", content: "Services with unit costs significantly above benchmark" },
      { type: "section", label: "Benchmark Filters", content: "Filter by department, service type, or benchmark source" },
    ],
    primaryActions: ["Publish Benchmark"],
    secondaryActions: ["Flag Improvement Opportunity"],
  },

  {
    screenId: "budget-forecast-planning",
    title: "Budget Forecast Planning",
    description: "Forecast future ancillary services budget needs",
    layout: "two-column",
    elements: [
      { type: "header", label: "Budget Forecast Planning", height: "60px" },
      { type: "summary", label: "Forecast Chart", content: "Projected ancillary budget by department over the planning horizon" },
      { type: "table", label: "Forecast Driver Table", content: "Volume, cost, and capacity drivers behind the forecast" },
      { type: "section", label: "Forecast Scenario Panel", content: "Adjustable assumptions for budget forecast scenarios" },
      { type: "section", label: "Forecast Filters", content: "Filter by department, cost category, or time horizon" },
    ],
    primaryActions: ["Publish Forecast"],
    secondaryActions: ["Adjust Scenario"],
  },

  {
    screenId: "executive-ancillary-scorecard",
    title: "Executive Ancillary Scorecard",
    description: "Consolidated executive scorecard for ancillary services",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Ancillary Scorecard", height: "60px" },
      { type: "summary", label: "Scorecard Summary", content: "Headline performance, cost, and compliance metrics across ancillary services" },
      { type: "card", label: "Department Scorecards", content: "Individual department performance scored against enterprise targets" },
      { type: "section", label: "Risk Alerts", content: "Ancillary services risks requiring executive attention" },
      { type: "section", label: "Scorecard Filters", content: "Filter by department, metric category, or reporting period" },
    ],
    primaryActions: ["Publish Scorecard"],
    secondaryActions: ["Schedule Briefing"],
  },

  {
    screenId: "ancillary-services-strategic-initiative-tracking",
    title: "Ancillary Services Strategic Initiative Tracking",
    description: "Track strategic initiatives spanning ancillary departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ancillary Services Strategic Initiative Tracking", height: "60px" },
      { type: "table", label: "Initiative Table", content: "Strategic initiatives by department, status, and target completion" },
      { type: "form", label: "Initiative Form", content: "Initiative scope, owner, and expected impact" },
      { type: "summary", label: "Progress Summary", content: "Initiatives on track versus at risk" },
      { type: "section", label: "Initiative History", content: "Historical strategic initiative activity" },
    ],
    primaryActions: ["Update Status"],
    secondaryActions: ["Close Initiative"],
  },

  {
    screenId: "board-reporting-package-generation",
    title: "Board Reporting Package Generation",
    description: "Assemble the ancillary services board reporting package",
    layout: "two-column",
    elements: [
      { type: "header", label: "Board Reporting Package Generation", height: "60px" },
      { type: "form", label: "Report Package Builder", content: "Select sections, metrics, and departments to include" },
      { type: "summary", label: "Report Preview", content: "Preview of the assembled reporting package" },
      { type: "table", label: "Distribution Table", content: "Board and executive recipients for the report package" },
      { type: "section", label: "Package History", content: "Historical board reporting package activity" },
    ],
    primaryActions: ["Generate Report"],
    secondaryActions: ["Distribute Report"],
  },

  {
    screenId: "ancillary-services-benchmarking-vs-industry",
    title: "Ancillary Services Industry Benchmarking",
    description: "Compare enterprise ancillary performance against industry benchmarks",
    layout: "two-column",
    elements: [
      { type: "header", label: "Ancillary Services Industry Benchmarking", height: "60px" },
      { type: "table", label: "Industry Benchmark Table", content: "Enterprise metrics against published industry benchmark data" },
      { type: "summary", label: "Benchmark Summary", content: "Overall percentile ranking against industry peers" },
      { type: "section", label: "Benchmark Gap Alerts", content: "Metrics falling significantly below industry benchmark" },
      { type: "section", label: "Benchmark Filters", content: "Filter by department, metric category, or benchmark source" },
    ],
    primaryActions: ["Publish Report"],
    secondaryActions: ["Set Improvement Goal"],
  },

  {
    screenId: "org-hierarchy-explorer",
    title: "Enterprise Organization Explorer",
    description: "Browse the complete organizational hierarchy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Organization Explorer", height: "60px" },
      { type: "section", label: "Hierarchy Tree", content: "Expandable tree of organizational entities" },
      { type: "section", label: "Entity Details", content: "Details for the selected organizational node" },
      { type: "search", label: "Entity Search", content: "Search for an organizational entity by name or code" },
    ],
    primaryActions: ["View Node Detail"],
    secondaryActions: ["Export Org Chart"],
  },

  {
    screenId: "org-chart-builder",
    title: "Interactive Organization Chart Builder",
    description: "Drag-and-drop organizational restructuring with live validation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Interactive Organization Chart Builder", height: "60px" },
      { type: "section", label: "Chart Canvas", content: "Drag-and-drop organizational chart workspace" },
      { type: "form", label: "Node Editor", content: "Edit attributes of the selected organizational node" },
      { type: "section", label: "Validation Alerts", content: "Real-time validation of proposed hierarchy changes" },
    ],
    primaryActions: ["Save Draft"],
    secondaryActions: ["Submit for Approval"],
  },

  {
    screenId: "org-change-impact-analysis",
    title: "Organizational Change Impact Analysis",
    description: "Assess downstream effects of a proposed organizational change",
    layout: "two-column",
    elements: [
      { type: "header", label: "Organizational Change Impact Analysis", height: "60px" },
      { type: "summary", label: "Impact Summary", content: "Overall risk and scope summary of the change" },
      { type: "table", label: "Affected Systems", content: "Enterprise systems and functions affected by the change" },
      { type: "section", label: "Change Details", content: "Full detail of the proposed organizational change" },
    ],
    primaryActions: ["Run Impact Analysis"],
    secondaryActions: ["Attach to Change Request"],
  },

  {
    screenId: "org-governance-approval-dashboard",
    title: "Organization Governance Approval Dashboard",
    description: "Track pending organizational change requests and governance approvals",
    layout: "two-column",
    elements: [
      { type: "header", label: "Organization Governance Approval Dashboard", height: "60px" },
      { type: "table", label: "Pending Approvals", content: "Organizational change requests awaiting governance approval" },
      { type: "section", label: "Approval Filters", content: "Filter by request type, status, or submitter" },
      { type: "section", label: "Approval Detail", content: "Full detail and approval history for the selected request" },
    ],
    primaryActions: ["Approve Change"],
    secondaryActions: ["Reject Change"],
  },

  {
    screenId: "department-administration-workspace",
    title: "Department Administration Workspace",
    description: "Manage department profiles, ownership, services, and operational hours",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Administration Workspace", height: "60px" },
      { type: "form", label: "Department Profile", content: "Edit department identity, ownership, and classification" },
      { type: "tabs", label: "Configuration Tabs", content: "Services, business hours, and administrative contacts" },
      { type: "section", label: "Department Detail", content: "Full department configuration and history" },
    ],
    primaryActions: ["Save Department"],
    secondaryActions: ["Publish Changes"],
  },

  {
    screenId: "department-directory",
    title: "Interactive Department Directory",
    description: "Browse departments by specialty, service, facility, or hierarchy",
    layout: "two-column",
    elements: [
      { type: "header", label: "Interactive Department Directory", height: "60px" },
      { type: "search", label: "Department Search", content: "Search departments by name, specialty, or facility" },
      { type: "section", label: "Directory Filters", content: "Filter by facility, specialty, or organizational unit" },
      { type: "card", label: "Department Cards", content: "Card view of matching departments with quick details" },
    ],
    primaryActions: ["View Department Profile"],
    secondaryActions: ["Export Directory"],
  },

  {
    screenId: "department-service-catalog",
    title: "Department Service Catalog",
    description: "Available department services, schedules, and associated facilities",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Service Catalog", height: "60px" },
      { type: "table", label: "Service Table", content: "List of department services with schedules and availability" },
      { type: "section", label: "Catalog Filters", content: "Filter by service category or availability" },
      { type: "section", label: "Service Detail", content: "Full detail for the selected department service" },
    ],
    primaryActions: ["Add Service"],
    secondaryActions: ["Update Availability"],
  },

  {
    screenId: "department-lifecycle-timeline",
    title: "Department Lifecycle Timeline",
    description: "Historical department versions, leadership changes, and retirements",
    layout: "two-column",
    elements: [
      { type: "header", label: "Department Lifecycle Timeline", height: "60px" },
      { type: "section", label: "Lifecycle Timeline", content: "Chronological record of department administrative events" },
      { type: "section", label: "Event Detail", content: "Detail for the selected lifecycle event" },
      { type: "section", label: "Timeline Filters", content: "Filter by event type or date range" },
    ],
    primaryActions: ["Compare Versions"],
    secondaryActions: ["Export History"],
  },

  {
    screenId: "enterprise-facility-registry",
    title: "Enterprise Facility Registry",
    description: "Centralized catalog of hospitals, clinics, campuses, and sites",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Facility Registry", height: "60px" },
      { type: "table", label: "Facility Table", content: "List of registered facilities with type, status, and location" },
      { type: "section", label: "Registry Filters", content: "Filter by facility type, region, or operational status" },
      { type: "search", label: "Facility Search", content: "Search facilities by name, code, or address" },
    ],
    primaryActions: ["Register Facility"],
    secondaryActions: ["Export Registry"],
  },

  {
    screenId: "interactive-facility-map",
    title: "Interactive Facility Map",
    description: "Facilities displayed geographically with status and capacity",
    layout: "two-column",
    elements: [
      { type: "header", label: "Interactive Facility Map", height: "60px" },
      { type: "section", label: "Facility Map", content: "Interactive map of facility locations and status" },
      { type: "section", label: "Facility List", content: "List of facilities matching the current map view" },
      { type: "section", label: "Facility Detail", content: "Detail for the selected facility on the map" },
    ],
    primaryActions: ["Locate Facility"],
    secondaryActions: ["Filter by Service"],
  },

  {
    screenId: "facility-administration-workspace",
    title: "Facility Administration Workspace",
    description: "Manage facility profiles, licensing, ownership, and hours",
    layout: "two-column",
    elements: [
      { type: "header", label: "Facility Administration Workspace", height: "60px" },
      { type: "form", label: "Facility Profile", content: "Edit facility identity, ownership, and classification" },
      { type: "tabs", label: "Configuration Tabs", content: "Licensing, services, and operating hours" },
      { type: "section", label: "Facility Detail", content: "Full facility configuration and history" },
    ],
    primaryActions: ["Save Facility"],
    secondaryActions: ["Activate Facility"],
  },

  {
    screenId: "facility-regulatory-compliance-dashboard",
    title: "Facility Regulatory Compliance Dashboard",
    description: "Facility licenses, accreditation status, and renewal deadlines",
    layout: "two-column",
    elements: [
      { type: "header", label: "Facility Regulatory Compliance Dashboard", height: "60px" },
      { type: "table", label: "License Status Table", content: "Facility licenses and accreditation status" },
      { type: "section", label: "Expiring License Alerts", content: "Licenses and certifications nearing expiration" },
      { type: "section", label: "Compliance Filters", content: "Filter by license type, facility, or status" },
    ],
    primaryActions: ["Renew License"],
    secondaryActions: ["Upload Certificate"],
  },

  {
    screenId: "business-unit-administration-workspace",
    title: "Business Unit Administration Workspace",
    description: "Manage business units, ownership, scope, and financial responsibility",
    layout: "two-column",
    elements: [
      { type: "header", label: "Business Unit Administration Workspace", height: "60px" },
      { type: "form", label: "Business Unit Profile", content: "Edit business unit identity, ownership, and scope" },
      { type: "tabs", label: "Configuration Tabs", content: "Associated departments, facilities, and financial responsibility" },
      { type: "section", label: "Business Unit Detail", content: "Full business unit configuration and history" },
    ],
    primaryActions: ["Save Business Unit"],
    secondaryActions: ["Assign Executive Owner"],
  },

  {
    screenId: "enterprise-business-unit-explorer",
    title: "Enterprise Business Unit Explorer",
    description: "Hierarchical navigation of business units, facilities, and departments",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Business Unit Explorer", height: "60px" },
      { type: "section", label: "Business Unit Tree", content: "Hierarchical navigation of business units" },
      { type: "section", label: "Business Unit Detail", content: "Detail for the selected business unit" },
      { type: "search", label: "Business Unit Search", content: "Search business units by name or code" },
    ],
    primaryActions: ["View Business Unit"],
    secondaryActions: ["Export Structure"],
  },

  {
    screenId: "business-unit-impact-dashboard",
    title: "Business Unit Impact Dashboard",
    description: "Downstream effects of business unit restructuring",
    layout: "two-column",
    elements: [
      { type: "header", label: "Business Unit Impact Dashboard", height: "60px" },
      { type: "summary", label: "Impact Summary", content: "Overall risk and scope summary of the restructuring" },
      { type: "table", label: "Impacted Areas", content: "Finance, HR, clinical, and governance areas affected" },
      { type: "section", label: "Restructuring Detail", content: "Full detail of the proposed restructuring" },
    ],
    primaryActions: ["Run Impact Analysis"],
    secondaryActions: ["Notify Stakeholders"],
  },

  {
    screenId: "executive-business-unit-portfolio-dashboard",
    title: "Executive Business Unit Portfolio Dashboard",
    description: "Operational scope, financial accountability, and strategic initiatives by business unit",
    layout: "two-column",
    elements: [
      { type: "header", label: "Executive Business Unit Portfolio Dashboard", height: "60px" },
      { type: "card", label: "Business Unit Summaries", content: "Card summaries of each business unit's scope and performance" },
      { type: "table", label: "Business Unit KPIs", content: "Financial and operational KPIs by business unit" },
      { type: "section", label: "Portfolio Filters", content: "Filter by business unit, executive owner, or reporting period" },
    ],
    primaryActions: ["Drill Into Business Unit"],
    secondaryActions: ["Export Portfolio Report"],
  },

  {
    screenId: "enterprise-calendar-workspace",
    title: "Enterprise Calendar Workspace",
    description: "Centralized administration of business calendars and financial periods",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Calendar Workspace", height: "60px" },
      { type: "form", label: "Calendar Configuration", content: "Edit calendar type, time zone, and effective period" },
      { type: "tabs", label: "Configuration Tabs", content: "Holidays, business hours, and financial periods" },
      { type: "section", label: "Calendar Detail", content: "Full calendar configuration and version history" },
    ],
    primaryActions: ["Save Calendar"],
    secondaryActions: ["Publish Calendar"],
  },

  {
    screenId: "multi-layer-calendar-view",
    title: "Multi-Layer Calendar View",
    description: "Overlay business, workforce, financial, and governance calendars",
    layout: "two-column",
    elements: [
      { type: "header", label: "Multi-Layer Calendar View", height: "60px" },
      { type: "section", label: "Calendar Grid", content: "Combined calendar view across selected layers" },
      { type: "section", label: "Layer Toggles", content: "Enable or disable individual calendar layers" },
      { type: "section", label: "View Filters", content: "Filter by date range, region, or calendar type" },
    ],
    primaryActions: ["Toggle Calendar Layer"],
    secondaryActions: ["Export Calendar View"],
  },

  {
    screenId: "holiday-management-console",
    title: "Holiday Management Console",
    description: "Bulk holiday imports, regional configuration, and validation",
    layout: "two-column",
    elements: [
      { type: "header", label: "Holiday Management Console", height: "60px" },
      { type: "table", label: "Holiday Table", content: "List of configured holidays by region and calendar" },
      { type: "form", label: "Add Holiday", content: "Add or import a new holiday entry" },
      { type: "section", label: "Holiday Filters", content: "Filter by region, calendar, or year" },
    ],
    primaryActions: ["Import Holidays"],
    secondaryActions: ["Validate Holiday Set"],
  },

  {
    screenId: "calendar-impact-dashboard",
    title: "Calendar Impact Dashboard",
    description: "How calendar changes affect payroll, scheduling, and finance",
    layout: "two-column",
    elements: [
      { type: "header", label: "Calendar Impact Dashboard", height: "60px" },
      { type: "summary", label: "Impact Summary", content: "Overall scope and risk summary of the calendar change" },
      { type: "table", label: "Affected Systems", content: "Payroll, scheduling, and financial systems affected" },
      { type: "section", label: "Impact Alerts", content: "Warnings for conflicting or overlapping calendar changes" },
    ],
    primaryActions: ["Run Impact Analysis"],
    secondaryActions: ["Notify Affected Systems"],
  },

  {
    screenId: "enterprise-directory-workspace",
    title: "Enterprise Directory Workspace",
    description: "Centralized management of staff, department, facility, and vendor contacts",
    layout: "two-column",
    elements: [
      { type: "header", label: "Enterprise Directory Workspace", height: "60px" },
      { type: "form", label: "Contact Profile", content: "Edit contact identity and communication details" },
      { type: "tabs", label: "Configuration Tabs", content: "Communication details, organization, and visibility" },
      { type: "section", label: "Contact Detail", content: "Full contact record and publication history" },
    ],
    primaryActions: ["Save Contact"],
    secondaryActions: ["Publish Contact"],
  },

  {
    screenId: "smart-directory-search",
    title: "Smart Directory Search",
    description: "Multi-criteria search of the enterprise contact directory",
    layout: "two-column",
    elements: [
      { type: "header", label: "Smart Directory Search", height: "60px" },
      { type: "search", label: "Search Bar", content: "Search by name, department, specialty, or role" },
      { type: "section", label: "Search Filters", content: "Filter by facility, department, or contact type" },
      { type: "list", label: "Search Results", content: "List of matching directory entries" },
    ],
    primaryActions: ["View Contact"],
    secondaryActions: ["Export Results"],
  },

  {
    screenId: "emergency-contact-dashboard",
    title: "Emergency Contact Dashboard",
    description: "Critical contacts, on-call personnel, and escalation chains",
    layout: "two-column",
    elements: [
      { type: "header", label: "Emergency Contact Dashboard", height: "60px" },
      { type: "table", label: "Emergency Contacts", content: "Critical contacts, on-call personnel, and escalation chains" },
      { type: "section", label: "Stale Entry Alerts", content: "Emergency contacts requiring update or verification" },
      { type: "section", label: "Contact Filters", content: "Filter by department, facility, or on-call role" },
    ],
    primaryActions: ["Update Emergency Contact"],
    secondaryActions: ["Escalate to On-Call"],
  },

  {
    screenId: "directory-verification-dashboard",
    title: "Directory Verification Dashboard",
    description: "Contacts requiring periodic verification or approval",
    layout: "two-column",
    elements: [
      { type: "header", label: "Directory Verification Dashboard", height: "60px" },
      { type: "table", label: "Pending Verifications", content: "Contacts due or overdue for verification" },
      { type: "section", label: "Verification Filters", content: "Filter by department, facility, or verification status" },
      { type: "section", label: "Verification Detail", content: "Verification history for the selected contact" },
    ],
    primaryActions: ["Verify Contact"],
    secondaryActions: ["Escalate Overdue Verification"],
  },
];

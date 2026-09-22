/**
 * Hospital staff directory for the administration module.
 * Actor names align with the seeded clinical/billing data so the
 * audit trail and directory cross-reference naturally.
 */

export type StaffStatus = "on-duty" | "off-duty" | "leave";

export interface StaffRecord {
  id: string;
  name: string;
  roleId: string; // RoleId from data/roles (informational)
  designation: string;
  department: string;
  status: StaffStatus;
  phone: string;
}

export const STAFF_DIRECTORY: StaffRecord[] = [
  // Front office & revenue
  { id: "st-001", name: "Meera Bhatt", roleId: "receptionist", designation: "Front Office Receptionist", department: "Front Office", status: "on-duty", phone: "+91 98200 10001" },
  { id: "st-002", name: "Rakesh Nambiar", roleId: "receptionist", designation: "Registration Clerk", department: "Front Office", status: "on-duty", phone: "+91 98200 10002" },
  { id: "st-003", name: "Divya Menon", roleId: "billing", designation: "Billing Executive", department: "Revenue Cycle", status: "on-duty", phone: "+91 98200 10003" },
  { id: "st-004", name: "Sohail Shaikh", roleId: "billing", designation: "Cashier", department: "Revenue Cycle", status: "off-duty", phone: "+91 98200 10004" },
  { id: "st-005", name: "Anjali Verma", roleId: "billing", designation: "Insurance / TPA Desk", department: "Revenue Cycle", status: "on-duty", phone: "+91 98200 10005" },

  // Medical staff
  { id: "dr-rao", name: "Dr. Ananya Rao", roleId: "doctor", designation: "Consultant, General Medicine", department: "General Medicine", status: "on-duty", phone: "+91 98200 20001" },
  { id: "dr-mehta", name: "Dr. Vikram Mehta", roleId: "doctor", designation: "Senior Consultant, Cardiology", department: "Cardiology", status: "on-duty", phone: "+91 98200 20002" },
  { id: "dr-dsouza", name: "Dr. Sarah D'Souza", roleId: "doctor", designation: "Consultant, Orthopaedics", department: "Orthopaedics", status: "leave", phone: "+91 98200 20003" },
  { id: "dr-iyer", name: "Dr. Rajesh Iyer", roleId: "doctor", designation: "Senior Consultant, Paediatrics", department: "Paediatrics", status: "on-duty", phone: "+91 98200 20004" },
  { id: "dr-nair", name: "Dr. Meera Nair", roleId: "doctor", designation: "Consultant, Obstetrics & Gynaecology", department: "Obstetrics & Gynaecology", status: "on-duty", phone: "+91 98200 20005" },
  { id: "dr-kapoor", name: "Dr. Arjun Kapoor", roleId: "doctor", designation: "Attending, Emergency Medicine", department: "Emergency", status: "on-duty", phone: "+91 98200 20006" },

  // Nursing
  { id: "st-010", name: "Sunita Yadav", roleId: "nurse", designation: "Staff Nurse, Emergency", department: "Emergency", status: "on-duty", phone: "+91 98200 30001" },
  { id: "st-011", name: "Kavita Rane", roleId: "nurse", designation: "Staff Nurse, Labour Ward", department: "Obstetrics & Gynaecology", status: "on-duty", phone: "+91 98200 30002" },
  { id: "st-012", name: "Ramesh Pillai", roleId: "nurse", designation: "Staff Nurse, Cardiology Ward", department: "Cardiology", status: "on-duty", phone: "+91 98200 30003" },
  { id: "st-013", name: "Ayesha Farooqui", roleId: "nurse", designation: "Staff Nurse, General Ward", department: "General Medicine", status: "off-duty", phone: "+91 98200 30004" },
  { id: "st-014", name: "George Mathew", roleId: "nurse", designation: "Nurse In-charge, Orthopaedic Ward", department: "Orthopaedics", status: "on-duty", phone: "+91 98200 30005" },

  // Diagnostics
  { id: "st-020", name: "Dr. Kiran Desai", roleId: "diagnostics", designation: "Pathologist", department: "Laboratory", status: "on-duty", phone: "+91 98200 40001" },
  { id: "st-021", name: "Dr. Sanjay Pai", roleId: "diagnostics", designation: "Radiologist", department: "Radiology", status: "on-duty", phone: "+91 98200 40002" },
  { id: "st-022", name: "Pooja Naidu", roleId: "diagnostics", designation: "Lab Technologist", department: "Laboratory", status: "on-duty", phone: "+91 98200 40003" },
  { id: "st-023", name: "Imran Shaikh", roleId: "diagnostics", designation: "Radiographer", department: "Radiology", status: "off-duty", phone: "+91 98200 40004" },

  // Pharmacy
  { id: "st-030", name: "Neha Joshi", roleId: "pharmacist", designation: "Dispensing Pharmacist", department: "Pharmacy", status: "on-duty", phone: "+91 98200 50001" },
  { id: "st-031", name: "Vikas Shetty", roleId: "pharmacist", designation: "Clinical Pharmacist", department: "Pharmacy", status: "on-duty", phone: "+91 98200 50002" },

  // Administration & support
  { id: "st-040", name: "Rahul Khanna", roleId: "administrator", designation: "Hospital Administrator", department: "Administration", status: "on-duty", phone: "+91 98200 60001" },
  { id: "st-041", name: "Dr. Leela Krishnan", roleId: "administrator", designation: "Medical Superintendent", department: "Administration", status: "on-duty", phone: "+91 98200 60002" },
  { id: "st-042", name: "Farhan Ali", roleId: "clinical-staff", designation: "Physiotherapist", department: "Rehabilitation", status: "on-duty", phone: "+91 98200 60003" },
  { id: "st-043", name: "Grace D'Souza", roleId: "clinical-staff", designation: "Dietician", department: "Nutrition & Dietetics", status: "leave", phone: "+91 98200 60004" },
];

export const STAFF_STATUS_TONES: Record<StaffStatus, "success" | "neutral" | "warning"> = {
  "on-duty": "success",
  "off-duty": "neutral",
  leave: "warning",
};

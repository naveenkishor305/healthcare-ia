export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  specialty: string;
}

export const DOCTORS: StaffMember[] = [
  { id: "dr-rao", name: "Dr. Ananya Rao", designation: "Consultant", specialty: "General Medicine" },
  { id: "dr-mehta", name: "Dr. Vikram Mehta", designation: "Senior Consultant", specialty: "Cardiology" },
  { id: "dr-dsouza", name: "Dr. Sarah D'Souza", designation: "Consultant", specialty: "Orthopaedics" },
  { id: "dr-iyer", name: "Dr. Rajesh Iyer", designation: "Senior Consultant", specialty: "Paediatrics" },
  { id: "dr-nair", name: "Dr. Meera Nair", designation: "Consultant", specialty: "Obstetrics & Gynaecology" },
  { id: "dr-kapoor", name: "Dr. Arjun Kapoor", designation: "Attending", specialty: "Emergency Medicine" },
];

export function doctorById(id: string): StaffMember | undefined {
  return DOCTORS.find((d) => d.id === id);
}

import type {
  ActivityEntry,
  Allergy,
  BloodGroup,
  ClinicalNote,
  Gender,
  Medication,
  Patient,
  PatientStatus,
  Visit,
} from "../types/patient";
import { DOCTORS } from "./staff";

/*
  Deterministic demo dataset for the prototype.
  Dates are generated relative to "now" so the workspace always shows
  plausible recency. Registered patients persist on top of this seed.
*/

function iso(daysAgo: number, hour = 10, minute = 30): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

interface SeedSpec {
  first: string;
  last: string;
  dob: string;
  gender: Gender;
  blood: BloodGroup;
  phone: string;
  city: string;
  status: PatientStatus;
  doctorId: string;
  lastVisitDaysAgo: number;
  complaint: string;
  conditions?: string[];
  allergies?: Array<[string, Allergy["severity"], string]>;
  meds?: Array<[string, string, string]>;
  note?: string;
}

const SEEDS: SeedSpec[] = [
  {
    first: "Rohan", last: "Sharma", dob: "1978-03-12", gender: "male", blood: "B+",
    phone: "+91 98200 41123", city: "Mumbai", status: "emergency", doctorId: "dr-kapoor",
    lastVisitDaysAgo: 0, complaint: "Chest pain radiating to left arm, onset 05:40",
    allergies: [["Penicillin", "severe", "Anaphylaxis"], ["Sulfa drugs", "moderate", "Rash"]],
    meds: [["Aspirin", "75 mg", "oral"]], note: "ECG shows ST elevation in V1-V4. Cath lab activated.",
  },
  {
    first: "Priya", last: "Venkatesh", dob: "1990-11-02", gender: "female", blood: "O+",
    phone: "+91 99401 22874", city: "Chennai", status: "inpatient", doctorId: "dr-nair",
    lastVisitDaysAgo: 2, complaint: "Active labour, G1P0, 38 weeks gestation",
    meds: [["Oxytocin", "10 IU infusion", "IV"]], note: "Cervix 6 cm dilated. FHR normal, reassuring.",
  },
  {
    first: "Arjun", last: "Malhotra", dob: "1965-07-21", gender: "male", blood: "A-",
    phone: "+91 98110 77345", city: "New Delhi", status: "inpatient", doctorId: "dr-mehta",
    lastVisitDaysAgo: 3, complaint: "Post-angioplasty observation, drug-eluting stent to LAD",
    conditions: ["Coronary artery disease", "Type 2 diabetes"],
    meds: [["Atorvastatin", "40 mg", "oral"], ["Clopidogrel", "75 mg", "oral"]],
    note: "Overnight monitoring stable. Troponin trending down.",
  },
  {
    first: "Fatima", last: "Sheikh", dob: "1958-01-30", gender: "female", blood: "AB+",
    phone: "+91 97600 55412", city: "Hyderabad", status: "inpatient", doctorId: "dr-rao",
    lastVisitDaysAgo: 5, complaint: "Community-acquired pneumonia, right lower lobe",
    conditions: ["Hypertension"],
    allergies: [["Aspirin", "mild", "Gastric upset"]],
    meds: [["Ceftriaxone", "1 g", "IV"], ["Azithromycin", "500 mg", "oral"]],
    note: "Afebrile for 24 hours. Ambulating with supervision.",
  },
  {
    first: "Kabir", last: "Anand", dob: "2019-09-14", gender: "male", blood: "O-",
    phone: "+91 98450 11239", city: "Bengaluru", status: "outpatient", doctorId: "dr-iyer",
    lastVisitDaysAgo: 1, complaint: "Fever 3 days, viral exanthem suspected",
    note: "Symptomatic care advised. Parent counselled on red flags.",
  },
  {
    first: "Lakshmi", last: "Iyer", dob: "1984-06-08", gender: "female", blood: "B-",
    phone: "+91 98847 90221", city: "Chennai", status: "outpatient", doctorId: "dr-nair",
    lastVisitDaysAgo: 1, complaint: "Antenatal check-up, 24 weeks",
    meds: [["Iron + folic acid", "1 tablet", "oral"]],
    note: "BP 112/74. Fundal height appropriate for dates.",
  },
  {
    first: "Devendra", last: "Patil", dob: "1972-12-19", gender: "male", blood: "A+",
    phone: "+91 97301 66854", city: "Pune", status: "outpatient", doctorId: "dr-rao",
    lastVisitDaysAgo: 2, complaint: "Follow-up: uncontrolled fasting glucose",
    conditions: ["Type 2 diabetes"],
    meds: [["Metformin", "1000 mg", "oral"], ["Glimepiride", "2 mg", "oral"]],
  },
  {
    first: "Sana", last: "Qureshi", dob: "1996-04-27", gender: "female", blood: "O+",
    phone: "+91 90042 33718", city: "Mumbai", status: "outpatient", doctorId: "dr-dsouza",
    lastVisitDaysAgo: 4, complaint: "Right wrist pain after fall, X-ray ordered",
    allergies: [["NSAIDs", "moderate", "Urticaria"]],
  },
  {
    first: "Mohit", last: "Bansal", dob: "2001-08-05", gender: "male", blood: "B+",
    phone: "+91 98713 40092", city: "New Delhi", status: "outpatient", doctorId: "dr-kapoor",
    lastVisitDaysAgo: 6, complaint: "Left ankle sprain grade II, playing football",
  },
  {
    first: "Gauri", last: "Deshpande", dob: "1949-02-16", gender: "female", blood: "A+",
    phone: "+91 96731 20945", city: "Pune", status: "outpatient", doctorId: "dr-mehta",
    lastVisitDaysAgo: 7, complaint: "Routine cardiology review, mild exertional dyspnoea",
    conditions: ["Atrial fibrillation", "Hypertension"],
    meds: [["Warfarin", "5 mg", "oral"], ["Bisoprolol", "2.5 mg", "oral"]],
    note: "INR in range. Continue current regimen.",
  },
  {
    first: "Imran", last: "Hussain", dob: "1987-10-09", gender: "male", blood: "AB-",
    phone: "+91 99862 78123", city: "Hyderabad", status: "discharged", doctorId: "dr-rao",
    lastVisitDaysAgo: 12, complaint: "Acute gastroenteritis, resolved",
    meds: [["ORS", "as required", "oral"]],
  },
  {
    first: "Nandini", last: "Reddy", dob: "1993-05-23", gender: "female", blood: "O-",
    phone: "+91 96528 11470", city: "Hyderabad", status: "outpatient", doctorId: "dr-nair",
    lastVisitDaysAgo: 8, complaint: "Thyroid profile review, hypothyroidism on replacement",
    conditions: ["Hypothyroidism"],
    meds: [["Levothyroxine", "75 mcg", "oral"]],
  },
  {
    first: "Tanmay", last: "Joshi", dob: "1961-11-28", gender: "male", blood: "B-",
    phone: "+91 97420 55083", city: "Mumbai", status: "inpatient", doctorId: "dr-dsouza",
    lastVisitDaysAgo: 4, complaint: "Total knee replacement, day 3 post-op",
    conditions: ["Osteoarthritis"],
    allergies: [["Latex", "moderate", "Contact dermatitis"]],
    meds: [["Paracetamol", "1 g", "oral"], ["Enoxaparin", "40 mg", "subcutaneous"]],
    note: "Physiotherapy started. Dressing clean and dry.",
  },
  {
    first: "Anita", last: "Kulkarni", dob: "1980-09-03", gender: "female", blood: "A-",
    phone: "+91 98207 88156", city: "Pune", status: "outpatient", doctorId: "dr-nair",
    lastVisitDaysAgo: 15, complaint: "Annual well-woman check-up",
  },
  {
    first: "Yusuf", last: "Khan", dob: "1955-06-17", gender: "male", blood: "O+",
    phone: "+91 93216 44209", city: "Mumbai", status: "outpatient", doctorId: "dr-mehta",
    lastVisitDaysAgo: 9, complaint: "Palpitations, Holter ordered",
    conditions: ["Ischaemic heart disease"],
    meds: [["Aspirin", "75 mg", "oral"], ["Atorvastatin", "20 mg", "oral"]],
  },
  {
    first: "Meher", last: "Singh", dob: "2014-01-25", gender: "female", blood: "B+",
    phone: "+91 98990 12367", city: "New Delhi", status: "outpatient", doctorId: "dr-iyer",
    lastVisitDaysAgo: 11, complaint: "Recurrent abdominal pain, dietary history taken",
    note: "Consider coeliac screen if symptoms persist.",
  },
  {
    first: "Prakash", last: "Naidu", dob: "1969-04-11", gender: "male", blood: "A+",
    phone: "+91 94401 98273", city: "Chennai", status: "discharged", doctorId: "dr-dsouza",
    lastVisitDaysAgo: 20, complaint: "Lumbar disc prolapse, conservative management plan",
  },
  {
    first: "Zoya", last: "Mirza", dob: "1999-12-07", gender: "female", blood: "AB+",
    phone: "+91 90227 66041", city: "Lucknow", status: "registered", doctorId: "dr-rao",
    lastVisitDaysAgo: 30, complaint: "New registration, OPD consultation booked",
  },
  {
    first: "Harish", last: "Gowda", dob: "1975-08-22", gender: "male", blood: "O+",
    phone: "+91 98452 77129", city: "Bengaluru", status: "outpatient", doctorId: "dr-rao",
    lastVisitDaysAgo: 3, complaint: "Persistent dry cough 3 weeks, CXR clear",
  },
  {
    first: "Revathi", last: "Menon", dob: "1988-02-14", gender: "female", blood: "B-",
    phone: "+91 97458 33017", city: "Kochi", status: "outpatient", doctorId: "dr-nair",
    lastVisitDaysAgo: 6, complaint: "Migraine follow-up, trigger diary reviewed",
    meds: [["Sumatriptan", "50 mg PRN", "oral"]],
    allergies: [["Codeine", "severe", "Respiratory depression"]],
  },
];

function buildVisits(spec: SeedSpec, index: number): Visit[] {
  const visits: Visit[] = [];
  const type = spec.status === "emergency" ? "er" : spec.lastVisitDaysAgo >= 12 && spec.status === "discharged" ? "opd" : "opd";
  const dept = DOCTORS.find((d) => d.id === spec.doctorId)?.specialty ?? "General Medicine";

  visits.push({
    id: `V-${String(index + 1).padStart(3, "0")}-A`,
    date: iso(spec.lastVisitDaysAgo, 9 + (index % 8), 15 * (index % 3)),
    type: spec.status === "emergency" ? "er" : type,
    department: dept,
    doctorId: spec.doctorId,
    reason: spec.complaint,
    status:
      spec.status === "emergency"
        ? "in-progress"
        : spec.status === "inpatient"
          ? "in-progress"
          : spec.status === "discharged"
            ? "completed"
            : "completed",
  });

  if (spec.status === "outpatient" && index % 3 === 0) {
    const followUp = new Date();
    followUp.setDate(followUp.getDate() + 7 + (index % 10));
    visits.push({
      id: `V-${String(index + 1).padStart(3, "0")}-B`,
      date: followUp.toISOString(),
      type: "opd",
      department: dept,
      doctorId: spec.doctorId,
      reason: "Follow-up consultation",
      status: "scheduled",
    });
  }

  return visits;
}

export function buildSeedPatients(): Patient[] {
  return SEEDS.map((spec, i) => {
    const mrn = `HOS-2026-${String(1041 + i * 7).padStart(4, "0")}`;
    const registeredDaysAgo = spec.lastVisitDaysAgo + 120 + i * 13;
    const doctor = DOCTORS.find((d) => d.id === spec.doctorId);

    const allergies: Allergy[] = (spec.allergies ?? []).map(([substance, severity, reaction], j) => ({
      id: `${mrn}-AL-${j + 1}`,
      substance,
      severity,
      reaction,
    }));

    const medications: Medication[] = (spec.meds ?? []).map(([name, dose, route], j) => ({
      id: `${mrn}-RX-${j + 1}`,
      name,
      dose,
      route,
      frequency: j === 0 ? "Once daily" : "Twice daily",
      startDate: iso(spec.lastVisitDaysAgo).slice(0, 10),
      prescriberId: spec.doctorId,
      status: spec.status === "discharged" ? "completed" : "active",
    }));

    const notes: ClinicalNote[] = spec.note
      ? [
          {
            id: `${mrn}-NT-1`,
            authorName: doctor?.name ?? "Attending physician",
            authorRole: doctor?.designation ?? "Consultant",
            createdAt: iso(spec.lastVisitDaysAgo, 11, 45),
            text: spec.note,
          },
        ]
      : [];

    const activity: ActivityEntry[] = [
      {
        id: `${mrn}-AC-1`,
        at: iso(spec.lastVisitDaysAgo, 12, 10),
        actor: doctor?.name ?? "Front Office Receptionist",
        description:
          spec.status === "registered"
            ? "Patient record created via front-desk registration."
            : `Encounter recorded (${spec.complaint.toLowerCase()}).`,
        tone: spec.status === "emergency" ? "critical" : "information",
      },
    ];

    if (allergies.length > 0) {
      activity.push({
        id: `${mrn}-AC-AL`,
        at: iso(spec.lastVisitDaysAgo, 12, 11),
        actor: "Staff Nurse",
        description: `Allergy documented: ${allergies.map((a) => a.substance).join(", ")}.`,
        tone: "warning",
      });
    }

    const firstName = spec.first;
    const lastName = spec.last;

    return {
      mrn,
      firstName,
      lastName,
      dateOfBirth: spec.dob,
      gender: spec.gender,
      bloodGroup: spec.blood,
      phone: spec.phone,
      email: `${spec.first.toLowerCase()}.${spec.last.toLowerCase()}@example.in`,
      address: {
        line1: `${12 + i} ${["Lake View Road", "MG Road", "Sector 14", "Ring Road", "Hill Street"][i % 5]}`,
        city: spec.city,
        state: ["Maharashtra", "Tamil Nadu", "Delhi", "Telangana", "Karnataka", "Kerala"][i % 6],
        postalCode: `4${String(10000 + i * 137).slice(0, 5)}`,
      },
      emergencyContact: {
        name: `${["Sunita", "Ramesh", "Ayesha", "George", "Kavita"][i % 5]} ${spec.last}`,
        relationship: ["Spouse", "Brother", "Mother", "Father", "Sister"][i % 5],
        phone: `+91 9${String(700000000 + i * 3571113).slice(0, 9)}`,
      },
      nationalId: `XXXX XXXX ${String(1000 + ((i * 373) % 9000))}`,
      occupation: ["Teacher", "Software engineer", "Shopkeeper", "Farmer", "Accountant", "Homemaker", "Driver", "Student"][i % 8],
      maritalStatus: spec.dob < "2000-01-01" ? (i % 4 === 0 ? "single" : "married") : "single",
      status: spec.status,
      assignedDoctorId: spec.doctorId,
      registeredAt: iso(registeredDaysAgo, 9, 5),
      lastVisitAt: iso(spec.lastVisitDaysAgo, 10, 30),
      conditions: spec.conditions ?? [],
      allergies,
      medications,
      visits: buildVisits(spec, i),
      notes,
      activity: activity.reverse(),
    };
  });
}

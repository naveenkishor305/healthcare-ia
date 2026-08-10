export interface Screen {
  id: string;
  name: string;
  description: string;
  moduleId?: string;
  roleIds?: string[];
  status: "planned" | "designed" | "implemented";
}

export const screens: Screen[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Primary workspace for accessing hospital workflows.",
    status: "planned",
  },
  {
    id: "patient-search",
    name: "Patient Search",
    description: "Search and locate patient records.",
    moduleId: "patient-management",
    roleIds: ["receptionist", "doctor", "nurse"],
    status: "planned",
  },
  {
    id: "patient-profile",
    name: "Patient Profile",
    description: "View and manage patient information.",
    moduleId: "patient-management",
    roleIds: ["receptionist", "doctor", "nurse"],
    status: "planned",
  },
];

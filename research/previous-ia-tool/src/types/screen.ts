export type ScreenSectionType =
  | "header"
  | "search"
  | "filters"
  | "form"
  | "table"
  | "list"
  | "cards"
  | "tabs"
  | "summary"
  | "timeline"
  | "details"
  | "actions"
  | "alerts"
  | "sidebar"
  | "workspace";

export interface ScreenSection {
  id: string;
  name: string;
  description: string;
  type: ScreenSectionType;
}

export type ScreenActionType =
  | "primary"
  | "secondary"
  | "navigation"
  | "destructive";

export interface ScreenAction {
  id: string;
  label: string;
  type: ScreenActionType;
  description?: string;
  targetScreenId?: string;
}

export type ScreenFieldType =
  | "text"
  | "number"
  | "date"
  | "datetime"
  | "select"
  | "multiselect"
  | "search"
  | "textarea"
  | "boolean"
  | "file"
  | "status";

export interface ScreenField {
  id: string;
  label: string;
  type: ScreenFieldType;
  required?: boolean;
  description?: string;
}

export interface ScreenNavigation {
  targetScreenId: string;
  label: string;
}

export interface ScreenDetail {
  purpose: string;
  sections?: ScreenSection[];
  actions?: ScreenAction[];
  fields?: ScreenField[];
  navigation?: ScreenNavigation[];
  dataEntities?: string[];
}

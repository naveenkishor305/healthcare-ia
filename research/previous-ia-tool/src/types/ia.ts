export type IANodeType =
  | "system"
  | "module"
  | "workspace"
  | "page"
  | "modal"
  | "object"
  | "action";

export type IAEdgeType =
  | "contains"
  | "navigates"
  | "opens"
  | "related";

export interface IANode {
  id: string;
  type: IANodeType;
  label: string;
  description?: string;
  parentId?: string;
  moduleId?: string;
  roleIds?: string[];
  route?: string;
}

export interface IAEdge {
  id: string;
  source: string;
  target: string;
  type: IAEdgeType;
  label?: string;
}

export interface IAArchitecture {
  nodes: IANode[];
  edges: IAEdge[];
}

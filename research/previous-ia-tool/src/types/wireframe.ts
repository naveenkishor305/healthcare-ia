export type WireframeElementType =
  | "header"
  | "section"
  | "card"
  | "table"
  | "form"
  | "button"
  | "list"
  | "search"
  | "tabs"
  | "summary";

export interface WireframeElement {
  type: WireframeElementType;
  label?: string;
  content?: string;
  height?: string;
  items?: string[];
  columns?: string[];
  rows?: number;
  fullWidth?: boolean;
}

export interface ScreenWireframe {
  screenId: string;
  title: string;
  description: string;
  layout: "single" | "two-column" | "three-column";
  elements: WireframeElement[];
  primaryActions?: string[];
  secondaryActions?: string[];
  /**
   * Mirrors the owning Screen's `presentation`. Keep this in sync whenever
   * a screen's presentation changes — it drives how the wireframe preview
   * is framed (full page vs. popup/dialog over a backdrop).
   */
  presentation?: "screen" | "modal";
}

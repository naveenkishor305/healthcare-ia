export type SelectionType =
  | "screen"
  | "module"
  | "role"
  | "journey";

export interface ProductSelection {
  type: SelectionType;
  id: string;
}

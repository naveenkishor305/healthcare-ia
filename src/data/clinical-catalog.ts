import type { OrderType } from "../types/clinical";

export interface CatalogItem {
  id: string;
  name: string;
  type: OrderType;
  turnaround: string;
}

/** Orderable diagnostics for the prototype (subset of WF-147..154 scope). */
export const ORDER_CATALOG: CatalogItem[] = [
  { id: "cbc", name: "Complete blood count", type: "lab", turnaround: "4 h" },
  { id: "bmp", name: "Basic metabolic panel", type: "lab", turnaround: "4 h" },
  { id: "troponin", name: "Troponin I", type: "lab", turnaround: "1 h" },
  { id: "hba1c", name: "HbA1c", type: "lab", turnaround: "24 h" },
  { id: "lipid", name: "Lipid panel", type: "lab", turnaround: "24 h" },
  { id: "urinalysis", name: "Urinalysis", type: "lab", turnaround: "2 h" },
  { id: "cxr", name: "Chest X-ray", type: "imaging", turnaround: "2 h" },
  { id: "ct-chest", name: "CT chest", type: "imaging", turnaround: "6 h" },
  { id: "us-abd", name: "Ultrasound abdomen", type: "imaging", turnaround: "6 h" },
  { id: "ecg", name: "Electrocardiogram (ECG)", type: "imaging", turnaround: "30 min" },
];

/**
 * Allergy substance → related drug classes. Used by the prescription
 * safety check; a match raises an interaction alert that must be
 * explicitly overridden before a prescription can be saved.
 */
export const ALLERGY_CLASS_MAP: Record<string, string[]> = {
  penicillin: ["amoxicillin", "ampicillin", "augmentin", "co-amoxiclav", "piperacillin"],
  "sulfa drugs": ["sulfamethoxazole", "sulfasalazine", "sulfadiazine"],
  nsaid: ["ibuprofen", "naproxen", "diclofenac", "ketorolac", "aspirin"],
  aspirin: ["aspirin"],
  codeine: ["codeine", "tramadol"],
  latex: [],
};

export interface AllergyLike {
  substance: string;
  severity: string;
  reaction?: string;
}

/**
 * Returns the matched allergy when the proposed drug conflicts with a
 * recorded allergy, so the UI can grade the interaction.
 */
export function findAllergyConflict(
  drug: string,
  allergies: AllergyLike[],
): AllergyLike | undefined {
  const normalized = drug.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const allergy of allergies) {
    const keys = [
      allergy.substance.toLowerCase(),
      ...(ALLERGY_CLASS_MAP[allergy.substance.toLowerCase()] ?? []),
    ];
    if (keys.some((k) => k && normalized.includes(k))) {
      return allergy;
    }
  }
  return undefined;
}

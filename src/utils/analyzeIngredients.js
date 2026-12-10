import { ALLERGEN_RULES } from "../data/allergens";

/**
 * Analyzes a raw ingredient string and returns found allergens.
 * Does NOT trust label claims — reads ingredient text directly.
 *
 * @param {string} ingredientsText - raw ingredients string from Open Food Facts
 * @returns {{ allergenId: string, label: string, matches: { label: string, severity: string }[] }[]}
 */
export function analyzeIngredients(ingredientsText) {
  if (!ingredientsText) return [];

  const normalized = ingredientsText.toLowerCase();
  const findings = [];

  for (const allergen of ALLERGEN_RULES) {
    const matches = [];

    for (const ing of allergen.ingredients) {
      if (normalized.includes(ing.keyword.toLowerCase())) {
        matches.push({ label: ing.label, severity: ing.severity });
      }
    }

    if (matches.length > 0) {
      findings.push({
        allergenId: allergen.id,
        label: allergen.label,
        color: allergen.color,
        matches,
        hasDanger: matches.some((m) => m.severity === "danger"),
      });
    }
  }

  return findings;
}

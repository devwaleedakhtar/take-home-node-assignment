import { DeliveryRules } from "./types.js";

export function calculateDeliveryFeeCents(subtotalCents: number, rules: DeliveryRules): number {
  // Rules should be provided sorted by threshold ascending
  for (const rule of rules) {
    if (subtotalCents < rule.thresholdCents) return rule.feeCents;
  }
  return 0;
}



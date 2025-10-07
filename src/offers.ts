import { Catalog, Offer } from "./types.js";

function ceilToCent(valueCents: number): number {
  return Math.ceil(valueCents);
}

export function redWidgetSecondHalfPrice(redCode: string): Offer {
  return {
    apply: (items: string[], catalog: Catalog): number => {
      const unit = catalog[redCode];
      if (!unit) return 0;
      const count = items.filter((c) => c === redCode).length;
      if (count < 2) return 0;
      const pairs = Math.floor(count / 2);
      const halfPriceCents = ceilToCent(unit.priceCents * 0.5);
      return pairs * halfPriceCents;
    },
  };
}

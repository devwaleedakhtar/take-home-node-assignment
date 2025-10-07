export type Product = {
  code: string;
  name: string;
  priceCents: number;
};

export type Catalog = Record<string, Product>;

export type DeliveryRule = {
  thresholdCents: number; // apply this rule when subtotal < thresholdCents; use Infinity for top tier
  feeCents: number;
};

export type DeliveryRules = DeliveryRule[];

export type Offer = {
  apply: (items: string[], catalog: Catalog) => number; // returns discount in cents (positive number)
};

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function formatCurrencyFromCents(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}$${(abs / 100).toFixed(2)}`;
}



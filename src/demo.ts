import { Basket } from "./basket.js";
import { Catalog, DeliveryRules, toCents } from "./types.js";
import { redWidgetSecondHalfPrice } from "./offers.js";

const catalog: Catalog = {
  R01: { code: "R01", name: "Red Widget", priceCents: toCents(32.95) },
  G01: { code: "G01", name: "Green Widget", priceCents: toCents(24.95) },
  B01: { code: "B01", name: "Blue Widget", priceCents: toCents(7.95) },
};

const deliveryRules: DeliveryRules = [
  { thresholdCents: toCents(50), feeCents: toCents(4.95) },
  { thresholdCents: toCents(90), feeCents: toCents(2.95) },
  { thresholdCents: Number.POSITIVE_INFINITY, feeCents: 0 },
];

const offers = [redWidgetSecondHalfPrice("R01")];

function runBasket(products: string[]): string {
  const basket = new Basket({ catalog, deliveryRules, offers });
  for (const p of products) basket.add(p);
  return basket.total();
}

const scenarios: Record<string, string[]> = {
  "B01, G01": ["B01", "G01"],
  "R01, R01": ["R01", "R01"],
  "R01, G01": ["R01", "G01"],
  "B01, B01, R01, R01, R01": ["B01", "B01", "R01", "R01", "R01"],
};

for (const [label, items] of Object.entries(scenarios)) {
  console.log(`${label} -> ${runBasket(items)}`);
}

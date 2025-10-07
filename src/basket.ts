import {
  Catalog,
  DeliveryRules,
  Offer,
  formatCurrencyFromCents,
} from "./types.js";
import { calculateDeliveryFeeCents } from "./delivery.js";

export class Basket {
  private readonly catalog: Catalog;
  private readonly deliveryRules: DeliveryRules;
  private readonly offers: Offer[];
  private readonly items: string[] = [];

  constructor(params: {
    catalog: Catalog;
    deliveryRules: DeliveryRules;
    offers?: Offer[];
  }) {
    this.catalog = params.catalog;
    this.deliveryRules = params.deliveryRules;
    this.offers = params.offers ?? [];
  }

  add(code: string): void {
    if (!this.catalog[code]) {
      throw new Error(`Unknown product code: ${code}`);
    }
    this.items.push(code);
  }

  totalCents(): number {
    const subtotal = this.items.reduce(
      (sum, code) => sum + this.catalog[code].priceCents,
      0
    );
    const discount = this.offers.reduce(
      (sum, offer) => sum + offer.apply(this.items, this.catalog),
      0
    );
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const delivery = calculateDeliveryFeeCents(
      discountedSubtotal,
      this.deliveryRules
    );
    return discountedSubtotal + delivery;
  }

  total(): string {
    return formatCurrencyFromCents(this.totalCents());
  }
}

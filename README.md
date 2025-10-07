## Acme Widget Co — Basket POC (TypeScript)

### How to run

```bash
npm install
npm run build
npm start
```

Dev (no build):

```bash
npm run dev
```

### Problem summary

- Products: `R01` $32.95, `G01` $24.95, `B01` $7.95
- Delivery: subtotal < $50 → $4.95; subtotal < $90 → $2.95; otherwise free
- Offer: buy-one red (`R01`), second half price (half rounded up to nearest cent)

### Design

- `Basket` accepts a `catalog`, `deliveryRules`, and `offers`.
- `add(code)` adds by product code.
- `total()` returns formatted total with delivery and offers applied.
- Money is handled in integer cents to avoid floating errors.
- Half-price discount is computed as `ceil(unitPriceCents * 0.5)` per red pair.

### Example outputs

Running the demo prints:

```
B01, G01 -> $37.85
R01, R01 -> $54.37
R01, G01 -> $60.85
B01, B01, R01, R01, R01 -> $98.27
```

### Assumptions

- Delivery is based on subtotal after offers.
- Unknown product codes throw an error on `add`.
- Discounts cannot reduce subtotal below zero.

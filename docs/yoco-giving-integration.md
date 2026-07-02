# Yoco giving integration (planned)

Saved for a later implementation on `/giving`. NBCFC already uses SnapScan, PayFast, and EFT on the giving page.

## Current giving rails

| Method | Implementation | Custom amount on NBCFC site |
|--------|----------------|----------------------------|
| SnapScan | Static QR URL | No |
| PayFast | [PayFast short link](https://payf.st/3suye) | Amount field is UI-only; payer sets amount on PayFast |
| EFT | Banking details on page | N/A |

**Existing server routes:** `src/app/api/payfast/notify/route.ts`, `/giving/return`, `/giving/cancel`.

---

## Yoco options (when ready)

### Option A — Yoco Checkout API (recommended)

Best fit for Next.js + Vercel. Matches a proper “enter amount → pay” flow.

**Flow**

1. User enters amount on `/giving`.
2. Browser `POST /api/yoco/checkout` with amount (ZAR).
3. Server calls Yoco with secret key: `POST https://payments.yoco.com/api/checkouts` (amount in **cents**).
4. Server returns `redirectUrl`; browser redirects to Yoco hosted checkout.
5. Yoco sends webhook to `/api/yoco/webhook` — **confirm payment here**, not only from redirect.
6. User lands on `/giving/return` or `/giving/cancel`.

**Docs:** [Accepting a payment (Yoco Checkout)](https://developer.yoco.com/guides/online-payments)

**Rules**

- Never call Checkout API from the browser (secret key stays server-side).
- Do not treat `successUrl` alone as proof of payment; use webhooks.

**Build checklist**

- [ ] Yoco business account with online payments
- [ ] `YOCO_SECRET_KEY` (test + live) in Vercel env
- [ ] `POST /api/yoco/checkout` — validate amount, create checkout, return `redirectUrl`
- [ ] `POST /api/yoco/webhook` — verify signature, log (optional email to finance)
- [ ] Third card on Give Online: Yoco + amount + “Give with Yoco”
- [ ] Register webhook: `https://www.nbcfc.co.za/api/yoco/webhook`
- [ ] Test mode end-to-end before production

---

### Option B — Yoco Payment Links API

Create a one-off link per gift via `POST https://api.yoco.com/v1/payment_links/`, redirect to `https://pay.yoco.com/r/...`.

**Docs:** [Creating a payment link](https://developer.yoco.com/guides/payments/creating-a-payment-link)

Good if Checkout is not enabled but Payment Links are.

---

### Option C — Static Yoco link (fastest)

Same pattern as SnapScan: single URL from Yoco portal, no custom amount unless multiple preset links.

---

## Suggested UI when implemented

- Keep SnapScan, PayFast, and Yoco as three cards under **Give Online**.
- Copy: “Secure giving via SnapScan, PayFast, or Yoco.”
- Grid: 3 columns desktop; single column below 1024px (same as current giving layout).

---

## PayFast reference

- **Live link:** https://payf.st/3suye  
- **Notify URL (dashboard):** `https://www.nbcfc.co.za/api/payfast/notify`  
- **Return / cancel pages:** `/giving/return`, `/giving/cancel`

---

## Environment variables (future Yoco)

```env
YOCO_SECRET_KEY=           # server only
YOCO_WEBHOOK_SECRET=       # if required by webhook signing
NEXT_PUBLIC_SITE_URL=https://www.nbcfc.co.za
```

---

*Last updated: planning doc only — not implemented in code yet.*

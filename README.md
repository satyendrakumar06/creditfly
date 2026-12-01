# Creditfly — Phase 1 (Homepage) + Phase 2 (Loan Services Division)
React + Vite + Tailwind + GSAP/ScrollTrigger + React Three Fiber + Lenis + Recharts + Lucide + React Router.

    npm install
    npm run dev

## Loan Division routes
/loans · /loans/<product-slug> (16 products) · /loans/emi-calculator · /loans/eligibility-checker · /loans/apply · /loans/track-application · /loans/repayment · /loans/documents · /loans/dashboard

## Configure
- `src/loanData.js` — products, categories, documents, FAQs. **`STATUS`** controls which products are `available`, `coming-soon` or `unavailable`. Rate / amount / tenure are placeholders (`TBC`) until a verified lender supplies real terms.
- `src/services/loanApi.js` — backend placeholders (eligibility, application, document upload, tracking, repayment). All are DEMO stubs; connect them to a secure backend.
- No personal/financial data is written to localStorage/sessionStorage. The application "Save draft" is in-memory only; uploaded files are never sent anywhere in demo mode.
- Payments / Payroll divisions are not built yet (links use `/soon/<slug>` via `soon()` in `src/data.js`).

---
# Phase 3 — Payment Gateway Division (Creditfly Payments)
Self-contained module: `src/features/payment/` (components, pages, dashboard, developer, merchant, services, hooks, data), lazy-loaded and mounted at `/payment-gateway/*`.
Integration touch-points in existing files (only these): `src/App.jsx` (one lazy route), `src/data.js` (ROUTES + active-state for payments), `src/components/Navbar.jsx` (payments app bottom-nav inside the division).

## Routes
- `/payment-gateway` home · acceptance: `upi-payments`, `card-payments`, `net-banking`, `wallet-payments`, `qr-payments`, `international-payments`
- products: `payment-links`, `payment-pages`, `hosted-checkout`, `recurring-payments`, `subscriptions`, `invoice-payments`
- merchant solutions: `merchant-solutions`, `ecommerce`, `retail`, `saas`, `marketplace`, `enterprise`, `education`, `healthcare`
- management: `transactions`, `refunds`, `settlements`, `reconciliation`, `analytics`
- developers: `developers`, `payment-api`, `webhooks`, `sdks`, `documentation`, `sandbox`
- `merchant-onboarding`, `security`, `pricing`, `dashboard` and `dashboard/<section>` (15 sections)

## Demo vs real
- All figures come from `data/demo.js` (deterministic sample data). No money moves; every interactive flow is simulated and labelled.
- `services/paymentApi.js` lists the backend integration points (create payment, verify, refund, settlements, webhook validation, merchant application). Replace the stubs with calls to your secure backend. Secret keys must never be placed in frontend code.
- No PCI DSS, RBI authorization, tokenization or certification is claimed anywhere. Payment methods / cross-border are presented as concepts that depend on an authorized payment partner.
- Card demo: never enter real card details. Onboarding does not collect identifiers, documents or bank numbers.
# creditfly

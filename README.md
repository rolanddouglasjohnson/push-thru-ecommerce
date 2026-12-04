# PUSH-THRU E-commerce Website

React 19 + Vite storefront foundation for PUSH-THRU.

## Included in this build
- Home, Shop, Product detail, Cart, Checkout, About and Contact pages
- Persistent browser cart (localStorage)
- Quantity controls and item removal
- Currency display selector: USD, LRD, or both
- Initial PUSH-THRU Everyday Cap product at $15 USD
- Checkout order request sent to the existing PUSH-THRU WhatsApp contact
- Responsive desktop and mobile layouts

## Important setup notes
- The LRD conversion rate is currently a temporary development value of 1 USD = 185 LRD. Confirm the business rate and update `EXCHANGE_RATE` in `src/App.jsx` before publishing. This is not a live exchange-rate feed.
- Checkout currently submits an order request through WhatsApp. It does not yet save orders to a server database or accept online card/mobile-money payments.
- Product catalogue is currently a starter local array in `src/App.jsx`. Supabase product, inventory, customer and order management will be implemented in the next phase.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal and run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

Do not upload secrets or service-role keys to the frontend.

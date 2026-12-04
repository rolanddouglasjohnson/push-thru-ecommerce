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

## Admin password recovery setup

The admin login includes a Supabase password-recovery flow. Before using it in production:

1. Open the PUSH-THRU project in the Supabase Dashboard.
2. Go to **Authentication → URL Configuration**.
3. Add the exact redirect URL for the deployed site to **Redirect URLs**:
   `https://YOUR-PUSH-THRU-DOMAIN/admin?view=reset-password`
4. Add the local development redirect URL as well:
   `http://localhost:5173/admin?view=reset-password`
5. Confirm the **Site URL** is the production website origin.
6. Under **Authentication → Email Templates**, make sure the password recovery email uses Supabase's confirmation URL (`{{ .ConfirmationURL }}`).

The recovery email is sent through Supabase Auth. The new password is saved with `supabase.auth.updateUser`, and the recovery session is signed out after the update so the administrator must sign in again. The existing `admin_users` table check continues to control dashboard access.

Do not put a Supabase service-role key in the Vite frontend. Only the project URL and publishable/anon key belong in the frontend environment variables.

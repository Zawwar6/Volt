# VOLT NANO-MIT

React + Vite + Tailwind CSS 3 + React Router + Framer Motion + Lucide.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```

## Configure
- Contact placeholders and notices: `src/utils/constants.js`
- Product, variants, FAQ: `src/data/*.js`
- Bottle visuals are SVG placeholders (`src/components/product/Bottle.jsx`). Replace with product photography.
- SPA refresh: `public/_redirects` covers Netlify. Other hosts need a fallback rewrite to `index.html`.
- Contact email: copy `.env.example` to `.env.local` for local Vercel development, then run `npx vercel dev` (plain `npm run dev` starts Vite only and does not serve the API). Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_EMAIL` in Vercel project settings for deployment. Use a Gmail App Password, not your normal Gmail password, and redeploy after changing environment variables.

## Before launch
All product claims, price, specs, and legality statements need legal and regulatory review. Verify the contact form and Gmail delivery using the production deployment before launch.

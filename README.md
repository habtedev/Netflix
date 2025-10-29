# Netflix-clone-habte

A lightweight Netflix-like React frontend (Vite) with a companion Express backend. This repository contains two main parts:

- `client/` — React + Vite frontend (UI, PayPal/Stripe integration, i18n, trailers).
- `server/` — Express backend (API routes, payments, authentication, MongoDB).

This README will help you get the project running locally, explain required environment variables, and cover common troubleshooting steps.

---

## Quick Start

1. Install dependencies for both client and server:

   ```bash
   # from repo root
   cd server
   npm install

   cd ../client
   npm install
   ```

2. Start the backend (API)

   ```bash

   ```

# Netflix-clone-habte

A modern, minimal Netflix-like clone with a Vite + React frontend and an Express backend.

This README is rewritten for clarity and includes quick start steps, deploy notes, environment variables, and screenshots (you already added screenshots 1–5 to the public folder — thanks!).

---

## Quick links

- Live demo (if deployed): your-host.example
- Frontend: `client/`
- Backend (API): `server/`

---

## Screenshots

Preview (screenshots are in `client/public/`):

![Screenshot 1](./client/public/screeenhot1.png)
![Screenshot 2](./client/public/screeenhot2.png)
![Screenshot 3](./client/public/screeenrhot3.png)
![Screenshot 4](./client/public/screenhot4.png)
![Screenshot 5](./client/public/screeenhot5.png)

If the images don't render on GitHub, ensure the files are committed in `client/public` and the paths above match the filenames (they're case-sensitive).

---

## Getting started (local development)

Prereqs: Node.js (18+ recommended), npm, MongoDB (local or cloud).

1. Install server dependencies and start the API:

```bash
# from repo root
cd server
npm install
# create server/.env from server/.env.example and set values (MONGODB_URI, JWT secrets, GMAIL creds, etc.)
node index.js
```

2. Install frontend deps and run the dev server:

```bash
cd ../client
npm install
npm run dev
```

3. Open the URL printed by Vite (usually http://localhost:5173). The frontend proxies `/api` to your backend during development.

---

## Environment variables

Client (`client/.env` — use `VITE_` prefix for keys exposed to the browser):

```properties
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_API_BASE_URL=http://localhost:8500/api
VITE_PAYPAL_CLIENT_ID=your_paypal_sandbox_client_id
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

Server (`server/.env` — keep these secret):

```properties
PORT=8500
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
STRIPE_SECRET_KEY=sk_test_xxx
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET=your_paypal_secret
GMAIL_USER=youremail@gmail.com
GMAIL_PASS=your_gmail_app_password
```

Notes:

- Use Gmail App Passwords (recommended) for `GMAIL_PASS` if you have two-factor authentication enabled.
- Never commit `.env` files to the repository.

---

## Email verification (registration)

On registration the backend now creates a verification token and attempts to send a Gmail verification email (if `GMAIL_USER` and `GMAIL_PASS` are set). The verification route is:

```
GET /api/auth/verify-email/:token
```

If email delivery fails, registration still succeeds but the user will remain unverified until they follow the emailed link.

---

## Payments

- PayPal: Client uses PayPal JS SDK (dynamic script). Set `VITE_PAYPAL_CLIENT_ID` for local testing. The PayPal checkout component derives the amount from a plan selection and prevents free-text amounts.
- Stripe: Basic scaffolding present (publishable key for client, secret for server). You must set `VITE_STRIPE_PUBLISHABLE_KEY` and `STRIPE_SECRET_KEY` for Stripe flows.

Security note: For production payments, prefer server-created orders and server-side validation of amounts.

---

## Build & deploy

Build the frontend (production):

```bash
cd client
npm run build
```

Deploy the static `client/dist` to Netlify, Vercel, or any static host. The backend should be deployed as a separate Node/Express service (Railway, Heroku, Render, etc.) with its env vars set.

If you use Vercel, set the project root to `client` or add a `vercel.json` that points the build to the client folder.

---

## Troubleshooting

- Build errors on Vercel: confirm project root is `client/` (Vercel runs builds from root by default). Either set the root in the UI or add `vercel.json` to point to the client package.json.
- PayPal SDK errors: ensure `VITE_PAYPAL_CLIENT_ID` is valid and reload the page.
- Email not sending: check `GMAIL_USER`/`GMAIL_PASS`, enable app passwords if using 2FA, and inspect server logs.

---

## Contributing

If you'd like help improving the README or fixing deployment, tell me which area you'd like me to work on and I can:

- Add a `vercel.json` or `start.sh` for Railway/Vercel deployments
- Improve server start scripts and `server/package.json` (add `start` / `dev` scripts)
- Add automated build checks or a CI workflow

---

## License

This project is provided as-is for learning/demo purposes. Adjust and relicense as needed for your project.

---

Thanks! If you want, I can commit this README update and/or rename the screenshots to consistent names (e.g., `screenshot-1.png` ...). Which would you like me to do next?

# Folio — Online Book Store (Frontend)

A React + Vite frontend built purely as an API consumer for your Spring Boot
Online Book Store backend. No backend/Java code is touched or assumed —
this only talks to your REST API over HTTP.

## Stack
- React 18 + React Router v6
- Axios (with a request interceptor that attaches `Authorization: Bearer <token>`)
- Plain CSS design system (no framework) — tokens in `src/index.css`

## 1. Install

```bash
npm install
```

## 2. Run the backend first

Make sure your Spring Boot API is running at `http://localhost:8080`.

## 3. Start the dev server

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### About CORS
This project's dev server proxies every `/api/...` request to
`http://localhost:8080` (see `vite.config.js`), so you should **not** hit
CORS issues in local dev — the browser only ever talks to `localhost:5173`.

If you'd rather call the backend directly (e.g. in production, or a
different port), set `VITE_API_BASE_URL` in a `.env` file (see
`.env.example`) and you will need a `CorsConfigurationSource` bean on the
backend, as noted in the task brief.

## 4. Try it out

1. Go to **Sign up**, create a user (defaults to role `USER`).
2. Browse books on the Home page, search, filter by category.
3. Open a book, add it to your cart, adjust quantity.
4. Go to **Cart → Place Order**, fill in delivery address + payment method.
5. Check **My Orders** to see the order and its status.

### Testing the Admin views
The backend has no self-service admin signup — an admin user must be
created by setting `role = ADMIN` directly in the `users` table for an
existing account. Once that account logs in here, the navbar exposes
**Manage Books**, **Manage Categories**, and **All Orders**, all guarded
by an `AdminRoute` that checks the JWT's role claim.

## Project structure

```
src/
  api/            One file per resource (auth, books, categories, cart, orders)
                   — thin wrappers around a shared axios instance.
  context/         AuthContext (session + JWT), CartContext (server-synced
                   cart state), ToastContext (success/error notifications).
  components/      Shared, stateless UI: Navbar, BookCard, StatusPill,
                   QuantityStepper, Pagination, route guards.
  pages/           One file per route. pages/admin/ holds the
                   admin-only management screens.
```

## Notes on API assumptions
- `GET /api/books` is treated as a Spring `Page` response (`content`,
  `totalPages`, `totalElements`, `number`).
- `GET /api/categories` is treated as a plain array.
- Validation errors (`400` with `data` as a field→message map) are
  surfaced inline under the relevant form fields wherever the backend
  returns them (register, book form, category form, checkout).
- JWT is stored in `localStorage` under `folio_token`, plus the decoded
  `{ email, role }` under `folio_user` (as returned by `/api/auth/login`,
  not decoded from the token itself).

# Manifest — Product Ledger UI

A React + TypeScript frontend for the Product API, built with shadcn-style
components (hand-rolled with `class-variance-authority` + Tailwind), Axios,
and React Router.

## Stack

- **React 19** + **TypeScript**
- **shadcn-style UI primitives** (Button, Input, Card, Alert) built with
  `class-variance-authority`, `clsx`, `tailwind-merge` — same pattern shadcn/ui
  generates, just hand-written so there's no CLI dependency
- **Axios** — API client with interceptors for attaching the JWT token and
  handling 401s
- **React Router v6** — routing + protected routes
- **Tailwind CSS v4**

## Pages

| Route | Description |
|---|---|
| `/login` | Sign in, stores JWT in localStorage |
| `/register` | Create an account (username, email, password) — triggers email verification |
| `/products` | Protected. Full CRUD ledger: list, create, edit, delete products |

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Point it at your backend
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
By default it points to `http://localhost:5000` — update `VITE_API_BASE_URL`
if your Express server runs elsewhere.

### 3. Run the dev server
```bash
npm run dev
```
Opens at `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```
Outputs static files to `dist/`.

## How auth works

1. On login, the JWT returned by `POST /auth/login` is stored in
   `localStorage` and kept in React context (`AuthContext`).
2. The Axios instance (`src/lib/api.ts`) attaches
   `Authorization: Bearer <token>` to every request automatically.
3. If the backend returns `401` (missing/expired token), the interceptor
   clears the stored token and redirects to `/login`.
4. `/products` is wrapped in a `ProtectedRoute` that redirects unauthenticated
   visitors to `/login`.

## Project structure

```
src/
├── components/
│   ├── ui/              # button, input, card, alert, stamp (shadcn-style)
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx  # JWT + username state
├── lib/
│   ├── api.ts            # axios instance + interceptors
│   └── utils.ts           # cn() class merge helper
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── ProductsPage.tsx  # CRUD ledger
├── App.tsx                # routes
└── main.tsx
```

Make sure your Express API has CORS enabled for `http://localhost:5173` (or
wherever this is hosted) so the browser can call it directly.

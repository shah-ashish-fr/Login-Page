# Dropty - Ashish's Secure Login

Dropty login and Dashboard management System

## Day 1 Scope

- Next.js App Router with TypeScript
- Tailwind CSS styling
- ESLint and TypeScript checks
- Reusable Button, Input, Card, and Loader components
- Responsive login UI
- Environment variable template

## Day 2 Scope

- App Router authentication APIs under `/api/auth`
- Mock user database with bcrypt-hashed password data
- Zod request validation
- JWT generation and verification
- HTTP-only auth cookie helpers
- Reusable backend response, error, validation, JWT, repository, and service modules

No protected dashboard route or advanced dashboard UI logic is included yet.

## Day 2 Auth APIs

```text
POST /api/auth/login
GET  /api/auth/verify
POST /api/auth/logout
GET  /api/auth/user
```

Local dummy user:

```text
email: admin@dropty.com
password: Password123!
```

The plain-text dummy password is only for local testing. The app stores the bcrypt
hash in `.env.local` and `.env.example`.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Structure

```text
app/             App Router entry files and global CSS import
components/      Feature-level components
components/ui/   Reusable UI primitives
hooks/           Reusable client-side UI hooks
services/        Reserved for Day 2+ API clients
server/          Backend auth modules, mock database, validation, and utilities
utils/           Shared utility helpers
constants/       App text, links, and route constants
types/           Shared TypeScript types
styles/          Global design tokens and theme styles
```

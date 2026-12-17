# Daywise — Next.js + Neon task management portal

A role-based task-management learning project built with Next.js App Router, TypeScript, plain CSS, Prisma, Neon PostgreSQL, Server Components, Client Components, Server Actions, Route Handlers, Parallel Routes and authentication.

## Roles

- **ADMIN**: read-only employee progress overview. The account whose email matches `ADMIN_EMAIL` receives the ADMIN role at signup.
- **EMPLOYEE**: can create, view, update, complete/reopen and delete only their own tasks.

Permissions are checked on the server in Server Actions and Route Handlers. `proxy.ts` provides an additional navigation gate; it is not the only security layer.

## Requirements

- Node.js 20.9+
- A Neon PostgreSQL database
- npm

## Setup

1. Extract the ZIP.
2. Open the extracted `daywise-nextjs-neon-todo` folder in VS Code.
3. Open a terminal in that folder and run:

```bash
npm install
```

4. Copy `.env.example` to `.env` in the same folder as `package.json`.
5. Add your Neon connection strings and a random secret:

```env
DATABASE_URL="your Neon pooled connection string"
DIRECT_URL="your Neon direct connection string"
AUTH_SECRET="a-random-secret-at-least-32-characters"
ADMIN_EMAIL="your-admin-email@example.com"
```

Do not paste database passwords or secrets into chat or commit `.env` to GitHub. If a database password was previously shared, rotate it in Neon before using it again.

6. Generate Prisma Client and create the database tables:

```bash
npx prisma generate
npx prisma db push
```

7. Start the application:

```bash
npm run dev
```

Open http://localhost:3000.

## First account / roles

- Sign up using the exact email in `ADMIN_EMAIL` to create the Admin account.
- Sign up with another email to create an Employee account.
- Admin can only monitor progress.
- Employees can manage their own tasks.

For a real production application, do not let public self-registration decide who becomes an administrator. Restrict admin provisioning to a trusted seed or controlled invitation process.

## Main routes

- `/login`
- `/signup`
- `/dashboard` — employee dashboard with four parallel slots
- `/tasks` — searchable and filterable task list
- `/tasks/new` — create task
- `/tasks/[id]/edit` — edit, complete/reopen or delete owned task
- `/admin` — read-only admin progress overview
- `/api/tasks` — GET and POST
- `/api/tasks/[id]` — GET, PATCH and DELETE

## Tutorial topics demonstrated

- App Router, nested routes, dynamic segments, layouts, route groups concepts and metadata
- Loading/error/not-found UI
- Parallel Routes (`@summary`, `@recent`, `@upcoming`, `@progress`) and `default.tsx`
- Server Components for database reads and Client Components for interactive filters/forms
- Server Actions, `useActionState`, `useFormStatus`, Zod validation
- Route Handlers with GET, POST, PATCH and DELETE
- Search parameters for API filters
- Neon PostgreSQL and Prisma data fetching
- Authentication with signed HTTP-only JWT cookie
- Role-based access control and route protection
- Responsive CSS and deployment preparation

## Important notes

- This is a learning starter, not a security-audited production system.
- Use HTTPS in production.
- Use a strong unique `AUTH_SECRET`.
- Configure Neon pooled `DATABASE_URL`; `DIRECT_URL` should be the direct connection string if provided by Neon.
- Do not commit `.env`.
- Next.js 16 uses `proxy.ts` for the request interception convention. Server-side role and ownership checks remain mandatory.
- The date field is stored as a UTC date-only value and displayed as `YYYY-MM-DD`.

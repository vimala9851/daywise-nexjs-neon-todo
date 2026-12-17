# Codevolution Next.js topics → Daywise implementation map

| Area | Topics | Where to explore |
|---|---|---|
| Routing | App Router, nested/dynamic routes, layouts, metadata, links | `app/` |
| Parallel routes | Parallel slots and defaults | `app/dashboard/@summary`, `@recent`, `@upcoming`, `@progress` |
| Error handling | Not found and error boundaries | `app/not-found.tsx`, `app/error.tsx` |
| Route handlers | GET/POST/PATCH/DELETE | `app/api/tasks/` |
| Middleware/proxy | Route gating | `proxy.ts` |
| Server Components | Database-backed page and slot reads | `app/dashboard/`, `app/admin/` |
| Client Components | Interactive form and filters | `components/` |
| Data fetching | Prisma queries, parallel reads | Server page and slot files |
| Mutations | Server Actions | `lib/actions/tasks.ts` |
| Forms | `useActionState`, `useFormStatus` | `components/AuthForm.tsx`, `TaskForm.tsx`, `SubmitButton.tsx` |
| Authentication | Signup/login/logout, sessions | `lib/auth.ts`, `lib/actions/auth.ts` |
| Authorization | Admin/Employee and task ownership | `lib/auth.ts`, server actions, API handlers |
| Database | Prisma + Neon | `prisma/schema.prisma`, `lib/prisma.ts` |
| Deployment | Vercel-ready setup | `README.md` |

Some tutorial lessons are concepts rather than standalone features. Intercepting Routes, parallel intercepting modal routes, Clerk-specific UI, streaming demos, static parameter generation and advanced cache demonstrations are not yet implemented as dedicated exercises. They can be added as follow-up lessons without replacing this base project.

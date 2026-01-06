# ASCII Diagrams

## Overall Project Structure

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                           DETAILED PROJECT STRUCTURE OVERVIEW                                    │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘

                                    ┌──────────────────────┐
                                    │   Root Repository    │
                                    │    (Turborepo)       │
                                    │  - turbo.json        │
                                    │  - pnpm-workspace    │
                                    └──────────┬───────────┘
                                               │
                       ┌───────────────────────┼───────────────────────┐
                       │                       │                       │
                ┌──────▼──────┐         ┌─────▼─────┐          ┌──────▼──────┐
                │   apps/     │         │ packages/ │          │  tooling/   │
                └──────┬──────┘         └─────┬─────┘          └──────┬──────┘
                       │                      │                       │
          ┌────────────┴────────────┐         │         ┌─────────────┴─────────────┐
          │                         │         │         │                           │
    ┌─────▼─────┐            ┌──────▼──────┐ │  ┌──────▼──────┐            ┌───────▼────────┐
    │    web    │            │     e2e     │ │  │   eslint    │            │   prettier     │
    │ (Next.js) │            │(Playwright) │ │  │   config    │            │    config      │
    └─────┬─────┘            └─────────────┘ │  └─────────────┘            └────────────────┘
          │                                  │         │                           │
    ┌─────┴──────┐                          │  ┌──────▼──────┐            ┌───────▼────────┐
    │            │                          │  │ typescript  │            │    scripts     │
    │  ┌─────────▼────────┐                │  │   config    │            │  - requirements│
    │  │ app/ (routes)    │                │  └─────────────┘            └────────────────┘
    │  ├─ (marketing)/    │                │
    │  │  ├─ page.tsx     │                │
    │  │  ├─ faq/         │                │
    │  │  └─ (legal)/     │                │
    │  ├─ auth/           │                │
    │  │  ├─ sign-in/     │                │
    │  │  ├─ sign-up/     │                │
    │  │  ├─ verify/      │                │
    │  │  └─ callback/    │                │
    │  ├─ home/           │                │
    │  │  ├─ layout.tsx   │                │
    │  │  ├─ page.tsx     │                │
    │  │  └─ settings/    │                │
    │  └─ layout.tsx      │                │
    │  └─────────┬────────┘                │
    │            │                          │
    │  ┌─────────▼────────┐                │
    │  │ config/          │                │
    │  ├─ app.config.ts   │                │
    │  ├─ auth.config.ts  │                │
    │  ├─ paths.config.ts │                │
    │  └─ navigation.tsx  │                │
    │  └─────────┬────────┘                │
    │            │                          │
    │  ┌─────────▼────────┐                │
    │  │ supabase/        │                │
    │  ├─ migrations/     │                │
    │  ├─ config.toml     │                │
    │  └─ seed.sql        │                │
    │  └──────────────────┘                │
    └───────────────────────────────────────┘
                                            │
                                            │
                    ┌───────────────────────┼───────────────────────┐
                    │                       │                       │
             ┌──────▼──────┐         ┌──────▼──────┐        ┌──────▼──────┐
             │ features/   │         │     ui      │        │  supabase   │
             └──────┬──────┘         └──────┬──────┘        └──────┬──────┘
                    │                       │                      │
        ┌───────────┴───────────┐           │               ┌──────┴──────┐
        │                       │           │               │             │
   ┌────▼────┐           ┌──────▼──────┐   │        ┌──────▼──────┐      │
   │  auth   │           │  accounts   │   │        │  clients/   │      │
   └────┬────┘           └──────┬──────┘   │        ├─ server-    │      │
        │                       │           │        │   client    │      │
   ┌────▼─────────┐      ┌──────▼──────┐   │        ├─ browser-   │      │
   │ components/  │      │ components/ │   │        │   client    │      │
   ├─ password-   │      ├─ account-   │   │        ├─ middleware-│      │
   │   sign-in    │      │   settings  │   │        │   client    │      │
   ├─ password-   │      ├─ update-    │   │        └─ admin-     │      │
   │   sign-up    │      │   account   │   │          client      │      │
   ├─ oauth-      │      ├─ personal-  │   │        └─────────────┘      │
   │   providers  │      │   dropdown  │   │                             │
   ├─ mfa-        │      ├─ email/     │   │        ┌──────▼──────┐      │
   │   challenge  │      ├─ password/  │   │        │   hooks/    │      │
   └─ password-   │      └─ mfa/       │   │        ├─ use-user   │      │
     reset        │        danger-zone │   │        ├─ use-sign-  │      │
   └──────────────┘      └─────────────┘   │        │   in        │      │
        │                       │           │        ├─ use-sign-  │      │
   ┌────▼─────────┐      ┌──────▼──────┐   │        │   out       │      │
   │  schemas/    │      │   hooks/    │   │        └─ use-supabase│     │
   ├─ sign-in     │      ├─ use-update-│   │        └─────────────┘      │
   ├─ sign-up     │      │   account   │   │                             │
   └─ password-   │      └─────────────┘   │        ┌──────▼──────┐      │
     reset        │              │          │        │ database.   │      │
   └──────────────┘      ┌──────▼──────┐   │        │  types.ts   │      │
        │                │  server/    │   │        │(Generated)  │      │
   ┌────▼─────────┐      │    api/     │   │        └─────────────┘      │
   │  captcha/    │      ├─ account-   │   │                             │
   ├─ client/     │      │   crud      │   │        ┌──────▼──────┐      │
   └─ server/     │      ├─ image-     │   │        │  require-   │      │
   └──────────────┘      │   upload    │   │        │   user.ts   │      │
                         └─ delete     │   │        └─────────────┘      │
                         └─────────────┘   │                             │
                                           │        ┌──────▼──────┐      │
                    ┌──────────────────────┘        │  check-     │      │
                    │                               │  requires-  │      │
             ┌──────▼──────┐                        │   mfa.ts    │      │
             │     ui      │                        └─────────────┘      │
             └──────┬──────┘                                             │
                    │                                                    │
        ┌───────────┼───────────┐                                        │
        │           │           │                                        │
   ┌────▼────┐ ┌────▼────┐ ┌───▼────┐                                   │
   │ shadcn/ │ │makerkit/│ │  lib/  │                                   │
   └────┬────┘ └────┬────┘ └───┬────┘                                   │
        │           │          │                                         │
   ┌────▼─────────────┐   ┌────▼─────────────┐    ┌────▼────┐          │
   │ 38 Components    │   │ 27+ Components   │    │ utils/  │          │
   ├─ accordion       │   ├─ sidebar         │    ├─ cn()   │          │
   ├─ alert-dialog    │   ├─ page            │    └─────────┘          │
   ├─ avatar          │   ├─ profile-avatar  │                          │
   ├─ badge           │   ├─ image-uploader  │                          │
   ├─ button          │   ├─ mode-toggle     │                          │
   ├─ calendar        │   ├─ language-       │                          │
   ├─ card            │   │   selector       │                          │
   ├─ checkbox        │   ├─ cookie-banner   │                          │
   ├─ command         │   ├─ stepper         │                          │
   ├─ data-table      │   ├─ multi-step-form │                          │
   ├─ dialog          │   ├─ if (conditional)│                          │
   ├─ dropdown-menu   │   ├─ trans (i18n)    │                          │
   ├─ form            │   ├─ spinner         │                          │
   ├─ input           │   ├─ empty-state     │                          │
   ├─ input-otp       │   ├─ global-loader   │                          │
   ├─ label           │   ├─ loading-overlay │                          │
   ├─ navigation-menu │   ├─ version-updater │                          │
   ├─ popover         │   ├─ app-breadcrumbs │                          │
   ├─ radio-group     │   └─ marketing/      │                          │
   ├─ scroll-area     │     ├─ hero          │                          │
   ├─ select          │     ├─ features      │                          │
   ├─ separator       │     ├─ pricing       │                          │
   ├─ sheet           │     ├─ testimonials  │                          │
   ├─ sidebar (new)   │     └─ cta           │                          │
   ├─ skeleton        │   └─────────────────┘                          │
   ├─ sonner (toast)  │                                                  │
   ├─ switch          │                                                  │
   ├─ table           │                                                  │
   ├─ tabs            │                                                  │
   ├─ textarea        │                                                  │
   ├─ tooltip         │                                                  │
   └─ chart           │                                                  │
   └──────────────────┘                                                  │
                                                                         │
                                                                         │
        ┌────────────────────────────────────────────────────────────────┘
        │
        │    ┌──────────┐      ┌──────────┐      ┌──────────┐
        └────►  i18n    │      │  shared  │      │   next   │
             └────┬─────┘      └────┬─────┘      └────┬─────┘
                  │                 │                  │
          ┌───────┴───────┐   ┌─────┴─────┐      ┌────┴─────┐
          │               │   │           │      │          │
     ┌────▼────┐    ┌─────▼────┐  ┌──────▼──┐  ┌▼─────┐  ┌─▼──────┐
     │ i18n.   │    │ i18n.    │  │ logger/ │  │actions│  │routes/ │
     │ server  │    │ client   │  ├─ pino   │  ├─enhance│  └────────┘
     └─────────┘    └──────────┘  │   setup │  │ Action │
          │              │         └─────────┘  └────────┘
     ┌────▼────┐    ┌─────▼────┐       │             │
     │ i18n-   │    │language  │  ┌────▼────┐   ┌────▼────┐
     │provider │    │detector  │  │ utils/  │   │ utils/  │
     └─────────┘    └──────────┘  ├─ common │   │zodParse │
                                  └─────────┘   └─────────┘
     ┌──────────────────┐              │
     │ create-i18n-     │         ┌────▼────┐
     │ settings         │         │ hooks/  │
     └──────────────────┘         ├─ use-   │
                                  │   debounce│
                                  └─ use-   │
                                    throttle│
                                  └─────────┘
                                       │
                                  ┌────▼────┐
                                  │ events/ │
                                  ├─ emitter│
                                  └─────────┘
```

### Application Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                      APPLICATION FLOW                                │
└─────────────────────────────────────────────────────────────────────┘

User Request
     │
     ▼
┌─────────────────────────────────────────┐
│         middleware.ts                    │
│  ┌────────────────────────────────────┐ │
│  │ 1. Set Request ID                  │ │
│  │ 2. CSRF Protection                 │ │
│  │ 3. Pattern Matching                │ │
│  │    ├─ /auth/* → Check if logged in│ │
│  │    └─ /home/* → Require auth       │ │
│  │ 4. MFA Check                       │ │
│  └────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│         Route Handler                    │
│  ┌────────────────────────────────────┐ │
│  │ Server Component                   │ │
│  │  ├─ Fetch data (if needed)        │ │
│  │  ├─ Render HTML                   │ │
│  │  └─ Stream to client              │ │
│  └────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│         Client Hydration                 │
│  ┌────────────────────────────────────┐ │
│  │ Client Components                  │ │
│  │  ├─ Attach event handlers         │ │
│  │  ├─ Initialize state              │ │
│  │  └─ Enable interactivity          │ │
│  └────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│         User Interaction                 │
│  ┌────────────────────────────────────┐ │
│  │ Form Submit / Button Click         │ │
│  │         │                          │ │
│  │         ▼                          │ │
│  │  Server Action                     │ │
│  │    ├─ enhanceAction wrapper       │ │
│  │    ├─ Auth check                  │ │
│  │    ├─ Schema validation           │ │
│  │    └─ Execute logic               │ │
│  └────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│         Database Operation               │
│  ┌────────────────────────────────────┐ │
│  │ Supabase Client                    │ │
│  │    ├─ RLS policies enforced       │ │
│  │    ├─ Triggers execute            │ │
│  │    └─ Data returned               │ │
│  └────────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  ▼
            Response to User
```

### Authentication Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                               │
└─────────────────────────────────────────────────────────────────────┘

User Visits /auth/sign-in
         │
         ▼
┌──────────────────────────────────────┐
│  Sign-In Page                        │
│  ┌────────────────────────────────┐  │
│  │ Choose Method:                 │  │
│  │  ├─ Email/Password             │  │
│  │  ├─ Magic Link                 │  │
│  │  └─ OAuth (Google, GitHub)     │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
    ┌──────────┼──────────┐
    │          │          │
    ▼          ▼          ▼
┌────────┐ ┌────────┐ ┌────────┐
│Email/  │ │ Magic  │ │ OAuth  │
│Password│ │  Link  │ │Provider│
└───┬────┘ └───┬────┘ └───┬────┘
    │          │          │
    └──────────┼──────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Supabase Auth                       │
│  ┌────────────────────────────────┐  │
│  │ 1. Validate credentials        │  │
│  │ 2. Create session              │  │
│  │ 3. Generate JWT                │  │
│  │ 4. Set cookies                 │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Database Trigger                    │
│  ┌────────────────────────────────┐  │
│  │ on_auth_user_created           │  │
│  │  ├─ Extract user info          │  │
│  │  └─ Create account record      │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  MFA Check (if enabled)              │
│  ┌────────────────────────────────┐  │
│  │ Has MFA?                       │  │
│  │  ├─ Yes → Redirect to /verify │  │
│  │  └─ No → Continue              │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Middleware                          │
│  ┌────────────────────────────────┐  │
│  │ 1. Validate session            │  │
│  │ 2. Check MFA requirement       │  │
│  │ 3. Redirect to /home           │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
        User Logged In
```

### Component Interaction

```
┌─────────────────────────────────────────────────────────────────────┐
│                    COMPONENT INTERACTION                             │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                         Server Components                            │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Page Component (app/home/page.tsx)                            │ │
│  │    ├─ Fetches data from Supabase                              │ │
│  │    ├─ Renders initial HTML                                    │ │
│  │    └─ Passes data to Client Components                        │ │
│  └────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ (props)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         Client Components                            │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Container Component (use client)                              │ │
│  │    ├─ Manages state (useState, useQuery)                      │ │
│  │    ├─ Handles events (onClick, onSubmit)                      │ │
│  │    └─ Calls Server Actions                                    │ │
│  └─────────────────────────┬──────────────────────────────────────┘ │
│                            │ (callbacks)                             │
│                            ▼                                         │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Presenter Component                                           │ │
│  │    ├─ Pure UI rendering                                       │ │
│  │    ├─ No business logic                                       │ │
│  │    └─ Emits events to Container                               │ │
│  └────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ (actions)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         Server Actions                               │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  enhanceAction wrapper                                         │ │
│  │    ├─ Validates schema (Zod)                                  │ │
│  │    ├─ Checks authentication                                   │ │
│  │    ├─ Verifies CAPTCHA (optional)                            │ │
│  │    └─ Executes business logic                                │ │
│  └─────────────────────────┬──────────────────────────────────────┘ │
└────────────────────────────┼────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         Database Layer                               │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Supabase Client                                               │ │
│  │    ├─ Enforces RLS policies                                   │ │
│  │    ├─ Executes triggers                                       │ │
│  │    └─ Returns data                                            │ │
│  └────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### Package Dependency Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    PACKAGE DEPENDENCY FLOW                           │
└─────────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │    apps/web      │
                    │  (Next.js App)   │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  @kit/auth    │    │ @kit/accounts │    │   @kit/i18n   │
│ (Auth Logic)  │    │(Account Mgmt) │    │(Translation)  │
└───────┬───────┘    └───────┬───────┘    └───────┬───────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   @kit/ui     │    │ @kit/supabase │    │  @kit/next    │
│(UI Components)│    │(DB Clients)   │    │(Next Utils)   │
└───────────────┘    └───────────────┘    └───────┬───────┘
                                                   │
                                                   ▼
                                          ┌───────────────┐
                                          │ @kit/shared   │
                                          │(Utilities)    │
                                          └───────────────┘

Legend:
  ─→  Direct dependency
  No arrows = Foundation package (no internal deps)
```

### Data Flow (User Profile Update)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    DATA FLOW: UPDATE PROFILE                         │
└─────────────────────────────────────────────────────────────────────┘

User clicks "Save"
      │
      ▼
┌──────────────────────────────────────┐
│  UpdateAccountDetailsForm            │
│  (Client Component)                  │
│  ┌────────────────────────────────┐  │
│  │ 1. Validate with Zod           │  │
│  │ 2. Call onSubmit callback      │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  UpdateAccountDetailsContainer       │
│  (Client Component)                  │
│  ┌────────────────────────────────┐  │
│  │ 1. Get mutation from hook      │  │
│  │ 2. Call mutateAsync()          │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  updateAccountAction                 │
│  (Server Action)                     │
│  ┌────────────────────────────────┐  │
│  │ 1. enhanceAction wrapper       │  │
│  │    ├─ Validate schema          │  │
│  │    ├─ Check auth               │  │
│  │    └─ Get user ID              │  │
│  │ 2. Call Supabase               │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Supabase Server Client              │
│  ┌────────────────────────────────┐  │
│  │ 1. Build UPDATE query          │  │
│  │ 2. Apply RLS policies          │  │
│  │ 3. Execute query               │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  PostgreSQL Database                 │
│  ┌────────────────────────────────┐  │
│  │ 1. Check RLS policy            │  │
│  │    (user can only update own)  │  │
│  │ 2. Execute UPDATE              │  │
│  │ 3. Fire triggers               │  │
│  │    └─ protect_account_fields   │  │
│  │ 4. Return updated row          │  │
│  └────────────────────────────────┘  │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│  Response Flow (back to client)      │
│  ┌────────────────────────────────┐  │
│  │ 1. Server Action returns       │  │
│  │ 2. React Query updates cache   │  │
│  │ 3. UI re-renders               │  │
│  │ 4. Show success toast          │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

---

## Summary

This Next.js Supabase SaaS Starter Kit demonstrates **enterprise-grade architecture** with:

### Key Strengths

1. **Modular Architecture**: Feature packages are isolated and reusable
2. **Type Safety**: End-to-end TypeScript with Zod validation
3. **Security**: Multi-layer auth, CSRF protection, RLS policies
4. **Developer Experience**: Hot reloading, strict linting, comprehensive tooling
5. **Scalability**: Monorepo structure supports multiple apps
6. **Performance**: Turborepo caching, Next.js optimizations
7. **Accessibility**: Radix UI primitives
8. **Internationalization**: Full i18n support
9. **Testing**: E2E tests with Playwright

### Architecture Patterns

- **Server/Client Separation**: Optimal rendering strategy
- **Container/Presenter**: Clean separation of concerns
- **Action Enhancement**: Consistent server action handling
- **Configuration as Code**: Type-safe, validated configs
- **Middleware Guards**: Centralized auth logic
- **RLS Policies**: Database-level security

### Development Workflow

1. **Local Development**: `pnpm dev` starts everything
2. **Code Quality**: ESLint, Prettier, TypeScript
3. **Testing**: Playwright for E2E
4. **Build**: Turborepo for efficient builds
5. **Deploy**: Vercel, Cloudflare, or any Node.js host

This starter kit provides a **solid foundation** for building production SaaS applications with modern best practices.

---

**End of Analysis**

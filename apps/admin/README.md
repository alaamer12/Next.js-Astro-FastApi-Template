# Astro Demo with Supabase Auth

A modern authentication demo built with Astro, Supabase, and Tailwind CSS v3. Features plain HTML (no hydrated frameworks) with clean, accessible UI inspired by [ui.full.dev](https://ui.full.dev/).

## ✨ Features

- 🔐 **Supabase Authentication** - Email/password and OAuth (Google) login
- 🎨 **Tailwind CSS v3** - Modern, responsive styling
- 🚀 **Plain HTML** - No client-side framework hydration, pure Astro
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **TypeScript** - Full type safety
- 🔒 **Protected Routes** - Dashboard accessible only to authenticated users

## 🚀 Project Structure

```text
/
├── public/
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   └── supabase.ts
│   └── pages/
│       ├── index.astro
│       ├── login.astro
│       ├── signup.astro
│       └── dashboard.astro
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## 📋 Prerequisites

- Node.js 18+ or Bun
- A Supabase account and project

## 🛠️ Setup Instructions

### 1. Install Dependencies

```sh
bun install
```

### 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Settings** > **API** in your Supabase dashboard
3. Copy your **Project URL** and **anon/public key**
4. Create a `.env` file in the project root:

```sh
cp .env.example .env
```

5. Update `.env` with your Supabase credentials:

```env
# Admin app specific configuration
PUBLIC_APP_NAME=myproject Admin
```

**Note:** Supabase configuration is now managed by the `@kit/shared` package. No need to set Supabase environment variables in the admin app.

### 3. Enable Authentication Providers (Optional)

For Google OAuth:

1. Go to **Authentication** > **Providers** in Supabase
2. Enable **Google** provider
3. Add your OAuth credentials
4. Add `http://localhost:4321/dashboard` to allowed redirect URLs

## 🧞 Commands

| Command       | Action                               |
| :------------ | :----------------------------------- |
| `bun install` | Install dependencies                 |
| `bun dev`     | Start dev server at `localhost:4321` |
| `bun build`   | Build production site to `./dist/`   |
| `bun preview` | Preview production build locally     |

## 🎯 Usage

1. Start the development server:

```sh
bun dev
```

2. Open [http://localhost:4321](http://localhost:4321) in your browser

3. Navigate to:
   - `/` - Home page with links to login/signup
   - `/login` - Login page
   - `/signup` - Sign up page
   - `/dashboard` - Protected dashboard (requires authentication)

## 🔒 Authentication Flow

1. **Sign Up**: Users can create an account with email/password or Google OAuth
2. **Email Verification**: Supabase sends a verification email (check your Supabase email settings)
3. **Login**: Users can sign in with their credentials
4. **Protected Routes**: Dashboard checks authentication status on load
5. **Logout**: Users can sign out from the dashboard

## 🎨 Styling

This project uses:

- **Tailwind CSS v3** for utility-first styling
- **ui.full.dev** inspired components for clean, modern UI
- Responsive design with mobile-first approach
- Accessible form elements with proper labels and ARIA attributes

## 📚 Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Supabase](https://supabase.com) - Backend as a Service (Auth, Database)
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## 🔧 Configuration

### Tailwind CSS

Tailwind is configured in `tailwind.config.mjs` and integrated via `@astrojs/tailwind`.

### Supabase Client

The Supabase client is initialized in `src/lib/supabase.ts` and can be imported in any `.astro` file's script section.

## 📝 Notes

- The project uses static output mode
- Client-side scripts in `.astro` files handle authentication logic
- No framework hydration - pure HTML with progressive enhancement
- Environment variables must be prefixed with `PUBLIC_` to be accessible in the browser

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT

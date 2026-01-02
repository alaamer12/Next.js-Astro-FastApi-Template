/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    user?: {
      id: string;
      email: string;
      role?: string;
    };
    session?: {
      id: string;
      userId: string;
      expiresAt: Date;
    };
  }
}
/// <reference path="./types/auth.ts" />

interface ImportMetaEnv {
    readonly PUBLIC_SUPABASE_URL: string;
    readonly PUBLIC_SUPABASE_ANON_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

// Global window extensions for auth
declare global {
  interface Window {
    authState?: import('./types/auth').AuthState;
    getAuthState?: () => import('./types/auth').AuthState;
    isAuthenticated?: () => boolean;
    getCurrentUser?: () => import('./types/auth').User | null;
    waitForAuth?: () => Promise<import('./types/auth').AuthState>;
  }
}

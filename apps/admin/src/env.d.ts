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
    // Note: Supabase configuration is now managed by @kit/shared package
    // No need to define Supabase environment variables here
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

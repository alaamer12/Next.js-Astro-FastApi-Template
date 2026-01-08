// Global type declarations for window object extensions

interface AuthState {
  user: any;
  session: any;
  loading: boolean;
  error: any;
}

declare global {
  interface Window {
    authState?: AuthState;
    getAuthState: () => AuthState;
    isAuthenticated: () => boolean;
    getCurrentUser: () => any;
    waitForAuth: () => Promise<AuthState>;
  }

  interface WindowEventMap {
    authStateChange: CustomEvent<AuthState>;
  }

  namespace App {
    interface Locals {
      user?: { id: string; email: string; role?: string } | null | undefined;
      session?: { id: string; userId: string; expiresAt: Date } | null | undefined;
    }
  }
}

export {};

// Global type declarations for window object extensions

interface AuthState {
  user: any;
  session: any;
  loading: boolean;
  error: any;
}

interface LoadingState {
  [key: string]: boolean;
}

interface LoadingManager {
  start: (key: string, text?: string) => void;
  stop: (key: string) => void;
  clear: () => void;
}

declare global {
  interface Window {
    authState?: AuthState;
    getAuthState: () => AuthState;
    isAuthenticated: () => boolean;
    getCurrentUser: () => any;
    waitForAuth: () => Promise<AuthState>;
    loading?: LoadingManager;
    LOADING_KEYS?: LoadingState;
  }

  interface WindowEventMap {
    'authStateChange': CustomEvent<AuthState>;
    'loading:start': CustomEvent<any>;
    'loading:stop': CustomEvent<any>;
  }

  interface DocumentEventMap {
    'loading:start': CustomEvent<any>;
    'loading:stop': CustomEvent<any>;
  }

  namespace App {
    interface Locals {
      user?: { id: string; email: string; role?: string } | null;
      session?: { id: string; userId: string; expiresAt: Date } | null;
    }
  }
}

export {};
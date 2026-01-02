// Authentication type definitions
import type { User as SupabaseUser, Session as SupabaseSession } from '@supabase/supabase-js';
import type { UserResponse } from '../lib/api/types';

// Extend Astro's locals interface
declare global {
  namespace App {
    interface Locals {
      user: UserResponse | SupabaseUser | null;
      session: SupabaseSession | null;
    }
  }
}

// Dev user type that matches Supabase User interface
export interface DevUser extends Partial<SupabaseUser> {
  id: string;
  email: string;
  name?: string;
  email_confirmed_at: string;
  created_at: string;
  updated_at: string;
  app_metadata: Record<string, any>;
  user_metadata: Record<string, any>;
  aud: string;
}

// Auth result types
export interface AuthResult<T = any> {
  data: T | null;
  error: Error | null;
}

export interface SignInResult {
  user: SupabaseUser;
  session: SupabaseSession;
}

export interface SignUpResult {
  user: SupabaseUser;
  session: SupabaseSession | null;
}

// Auth state for client-side management
export interface AuthState {
  user: SupabaseUser | null;
  session: SupabaseSession | null;
  loading: boolean;
  error: string | null;
}

// Route protection types
export type AuthRequirement = 'public' | 'guest' | 'auth' | 'verified' | 'admin';

export interface AuthGuardResult {
  isAuthenticated: boolean;
  user: SupabaseUser | null;
  session: SupabaseSession | null;
  redirectTo?: string;
  reason?: string;
}

// Export Supabase types for convenience
export type { User, Session } from '@supabase/supabase-js';
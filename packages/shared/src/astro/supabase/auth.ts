/**
 * Authentication utilities for Astro applications
 */

import type { User, Session } from '@supabase/supabase-js';
import { createServerClient, createBrowserClient } from './client';

/**
 * Get current user session on the server
 * Use this in Astro pages and API routes
 */
export async function getServerSession(): Promise<{
  user: User | null;
  session: Session | null;
}> {
  const supabase = createServerClient();
  
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('Error getting session:', error);
      return { user: null, session: null };
    }
    
    return {
      user: session?.user || null,
      session,
    };
  } catch (error) {
    console.error('Error in getServerSession:', error);
    return { user: null, session: null };
  }
}

/**
 * Sign in with email and password
 * Use this on the client side
 */
export async function signInWithPassword(email: string, password: string) {
  const supabase = createBrowserClient();
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) {
    throw error;
  }
  
  return data;
}

/**
 * Sign up with email and password
 * Use this on the client side
 */
export async function signUpWithPassword(email: string, password: string) {
  const supabase = createBrowserClient();
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  
  if (error) {
    throw error;
  }
  
  return data;
}

/**
 * Sign out current user
 * Use this on the client side
 */
export async function signOut() {
  const supabase = createBrowserClient();
  
  const { error } = await supabase.auth.signOut();
  
  if (error) {
    throw error;
  }
}

/**
 * Reset password for email
 * Use this on the client side
 */
export async function resetPassword(email: string, redirectTo?: string) {
  const supabase = createBrowserClient();
  
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });
  
  if (error) {
    throw error;
  }
  
  return data;
}

/**
 * Listen to auth state changes
 * Use this on the client side
 */
export function onAuthStateChange(callback: (event: string, session: Session | null) => void) {
  const supabase = createBrowserClient();
  
  return supabase.auth.onAuthStateChange(callback);
}
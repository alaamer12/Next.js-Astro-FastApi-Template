import { defineMiddleware } from 'astro:middleware';

import { getRouteAuthRequirement } from './lib/auth/guards';
import { getDevUser, isDevMode } from './lib/dev-utils';

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, redirect, locals, cookies } = context;
  const pathname = url.pathname;

  // Skip middleware for static assets
  if (
    pathname.startsWith('/_astro/') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/robots.txt') ||
    pathname.startsWith('/sitemap') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.ico') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.woff') ||
    pathname.endsWith('.woff2') ||
    pathname.endsWith('.ttf')
  ) {
    return next();
  }

  // Feature Flag Route Protection
  // Check if the current route is enabled based on feature flags
  const { isRouteEnabled } = await import('./lib/feature-routes');
  if (!isRouteEnabled(pathname)) {
    console.log(`🚫 Feature flag blocked access to: ${pathname}`);
    return redirect('/404');
  }

  // Maintenance Mode Check
  const maintenanceMode = import.meta.env.MAINTENANCE_MODE === 'true';

  if (maintenanceMode) {
    // Allowed paths that bypass maintenance
    const allowedPaths = new Set([
      '/_astro/',
      '/favicon',
      '/assets/',
      '/maintenance',
    ]);

    // Parse allowed paths from env var (comma-separated)
    const envAllowedPaths = import.meta.env.MAINTENANCE_ALLOWED_PATHS;
    if (envAllowedPaths) {
      envAllowedPaths.split(',').forEach((path: string) => {
        allowedPaths.add(path.trim());
      });
    }

    // Check if current path is allowed
    const isAllowedPath = Array.from(allowedPaths).some((path) =>
      pathname.startsWith(path),
    );

    // Check for countdown - if set and not reached, skip maintenance
    const countdownDate = import.meta.env.MAINTENANCE_COUNTDOWN;
    const countdownNotReached =
      countdownDate && new Date(countdownDate) > new Date();

    // Check for override cookie
    const overrideCookie = cookies.get(
      import.meta.env.MAINTENANCE_COOKIE_NAME ||
        'symphony_maintenance_override',
    );
    const hasOverrideCookie = overrideCookie?.value === 'true';

    // Check for override parameter
    const overrideParam =
      import.meta.env.MAINTENANCE_OVERRIDE_PARAM || 'bypass';
    const hasOverrideParam = url.searchParams.has(overrideParam);

    // Handle override parameter - set cookie and redirect
    if (hasOverrideParam && !isDevMode()) {
      const redirectUrl = new URL(url);
      redirectUrl.searchParams.delete(overrideParam);

      // Set override cookie
      cookies.set(
        import.meta.env.MAINTENANCE_COOKIE_NAME ||
          'symphony_maintenance_override',
        'true',
        {
          path: '/',
          maxAge: Number(import.meta.env.MAINTENANCE_COOKIE_MAX_AGE) || 604800, // 7 days default
          httpOnly: true,
          secure: url.protocol === 'https:',
          sameSite: 'lax',
        },
      );

      return redirect(redirectUrl.pathname + redirectUrl.search);
    }

    // Handle reset parameter - clear cookie and redirect
    const hasResetParam = url.searchParams.has('reset');
    if (hasResetParam) {
      const redirectUrl = new URL(url);
      redirectUrl.searchParams.delete('reset');

      cookies.delete(
        import.meta.env.MAINTENANCE_COOKIE_NAME ||
          'symphony_maintenance_override',
        {
          path: '/',
        },
      );

      return redirect(redirectUrl.pathname + redirectUrl.search);
    }

    // Allow bypass if:
    // - Dev mode is enabled
    // - Path is in allowed list
    // - Countdown hasn't been reached
    // - User has override cookie
    if (
      isDevMode() ||
      isAllowedPath ||
      countdownNotReached ||
      hasOverrideCookie
    ) {
      return next();
    }

    // Redirect to maintenance page
    if (pathname !== '/maintenance') {
      return redirect('/maintenance');
    }
  } else {
    // Maintenance mode is disabled - redirect away from maintenance page
    if (pathname === '/maintenance') {
      return redirect('/');
    }
  }

  // Development mode bypass
  if (isDevMode()) {
    console.log(`🚀 Middleware - Dev mode bypass for ${pathname}`);
    const devUser = getDevUser();
    locals.user = devUser;
    locals.session = {
      access_token: 'dev-access-token',
      refresh_token: 'dev-refresh-token',
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      token_type: 'bearer',
      user: devUser,
    };
    return next();
  }

  // Skip auth check during static build (no API available)
  // For static sites, auth must be handled client-side after page load
  locals.user = null;
  locals.session = null;

  // For static sites, skip server-side auth redirects
  // Client-side JavaScript will handle authentication and redirects
  return next();

  /*
  // Note: The code below is preserved but unreachable for static builds
  // If you switch to SSR mode, remove the early return above and uncomment this section

  // Determine auth requirement for this route
  const authRequirement = getRouteAuthRequirement(pathname);

  const user = locals.user;
  const session = locals.session;

  // Handle different auth requirements
  switch (authRequirement) {
    case 'admin':
      if (!user || !session) {
        const redirectUrl = encodeURIComponent(pathname + url.search);
        return redirect(`/auth/login?redirect=${redirectUrl}`);
      }
      break;
    // ... other cases
  }
  */
  /*
  // Note: The code below is preserved but unreachable for static builds
  // If you switch to SSR mode, remove the early return above and uncomment this section

  // Determine auth requirement for this route
  const authRequirement = getRouteAuthRequirement(pathname);

  const user = locals.user;
  const session = locals.session;

  // Handle different auth requirements
  switch (authRequirement) {
    case 'admin':
      if (!user || !session) {
        const redirectUrl = encodeURIComponent(pathname + url.search);
        return redirect(`/auth/login?redirect=${redirectUrl}`);
      }
      // TODO: Check admin permissions
      // For now, allow all authenticated users
      break;

    case 'verified':
      if (!user || !session) {
        const redirectUrl = encodeURIComponent(pathname + url.search);
        return redirect(`/auth/login?redirect=${redirectUrl}`);
      }
      // Check if user is verified (UserResponse uses is_verified, SupabaseUser uses email_confirmed_at)
      // At this point, user is guaranteed to be non-null due to the check above
      const isVerified = 'is_verified' in user!
        ? (user as any).is_verified
        : !!(user as any).email_confirmed_at;
      if (!isVerified) {
        return redirect('/auth/verify-email');
      }
      break;

    case 'auth':
      if (!user || !session) {
        const redirectUrl = encodeURIComponent(pathname + url.search);
        return redirect(`/auth/login?redirect=${redirectUrl}`);
      }
      break;

    case 'guest':
      if (user && session) {
        // User is authenticated, redirect away from auth pages
        const redirectParam = url.searchParams.get('redirect');
        const redirectTo = redirectParam && redirectParam !== 'null'
          ? decodeURIComponent(redirectParam!)
          : '/dashboard';
        return redirect(redirectTo);
      }
      break;

    case 'public':
      // No auth required, continue
      break;
  }

  return next();
  */
});

import React from 'react';

// Stub for captcha functionality - not needed for myproject MVP
export function useCaptchaToken() {
  return {
    captchaToken: null,
    resetCaptchaToken: () => {},
  };
}

export function CaptchaProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function CaptchaTokenSetter({ siteKey }: { siteKey?: string }) {
  return null;
}

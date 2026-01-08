import React from 'react';

// Stub for captcha functionality - not needed for SNDUK MVP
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

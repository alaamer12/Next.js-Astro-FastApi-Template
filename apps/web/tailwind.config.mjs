/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // Web app files
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    
    // Packages that contain UI components and styled elements
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/shared/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/accounts/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/auth/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/i18n/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/next/src/**/*.{js,ts,jsx,tsx,mdx}',
    
    // Features that might contain components
    '../../features/accounts/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../features/auth/src/**/*.{js,ts,jsx,tsx,mdx}',
    
    // Any other packages that might contain styled components
    '../../packages/**/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}
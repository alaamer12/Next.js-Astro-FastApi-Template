# Complementary Pages

**Project Type**: Monorepo with Next.js Web App + Astro Admin Panel
**Created**: January 12, 2026
**Last Updated**: January 12, 2026

---

## Overview

Complementary pages are system-wide meta pages that provide essential functionality across both frontend applications. Each app implements these independently with different technical approaches and sophistication levels based on their user needs.

**Key Principle**: Web app prioritizes SEO and professional user experience. Admin panel prioritizes performance and simplicity.

---

## Technical Architecture Strategy

### Web App (Next.js) - SEO & Professional UX Focus
- **Rendering Strategy**: SSR/SSG by default, avoid unnecessary `"use client"` directives
- **SEO Priority**: Server Components for better search engine crawling
- **Error Handling**: Professional, financial-platform appropriate error experiences
- **Loading Strategy**: Sophisticated global + local loading states
- **Performance Pattern**: Use children prop pattern to avoid forcing client-side rendering

### Admin Panel (Astro) - Performance & Simplicity Focus  
- **Rendering Strategy**: Static generation with minimal JavaScript
- **Technology Stack**: Astro + vanilla JS/TS only, no heavy frameworks
- **Error Handling**: Generic but sufficient error handling for internal users
- **Loading Strategy**: Efficient global loading, minimal overhead
- **Performance Pattern**: Pure static generation with progressive enhancement

---

## Error Pages

### Web App - Professional Financial Error Handling

#### 404 - Page Not Found
**Purpose**: Handle requests to non-existent pages with financial platform professionalism
**Rendering**: Server-side rendered for SEO
**Design Requirements**:
- Maintains sophisticated teal-blue brand consistency
- Professional messaging appropriate for financial users
- Clear navigation options without causing anxiety
- Arabic/English bilingual support with cultural sensitivity

**Content Requirements**:
- **Arabic Headline**: `t('errors.404.title')` - "الصفحة غير موجودة"
- **Arabic Description**: `t('errors.404.description')` - Helpful, respectful explanation
- **English Headline**: `t('errors.404.title_en')` - "Page Not Found"  
- **English Description**: `t('errors.404.description_en')` - Clear, professional explanation
- **Navigation CTA**: `t('errors.404.cta')` - "العودة للرئيسية" / "Return to Home"
- **Search Option**: `t('errors.404.search')` - "البحث عن الصناديق" / "Search Funds"

**Component Requirements**:
- Server Component (no "use client" needed)
- Professional illustration using design system colors
- Breadcrumb navigation (if applicable)
- Fund search input (if search functionality exists)
- Footer navigation links for context

**Implementation Pattern**:
```typescript
// app/not-found.tsx - Server Component (SEO-friendly)
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <ErrorLayout
        title={t('errors.404.title')}
        description={t('errors.404.description')}
        actions={<ReturnHomeButton />}
      />
    </div>
  );
}
```

#### 500 - Server Error
**Purpose**: Handle server errors with financial platform credibility
**Rendering**: Server-side rendered with error boundary fallback
**Design Requirements**:
- Maintains trust through professional appearance
- Clear communication about temporary nature
- Contact information for urgent financial needs
- No technical jargon that could cause user anxiety

**Content Requirements**:
- **Arabic Headline**: `t('errors.500.title')` - "خطأ مؤقت في الخدمة"
- **Arabic Description**: `t('errors.500.description')` - Reassuring explanation
- **English Headline**: `t('errors.500.title_en')` - "Temporary Service Error"
- **English Description**: `t('errors.500.description_en')` - Professional explanation
- **Support Contact**: `t('errors.500.contact')` - "للدعم العاجل" / "For urgent support"

#### Network/API Errors
**Purpose**: Handle API failures gracefully without breaking user workflow
**Pattern**: Error boundaries with retry mechanisms
**Behavior**:
- Show cached data when available with timestamp
- Provide manual retry options
- Maintain user context and form data
- Professional messaging about temporary connectivity issues

### Admin Panel - Generic but Sufficient Error Handling

#### 404 - Page Not Found (Admin)
**Purpose**: Handle admin route errors efficiently
**Rendering**: Static Astro page
**Design Requirements**:
- Simple, clean design using design system
- Quick navigation back to admin dashboard
- English-only acceptable for internal users

**Content Requirements**:
- **Headline**: "Page Not Found"
- **Description**: "The admin page you're looking for doesn't exist"
- **CTA**: "Return to Dashboard"

**Implementation Pattern**:
```astro
---
// src/pages/404.astro - Static generation
---
<AdminLayout>
  <div class="error-container">
    <h1>Page Not Found</h1>
    <p>The admin page you're looking for doesn't exist.</p>
    <a href="/admin" class="button">Return to Dashboard</a>
  </div>
</AdminLayout>
```

#### 500 - Server Error (Admin)
**Purpose**: Handle server errors for admin users
**Rendering**: Static fallback with JavaScript enhancement
**Design Requirements**:
- Minimal, functional design
- Clear error reporting for debugging
- Quick access to system status

---

## SEO & Meta Pages

### Web App SEO Strategy

#### robots.txt
**Purpose**: Search engine crawling instructions for fund discovery
**Location**: `public/robots.txt`
**Content Strategy**:
```
User-agent: *
Allow: /
Allow: /funds/*
Allow: /compare/*
Allow: /ar/*
Allow: /en/*

Disallow: /admin/*
Disallow: /api/*
Disallow: /auth/*
Disallow: /_next/*

Sitemap: https://snduk.com/sitemap.xml
```

#### sitemap.xml
**Purpose**: Search engine page discovery for fund pages
**Generation**: Dynamic generation based on actual fund data
**Requirements**:
- Include all public fund pages
- Arabic and English versions of pages
- Proper priority settings (funds = 0.8, static pages = 0.6)
- Regular updates when new funds added
- Multi-language hreflang support

**Implementation Pattern**:
```typescript
// app/sitemap.ts - Server-side generation
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const funds = await getFunds(); // Server-side data fetching
  
  return [
    {
      url: 'https://snduk.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
      alternates: {
        languages: {
          ar: 'https://snduk.com/ar',
          en: 'https://snduk.com/en',
        },
      },
    },
    ...funds.map(fund => ({
      url: `https://snduk.com/funds/${fund.slug}`,
      lastModified: fund.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ];
}
```

#### Meta Tags Strategy
**Purpose**: Proper SEO meta tags for financial content
**Implementation**: Server Components with dynamic metadata
**Requirements**:
- Fund-specific meta descriptions
- Arabic/English meta tags
- Financial keywords optimization
- Social media sharing optimization

### Admin Panel SEO (Minimal)
- **robots.txt**: Disallow all admin routes
- **No sitemap needed**: Internal tool, no search indexing required

---

## Loading & Performance Pages

### Web App - Professional Loading Architecture

#### Global App Loading
**Purpose**: Professional loading experience during app initialization
**Pattern**: Server-side rendered loading shell with progressive enhancement
**Design Requirements**:
- SNDUK logo with sophisticated animation
- Professional loading animation using teal palette
- No external dependencies for fast loading
- Arabic/English loading messages

**Implementation Pattern**:
```typescript
// app/loading.tsx - Server Component
export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <Logo className="w-16 h-16 mx-auto animate-pulse" />
        <p className="text-muted-foreground">{t('loading.app')}</p>
      </div>
    </div>
  );
}
```

#### Local Component Loading
**Purpose**: Sophisticated loading states for fund data and charts
**Pattern**: Skeleton screens and progressive loading
**Requirements**:
- Fund card skeletons with shimmer animation
- Chart loading with data point animations
- Form loading states with disabled inputs
- Premium loading enhancements for paid users

#### Offline Handling
**Purpose**: Graceful degradation for mobile users in MENA markets
**Pattern**: Service worker with cached fund data
**Behavior**:
- Show cached fund data with timestamp
- Offline indicator in header
- Queue actions for when connection restored
- Professional messaging about offline state

### Admin Panel - Efficient Loading

#### Global Loading
**Purpose**: Fast, minimal loading for admin efficiency
**Pattern**: Static HTML with minimal JavaScript enhancement
**Design Requirements**:
- Simple spinner using CSS animations only
- No external dependencies
- Fast rendering for admin productivity

**Implementation Pattern**:
```astro
---
// src/components/Loading.astro
---
<div class="loading-container">
  <div class="spinner"></div>
  <p>Loading admin panel...</p>
</div>

<style>
.spinner {
  /* Pure CSS animation, no JavaScript */
  animation: spin 1s linear infinite;
}
</style>
```

---

## Maintenance & Status Pages

### Maintenance Mode Architecture

#### Admin Controls Maintenance
**Purpose**: Admin panel can force maintenance mode on web app
**Technical Implementation**:
- Admin sets maintenance flag in database/config
- Web app checks maintenance status on each request
- Admin panel remains accessible during web app maintenance

#### Web App Maintenance Page
**Purpose**: Professional maintenance communication for financial users
**Rendering**: Server-side rendered (works even during maintenance)
**Design Requirements**:
- Professional, reassuring appearance using design system
- Clear timeline information in Arabic/English
- Emergency contact information for urgent financial needs
- Minimal resource usage during maintenance

**Content Requirements**:
- **Arabic Headline**: `t('maintenance.title')` - "صيانة مجدولة"
- **Arabic Description**: `t('maintenance.description')` - Timeline and reassurance
- **English Headline**: `t('maintenance.title_en')` - "Scheduled Maintenance"
- **English Description**: `t('maintenance.description_en')` - Professional explanation
- **Timeline**: `t('maintenance.timeline')` - Expected duration
- **Emergency Contact**: `t('maintenance.contact')` - "للطوارئ المالية" / "For financial emergencies"

**Implementation Pattern**:
```typescript
// middleware.ts - Check maintenance status
export function middleware(request: NextRequest) {
  const isMaintenanceMode = await checkMaintenanceStatus();
  
  if (isMaintenanceMode && !request.nextUrl.pathname.startsWith('/maintenance')) {
    return NextResponse.redirect(new URL('/maintenance', request.url));
  }
}

// app/maintenance/page.tsx - Server Component
export default function MaintenancePage() {
  return (
    <MaintenanceLayout>
      <div className="text-center space-y-6">
        <h1 className="text-h1">{t('maintenance.title')}</h1>
        <p className="text-body">{t('maintenance.description')}</p>
        <MaintenanceTimer />
        <ContactInfo />
      </div>
    </MaintenanceLayout>
  );
}
```

#### Admin Panel During Maintenance
**Purpose**: Admin remains functional to manage maintenance
**Behavior**:
- Admin panel stays accessible
- Clear indication that web app is in maintenance mode
- Controls to disable maintenance mode
- System status monitoring

---

## Legal & Compliance Pages

### Web App Legal Pages

#### Privacy Policy
**Purpose**: GDPR/CCPA compliance and Egyptian market legal requirements
**Rendering**: Server-side rendered for SEO and legal compliance
**Content Requirements**:
- **Arabic Version**: Complete privacy policy in Arabic
- **English Version**: Complete privacy policy in English
- **MENA Compliance**: Regional privacy law compliance
- **Financial Data Handling**: Specific sections about financial information
- **Cookie Policy**: Integrated cookie consent information
- **Contact Information**: Legal contact details

**Implementation Pattern**:
```typescript
// app/privacy/page.tsx - Server Component for SEO
export default function PrivacyPage() {
  return (
    <LegalLayout>
      <article className="prose prose-lg max-w-4xl">
        <h1>{t('legal.privacy.title')}</h1>
        <PrivacyContent />
      </article>
    </LegalLayout>
  );
}
```

#### Terms of Service
**Purpose**: Legal terms for financial platform usage
**Rendering**: Server-side rendered for legal compliance
**Content Requirements**:
- **Arabic Terms**: Complete terms in Arabic
- **English Terms**: Complete terms in English
- **Financial Disclaimers**: Investment advice disclaimers
- **Subscription Terms**: Premium subscription terms and conditions
- **Limitation of Liability**: Financial platform liability limitations
- **Egyptian Law**: Governed by Egyptian law clauses

#### Cookie Policy
**Purpose**: Cookie consent and GDPR compliance
**Implementation**: Integrated with privacy policy
**Requirements**:
- Essential cookies explanation
- Analytics cookies (if used)
- Marketing cookies (if used)
- User consent management
- Arabic/English cookie notices

### Admin Panel Legal (Minimal)
- **No legal pages needed**: Internal tool for authorized users only
- **Terms handled in employment contracts**: Admin users covered by employment terms

---

## Implementation Notes

### Next.js Web App Patterns

#### Avoiding "use client" Mistakes
**Problem**: Unnecessary client-side rendering hurts SEO and performance
**Solution**: Use proper Server Component patterns

```typescript
// ❌ Wrong - Forces entire component tree to be client-side
"use client";
export default function FundPage() {
  return (
    <div>
      <FundHeader />
      <FundChart />
      <FundDetails />
    </div>
  );
}

// ✅ Correct - Server Component with client components as children
export default function FundPage() {
  return (
    <div>
      <FundHeader /> {/* Server Component */}
      <FundChart /> {/* Client Component for interactivity */}
      <FundDetails /> {/* Server Component */}
    </div>
  );
}

// ✅ Even better - Use children prop pattern
export default function FundPage() {
  return (
    <ClientWrapper>
      <FundHeader /> {/* Server Component passed as children */}
      <FundDetails /> {/* Server Component passed as children */}
    </ClientWrapper>
  );
}
```

#### Error Boundary Pattern
```typescript
// app/error.tsx - Error boundary for app segments
"use client"; // Only error boundaries need client directive

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorLayout>
      <h2>{t('errors.something_went_wrong')}</h2>
      <button onClick={reset}>{t('errors.try_again')}</button>
    </ErrorLayout>
  );
}
```

### Astro Admin Panel Patterns

#### Static Generation with Progressive Enhancement
```astro
---
// src/pages/admin/dashboard.astro
// Static generation by default, add JS only when needed
---

<AdminLayout>
  <div class="dashboard">
    <h1>Admin Dashboard</h1>
    <div id="stats-container">
      <!-- Static content renders immediately -->
      <StaticStats />
    </div>
  </div>
</AdminLayout>

<script>
  // Progressive enhancement with vanilla JS
  document.addEventListener('DOMContentLoaded', () => {
    // Add interactivity only after static content loads
    enhanceDashboard();
  });
</script>
```

---

## Quality Standards

### Web App Quality Checklist
- [ ] **SEO Optimized**: Server Components by default, proper meta tags
- [ ] **Performance**: Avoid unnecessary "use client" directives
- [ ] **Professional UX**: Financial platform appropriate error handling
- [ ] **Bilingual**: Arabic/English support with cultural sensitivity
- [ ] **Accessibility**: WCAG AA compliance with Arabic text considerations
- [ ] **Legal Compliance**: GDPR/CCPA and Egyptian law compliance

### Admin Panel Quality Checklist
- [ ] **Performance**: Minimal JavaScript, fast loading
- [ ] **Simplicity**: Vanilla JS/TS with Astro, no heavy frameworks
- [ ] **Efficiency**: Generic but sufficient error handling
- [ ] **Functionality**: Maintenance mode control over web app
- [ ] **Reliability**: Static generation with progressive enhancement

---

## Notes

This complementary pages system ensures:

- **Web App Excellence**: SEO-optimized, professional user experience appropriate for financial platform users
- **Admin Efficiency**: High-performance, simple admin interface focused on productivity
- **Independent Implementation**: Each app implements complementary pages according to its specific needs and technical approach
- **Maintenance Control**: Admin panel can manage web app maintenance state
- **Legal Compliance**: Proper privacy and terms pages for Egyptian market
- **Cultural Sensitivity**: Arabic-first approach with respectful, professional messaging

The key insight is avoiding the common Next.js mistake of overusing "use client" - instead using Server Components by default and proper component composition patterns for better SEO and performance.
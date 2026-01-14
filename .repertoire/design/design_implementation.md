# Design Implementation - Technical Guidance

**Project Type**: Monorepo (Turborepo + Bun)
**Website Mode**: HOOK
**Created**: January 14, 2026

---

## Implementation Philosophy

SNDUK's technical implementation prioritizes **performance, cultural authenticity, and premium differentiation** while maintaining a clean, maintainable codebase. Every technical decision supports the "Transparent Clarity" aesthetic and Arabic-first user experience.

### Core Technical Principles
1. **Performance First**: Fast loading for MENA market conditions
2. **Type Safety**: End-to-end TypeScript with strict configuration
3. **Component Reusability**: Maximize sharing across Web App and Admin Panel
4. **Cultural Awareness**: RTL-first architecture with proper i18n
5. **Premium Architecture**: Graceful feature differentiation for subscriptions

---

## Component Style System

### Detected Configuration
- **UI Library**: Shadcn/ui (detected from `components.json`)
- **CSS Framework**: Tailwind CSS 4.x with custom design tokens
- **Base Components**: Radix UI primitives
- **Style Package**: `@snduk/style` for global design tokens

### Style Pattern: Utility-First with Design Tokens

**Approach**: Tailwind utility classes combined with CSS custom properties for theming

**Why This Pattern**:
- **HOOK Mode Fit**: Fast development for quick engagement features
- **Component Flexibility**: Easy customization per app (Web vs Admin)
- **Performance**: Minimal CSS bundle with Tailwind's tree-shaking
- **Theme Support**: CSS variables enable light/dark mode switching
- **Arabic-First**: Tailwind's RTL support with `dir="rtl"` attribute

**Implementation Guidelines**:

```typescript
// Component styling approach
import { cn } from '@kit/ui/utils';

export function FundCard({ premium, className }: FundCardProps) {
  return (
    <div className={cn(
      // Base styles using design tokens
      'rounded-lg bg-card text-card-foreground shadow-md',
      // Spacing from design system
      'p-6 space-y-4',
      // Interaction states
      'hover:shadow-lg transition-shadow duration-normal',
      // Premium differentiation
      premium && 'premium-border premium-shadow',
      // Custom overrides
      className
    )}>
      {/* Content */}
    </div>
  );
}
```

**Design Token Usage**:
- All colors use CSS variables from `globals.css`
- Spacing uses Tailwind's spacing scale (aligned with design system)
- Typography uses custom font families (IBM Plex Arabic/Sans)
- Motion uses custom timing variables

**File Sync Requirement**:
- `packages/style/globals.css` - Implementation
- `.repertoire/design/design_shell.md` - Documentation
- **CRITICAL**: These files must stay synchronized

---

## Icon System

### Detected Configuration
- **Icon Library**: Lucide React (detected from package dependencies)
- **Format**: React components (tree-shakeable)
- **Style**: Outline style icons

### Icon System: Lucide React with Custom Extensions

**Approach**: Lucide React as primary icon library with custom SVG icons for SNDUK-specific needs

**Why Lucide**:
- **Aesthetic Match**: Clean, geometric outline style fits "Transparent Clarity"
- **Performance**: Tree-shakeable React components
- **Consistency**: Uniform stroke width and sizing
- **Customization**: Easy to modify with Tailwind classes
- **Arabic Support**: Icons work well in RTL layouts

**Implementation Guidelines**:

```typescript
// Standard icon usage
import { TrendingUp, AlertCircle, Star } from 'lucide-react';

export function FundPerformance({ trend }: Props) {
  return (
    <div className="flex items-center gap-2">
      <TrendingUp 
        className="w-5 h-5 text-primary" 
        strokeWidth={2}
      />
      <span className="text-body">أداء متميز</span>
    </div>
  );
}

// Custom SNDUK icon (for fund-specific visuals)
export function FundIcon({ type }: { type: string }) {
  return (
    <svg 
      className="w-6 h-6" 
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      {/* Custom SVG path */}
    </svg>
  );
}
```

**Icon Guidelines**:
- **Size**: Use `w-4 h-4` (16px), `w-5 h-5` (20px), `w-6 h-6` (24px)
- **Stroke Width**: Default `strokeWidth={2}` for consistency
- **Color**: Use Tailwind color classes (`text-primary`, `text-muted-foreground`)
- **RTL Consideration**: Some icons need `scale-x-[-1]` in RTL mode (arrows, chevrons)

**Custom Icon Creation**:
- Place custom SVG icons in `packages/ui/icons/`
- Follow Lucide's design principles (24x24 viewBox, 2px stroke)
- Export as React components for consistency

---

## State Management Approach

### Detected Configuration
- **Server State**: React Query (TanStack Query) for data fetching
- **Client State**: React Context + hooks for UI state
- **Framework**: Next.js App Router with Server Components

### State Management: Server State + Minimal Client State

**Approach**: React Query for server data, React hooks for UI state

**Why This Pattern**:
- **HOOK Mode Fit**: Quick data fetching for fast engagement
- **Performance**: Server Components reduce client JavaScript
- **Caching**: React Query handles fund data caching automatically
- **Real-time**: Easy integration for live fund price updates
- **Simplicity**: No complex global state management needed

**State Complexity Assessment**:
- **Component Behaviors**: Moderate complexity (toasts, forms, modals)
- **Data Fetching**: High frequency (fund prices, comparisons, charts)
- **Real-time**: Medium requirements (price updates, notifications)
- **Cross-Component**: Low (most state is page-scoped)

**Implementation Guidelines**:

```typescript
// Server state with React Query
'use client';

import { useQuery } from '@tanstack/react-query';

export function useFundData(fundId: string) {
  return useQuery({
    queryKey: ['fund', fundId],
    queryFn: () => fetchFundData(fundId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 60 * 1000, // Refetch every minute
  });
}

// Client state with React hooks
export function useComparisonCart() {
  const [selectedFunds, setSelectedFunds] = useState<string[]>([]);
  
  const addFund = (fundId: string) => {
    if (selectedFunds.length >= 5) {
      toast.error(t('comparison.limit_reached'));
      return;
    }
    setSelectedFunds([...selectedFunds, fundId]);
  };
  
  return { selectedFunds, addFund, removeFund, clearAll };
}

// Server Components for initial data
export async function FundListPage() {
  const funds = await getFunds(); // Server-side fetch
  
  return (
    <div>
      <FundList initialData={funds} />
    </div>
  );
}
```

**State Management Rules**:
- **Server Components**: Use for initial data fetching (SEO, performance)
- **React Query**: Use for client-side data fetching, caching, updates
- **React Hooks**: Use for UI state (modals, toasts, form state)
- **Context**: Use sparingly for truly global state (theme, language)
- **URL State**: Use for shareable state (filters, search, pagination)

**Premium State Handling**:
```typescript
// Premium subscription state
export function usePremiumStatus() {
  return useQuery({
    queryKey: ['user', 'premium'],
    queryFn: fetchPremiumStatus,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

// Graceful premium feature access
export function PremiumFeature({ children }: Props) {
  const { data: isPremium } = usePremiumStatus();
  
  if (!isPremium) {
    return <PremiumUpgradePrompt />;
  }
  
  return <>{children}</>;
}
```

---

## Development Architecture Pattern

### Detected Configuration
- **Monorepo**: Turborepo with Bun workspaces
- **Web App**: Next.js 16.1.1 with App Router
- **Admin Panel**: Astro 5.14.4
- **Shared Packages**: `@kit/ui`, `@kit/shared`, `@snduk/style`

### Architecture Pattern: Feature-Based Monorepo with Layered Composition

**Approach**: Domain-driven feature packages with clear separation of concerns

**Why This Pattern**:
- **HOOK Mode Fit**: Fast feature development and deployment
- **Multi-App Support**: Shared components across Web + Admin
- **Scalability**: Easy to add new features or applications
- **Team Collaboration**: Clear boundaries for parallel development
- **Code Reuse**: Maximize sharing while allowing app-specific customization

**Architecture Layers**:

```
┌─────────────────────────────────────────────────────────┐
│  Applications Layer                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Web App     │  │  Admin Panel │  │  Backend API │ │
│  │  (Next.js)   │  │  (Astro)     │  │  (FastAPI)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                         ↓ depends on
┌─────────────────────────────────────────────────────────┐
│  Features Layer (Business Logic)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  @kit/auth   │  │ @kit/funds   │  │@kit/accounts │ │
│  │  Login, etc  │  │ Fund logic   │  │ User profile │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                         ↓ depends on
┌─────────────────────────────────────────────────────────┐
│  Shared Layer (Primitives & Utilities)                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  @kit/ui     │  │ @kit/shared  │  │@snduk/style  │ │
│  │  Components  │  │ Utils, API   │  │ Design tokens│ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

**Implementation Guidelines**:

```typescript
// Feature package structure (@kit/funds)
packages/features/funds/
├── src/
│   ├── components/          # Fund-specific components
│   │   ├── FundCard.tsx
│   │   ├── FundComparison.tsx
│   │   └── FundChart.tsx
│   ├── hooks/               # Fund-related hooks
│   │   ├── useFundData.ts
│   │   └── useComparison.ts
│   ├── lib/                 # Business logic
│   │   ├── calculations.ts
│   │   └── scoring.ts
│   └── index.ts             # Public API
└── package.json

// Application imports feature packages
// apps/web/app/funds/[id]/page.tsx
import { FundCard, useFundData } from '@kit/funds';
import { Button } from '@kit/ui/button';
import '@snduk/style/globals.css';

export default function FundPage({ params }: Props) {
  const { data: fund } = useFundData(params.id);
  
  return (
    <div className="container mx-auto p-6">
      <FundCard fund={fund} />
      <Button>{t('fund.compare')}</Button>
    </div>
  );
}
```

**Package Dependency Rules**:
- **Applications** can import from **Features** and **Shared**
- **Features** can import from **Shared** only
- **Shared** packages are self-contained (no cross-dependencies)
- **Circular dependencies** are forbidden (enforced by Turborepo)

**Component Organization**:
- **@kit/ui**: Primitive components (Button, Card, Input, etc.)
- **@kit/features/[domain]**: Domain-specific composed components
- **apps/[app]/components**: App-specific components (rare)

**Code Sharing Strategy**:
- **Shared Components**: 80% of UI components in `@kit/ui`
- **Feature Components**: 15% in feature packages
- **App-Specific**: 5% in app directories

---

## Additional Technical Preferences

### Testing Approach
**Strategy**: Pragmatic testing focused on critical paths

- **Unit Tests**: Business logic in feature packages (Vitest)
- **Integration Tests**: API endpoints in backend (pytest)
- **E2E Tests**: Critical user flows only (Playwright) - deferred post-MVP
- **Component Tests**: Complex interactive components (Vitest + Testing Library)

**Testing Priorities**:
1. Fund calculation logic (scoring, performance metrics)
2. Comparison system (adding/removing funds)
3. Premium feature access control
4. i18n translation coverage

### Build Optimization
**Strategy**: Performance-first for MENA market conditions

- **Code Splitting**: Automatic with Next.js App Router
- **Lazy Loading**: Below-the-fold components and charts
- **Image Optimization**: Next.js Image component with WebP
- **Font Optimization**: Subset IBM Plex Arabic for used characters
- **Bundle Analysis**: Regular monitoring with `@next/bundle-analyzer`

**Performance Targets**:
- **LCP**: < 2.5s on 3G connections
- **FID**: < 100ms for all interactions
- **CLS**: < 0.1 for layout stability
- **Bundle Size**: < 200KB initial JavaScript

### Accessibility Tooling
**Strategy**: Built-in accessibility with automated checks

- **Component Library**: Radix UI provides ARIA patterns
- **Keyboard Navigation**: Focus management in modals, dropdowns
- **Screen Reader**: Proper semantic HTML and ARIA labels
- **Color Contrast**: WCAG AA compliance (4.5:1 for text)
- **RTL Support**: Full bidirectional text support

**Accessibility Checks**:
- **Automated**: ESLint plugin for a11y rules
- **Manual**: Keyboard navigation testing
- **Screen Reader**: VoiceOver/NVDA testing for critical flows

### Development Workflow
**Strategy**: Fast iteration with quality gates

- **Hot Reload**: Bun's fast refresh for instant feedback
- **Type Checking**: Continuous with TypeScript strict mode
- **Linting**: ESLint with custom rules for consistency
- **Formatting**: Prettier with import sorting
- **Pre-commit**: Husky hooks for quality checks

**Development Commands**:
```bash
# Development
bun dev                    # Start all apps
bun dev:web               # Start web app only
bun dev:admin             # Start admin panel only

# Quality
bun typecheck             # Type check all packages
bun lint                  # Lint all packages
bun format:fix            # Format all files

# Testing
bun test                  # Run all tests
bun test:watch            # Watch mode for TDD
```

### Code Quality Tools
**Strategy**: Automated quality enforcement

- **TypeScript**: Strict mode with no implicit any
- **ESLint**: Custom rules for React, Next.js, accessibility
- **Prettier**: Consistent formatting across team
- **Ruff**: Python linting for backend (fast Rust-based)
- **Syncpack**: Package version consistency across monorepo

**Quality Standards**:
- **Type Coverage**: 100% (no `any` types)
- **Test Coverage**: 70%+ for business logic
- **Bundle Size**: Monitored and limited
- **Performance**: Lighthouse CI checks on PRs

### Deployment Strategy
**Strategy**: Continuous deployment with preview environments

- **Web App**: Vercel with automatic previews
- **Admin Panel**: Vercel or Netlify (static build)
- **Backend**: Railway or Fly.io (containerized FastAPI)
- **Database**: Supabase (PostgreSQL + Auth)

**Environment Management**:
- **Development**: Local with `.env.local`
- **Staging**: Preview deployments for testing
- **Production**: Separate environment with monitoring

---

## Implementation Checklist

### Phase 1: Foundation Setup ✅
- [x] Monorepo structure with Turborepo
- [x] Shared packages (`@kit/ui`, `@kit/shared`, `@snduk/style`)
- [x] Design tokens in `globals.css`
- [x] TypeScript configuration
- [x] i18n setup with Arabic/English

### Phase 2: Component Library ✅
- [x] Shadcn/ui base components
- [x] Custom SNDUK components (FundCard, etc.)
- [x] Icon system with Lucide
- [x] Premium component variants
- [x] RTL-aware styling

### Phase 3: State Management ✅
- [x] React Query setup
- [x] Custom hooks for fund data
- [x] Comparison cart state
- [x] Premium status management

### Phase 4: Feature Development (In Progress)
- [ ] Fund discovery page
- [ ] Fund detail page
- [ ] Comparison system
- [ ] Investment questionnaire
- [ ] Premium features

### Phase 5: Quality & Performance (Ongoing)
- [ ] Accessibility audit
- [ ] Performance optimization
- [ ] Test coverage
- [ ] Bundle size optimization
- [ ] i18n completeness

---

## Technical Debt & Future Improvements

### Known Technical Debt
1. **Translation Coverage**: Some admin panel strings still hardcoded
2. **Test Coverage**: Business logic tests incomplete
3. **Performance**: Chart rendering optimization needed
4. **Accessibility**: Keyboard navigation in comparison system

### Future Technical Improvements
1. **Real-time Updates**: WebSocket for live fund prices
2. **Offline Support**: Service worker for basic offline functionality
3. **Advanced Caching**: Redis for API response caching
4. **Mobile App**: React Native app sharing component library
5. **Analytics**: User behavior tracking for feature optimization

---

## Notes

This technical implementation strategy creates a **performant, maintainable, and culturally-aware** codebase that:
- **Supports HOOK Mode**: Fast development for quick engagement features
- **Enables Multi-App Architecture**: Shared components across Web + Admin
- **Prioritizes Performance**: Optimized for MENA market conditions
- **Ensures Quality**: Automated checks and testing
- **Scales Gracefully**: Clear architecture for future growth

Every technical decision supports SNDUK's mission of providing transparent, accessible financial analysis for MENA investors through a sophisticated, Arabic-first platform.

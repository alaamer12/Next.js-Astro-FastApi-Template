# React Component Patterns

**Purpose**: Real component composition examples from the myproject codebase
**Last Updated**: [Date]

---

## Component Architecture Overview

The codebase follows a **Container/Presentation** pattern with feature-based organization:

```
packages/features/
├── auth/
│   └── src/
│       ├── components/          # UI components
│       ├── schemas/             # Validation schemas
│       └── [feature-logic].ts   # Business logic
└── accounts/
    └── src/
        ├── components/          # UI components
        ├── hooks/               # Custom hooks
        ├── schema/              # Validation schemas
        └── server/              # Server-side logic
```

---

## Pattern 1: Container/Presentation Split

**This is the PRIMARY pattern used in the codebase.**

> **📖 For comprehensive Container/Presentation pattern documentation, see:**
> `.repertoire/practice/data_fetching.md`
> 
> That file contains detailed DO's and DON'Ts for:
> - Component responsibilities
> - Data flow patterns
> - State management
> - Dependency injection
> - Event handling
> - Testing strategies
> - And much more...


**Example from `password-sign-in-container.tsx`**:
```typescript
'use client';

import { useCallback } from 'react';
import type { z } from 'zod';
import { useSignInWithEmailPassword } from '@kit/shared/supabase/hooks/use-sign-in-with-email-password';
import type { PasswordSignInSchema } from '../schemas/password-sign-in.schema';
import { AuthErrorAlert } from './auth-error-alert';
import { PasswordSignInForm } from './password-sign-in-form';

export function PasswordSignInContainer({
  onSignIn,
}: {
  onSignIn?: (userId?: string) => unknown;
}) {
  // 1. Data fetching/mutations
  const signInMutation = useSignInWithEmailPassword();
  const isLoading = signInMutation.isPending;

  // 2. Business logic
  const onSubmit = useCallback(
    async (credentials: z.infer<typeof PasswordSignInSchema>) => {
      try {
        const data = await signInMutation.mutateAsync({
          ...credentials,
          options: {},
        });

        if (onSignIn) {
          const userId = data?.user?.id;
          onSignIn(userId);
        }
      } catch {
        // wrong credentials, do nothing
      }
    },
    [onSignIn, signInMutation],
  );

  // 3. Render presentation component with data
  return (
    <>
      <AuthErrorAlert error={signInMutation.error} />
      <PasswordSignInForm onSubmit={onSubmit} loading={isLoading} />
    </>
  );
}
```

**Key Points**:
- **Container** handles data fetching, mutations, and business logic
- **Presentation** handles UI rendering and form state
- Container passes data and callbacks to presentation
- Presentation is pure and testable

---

## Pattern 2: The `If` Component Pattern

**The codebase uses a custom `If` component instead of ternary operators.**

### If Component Implementation

**From `packages/ui/src/makerkit/if.tsx`**:
```typescript
import { useMemo } from 'react';

type Condition<Value = unknown> = Value | false | null | undefined | 0 | '';

export function If<Value = unknown>({
  condition,
  children,
  fallback,
}: React.PropsWithoutRef<{
  condition: Condition<Value>;
  children: React.ReactNode | ((value: Value) => React.ReactNode);
  fallback?: React.ReactNode;
}>) {
  return useMemo(() => {
    if (condition) {
      if (typeof children === 'function') {
        return <>{children(condition)}</>;
      }

      return <>{children}</>;
    }

    if (fallback) {
      return <>{fallback}</>;
    }

    return null;
  }, [condition, fallback, children]);
}
```

### Usage Examples

**Simple conditional rendering**:
```typescript
<If condition={isLoading}>
  <LoadingSpinner />
</If>
```

**With fallback**:
```typescript
<If
  condition={loading}
  fallback={
    <>
      <Trans i18nKey={'auth:signInWithEmail'} />
      <ArrowRight className="h-4" />
    </>
  }
>
  <Trans i18nKey={'auth:signingIn'} />
</If>
```

**With function children (value access)**:
```typescript
<If condition={user}>
  {(userData) => (
    <div>
      <h2>{userData.name}</h2>
      <p>{userData.email}</p>
    </div>
  )}
</If>
```

---

## Pattern 3: Loading State with Container

**Example from `update-email-form-container.tsx`**:
```typescript
'use client';

import { useUser } from '@kit/shared/supabase/hooks/use-user';
import { LoadingOverlay } from '@kit/ui/loading-overlay';

import { UpdateEmailForm } from './update-email-form';

export function UpdateEmailFormContainer(props: { callbackPath: string }) {
  const { data: user, isPending } = useUser();

  if (isPending) {
    return <LoadingOverlay fullPage={false} />;
  }

  if (!user) {
    return null;
  }

  return (
    <UpdateEmailForm callbackPath={props.callbackPath} userEmail={user.email} />
  );
}
```

**Key Points**:
- Container handles loading state
- Returns `LoadingOverlay` while fetching
- Returns `null` if no data
- Passes data to presentation component

---

## Import Patterns from Codebase

### UI Components
```typescript
// Shadcn UI components
import { Button } from '@kit/ui/button';
import { Input } from '@kit/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@kit/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@kit/ui/alert';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@kit/ui/form';

// Custom UI components
import { If } from '@kit/ui/if';
import { Trans } from '@kit/ui/trans';
import { LoadingOverlay } from '@kit/ui/loading-overlay';
```

### Hooks
```typescript
// Supabase hooks
import { useUser } from '@kit/shared/supabase/hooks/use-user';
import { useUpdateUser } from '@kit/shared/supabase/hooks/use-update-user-mutation';
import { useSignInWithEmailPassword } from '@kit/shared/supabase/hooks/use-sign-in-with-email-password';
```

### Form Libraries
```typescript
// React Hook Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Zod validation
import type { z } from 'zod';

// i18n
import { useTranslation } from 'react-i18next';

// Toast notifications
import { toast } from 'sonner';
```

### Icons
```typescript
// Lucide React icons
import { ArrowRight } from 'lucide-react';

// Radix UI icons
import { CheckIcon } from '@radix-ui/react-icons';
```

---

## Component Organization

### File Structure
```
feature/
├── components/
│   ├── feature-container.tsx        # Container with data/logic
│   ├── feature-form.tsx             # Presentation component
│   └── subfolder/
│       ├── sub-container.tsx
│       └── sub-form.tsx
├── hooks/
│   └── use-feature-data.ts          # Custom hooks
├── schema/
│   └── feature.schema.ts            # Zod schemas
└── server/
    ├── api.ts                        # API functions
    └── server-actions.ts             # Server actions
```

### Naming Conventions
- **Containers**: `[feature]-container.tsx` (e.g., `password-sign-in-container.tsx`)
- **Forms**: `[feature]-form.tsx` (e.g., `password-sign-in-form.tsx`)
- **Hooks**: `use-[feature]-[action].ts` (e.g., `use-personal-account-data.ts`)
- **Schemas**: `[feature].schema.ts` (e.g., `password-sign-in.schema.ts`)

---

## Best Practices from Codebase

### DO's ✅
- Split containers (data/logic) from presentation (UI)
- Use `If` component instead of ternary operators
- Use `Trans` component for all user-facing text
- Use `toast.promise` for async operations
- Use `data-test` attributes for testing
- Use `'use client'` directive for client components
- Use `LoadingOverlay` for loading states
- Use `FormField` render prop pattern
- Disable buttons during mutations

### DON'Ts ❌
- Don't mix data fetching with UI rendering in same component
- Don't use ternary operators for conditional rendering (use `If`)
- Don't hardcode strings (use `Trans` or `t()`)
- Don't forget loading states
- Don't forget error handling
- Don't allow multiple form submissions

---

## Notes

These patterns are extracted from the actual myproject codebase in `packages/features/`. When implementing new features:

1. **Always split Container/Presentation**
2. **Use `If` component for conditionals**
3. **Use `Trans` for i18n**
4. **Follow the file structure conventions**
5. **Use React Hook Form + Zod for forms**
6. **Use toast.promise for async feedback**


---

## Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: Prop Drilling

**DON'T pass props through multiple levels unnecessarily**:
```typescript
// ❌ BAD - Prop drilling through multiple components
function App() {
  const user = useUser();
  return <Dashboard user={user} />;
}

function Dashboard({ user }) {
  return <Sidebar user={user} />;
}

function Sidebar({ user }) {
  return <UserMenu user={user} />;
}

function UserMenu({ user }) {
  return <div>{user.name}</div>;
}

// ✅ GOOD - Fetch data where needed
function App() {
  return <Dashboard />;
}

function Dashboard() {
  return <Sidebar />;
}

function Sidebar() {
  return <UserMenu />;
}

function UserMenu() {
  const { data: user } = useUser(); // Fetch at component level
  return <div>{user.name}</div>;
}
```

**Why it's bad**: Makes components tightly coupled, hard to refactor, clutters intermediate components.

---

### ❌ Anti-Pattern 2: Mixing Data Fetching with UI

**DON'T fetch data in presentational components**:
```typescript
// ❌ BAD - Presentation component fetching data
function FundCard({ fundId }: Props) {
  const [fund, setFund] = useState(null);

  useEffect(() => {
    fetch(`/api/funds/${fundId}`)
      .then(res => res.json())
      .then(setFund);
  }, [fundId]);

  if (!fund) return <Skeleton />;

  return (
    <Card>
      <h3>{fund.name}</h3>
      <p>{fund.description}</p>
    </Card>
  );
}

// ✅ GOOD - Container fetches, presentation renders
function FundCardContainer({ fundId }: Props) {
  const { data: fund, isPending } = useQuery({
    queryKey: ['fund', fundId],
    queryFn: () => fetchFund(fundId),
  });

  if (isPending) return <Skeleton />;
  if (!fund) return null;

  return <FundCard fund={fund} />;
}

function FundCard({ fund }: Props) {
  return (
    <Card>
      <h3>{fund.name}</h3>
      <p>{fund.description}</p>
    </Card>
  );
}
```

**Why it's bad**: Violates Container/Presentation pattern, makes components hard to test and reuse.

---

### ❌ Anti-Pattern 3: Using Ternary Operators Instead of If Component

**DON'T use ternary operators for conditional rendering**:
```typescript
// ❌ BAD - Ternary operators
function UserProfile({ user }: Props) {
  return (
    <div>
      {user ? (
        <div>
          <h2>{user.name}</h2>
          {user.email ? <p>{user.email}</p> : null}
        </div>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
}

// ✅ GOOD - Use If component
function UserProfile({ user }: Props) {
  return (
    <div>
      <If condition={user} fallback={<p>No user found</p>}>
        {(userData) => (
          <div>
            <h2>{userData.name}</h2>
            <If condition={userData.email}>
              <p>{userData.email}</p>
            </If>
          </div>
        )}
      </If>
    </div>
  );
}
```

**Why it's bad**: Codebase convention uses `If` component for consistency and better readability.

---

### ❌ Anti-Pattern 4: Hardcoding Strings

**DON'T hardcode user-facing text**:
```typescript
// ❌ BAD - Hardcoded strings
function WelcomeMessage() {
  return (
    <div>
      <h1>Welcome to myproject</h1>
      <p>Compare investment funds</p>
      <Button>Get Started</Button>
    </div>
  );
}

// ✅ GOOD - Use Trans component
function WelcomeMessage() {
  const { t } = useTranslation();

  return (
    <div>
      <h1><Trans i18nKey="welcome.title" /></h1>
      <p><Trans i18nKey="welcome.description" /></p>
      <Button>{t('actions.getStarted')}</Button>
    </div>
  );
}
```

**Why it's bad**: Breaks internationalization, makes Arabic support impossible.

---

### ❌ Anti-Pattern 5: Large Monolithic Components

**DON'T create huge components with multiple responsibilities**:
```typescript
// ❌ BAD - 500+ line component doing everything
function FundDashboard() {
  const [funds, setFunds] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedFund, setSelectedFund] = useState(null);
  const [comparison, setComparison] = useState([]);

  useEffect(() => {
    // Fetch funds
  }, []);

  const handleFilter = () => { /* ... */ };
  const handleSelect = () => { /* ... */ };
  const handleCompare = () => { /* ... */ };

  return (
    <div>
      {/* 400 lines of JSX */}
    </div>
  );
}

// ✅ GOOD - Split into focused components
function FundDashboard() {
  return (
    <div>
      <FundFiltersContainer />
      <FundListContainer />
      <FundComparisonContainer />
    </div>
  );
}

function FundFiltersContainer() {
  // Filter logic
  return <FundFilters filters={filters} onChange={handleChange} />;
}

function FundListContainer() {
  // List logic
  return <FundList funds={funds} onSelect={handleSelect} />;
}
```

**Why it's bad**: Hard to maintain, test, and understand. Violates Single Responsibility Principle.

---

### ❌ Anti-Pattern 6: Unnecessary useEffect

**DON'T use useEffect for derived state**:
```typescript
// ❌ BAD - useEffect for derived state
function FundList({ funds }: Props) {
  const [activeFunds, setActiveFunds] = useState([]);

  useEffect(() => {
    setActiveFunds(funds.filter(f => f.active));
  }, [funds]);

  return <div>{activeFunds.map(fund => <FundCard fund={fund} />)}</div>;
}

// ✅ GOOD - Compute during render
function FundList({ funds }: Props) {
  const activeFunds = funds.filter(f => f.active);

  return <div>{activeFunds.map(fund => <FundCard fund={fund} />)}</div>;
}

// ✅ EVEN BETTER - Use useMemo for expensive computations
function FundList({ funds }: Props) {
  const activeFunds = useMemo(
    () => funds.filter(f => f.active),
    [funds]
  );

  return <div>{activeFunds.map(fund => <FundCard fund={fund} />)}</div>;
}
```

**Why it's bad**: Extra render, unnecessary complexity, can cause bugs.

---

### ❌ Anti-Pattern 7: Creating Functions in Render

**DON'T create new functions on every render**:
```typescript
// ❌ BAD - New function on every render
function FundList({ funds }: Props) {
  return (
    <div>
      {funds.map(fund => (
        <FundCard
          key={fund.id}
          fund={fund}
          onClick={() => handleClick(fund.id)} // New function every render!
        />
      ))}
    </div>
  );
}

// ✅ GOOD - Use useCallback
function FundList({ funds }: Props) {
  const handleClick = useCallback((fundId: string) => {
    // Handle click
  }, []);

  return (
    <div>
      {funds.map(fund => (
        <FundCard
          key={fund.id}
          fund={fund}
          onClick={() => handleClick(fund.id)}
        />
      ))}
    </div>
  );
}
```

**Why it's bad**: Breaks memoization, causes unnecessary re-renders of child components.

---

### ❌ Anti-Pattern 8: Index as Key

**DON'T use array index as key**:
```typescript
// ❌ BAD - Index as key
function FundList({ funds }: Props) {
  return (
    <div>
      {funds.map((fund, index) => (
        <FundCard key={index} fund={fund} />
      ))}
    </div>
  );
}

// ✅ GOOD - Use stable unique identifier
function FundList({ funds }: Props) {
  return (
    <div>
      {funds.map(fund => (
        <FundCard key={fund.id} fund={fund} />
      ))}
    </div>
  );
}
```

**Why it's bad**: Causes bugs when list order changes, breaks React's reconciliation.

---

### ❌ Anti-Pattern 9: Mutating State Directly

**DON'T mutate state objects**:
```typescript
// ❌ BAD - Direct mutation
function FundComparison() {
  const [selectedFunds, setSelectedFunds] = useState([]);

  const addFund = (fund) => {
    selectedFunds.push(fund); // Mutation!
    setSelectedFunds(selectedFunds);
  };

  return <div>...</div>;
}

// ✅ GOOD - Create new array
function FundComparison() {
  const [selectedFunds, setSelectedFunds] = useState([]);

  const addFund = (fund) => {
    setSelectedFunds([...selectedFunds, fund]);
  };

  return <div>...</div>;
}
```

**Why it's bad**: React won't detect the change, component won't re-render.

---

### ❌ Anti-Pattern 10: Not Handling Loading States

**DON'T skip loading states**:
```typescript
// ❌ BAD - No loading state
function FundDetails({ fundId }: Props) {
  const { data: fund } = useQuery({
    queryKey: ['fund', fundId],
    queryFn: () => fetchFund(fundId),
  });

  return <div>{fund.name}</div>; // Crashes if fund is undefined!
}

// ✅ GOOD - Handle all states
function FundDetails({ fundId }: Props) {
  const { data: fund, isPending, error } = useQuery({
    queryKey: ['fund', fundId],
    queryFn: () => fetchFund(fundId),
  });

  if (isPending) return <LoadingOverlay />;
  if (error) return <ErrorMessage error={error} />;
  if (!fund) return null;

  return <div>{fund.name}</div>;
}
```

**Why it's bad**: Causes runtime errors, poor user experience.

---

### ❌ Anti-Pattern 11: Overusing Context

**DON'T use Context for frequently changing values**:
```typescript
// ❌ BAD - Context for frequently changing state
const FilterContext = createContext();

function App() {
  const [filters, setFilters] = useState({});

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      <FundDashboard />
    </FilterContext.Provider>
  );
}

// Every filter change re-renders entire tree!

// ✅ GOOD - Use React Query or local state
function FundDashboard() {
  const [filters, setFilters] = useState({});

  const { data: funds } = useQuery({
    queryKey: ['funds', filters],
    queryFn: () => fetchFunds(filters),
  });

  return (
    <div>
      <FundFilters filters={filters} onChange={setFilters} />
      <FundList funds={funds} />
    </div>
  );
}
```

**Why it's bad**: Causes unnecessary re-renders of entire component tree.

---

### ❌ Anti-Pattern 12: Not Using Error Boundaries

**DON'T let errors crash the entire app**:
```typescript
// ❌ BAD - No error boundary
function App() {
  return (
    <div>
      <FundDashboard /> {/* If this crashes, entire app crashes */}
    </div>
  );
}

// ✅ GOOD - Use error boundaries
function App() {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <FundDashboard />
    </ErrorBoundary>
  );
}

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
```

**Why it's bad**: Poor user experience, entire app becomes unusable on error.

---

## Summary: Best Practices

### DO's ✅
- Split containers (data/logic) from presentation (UI)
- Use `If` component instead of ternary operators
- Use `Trans` component for all user-facing text
- Use `toast.promise` for async operations
- Use `data-test` attributes for testing
- Use `'use client'` directive for client components
- Use `LoadingOverlay` for loading states
- Use `FormField` render prop pattern
- Disable buttons during mutations
- Handle loading, error, and empty states
- Use `useCallback` for event handlers
- Use stable keys for lists
- Create focused, single-responsibility components

### DON'Ts ❌
- Don't mix data fetching with UI rendering in same component
- Don't use ternary operators for conditional rendering (use `If`)
- Don't hardcode strings (use `Trans` or `t()`)
- Don't forget loading states
- Don't forget error handling
- Don't allow multiple form submissions
- Don't create large monolithic components
- Don't use useEffect for derived state
- Don't create functions in render without useCallback
- Don't use index as key
- Don't mutate state directly
- Don't prop drill unnecessarily
- Don't overuse Context for frequently changing values

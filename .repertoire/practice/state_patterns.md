# State Management Patterns

**Purpose**: State management patterns using React Query (TanStack Query)
**Framework**: React Query v5 with Supabase integration
**Last Updated**: [Date]

> **📖 Related Documentation:**
> - **Container/Presentation Pattern**: See `.repertoire/practice/data_fetching.md` for comprehensive DO's and DON'Ts
> - **React Patterns**: See `.repertoire/practice/react_patterns.md` for React-specific implementations
> 
> **Note**: State management with React Query is used **inside Container components**. Containers handle data fetching and state, while Presentational components remain pure and stateless.

---

## State Management Overview

The myproject codebase uses **React Query (TanStack Query)** for server state management with Supabase as the backend.

### Architecture
- **Server State**: React Query (`@tanstack/react-query`)
- **Client State**: React hooks (`useState`, `useReducer`)
- **Backend**: Supabase (PostgreSQL + Auth)
- **Pattern**: Custom hooks wrapping React Query

---

## Pattern 1: Query Pattern (Data Fetching)

**Use for**: Reading data from the server

### Basic Query Hook

**Example from `use-user.ts`**:
```typescript
import type { JwtPayload } from '@supabase/supabase-js';
import { useQuery } from '@tanstack/react-query';
import { useSupabase } from './use-supabase';

const queryKey = ['supabase:user'];

/**
 * @name useUser
 * @description Use Supabase to get the current user in a React component
 */
export function useUser(initialData?: JwtPayload | null) {
  const client = useSupabase();

  const queryFn = async () => {
    const response = await client.auth.getClaims();

    // this is most likely a session error or the user is not logged in
    if (response.error) {
      return undefined;
    }

    if (response.data?.claims) {
      return response.data.claims;
    }

    return Promise.reject(new Error('Unexpected result format'));
  };

  return useQuery({
    queryFn,
    queryKey,
    initialData,
    refetchInterval: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
```

**Key Points**:
- Define `queryKey` as constant for cache management
- `queryFn` handles the actual data fetching
- Error handling within `queryFn`
- Configure refetch behavior based on data type
- Return the query object directly

### Usage in Components

```typescript
'use client';

import { useUser } from '@kit/shared/supabase/hooks/use-user';
import { LoadingOverlay } from '@kit/ui/loading-overlay';

export function UserProfileContainer() {
  const { data: user, isPending, error } = useUser();

  if (isPending) {
    return <LoadingOverlay fullPage={false} />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!user) {
    return null;
  }

  return <UserProfile user={user} />;
}
```

---

## Pattern 2: Mutation Pattern (Data Modification)

**Use for**: Creating, updating, or deleting data

### Basic Mutation Hook

**Example from `use-update-user-mutation.ts`**:
```typescript
import type { UserAttributes } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { useSupabase } from './use-supabase';

type Params = UserAttributes & { redirectTo: string };

/**
 * @name useUpdateUser
 * @description Use Supabase to update the current user in a React component
 */
export function useUpdateUser() {
  const client = useSupabase();
  const mutationKey = ['supabase:user'];

  const mutationFn = async (attributes: Params) => {
    const { redirectTo, ...params } = attributes;

    const response = await client.auth.updateUser(params, {
      emailRedirectTo: redirectTo,
    });

    if (response.error) {
      throw response.error;
    }

    return response.data;
  };

  return useMutation({
    mutationKey,
    mutationFn,
  });
}
```

**Key Points**:
- Define `mutationKey` for tracking
- `mutationFn` receives parameters and performs the operation
- Throw errors for React Query to catch
- Return the mutation object

### Usage in Components

```typescript
'use client';

import { useUpdateUser } from '@kit/shared/supabase/hooks/use-update-user-mutation';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export function UpdateEmailForm() {
  const { t } = useTranslation('account');
  const updateUserMutation = useUpdateUser();

  const handleSubmit = ({ email }: { email: string }) => {
    const promise = async () => {
      const redirectTo = new URL('/callback', window.location.origin).toString();
      await updateUserMutation.mutateAsync({ email, redirectTo });
    };

    toast.promise(promise, {
      success: t('updateEmailSuccess'),
      loading: t('updateEmailLoading'),
      error: t('updateEmailError'),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <Button disabled={updateUserMutation.isPending}>
        {t('submit')}
      </Button>
    </form>
  );
}
```

---

## Pattern 3: Authentication Mutation

**Example from `use-sign-in-with-email-password.ts`**:
```typescript
import type { SignInWithPasswordCredentials } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { useSupabase } from './use-supabase';

/**
 * @name useSignInWithEmailPassword
 * @description Use Supabase to sign in a user with email and password
 */
export function useSignInWithEmailPassword() {
  const client = useSupabase();
  const mutationKey = ['auth', 'sign-in-with-email-password'];

  const mutationFn = async (credentials: SignInWithPasswordCredentials) => {
    const response = await client.auth.signInWithPassword(credentials);

    if (response.error) {
      throw response.error.message;
    }

    const user = response.data?.user;
    const identities = user?.identities ?? [];

    // if the user has no identities, it means that the email is taken
    if (identities.length === 0) {
      throw new Error('User already registered');
    }

    return response.data;
  };

  return useMutation({ mutationKey, mutationFn });
}
```

**Key Points**:
- Specific error handling for auth scenarios
- Business logic validation (checking identities)
- Descriptive mutation keys for debugging

---

## Pattern 4: Query Configuration Options

### Refetch Strategies

**Static Data (rarely changes)**:
```typescript
return useQuery({
  queryKey: ['user', userId],
  queryFn: fetchUser,
  refetchInterval: false,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
});
```

**Dynamic Data (frequently changes)**:
```typescript
return useQuery({
  queryKey: ['fund-prices'],
  queryFn: fetchFundPrices,
  refetchInterval: 60 * 1000, // Refetch every minute
  refetchOnWindowFocus: true,
  staleTime: 30 * 1000, // Consider stale after 30 seconds
});
```

**User-Triggered Data**:
```typescript
return useQuery({
  queryKey: ['search-results', searchTerm],
  queryFn: () => searchFunds(searchTerm),
  enabled: searchTerm.length > 0, // Only run when there's a search term
  refetchOnMount: false,
});
```

---

## Pattern 5: Query Key Patterns

### Query Key Structure

**Simple key**:
```typescript
const queryKey = ['user'];
```

**With parameters**:
```typescript
const queryKey = ['fund', fundId];
```

**With filters**:
```typescript
const queryKey = ['funds', { category, sortBy, page }];
```

**Hierarchical keys**:
```typescript
const queryKey = ['funds', fundId, 'performance', timeRange];
```

### Query Key Best Practices

```typescript
// ✅ GOOD - Descriptive and structured
const queryKey = ['fund', fundId, 'comparison', { funds: [id1, id2, id3] }];

// ✅ GOOD - Namespace for feature
const queryKey = ['supabase:user'];
const queryKey = ['auth', 'sign-in-with-email-password'];

// ❌ BAD - Too generic
const queryKey = ['data'];

// ❌ BAD - Not structured
const queryKey = ['fund-123-performance-1y'];
```

---

## Pattern 6: Error Handling

### In Query Functions

```typescript
const queryFn = async () => {
  const response = await client.from('funds').select('*');

  if (response.error) {
    // Option 1: Return undefined for optional data
    return undefined;

    // Option 2: Throw error for required data
    throw new Error(response.error.message);
  }

  return response.data;
};
```

### In Mutation Functions

```typescript
const mutationFn = async (params) => {
  const response = await client.from('funds').insert(params);

  if (response.error) {
    // Always throw errors in mutations
    throw response.error;
  }

  return response.data;
};
```

### In Components

```typescript
export function DataComponent() {
  const { data, error, isPending } = useQuery({
    queryKey: ['data'],
    queryFn: fetchData,
  });

  // Handle loading
  if (isPending) {
    return <LoadingOverlay />;
  }

  // Handle error
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  // Handle empty data
  if (!data || data.length === 0) {
    return <EmptyState />;
  }

  // Render data
  return <DataDisplay data={data} />;
}
```

---

## Pattern 7: Optimistic Updates

### Basic Optimistic Update

```typescript
export function useUpdateFundMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFund,
    onMutate: async (newFund) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['fund', newFund.id] });

      // Snapshot previous value
      const previousFund = queryClient.getQueryData(['fund', newFund.id]);

      // Optimistically update
      queryClient.setQueryData(['fund', newFund.id], newFund);

      // Return context with snapshot
      return { previousFund };
    },
    onError: (err, newFund, context) => {
      // Rollback on error
      queryClient.setQueryData(['fund', newFund.id], context.previousFund);
    },
    onSettled: (newFund) => {
      // Refetch after mutation
      queryClient.invalidateQueries({ queryKey: ['fund', newFund.id] });
    },
  });
}
```

---

## Pattern 8: Dependent Queries

### Sequential Data Fetching

```typescript
export function FundDetailsContainer({ fundId }: { fundId: string }) {
  // First query
  const { data: fund, isPending: fundPending } = useQuery({
    queryKey: ['fund', fundId],
    queryFn: () => fetchFund(fundId),
  });

  // Second query depends on first
  const { data: performance, isPending: perfPending } = useQuery({
    queryKey: ['fund', fundId, 'performance'],
    queryFn: () => fetchPerformance(fundId),
    enabled: !!fund, // Only run when fund is loaded
  });

  if (fundPending) {
    return <LoadingOverlay />;
  }

  return (
    <div>
      <FundHeader fund={fund} />
      {perfPending ? (
        <Skeleton />
      ) : (
        <PerformanceChart data={performance} />
      )}
    </div>
  );
}
```

---

## Pattern 9: Pagination

### Cursor-Based Pagination

```typescript
export function useFundsPaginated(pageSize: number = 20) {
  return useInfiniteQuery({
    queryKey: ['funds', 'paginated'],
    queryFn: ({ pageParam = 0 }) => fetchFunds(pageParam, pageSize),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < pageSize) return undefined;
      return pages.length * pageSize;
    },
    initialPageParam: 0,
  });
}

// Usage
export function FundList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFundsPaginated();

  return (
    <div>
      {data?.pages.map((page) =>
        page.map((fund) => <FundCard key={fund.id} fund={fund} />)
      )}

      {hasNextPage && (
        <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? 'Loading...' : 'Load More'}
        </Button>
      )}
    </div>
  );
}
```

---

## Pattern 10: Cache Invalidation

### Manual Invalidation

```typescript
import { useQueryClient } from '@tanstack/react-query';

export function useRefreshFundData() {
  const queryClient = useQueryClient();

  const refreshFund = (fundId: string) => {
    // Invalidate specific fund
    queryClient.invalidateQueries({ queryKey: ['fund', fundId] });

    // Invalidate all fund-related queries
    queryClient.invalidateQueries({ queryKey: ['fund'] });

    // Invalidate with exact match
    queryClient.invalidateQueries({ 
      queryKey: ['fund', fundId], 
      exact: true 
    });
  };

  return { refreshFund };
}
```

---

## Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: Duplicating React Query State

**DON'T copy React Query data into local state**:
```typescript
// ❌ BAD - Duplicates state, causes sync issues
function TodoList() {
  const { data } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    if (data) {
      setTodos(data);
    }
  }, [data]);

  return <div>{todos.map(todo => <TodoItem key={todo.id} todo={todo} />)}</div>;
}

// ✅ GOOD - Use React Query data directly
function TodoList() {
  const { data: todos, isPending, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  if (isPending) return <LoadingOverlay />;
  if (error) return <ErrorMessage error={error} />;

  return <div>{todos.map(todo => <TodoItem key={todo.id} todo={todo} />)}</div>;
}
```

**Why it's bad**: Creates two sources of truth, causes unnecessary re-renders, state can get out of sync.

---

### ❌ Anti-Pattern 2: Mapping to Redux/Context

**DON'T dispatch React Query data to Redux or Context**:
```typescript
// ❌ BAD - Defeats the purpose of React Query
const useTodos = () => {
  const dispatch = useDispatch();

  return useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      dispatch(setLoading(true));
      const data = await apiService.getTodos();
      dispatch(setTodos(data));
      dispatch(setLoading(false));
      return data;
    },
  });
};

// ✅ GOOD - Let React Query manage server state
const useTodos = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: () => apiService.getTodos(),
  });
};

// Use directly in components
function TodoList() {
  const { data, isLoading, error } = useTodos();
  // ...
}
```

**Why it's bad**: React Query already manages loading, error, and data states. Duplicating in Redux causes extra renders and complexity.

---

### ❌ Anti-Pattern 3: Incorrect Query Key Usage

**DON'T use static query keys for dynamic data**:
```typescript
// ❌ BAD - Same key for different data
const useTodos = (page: number) => {
  return useQuery({
    queryKey: ['todos'], // Missing page parameter!
    queryFn: () => fetchTodos(page),
  });
};

// ✅ GOOD - Include all parameters in query key
const useTodos = (page: number) => {
  return useQuery({
    queryKey: ['todos', page],
    queryFn: () => fetchTodos(page),
  });
};

// ✅ EVEN BETTER - Include all filters
const useTodos = (filters: TodoFilters) => {
  return useQuery({
    queryKey: ['todos', filters],
    queryFn: () => fetchTodos(filters),
  });
};
```

**Why it's bad**: React Query caches by key. Wrong keys cause stale data or unnecessary refetches.

---

### ❌ Anti-Pattern 4: Misusing refetch()

**DON'T manually refetch when parameters change**:
```typescript
// ❌ BAD - Manual refetch on parameter change
const useTodos = (page: number) => {
  const { data, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetchTodos(page),
  });

  useEffect(() => {
    refetch();
  }, [page, refetch]);

  return { data };
};

// ✅ GOOD - Include parameter in query key
const useTodos = (page: number) => {
  return useQuery({
    queryKey: ['todos', page],
    queryFn: () => fetchTodos(page),
  });
};
```

**Why it's bad**: React Query automatically refetches when query key changes. Manual refetch is redundant and can cause issues.

---

### ❌ Anti-Pattern 5: Transforming Data in Wrong Place

**DON'T transform data in useEffect or local state**:
```typescript
// ❌ BAD - Transform in useEffect
function TodoList() {
  const { data } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });
  const [filteredTodos, setFilteredTodos] = useState([]);

  useEffect(() => {
    if (data) {
      setFilteredTodos(data.filter(todo => !todo.completed));
    }
  }, [data]);

  return <div>{filteredTodos.map(todo => <TodoItem todo={todo} />)}</div>;
}

// ✅ GOOD - Transform in query select option
function TodoList() {
  const { data: activeTodos } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    select: (data) => data.filter(todo => !todo.completed),
  });

  return <div>{activeTodos.map(todo => <TodoItem todo={todo} />)}</div>;
}
```

**Why it's bad**: Extra state, extra renders, harder to maintain. `select` option is memoized and efficient.

---

### ❌ Anti-Pattern 6: Not Handling Loading and Error States

**DON'T ignore loading and error states**:
```typescript
// ❌ BAD - No loading or error handling
function TodoList() {
  const { data } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });

  return <div>{data.map(todo => <TodoItem todo={todo} />)}</div>; // Crashes if data is undefined!
}

// ✅ GOOD - Handle all states
function TodoList() {
  const { data, isPending, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  if (isPending) return <LoadingOverlay />;
  if (error) return <ErrorMessage error={error} />;
  if (!data || data.length === 0) return <EmptyState />;

  return <div>{data.map(todo => <TodoItem todo={todo} />)}</div>;
}
```

**Why it's bad**: Causes runtime errors, poor user experience.

---

### ❌ Anti-Pattern 7: Forgetting to Invalidate Cache

**DON'T forget to invalidate queries after mutations**:
```typescript
// ❌ BAD - Cache not updated after mutation
function useCreateTodo() {
  return useMutation({
    mutationFn: createTodo,
    // No cache invalidation!
  });
}

// ✅ GOOD - Invalidate related queries
function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}
```

**Why it's bad**: UI shows stale data after mutations.

---

### ❌ Anti-Pattern 8: Overusing enabled Option

**DON'T use enabled for simple conditional logic**:
```typescript
// ❌ BAD - Overcomplicating with enabled
function UserProfile({ userId }: Props) {
  const [shouldFetch, setShouldFetch] = useState(false);

  const { data } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
    enabled: shouldFetch && !!userId,
  });

  return (
    <div>
      <button onClick={() => setShouldFetch(true)}>Load Profile</button>
      {data && <Profile user={data} />}
    </div>
  );
}

// ✅ GOOD - Use enabled only for dependent queries
function UserProfile({ userId }: Props) {
  const { data: user } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
    enabled: !!userId, // Only disable if userId is missing
  });

  const { data: posts } = useQuery({
    queryKey: ['posts', userId],
    queryFn: () => fetchPosts(userId),
    enabled: !!user, // Dependent query - wait for user
  });

  return <Profile user={user} posts={posts} />;
}
```

**Why it's bad**: Adds unnecessary complexity. Use `enabled` for dependent queries, not manual control.

---

### ❌ Anti-Pattern 9: Not Using Mutation Callbacks

**DON'T handle mutation side effects in components**:
```typescript
// ❌ BAD - Side effects in component
function CreateTodoForm() {
  const mutation = useCreateTodo();

  const handleSubmit = async (data) => {
    try {
      await mutation.mutateAsync(data);
      toast.success('Todo created');
      router.push('/todos');
    } catch (error) {
      toast.error('Failed to create todo');
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}

// ✅ GOOD - Side effects in mutation callbacks
function useCreateTodo() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      toast.success('Todo created');
      router.push('/todos');
    },
    onError: (error) => {
      toast.error('Failed to create todo');
    },
  });
}

function CreateTodoForm() {
  const mutation = useCreateTodo();

  return <form onSubmit={(data) => mutation.mutate(data)}>...</form>;
}
```

**Why it's bad**: Duplicates logic across components, harder to maintain.

---

### ❌ Anti-Pattern 10: Excessive Refetching

**DON'T refetch on every window focus for static data**:
```typescript
// ❌ BAD - Refetches user data constantly
const { data: user } = useQuery({
  queryKey: ['user'],
  queryFn: fetchUser,
  refetchOnWindowFocus: true, // Default is true!
  refetchOnMount: true,
  refetchInterval: 5000, // Also polling every 5 seconds!
});

// ✅ GOOD - Configure based on data volatility
const { data: user } = useQuery({
  queryKey: ['user'],
  queryFn: fetchUser,
  refetchOnWindowFocus: false,
  refetchOnMount: false,
  staleTime: 5 * 60 * 1000, // Consider fresh for 5 minutes
});

// ✅ GOOD - Refetch for dynamic data
const { data: fundPrices } = useQuery({
  queryKey: ['fund-prices'],
  queryFn: fetchFundPrices,
  refetchInterval: 60 * 1000, // Refetch every minute
  refetchOnWindowFocus: true,
  staleTime: 30 * 1000, // Stale after 30 seconds
});
```

**Why it's bad**: Wastes bandwidth, causes unnecessary re-renders, poor performance.

---

### ❌ Anti-Pattern 11: Using any in Query Functions

**DON'T use any types in query functions**:
```typescript
// ❌ BAD - Loses type safety
const { data } = useQuery({
  queryKey: ['user'],
  queryFn: async (): Promise<any> => {
    const response = await fetch('/api/user');
    return response.json();
  },
});

// ✅ GOOD - Proper typing
type User = {
  id: string;
  name: string;
  email: string;
};

const { data } = useQuery({
  queryKey: ['user'],
  queryFn: async (): Promise<User> => {
    const response = await fetch('/api/user');
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  },
});
```

**Why it's bad**: Loses TypeScript benefits, makes bugs harder to catch.

---

### ❌ Anti-Pattern 12: Not Using Query Key Factories

**DON'T repeat query keys across the codebase**:
```typescript
// ❌ BAD - Hardcoded keys everywhere
const { data: user } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
});

// Later in another file...
queryClient.invalidateQueries({ queryKey: ['user', userId] }); // Typo risk!

// ✅ GOOD - Query key factory
const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: UserFilters) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

// Usage
const { data: user } = useQuery({
  queryKey: userKeys.detail(userId),
  queryFn: () => fetchUser(userId),
});

// Invalidation
queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) });
queryClient.invalidateQueries({ queryKey: userKeys.all }); // Invalidate all user queries
```

**Why it's bad**: Typos, inconsistency, hard to refactor.

---

## Best Practices

### DO's ✅
- Use descriptive query keys with proper structure
- Handle loading, error, and empty states
- Configure refetch behavior based on data type
- Throw errors in mutation functions
- Use `toast.promise` for user feedback on mutations
- Disable buttons during mutations (`isPending`)
- Use optimistic updates for better UX
- Invalidate queries after mutations
- Use `select` option for data transformation
- Create query key factories for consistency

### DON'Ts ❌
- Don't use generic query keys
- Don't ignore error states
- Don't refetch static data unnecessarily
- Don't forget to handle empty data
- Don't allow multiple simultaneous mutations
- Don't forget to invalidate cache after mutations
- Don't use React Query for UI-only state
- Don't duplicate React Query state in local state or Redux
- Don't use `any` types in query functions
- Don't manually refetch when query key should change

---

## Custom Hook Template

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { useSupabase } from './use-supabase';

// Query Hook Template
export function useFeatureData(id: string) {
  const client = useSupabase();
  const queryKey = ['feature', id];

  const queryFn = async () => {
    const response = await client.from('table').select('*').eq('id', id);

    if (response.error) {
      throw response.error;
    }

    return response.data;
  };

  return useQuery({
    queryKey,
    queryFn,
    // Configure based on data type
  });
}

// Mutation Hook Template
export function useUpdateFeature() {
  const client = useSupabase();
  const mutationKey = ['feature', 'update'];

  const mutationFn = async (params: UpdateParams) => {
    const response = await client.from('table').update(params);

    if (response.error) {
      throw response.error;
    }

    return response.data;
  };

  return useMutation({
    mutationKey,
    mutationFn,
  });
}
```

---

## Notes

- All state management uses React Query (TanStack Query)
- Supabase client accessed via `useSupabase()` hook
- Query keys follow namespace pattern: `['feature', ...params]`
- Mutations always throw errors for React Query to catch
- Use `toast.promise` for async operation feedback
- Configure refetch behavior based on data volatility
- Never duplicate React Query state in local state or Redux
- Use `select` option for data transformations
- Always handle loading, error, and empty states

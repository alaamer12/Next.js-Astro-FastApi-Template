## Built-in Utility Types

These are pre-defined types provided by TypeScript for common type transformations. They are stable as of TypeScript 5.9.

### Awaited<Type>
- **Category**: Utility Type
- **Explanation**: Recursively unwraps Promises and other then-able types, so Awaited<Promise<T>> resolves to T. Internally, it's a conditional type that checks if Type extends Promise<any>; if so, it extracts the inner type and recurses until a non-Promise is reached.
- **Practical Use-Case**: Modeling the result of await in async functions or creating generic helpers that handle Promise<T> and return T.
- **Code Example**:
    
    ```tsx
    type A = Awaited<Promise<string>>; // string
    type B = Awaited<Promise<Promise<number>>>; // number
    type C = Awaited<boolean | Promise<number>>; // boolean | number
    
    ```  
### Partial<Type>
- **Category**: Utility Type
- **Explanation**: Makes every property of Type optional. Internally, it's a mapped type: { [K in keyof Type]?: Type[K] }.
- **Practical Use-Case**: Updating objects with only a subset of fields, like form patches or partial API requests.
- **Code Example**:
    
    ```tsx
    interface Todo { title: string; description: string; }
    function updateTodo(todo: Todo, fields: Partial<Todo>) { return { ...todo, ...fields }; }
    const todo1 = { title: "organize desk", description: "clear clutter" };
    const todo2 = updateTodo(todo1, { description: "throw out trash" });
    
    ```
### Required<Type>
- **Category**: Utility Type
- **Explanation**: Makes every property of Type required (opposite of Partial). Internally, mapped type: { [K in keyof Type]-?: Type[K] }.
- **Practical Use-Case**: Enforcing all fields in an object, like converting optional props to strict ones.
- **Code Example**:
    
    ```tsx
    interface Props { a?: number; b?: string; }
    const obj: Props = { a: 5 }; // OK
    const obj2: Required<Props> = { a: 5 }; // Error: missing 'b'
    
    ```
### Readonly<Type>

- **Category**: Utility Type
- **Explanation**: Marks all properties as readonly, preventing reassignment. Internally, mapped type: { readonly [K in keyof Type]: Type[K] }.
- **Practical Use-Case**: Representing immutable data, like frozen configs, to prevent accidental mutations.
- **Code Example**:
    
    ```tsx
    interface Todo { title: string; }
    const todo: Readonly<Todo> = { title: "Delete inactive users" };
    todo.title = "Hello"; // Error: read-only
    
    ```
### Record<Keys, Type>

- **Category**: Utility Type
- **Explanation**: Creates an object type with keys from Keys and values of Type. Internally, mapped type: { [K in Keys]: Type }.
- **Practical Use-Case**: Defining lookup tables or dictionaries with known keys.
- **Code Example**:
    
    ```tsx
    type CatName = "miffy" | "boris" | "mordred";
    interface CatInfo { age: number; breed: string; }
    const cats: Record<CatName, CatInfo> = {
      miffy: { age: 10, breed: "Persian" },
      boris: { age: 5, breed: "Maine Coon" },
      mordred: { age: 16, breed: "British Shorthair" }
    };
    
    ```
### Pick<Type, Keys>
- **Category**: Utility Type
- **Explanation**: Selects a subset of properties from Type by Keys. Internally, a mapped type that includes only keys in Keys.
- **Practical Use-Case**: Creating previews or subsets of large interfaces for APIs.
- **Code Example**:
    
    ```tsx
    interface Todo { title: string; description: string; completed: boolean; }
    type TodoPreview = Pick<Todo, "title" | "completed">;
    const todo: TodoPreview = { title: "Clean room", completed: false };
    
    ```
### Omit<Type, Keys>

- **Category**: Utility Type
- **Explanation**: Removes properties in Keys from Type. Internally, Pick<Type, Exclude<keyof Type, Keys>>.
- **Practical Use-Case**: Excluding internal fields like IDs from API responses.
- **Code Example**:
    
    ```tsx
    interface Todo { title: string; description: string; completed: boolean; createdAt: number; }
    type TodoPreview = Omit<Todo, "description">; // title, completed, createdAt
    
    ```
### Exclude<UnionType, ExcludedMembers>

- **Category**: Utility Type
- **Explanation**: Removes members from UnionType assignable to ExcludedMembers. Internally, conditional: UnionType extends ExcludedMembers ? never : UnionType (distributive).
- **Practical Use-Case**: Filtering literals from unions or removing null/undefined.
- **Code Example**:
    
    ```tsx
    type T0 = Exclude<"a" | "b" | "c", "a">; // "b" | "c"
    type Shape = { kind: "circle"; radius: number } | { kind: "square"; x: number };
    type T3 = Exclude<Shape, { kind: "circle" }>; // square variant
    
    ```
### Extract<Type, Union>

- **Category**: Utility Type
- **Explanation**: Keeps members from Type assignable to Union. Internally, conditional: Type extends Union ? Type : never (distributive).
- **Practical Use-Case**: Selecting subsets of heterogeneous unions.
- **Code Example**:
    
    ```tsx
    type T0 = Extract<"a" | "b" | "c", "a" | "f">; // "a"
    type Shape = { kind: "circle"; radius: number } | { kind: "square"; x: number };
    type T2 = Extract<Shape, { kind: "circle" }>; // circle variant
    
    ```
### NonNullable<Type>

- **Category**: Utility Type
- **Explanation**: Removes null and undefined from Type. Internally, Exclude<Type, null | undefined>.
- **Practical Use-Case**: Ensuring values are not null/undefined in API responses.
- **Code Example**:
    
    ```tsx
    type T0 = NonNullable<string | number | undefined>; // string | number
    type T1 = NonNullable<string[] | null | undefined>; // string[]
    
    ```
### Parameters<Type>

- **Category**: Utility Type
- **Explanation**: Produces a tuple of parameter types from function Type. Internally, conditional extracting params; uses last overload.
- **Practical Use-Case**: Introspecting signatures for wrappers or testing.
- **Code Example**:
    
    ```tsx
    declare function f1(arg: { a: number; b: string }): void;
    type T0 = Parameters<() => string>; // []
    type T3 = Parameters<typeof f1>; // [arg: { a: number; b: string }]
    
    ```
### ConstructorParameters<Type>
- **Category**: Utility Type
- **Explanation**: Tuple of constructor parameter types from Type. Internally, similar to Parameters but for new signature.
- **Practical Use-Case**: Reflecting on class constructors for factories.
- **Code Example**:
    
    ```tsx
    type T0 = ConstructorParameters<ErrorConstructor>; // [message?: string]
    class C { constructor(a: number, b: string) {} }
    type T3 = ConstructorParameters<typeof C>; // [a: number, b: string]
    
    ```
### ReturnType<Type>
- **Category**: Utility Type
- **Explanation**: Captures return type of function Type. Internally, conditional extracting after =>; last overload.
- **Practical Use-Case**: Transforming function outputs in generics.
- **Code Example**:
    
    ```tsx
    declare function f1(): { a: number; b: string };
    type T0 = ReturnType<() => string>; // string
    type T3 = ReturnType<typeof f1>; // { a: number; b: string }
    
    ```
### InstanceType<Type>
- **Category**: Utility Type
- **Explanation**: Type of instance from constructor Type. Internally, extracts return of new.
- **Practical Use-Case**: Factories returning concrete class types.
- **Code Example**:
    
    ```tsx
    class C { x = 0; y = 0; }
    type T0 = InstanceType<typeof C>; // C
    
    ```
### NoInfer<Type>
- **Category**: Utility Type
- **Explanation**: Prevents inference of Type in generics. Internally, a marker blocking inference branches.
- **Practical Use-Case**: Controlling inference in complex generics.
- **Code Example**:
    
    ```tsx
    function createStreetLight<C extends string>(colors: C[], defaultColor?: NoInfer<C>) {}
    createStreetLight(["red", "yellow", "green"], "red"); // OK
    createStreetLight(["red", "yellow", "green"], "blue"); // Error
    
    ```
### ThisParameterType<Type>

- **Category**: Utility Type
- **Explanation**: Extracts this parameter type from function, or unknown if none. Internally, conditional checking this: X.
- **Practical Use-Case**: Reflecting on this in bound functions.
- **Code Example**:
    
    ```tsx
    function toHex(this: Number) { return this.toString(16); }
    type T = ThisParameterType<typeof toHex>; // Number
    
    ```
### OmitThisParameter<Type> (cut off in extract, but standard)
- **Category**: Utility Type
- **Explanation**: Removes this parameter from function Type. Internally, reconstructs signature without this.
- **Practical Use-Case**: Unbinding functions with explicit this.
- **Code Example**:
    
    ```tsx
    function toHex(this: Number) { return this.toString(16); }
    const fiveToHex: OmitThisParameter<typeof toHex> = toHex.bind(5);
    
    ```
### ThisType<Type> (standard, often used in .d.ts)

- **Category**: Utility Type
- **Explanation**: Marker for this type in object literals. Internally, sets contextual this without emitting code.
- **Practical Use-Case**: Typing this in JS libraries with methods.
- **Code Example**:
    
    ```tsx
    type ObjectDescriptor<D, M> = { data?: D; methods?: M & ThisType<D & M>; };
    const obj: ObjectDescriptor<{ x: number }, { getX(): number }> = {
      methods: { getX() { return this.x; } }
    };
    
    ```
## Type Operators and Keywords

These are operators and keywords for manipulating types.

### keyof
- **Category**: Type Operator
- **Explanation**: Produces union of keys from object type. Internally, resolves to string/number literals or index signature types.
- **Practical Use-Case**: Constraining keys in generics or mapped types.
- **Code Example**:
    
    ```tsx
    type Point = { x: number; y: number };
    type P = keyof Point; // "x" | "y"
    type Arrayish = { [n: number]: unknown };
    type A = keyof Arrayish; // number
    
    ```
### typeof

- **Category**: Type Operator
- **Explanation**: Extracts type of variable/property. Internally, captures inferred type at compile-time.
- **Practical Use-Case**: Reusing types from values, like function returns.
- **Code Example**:
    
    ```tsx
    let s = "hello";
    let n: typeof s; // string
    function f() { return { x: 10, y: 3 }; }
    type P = ReturnType<typeof f>; // { x: number; y: number }
    
    ```
### infer

- **Category**: Keyword (in Conditionals)
- **Explanation**: Extracts sub-type in conditional true branch. Internally, declares variable capturing structure.
- **Practical Use-Case**: Extracting array elements or function returns.
- **Code Example**:
    
    ```tsx
    type Flatten<Type> = Type extends Array<infer Item> ? Item : Type; // string for string[]
    type GetReturnType<Type> = Type extends (...args: never[]) => infer Return ? Return : never;
    type Num = GetReturnType<() => number>; // number
    
    ```
### extends

- **Category**: Keyword (in Generics/Conditionals)
- **Explanation**: Checks assignability (A extends B if A compatible with B). Internally, structural subtype check.
- **Practical Use-Case**: Constraints in generics or branching in conditionals.
- **Code Example**:
    
    ```tsx
    type NameOrId<T extends number | string> = T extends number ? IdLabel : NameLabel;
    function createLabel<T extends number | string>(idOrName: T): NameOrId<T> { /* ... */ }
    
    ```
### as

- **Category**: Keyword (Assertion)
- **Explanation**: Asserts value as type, overriding inference. Internally, compile-time only, no runtime check.
- **Practical Use-Case**: Narrowing broad types like DOM elements.
- **Code Example**:
    
    ```tsx
    const myCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;
    const req = { url: "<https://example.com>", method: "GET" as "GET" };
    
    ```
### is

- **Category**: Keyword (Predicate)
- **Explanation**: Defines type guards for narrowing. Internally, refines type in control flow if true.
- **Practical Use-Case**: Custom narrowing beyond typeof/instanceof.
- **Code Example**:
    
    ```tsx
    type Fish = { swim: () => void }; type Bird = { fly: () => void };
    function isFish(pet: Fish | Bird): pet is Fish { return (pet as Fish).swim !== undefined; }
    if (isFish(pet)) { pet.swim(); } else { pet.fly(); }
    
    ```
### satisfies
- **Category**: Operator
- **Explanation**: Validates expression matches type without changing inferred type. Internally, compatibility check preserving specificity.
- **Practical Use-Case**: Catching typos in objects while keeping literals.
- **Code Example**:
    ```tsx
    type Colors = "red" | "green" | "blue"; type RGB = [number, number, number];
    const palette = { red: [255, 0, 0], green: "#00ff00", blue: [0, 0, 255] } satisfies Record<Colors, string | RGB>;
    const greenNormalized = palette.green.toUpperCase(); // Preserves string type
    
    ```
### readonly
- **Category**: Modifier/Keyword
- **Explanation**: Marks property immutable after init. Internally, type-checks against reassignment.
- **Practical Use-Case**: Enforcing constants in classes/objects.
- **Code Example**:
    ```tsx
    interface User { readonly id: number; name: string; }
    const user: User = { id: 1, name: "Alice" };
    user.id = 2; // Error
    
    ```
    
### declare
- **Category**: Keyword
- **Explanation**: Declares types for external entities without emitting code. Internally, ambient for globals/modules.
- **Practical Use-Case**: Typing browser APIs or JS libs.
- **Code Example**:
    ```tsx
    declare const __VERSION__: string;
    declare module "some-lib" { export function doSomething(): void; }
    
    ```
## Advanced Type Features

These are concepts for complex type manipulations.

### Mapped Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Creates new types by iterating over keys. Internally, uses [K in Keys] to remap properties/modifiers.
- **Practical Use-Case**: Transforming objects, like flags or getters.
- **Code Example**:
    
    ```tsx
    type OptionsFlags<Type> = { [Property in keyof Type]: boolean; };
    type Getters<Type> = { [Property in keyof Type as `get${Capitalize<string & Property>}`]: () => Type[Property]; };
    
    ```
    

### Conditional Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Branches types like if: T extends U ? X : Y. Internally, distributive over unions.
- **Practical Use-Case**: Type-safe overloads or property access.
- **Code Example**:
    
    ```tsx
    type Flatten<T> = T extends any[] ? T[number] : T;
    type MessageOf<T> = T extends { message: unknown } ? T["message"] : never;
    
    ```
    

### Indexed Access Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Looks up property type with T[K]. Internally, resolves via bracket, requires type keys.
- **Practical Use-Case**: Extracting property types dynamically.
- **Code Example**:
    
    ```tsx
    type Person = { age: number; name: string; alive: boolean };
    type Age = Person["age"]; // number
    type I1 = Person["age" | "name"]; // number | string
    
    ```
    

### Template Literal Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Builds string literals via interpolation `${}`. Internally, concatenates literals, cross-multiplies unions.
- **Practical Use-Case**: Enforcing event names or IDs.
- **Code Example**:
    
    ```tsx
    type Greeting = `hello ${"world"}`; // "hello world"
    type PropEventSource<Type> = { on<Key extends string & keyof Type>(eventName: `${Key}Changed`, callback: (newValue: Type[Key]) => void): void; };
    
    ```
    

### Intersection Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Combines types with &: value must satisfy all. Internally, merges members.
- **Practical Use-Case**: Composing behaviors like error handling with data.
- **Code Example**:
    
    ```tsx
    type ArtworksResponse = ArtworksData & ErrorHandling;
    const response: ArtworksResponse = { artworks: [...], success: true };
    
    ```
    

### Union Types

- **Category**: Advanced Feature (Concept)
- **Explanation**: Value can be any of | separated types. Internally, allows common members only.
- **Practical Use-Case**: Multiple input types or states.
- **Code Example**:
    
    ```tsx
    function padLeft(value: string, padding: string | number) { /* ... */ }
    type NetworkState = NetworkLoadingState | NetworkFailedState | NetworkSuccessState;
    
    ```
    

### Discriminated Unions

- **Category**: Advanced Feature (Concept)
- **Explanation**: Unions with common literal discriminant for narrowing. Internally, control flow narrows on check.
- **Practical Use-Case**: State machines or API responses.
- **Code Example**:
    
    ```tsx
    type Shape = { kind: "circle"; radius: number } | { kind: "square"; sideLength: number };
    function getArea(shape: Shape) {
      switch (shape.kind) { case "circle": return Math.PI * shape.radius ** 2; }
    }
    
    ```
    

## Generic Helpers and Intrinsic String/Number Utilities

These are built-in for generic manipulations, often intrinsic (compiler-implemented).

### Uppercase<StringType>

- **Category**: Intrinsic Utility
- **Explanation**: Converts string to uppercase. Internally, uses str.toUpperCase() at compile-time.
- **Practical Use-Case**: Normalizing cache keys.
- **Code Example**:
    
    ```tsx
    type Greeting = "Hello, world";
    type ShoutyGreeting = Uppercase<Greeting>; // "HELLO, WORLD"
    
    ```
    

### Lowercase<StringType>

- **Category**: Intrinsic Utility
- **Explanation**: Converts to lowercase. Internally, str.toLowerCase().
- **Practical Use-Case**: Case-insensitive IDs.
- **Code Example**:
    
    ```tsx
    type Greeting = "Hello, world";
    type QuietGreeting = Lowercase<Greeting>; // "hello, world"
    
    ```
    

### Capitalize<StringType>

- **Category**: Intrinsic Utility
- **Explanation**: Uppercases first char. Internally, str.charAt(0).toUpperCase() + slice(1).
- **Practical Use-Case**: Formatting titles.
- **Code Example**:
    
    ```tsx
    type LowercaseGreeting = "hello, world";
    type Greeting = Capitalize<LowercaseGreeting>; // "Hello, world"
    
    ```
    

### Uncapitalize<StringType>

- **Category**: Intrinsic Utility
- **Explanation**: Lowercases first char. Internally, str.charAt(0).toLowerCase() + slice(1).
- **Practical Use-Case**: Normalizing headers.
- **Code Example**:
    
    ```tsx
    type UppercaseGreeting = "HELLO WORLD";
    type UncomfortableGreeting = Uncapitalize<UppercaseGreeting>; // "hELLO WORLD"
    
    ```


---

## TypeScript Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: Overusing `any`

**DON'T use `any` to bypass type checking**:
```typescript
// ❌ BAD - Defeats TypeScript's purpose
function processData(data: any) {
  return data.map((item: any) => item.value);
}

// ✅ GOOD - Use proper types
function processData<T extends { value: unknown }>(data: T[]) {
  return data.map(item => item.value);
}

// ✅ GOOD - Use `unknown` when type is truly unknown
function processData(data: unknown) {
  if (Array.isArray(data)) {
    return data.map(item => item);
  }
  throw new Error('Invalid data');
}
```

**Why it's bad**: Removes all type safety, makes bugs harder to catch, defeats the purpose of TypeScript.

---

### ❌ Anti-Pattern 2: Type Explosion

**DON'T create excessive type combinations**:
```typescript
// ❌ BAD - Type explosion
type UserBase = { id: string; name: string };
type UserWithEmail = UserBase & { email: string };
type UserWithAddress = UserBase & { address: string };
type UserWithPhone = UserBase & { phone: string };
type UserComplete = UserBase & UserWithEmail & UserWithAddress & UserWithPhone;

// ✅ GOOD - Single, focused type
type User = {
  id: string;
  name: string;
  email?: string;
  address?: string;
  phone?: string;
};
```

**Why it's bad**: Hard to maintain, confusing, slows down compilation.

---

### ❌ Anti-Pattern 3: Excessive Type Assertions

**DON'T chain type assertions**:
```typescript
// ❌ BAD - Type assertion cascade
function processUser(data: unknown) {
  const user = data as any as User as UserWithRoles;
  return user as ProcessedUser;
}

// ✅ GOOD - Type guards and validation
function processUser(data: unknown): ProcessedUser {
  if (!isUser(data)) {
    throw new Error('Invalid user data');
  }
  return processValidUser(data);
}

function isUser(data: unknown): data is User {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    'name' in data
  );
}
```

**Why it's bad**: Bypasses type checking, can lead to runtime errors.

---

### ❌ Anti-Pattern 4: Generic Abuse

**DON'T overuse generics**:
```typescript
// ❌ BAD - Overuse of generics
type QueryBuilder<
  T extends object,
  K extends keyof T,
  V extends T[K],
  R extends Record<string, unknown>
> = {
  where<NK extends K>(
    key: NK,
    value: T[NK]
  ): QueryBuilder<T, K, V, R & Record<NK, T[NK]>>;
  execute(): Promise<T[]>;
};

// ✅ GOOD - Simpler, focused approach
type Query<T> = {
  where(key: keyof T, value: unknown): Query<T>;
  execute(): Promise<T[]>;
};
```

**Why it's bad**: Hard to understand, maintain, and debug. Slows compilation.

---

### ❌ Anti-Pattern 5: Not Using Type Inference

**DON'T explicitly type everything**:
```typescript
// ❌ BAD - Unnecessary explicit types
const createUser = (data: CreateUserInput): User => {
  const user: User = {
    id: generateId() as string,
    createdAt: new Date() as Date,
    ...data,
  };
  
  return user;
};

// ✅ GOOD - Let TypeScript infer
const createUser = (data: CreateUserInput) => {
  const user = {
    id: generateId(),
    createdAt: new Date(),
    ...data,
  };
  
  return user; // TypeScript infers the type
};
```

**Why it's bad**: Verbose, harder to maintain, can conflict with inference.

---

### ❌ Anti-Pattern 6: Ignoring Strict Mode

**DON'T disable strict mode**:
```typescript
// ❌ BAD - tsconfig.json
{
  "compilerOptions": {
    "strict": false,
    "noImplicitAny": false
  }
}

// ✅ GOOD - Enable strict mode
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

**Why it's bad**: Misses many type errors, reduces TypeScript's effectiveness.

---

### ❌ Anti-Pattern 7: Using `!` (Non-Null Assertion) Excessively

**DON'T overuse non-null assertions**:
```typescript
// ❌ BAD - Excessive non-null assertions
function getFundName(fundId: string) {
  const fund = funds.find(f => f.id === fundId)!;
  return fund.name!.toUpperCase()!;
}

// ✅ GOOD - Proper null handling
function getFundName(fundId: string): string | null {
  const fund = funds.find(f => f.id === fundId);
  if (!fund || !fund.name) {
    return null;
  }
  return fund.name.toUpperCase();
}
```

**Why it's bad**: Can cause runtime errors, defeats null safety.

---

### ❌ Anti-Pattern 8: Complex Nested Conditionals

**DON'T create overly complex conditional types**:
```typescript
// ❌ BAD - Complex type computations
type DeepNestedConditional<T> = T extends object
  ? {
      [P in keyof T]: T[P] extends object
        ? DeepNestedConditional<T[P]>
        : T[P] extends Array<infer U>
        ? Array<DeepNestedConditional<U>>
        : T[P];
    }
  : T;

// ✅ GOOD - Simple, flat types
type User = {
  id: string;
  name: string;
  settings: UserSettings;
};

type UserSettings = {
  theme: string;
  notifications: boolean;
};
```

**Why it's bad**: Slow compilation, hard to debug, difficult to understand.

---

### ❌ Anti-Pattern 9: Enum Misuse

**DON'T use enums when union types suffice**:
```typescript
// ❌ BAD - Enum for simple values
enum FundType {
  Equity = 'EQUITY',
  Bond = 'BOND',
  Mixed = 'MIXED',
}

// ✅ GOOD - Union type
type FundType = 'EQUITY' | 'BOND' | 'MIXED';

// ✅ GOOD - Const object for values + types
const FundType = {
  Equity: 'EQUITY',
  Bond: 'BOND',
  Mixed: 'MIXED',
} as const;

type FundType = typeof FundType[keyof typeof FundType];
```

**Why it's bad**: Enums generate runtime code, union types are compile-time only.

---

### ❌ Anti-Pattern 10: Not Using Discriminated Unions

**DON'T use optional properties for state variants**:
```typescript
// ❌ BAD - Optional properties for variants
type ApiResponse = {
  data?: Fund[];
  error?: string;
  loading?: boolean;
};

// ✅ GOOD - Discriminated unions
type ApiResponse =
  | { status: 'loading' }
  | { status: 'success'; data: Fund[] }
  | { status: 'error'; error: string };

function handleResponse(response: ApiResponse) {
  switch (response.status) {
    case 'loading':
      return <LoadingOverlay />;
    case 'success':
      return <FundList funds={response.data} />; // TypeScript knows data exists
    case 'error':
      return <ErrorMessage error={response.error} />; // TypeScript knows error exists
  }
}
```

**Why it's bad**: Allows invalid states (both data and error present), harder to narrow types.

---

### ❌ Anti-Pattern 11: Ignoring `unknown` vs `any`

**DON'T use `any` when you should use `unknown`**:
```typescript
// ❌ BAD - Using any for unknown data
function parseJSON(json: string): any {
  return JSON.parse(json);
}

const data = parseJSON('{"name": "John"}');
console.log(data.name.toUpperCase()); // No type checking!

// ✅ GOOD - Use unknown and validate
function parseJSON(json: string): unknown {
  return JSON.parse(json);
}

const data = parseJSON('{"name": "John"}');
if (isUser(data)) {
  console.log(data.name.toUpperCase()); // Type-safe!
}
```

**Why it's bad**: `any` disables all type checking, `unknown` forces validation.

---

### ❌ Anti-Pattern 12: Not Using `const` Assertions

**DON'T let TypeScript widen literal types**:
```typescript
// ❌ BAD - Type widening
const config = {
  apiUrl: 'https://api.example.com', // Type: string
  timeout: 5000, // Type: number
};

// ✅ GOOD - Const assertion
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
} as const; // Type: { readonly apiUrl: "https://api.example.com"; readonly timeout: 5000 }

// ✅ GOOD - For arrays
const colors = ['red', 'green', 'blue'] as const; // Type: readonly ["red", "green", "blue"]
```

**Why it's bad**: Loses literal type information, less precise types.

---

### ❌ Anti-Pattern 13: Mixing Interfaces and Types Inconsistently

**DON'T mix interfaces and types randomly**:
```typescript
// ❌ BAD - Inconsistent usage
interface User {
  id: string;
  name: string;
}

type Fund = {
  id: string;
  name: string;
};

interface ApiResponse {
  data: any;
}

// ✅ GOOD - Consistent pattern
// Use interfaces for objects that can be extended
interface User {
  id: string;
  name: string;
}

interface AdminUser extends User {
  role: string;
}

// Use types for unions, intersections, and utilities
type FundType = 'EQUITY' | 'BOND' | 'MIXED';
type ApiResponse<T> = 
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };
```

**Why it's bad**: Inconsistent codebase, harder to understand patterns.

---

### ❌ Anti-Pattern 14: Not Using Utility Types

**DON'T recreate utility types**:
```typescript
// ❌ BAD - Recreating Partial
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

// ✅ GOOD - Use built-in utilities
type PartialUser = Partial<User>;
type ReadonlyUser = Readonly<User>;
type UserWithoutId = Omit<User, 'id'>;
type UserIdAndName = Pick<User, 'id' | 'name'>;
```

**Why it's bad**: Reinventing the wheel, potential bugs, less maintainable.

---

### ❌ Anti-Pattern 15: Overusing Optional Chaining

**DON'T mask underlying issues with optional chaining**:
```typescript
// ❌ BAD - Overusing optional chaining
function getFundReturn(fund: Fund) {
  return fund?.performance?.returns?.oneYear?.value?.toFixed(2);
}

// ✅ GOOD - Proper type design
type FundPerformance = {
  returns: {
    oneYear: number;
  };
};

type Fund = {
  id: string;
  name: string;
  performance: FundPerformance;
};

function getFundReturn(fund: Fund): string {
  return fund.performance.returns.oneYear.toFixed(2);
}
```

**Why it's bad**: Hides structural problems, makes debugging harder, unclear what can be undefined.

---

## Best Practices

### DO's ✅
- Use strict mode in tsconfig.json
- Let TypeScript infer types when possible
- Use `unknown` instead of `any` for truly unknown data
- Use discriminated unions for state variants
- Use const assertions for literal types
- Use built-in utility types
- Use type guards for runtime validation
- Keep types simple and focused
- Use interfaces for extendable objects
- Use types for unions and utilities

### DON'Ts ❌
- Don't use `any` (use `unknown` or proper types)
- Don't chain type assertions
- Don't overuse generics
- Don't create type explosions
- Don't ignore strict mode
- Don't overuse non-null assertions (`!`)
- Don't use enums when union types suffice
- Don't mix interfaces and types inconsistently
- Don't recreate utility types
- Don't overuse optional chaining to mask issues

---

## Notes

- TypeScript is most effective with strict mode enabled
- Type inference is powerful - use it
- Simple types are better than complex ones
- Runtime validation is still necessary for external data
- Use discriminated unions for state management
- Const assertions preserve literal types
- `unknown` is safer than `any`
- Built-in utility types cover most common transformations

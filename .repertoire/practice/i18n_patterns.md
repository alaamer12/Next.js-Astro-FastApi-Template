# i18n Translation Patterns

**Purpose**: Real translation usage examples from the codebase
**Last Updated**: [Date]

> **📖 Related Documentation:**
> - **Container/Presentation Pattern**: See `.repertoire/practice/data_fetching.md` for comprehensive DO's and DON'Ts
> - **React Patterns**: See `.repertoire/practice/react_patterns.md` for React-specific implementations
> 
> **Note**: Translation functions (`t()`) can be used in **both Container and Presentational components**. However, translation keys and parameters should be passed down from Containers to Presentational components when they depend on business logic or state.

---

## Translation System Overview

**Package**: `@kit/i18n`
**Function**: `t()` from `useTranslation()` hook
**Supported Languages**: Arabic (ar - default), English (en)
**RTL Support**: Yes, Arabic-first design

---

## Basic Translation Usage

### Pattern 1: Simple Text Translation

**Example from codebase**:
```typescript
import { useTranslation } from '@kit/i18n';

function WelcomeMessage() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('welcome.title')}</h1>
      <p>{t('welcome.description')}</p>
    </div>
  );
}
```

**Translation JSON structure**:
```json
// packages/i18n/locales/ar/common.json
{
  "welcome": {
    "title": "مرحباً بك في myproject",
    "description": "منصة تحليل الصناديق الاستثمارية"
  }
}

// packages/i18n/locales/en/common.json
{
  "welcome": {
    "title": "Welcome to myproject",
    "description": "Investment Fund Analysis Platform"
  }
}
```

**Key Points**:
- Always use `t()` function, never hardcode strings
- Namespace keys with dot notation: `section.subsection.key`
- Keep translation keys descriptive and hierarchical

---

## Translation with Parameters

### Pattern 2: Dynamic Values (Interpolation)

**Example from codebase**:
```typescript
function UserGreeting({ userName }: Props) {
  const { t } = useTranslation();
  
  return (
    <h2>{t('dashboard.greeting', { name: userName })}</h2>
  );
}
```

**Translation JSON**:
```json
// ar/common.json
{
  "dashboard": {
    "greeting": "مرحباً {{name}}"
  }
}

// en/common.json
{
  "dashboard": {
    "greeting": "Welcome {{name}}"
  }
}
```

**Key Points**:
- Use double curly braces `{{variable}}` in translation strings
- Pass variables as object to `t()` function
- Variable names should be descriptive

---

### Pattern 3: Multiple Parameters

**Example from codebase**:
```typescript
function FundPerformance({ fundName, returnValue, period }: Props) {
  const { t } = useTranslation();
  
  return (
    <p>
      {t('fund.performance.summary', {
        fund: fundName,
        return: returnValue,
        period: period
      })}
    </p>
  );
}
```

**Translation JSON**:
```json
// ar/fund.json
{
  "fund": {
    "performance": {
      "summary": "حقق صندوق {{fund}} عائد {{return}}% خلال {{period}}"
    }
  }
}

// en/fund.json
{
  "fund": {
    "performance": {
      "summary": "{{fund}} achieved {{return}}% return over {{period}}"
    }
  }
}
```

---

## Pluralization Patterns

### Pattern 4: Count-Based Pluralization

**Example from codebase**:
```typescript
function FundCount({ count }: Props) {
  const { t } = useTranslation();
  
  return (
    <p>{t('fund.count', { count })}</p>
  );
}
```

**Translation JSON**:
```json
// ar/fund.json
{
  "fund": {
    "count_zero": "لا توجد صناديق",
    "count_one": "صندوق واحد",
    "count_two": "صندوقان",
    "count_few": "{{count}} صناديق",
    "count_many": "{{count}} صندوقاً",
    "count_other": "{{count}} صندوق"
  }
}

// en/fund.json
{
  "fund": {
    "count_one": "{{count}} fund",
    "count_other": "{{count}} funds"
  }
}
```

**Key Points**:
- Arabic has 6 plural forms (zero, one, two, few, many, other)
- English has 2 plural forms (one, other)
- i18n library automatically selects correct form based on count

---

## Namespace Organization

### Pattern 5: Feature-Based Namespaces

**File structure**:
```
packages/i18n/locales/
├── ar/
│   ├── common.json          # Shared translations
│   ├── auth.json            # Authentication feature
│   ├── fund.json            # Fund-related translations
│   ├── dashboard.json       # Dashboard feature
│   ├── errors.json          # Error messages
│   └── validation.json      # Form validation messages
└── en/
    ├── common.json
    ├── auth.json
    ├── fund.json
    ├── dashboard.json
    ├── errors.json
    └── validation.json
```

**Usage with namespace**:
```typescript
// Explicitly specify namespace
const { t } = useTranslation('fund');

// Use keys from fund namespace
<h2>{t('details.title')}</h2>
<p>{t('details.description')}</p>

// Or use full path with default namespace
const { t } = useTranslation();
<h2>{t('fund:details.title')}</h2>
```

---

## Common Translation Patterns

### Pattern 6: Button and Action Labels

**Example from codebase**:
```typescript
function ActionButtons() {
  const { t } = useTranslation();
  
  return (
    <div className="flex gap-2">
      <Button>{t('actions.save')}</Button>
      <Button variant="outline">{t('actions.cancel')}</Button>
      <Button variant="destructive">{t('actions.delete')}</Button>
    </div>
  );
}
```

**Translation JSON**:
```json
// ar/common.json
{
  "actions": {
    "save": "حفظ",
    "cancel": "إلغاء",
    "delete": "حذف",
    "edit": "تعديل",
    "view": "عرض",
    "compare": "مقارنة",
    "filter": "تصفية",
    "search": "بحث",
    "submit": "إرسال",
    "back": "رجوع",
    "next": "التالي",
    "previous": "السابق"
  }
}
```

---

### Pattern 7: Form Labels and Placeholders

**Example from codebase**:
```typescript
function LoginForm() {
  const { t } = useTranslation('auth');
  
  return (
    <form>
      <div>
        <label>{t('form.email.label')}</label>
        <Input 
          type="email"
          placeholder={t('form.email.placeholder')}
        />
      </div>
      
      <div>
        <label>{t('form.password.label')}</label>
        <Input 
          type="password"
          placeholder={t('form.password.placeholder')}
        />
      </div>
      
      <Button type="submit">{t('form.submit')}</Button>
    </form>
  );
}
```

**Translation JSON**:
```json
// ar/auth.json
{
  "form": {
    "email": {
      "label": "البريد الإلكتروني",
      "placeholder": "أدخل بريدك الإلكتروني"
    },
    "password": {
      "label": "كلمة المرور",
      "placeholder": "أدخل كلمة المرور"
    },
    "submit": "تسجيل الدخول"
  }
}
```

---

### Pattern 8: Error Messages

**Example from codebase**:
```typescript
function ErrorDisplay({ errorCode }: Props) {
  const { t } = useTranslation('errors');
  
  return (
    <Alert variant="destructive">
      <AlertTitle>{t(`${errorCode}.title`)}</AlertTitle>
      <AlertDescription>{t(`${errorCode}.description`)}</AlertDescription>
    </Alert>
  );
}
```

**Translation JSON**:
```json
// ar/errors.json
{
  "network": {
    "title": "خطأ في الاتصال",
    "description": "تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت."
  },
  "validation": {
    "title": "خطأ في البيانات",
    "description": "يرجى التحقق من البيانات المدخلة وإعادة المحاولة."
  },
  "unauthorized": {
    "title": "غير مصرح",
    "description": "ليس لديك صلاحية للوصول إلى هذه الصفحة."
  }
}
```

---

### Pattern 9: Validation Messages

**Example from codebase**:
```typescript
function FormField({ error }: Props) {
  const { t } = useTranslation('validation');
  
  return (
    <div>
      <Input />
      {error && (
        <p className="text-destructive text-sm">
          {t(error.type, { field: error.field, ...error.params })}
        </p>
      )}
    </div>
  );
}
```

**Translation JSON**:
```json
// ar/validation.json
{
  "required": "حقل {{field}} مطلوب",
  "email": "يرجى إدخال بريد إلكتروني صحيح",
  "minLength": "يجب أن يحتوي {{field}} على {{min}} أحرف على الأقل",
  "maxLength": "يجب ألا يتجاوز {{field}} {{max}} حرفاً",
  "pattern": "تنسيق {{field}} غير صحيح",
  "min": "يجب أن تكون قيمة {{field}} {{min}} على الأقل",
  "max": "يجب ألا تتجاوز قيمة {{field}} {{max}}"
}
```

---

## Financial Domain Patterns

### Pattern 10: Currency and Number Formatting

**Example from codebase**:
```typescript
function FundPrice({ price, currency }: Props) {
  const { t, i18n } = useTranslation();
  
  // Format number according to locale
  const formattedPrice = new Intl.NumberFormat(i18n.language, {
    style: 'currency',
    currency: currency,
  }).format(price);
  
  return (
    <div>
      <span className="text-body-sm text-muted-foreground">
        {t('fund.price.label')}
      </span>
      <span className="text-h3 font-semibold">{formattedPrice}</span>
    </div>
  );
}
```

**Translation JSON**:
```json
// ar/fund.json
{
  "fund": {
    "price": {
      "label": "سعر الوحدة",
      "current": "السعر الحالي",
      "previous": "السعر السابق"
    }
  }
}
```

---

### Pattern 11: Date Formatting

**Example from codebase**:
```typescript
function FundUpdateDate({ date }: Props) {
  const { t, i18n } = useTranslation();
  
  const formattedDate = new Intl.DateTimeFormat(i18n.language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
  
  return (
    <p className="text-body-sm text-muted-foreground">
      {t('fund.lastUpdate', { date: formattedDate })}
    </p>
  );
}
```

**Translation JSON**:
```json
// ar/fund.json
{
  "fund": {
    "lastUpdate": "آخر تحديث: {{date}}"
  }
}

// en/fund.json
{
  "fund": {
    "lastUpdate": "Last updated: {{date}}"
  }
}
```

---

## RTL-Specific Considerations

### Pattern 12: Directional Content

**Example from codebase**:
```typescript
function BreadcrumbNavigation({ items }: Props) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  
  return (
    <nav className="flex items-center gap-2">
      {items.map((item, index) => (
        <React.Fragment key={item.id}>
          <Link href={item.href}>{t(item.labelKey)}</Link>
          {index < items.length - 1 && (
            <span className="text-muted-foreground">
              {isRTL ? '←' : '→'}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
```

**Key Points**:
- Use `i18n.dir()` to check text direction
- Adjust icons, arrows, and visual elements for RTL
- CSS automatically handles text direction with `dir` attribute

---

## Best Practices

### DO's ✅
- Always use `t()` function for all user-facing text
- Organize translations by feature/namespace
- Use descriptive, hierarchical key names
- Include context in translation keys (e.g., `button.save` not just `save`)
- Keep translations in sync across all languages
- Use parameters for dynamic content
- Format numbers and dates according to locale

### DON'Ts ❌
- Never hardcode strings in components
- Don't use generic keys like `text1`, `label2`
- Don't concatenate translated strings
- Don't put HTML in translation strings
- Don't use translation keys as default values
- Don't forget to handle pluralization for Arabic (6 forms)

---

## Translation Key Naming Conventions

### Structure
```
[namespace]:[feature].[component].[element].[variant]
```

### Examples
```typescript
// Good key names
t('auth:login.form.email.label')
t('fund:card.performance.title')
t('dashboard:stats.revenue.label')
t('errors:network.title')
t('validation:required')

// Bad key names
t('text1')
t('label')
t('error')
t('msg')
```

---

## Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: String Concatenation

**DON'T concatenate translated strings**:
```typescript
// ❌ BAD - Breaks grammar rules in different languages
const message = t('welcome') + ' ' + userName + '! ' + t('youHave') + ' ' + count + ' ' + t('messages');

// ✅ GOOD - Use interpolation
const message = t('welcome.fullMessage', { name: userName, count });
```

**Why it's bad**: Different languages have different word orders and grammar rules. Arabic sentence structure is different from English.

---

### ❌ Anti-Pattern 2: Hardcoded Strings

**DON'T hardcode any user-facing text**:
```typescript
// ❌ BAD
<Button>Save</Button>
<p>Welcome to our platform</p>

// ✅ GOOD
<Button>{t('actions.save')}</Button>
<p>{t('welcome.message')}</p>
```

**Why it's bad**: Makes internationalization impossible and creates maintenance nightmares.

---

### ❌ Anti-Pattern 3: Splitting Sentences

**DON'T split sentences into multiple translation keys**:
```typescript
// ❌ BAD - Breaks in different languages
<p>
  {t('fund.performance.prefix')} {fundName} {t('fund.performance.suffix')} {returnValue}%
</p>

// Translation files:
// "prefix": "The fund"
// "suffix": "achieved a return of"

// ✅ GOOD - Keep full sentence together
<p>{t('fund.performance.summary', { fund: fundName, return: returnValue })}</p>

// Translation file:
// "summary": "The fund {{fund}} achieved a return of {{return}}%"
```

**Why it's bad**: Sentence structure varies dramatically between languages. Arabic may need completely different word order.

---

### ❌ Anti-Pattern 4: Ignoring Pluralization

**DON'T use conditional logic for plurals**:
```typescript
// ❌ BAD - Doesn't work for Arabic (6 plural forms)
const message = count === 1 ? t('fund.singular') : t('fund.plural');

// ✅ GOOD - Use proper pluralization
const message = t('fund.count', { count });
```

**Why it's bad**: Arabic has 6 plural forms (zero, one, two, few, many, other), not just singular/plural.

---

### ❌ Anti-Pattern 5: Embedding HTML in Translations

**DON'T put HTML in translation strings**:
```typescript
// ❌ BAD
// Translation: "Click <a href='/terms'>here</a> to read terms"
<div dangerouslySetInnerHTML={{ __html: t('terms.message') }} />

// ✅ GOOD - Use Trans component or separate keys
<Trans 
  i18nKey="terms.message"
  components={{
    link: <Link href="/terms" />
  }}
/>

// Or separate the link text
<p>
  {t('terms.prefix')} <Link href="/terms">{t('terms.linkText')}</Link> {t('terms.suffix')}
</p>
```

**Why it's bad**: Security risk (XSS), breaks accessibility, hard to maintain.

---

### ❌ Anti-Pattern 6: Using Translation Keys as Default Values

**DON'T use keys as fallback text**:
```typescript
// ❌ BAD
const title = t('page.title') || 'Default Title';

// ✅ GOOD - Provide default in translation file
const title = t('page.title');

// Translation file should have:
// "page": { "title": "Default Title" }
```

**Why it's bad**: Defeats the purpose of i18n, creates inconsistent fallback behavior.

---

### ❌ Anti-Pattern 7: Translating in Wrong Place

**DON'T translate outside React components without proper setup**:
```typescript
// ❌ BAD - t() not available outside component
const MENU_ITEMS = [
  { label: t('menu.home'), path: '/' }, // Error!
  { label: t('menu.about'), path: '/about' },
];

// ✅ GOOD - Use translation keys, translate in component
const MENU_ITEMS = [
  { labelKey: 'menu.home', path: '/' },
  { labelKey: 'menu.about', path: '/about' },
];

function Menu() {
  const { t } = useTranslation();
  return (
    <nav>
      {MENU_ITEMS.map(item => (
        <Link key={item.path} href={item.path}>
          {t(item.labelKey)}
        </Link>
      ))}
    </nav>
  );
}
```

**Why it's bad**: `t()` function requires React context, won't work in module scope.

---

### ❌ Anti-Pattern 8: Not Handling Missing Translations

**DON'T ignore missing translation warnings**:
```typescript
// ❌ BAD - Ignoring missing keys
<h1>{t('page.nonexistent.key')}</h1> // Shows "page.nonexistent.key"

// ✅ GOOD - Always add translations to both languages
// ar/common.json
{
  "page": {
    "title": "العنوان"
  }
}

// en/common.json
{
  "page": {
    "title": "Title"
  }
}
```

**Why it's bad**: Shows ugly key names to users, indicates incomplete internationalization.

---

### ❌ Anti-Pattern 9: Assuming LTR Layout

**DON'T hardcode directional elements**:
```typescript
// ❌ BAD - Assumes left-to-right
<div className="text-left pl-4">
  <ArrowRight /> {t('next')}
</div>

// ✅ GOOD - Use RTL-aware classes and logic
const { i18n } = useTranslation();
const isRTL = i18n.dir() === 'rtl';

<div className={cn('ps-4', isRTL ? 'text-right' : 'text-left')}>
  {isRTL ? <ArrowLeft /> : <ArrowRight />}
  {t('next')}
</div>
```

**Why it's bad**: Breaks layout for RTL languages like Arabic.

---

### ❌ Anti-Pattern 10: Not Testing Both Languages

**DON'T only test in one language**:
```typescript
// ❌ BAD - Only testing English
it('displays welcome message', () => {
  render(<Welcome />);
  expect(screen.getByText('Welcome')).toBeInTheDocument();
});

// ✅ GOOD - Test both languages
it('displays welcome message in Arabic', () => {
  i18n.changeLanguage('ar');
  render(<Welcome />);
  expect(screen.getByText('مرحباً')).toBeInTheDocument();
});

it('displays welcome message in English', () => {
  i18n.changeLanguage('en');
  render(<Welcome />);
  expect(screen.getByText('Welcome')).toBeInTheDocument();
});
```

**Why it's bad**: Translation bugs only appear when you switch languages.

---

### ❌ Anti-Pattern 11: Overusing Namespaces

**DON'T create too many small namespaces**:
```typescript
// ❌ BAD - Too granular
const { t } = useTranslation('auth.login.form.email.validation');

// ✅ GOOD - Logical feature-based namespaces
const { t } = useTranslation('auth');
t('login.form.email.validation.required');
```

**Why it's bad**: Makes code verbose, harder to manage translation files.

---

### ❌ Anti-Pattern 12: Not Formatting Dates/Numbers Properly

**DON'T use string formatting for locale-specific data**:
```typescript
// ❌ BAD - Hardcoded formatting
const price = `${currency} ${amount.toFixed(2)}`;
const date = `${day}/${month}/${year}`;

// ✅ GOOD - Use Intl APIs
const { i18n } = useTranslation();

const price = new Intl.NumberFormat(i18n.language, {
  style: 'currency',
  currency: 'EGP',
}).format(amount);

const date = new Intl.DateTimeFormat(i18n.language, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}).format(new Date(dateString));
```

**Why it's bad**: Different locales have different formatting conventions.

---

## Notes

- All translation files are in `packages/i18n/locales/[lang]/`
- Arabic is the default language (primary market: Egypt)
- English is secondary language
- Use `useTranslation()` hook in all components
- Translation keys should be added to both `ar` and `en` files
- Missing translations will show the key name (helps identify gaps)
- Always test both Arabic and English versions
- Use `Intl` APIs for dates, numbers, and currency formatting
- Never concatenate translated strings
- Keep full sentences together in translation keys

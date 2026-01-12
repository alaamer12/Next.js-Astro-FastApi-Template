# System Rules: Web App

**Frontend App**: web
**Framework**: Next.js 16.1.1 with App Router
**Created**: January 12, 2026
**Last Updated**: January 12, 2026

---

## Framework Version Details
Next.js 16.1.1 with App Router provides:
- React 19.2.3 with React Compiler optimization
- Server Components and Client Components architecture
- Built-in TypeScript support
- Automatic code splitting and optimization
- Image optimization with next/image
- Font optimization with next/font

## System Traits

### Internationalization (i18n)
- **Supported Languages**: Arabic (ar), English (en)
- **Default Language**: Arabic ('ar')
- **RTL Support**: Yes - required for Arabic as default language
- **Translation System**: Best-fit i18n solution with `@kit/i18n` package (react-i18next or similar)
- **Translation Function**: `t('key.path')` and `useTranslation()` hook
- **Content Storage**: All content in JSON files, no hardcoded text strings

### Technical Constraints
- **Browser Support**: Modern browsers (last 2 versions) - flexible for multiple markets
- **Mobile Support**: Responsive design required, mobile-first approach for MENA region
- **Framework Version**: Next.js 16.1.1 with App Router architecture
- **Performance**: Core Web Vitals optimization for financial data loading
- **Multi-Market Ready**: Architecture supports multiple countries (Egypt first, then SA, etc.)

---

## Implementation Rules

### Text and Content Rules
- **❌ FORBIDDEN**: Hardcoded text strings in components
- **✅ REQUIRED**: All text must use translation function: `t('key.path')`
- **✅ REQUIRED**: All text keys must be defined in translation JSON files
- **✅ REQUIRED**: Meaningful key names (e.g., `fund.performance.title` not `text1`)
- **✅ REQUIRED**: Fallback text for missing translations
- **✅ REQUIRED**: Financial terminology appropriate for MENA markets (starting with Egypt)
- **✅ REQUIRED**: Multi-currency support architecture (EGP first, SAR later, etc.)
- **✅ REQUIRED**: All content stored in JSON translation files

**Example:**
```typescript
// ❌ Wrong - hardcoded text
<button>مقارنة الصناديق</button>

// ✅ Correct - using translation
<button>{t('fund.actions.compare')}</button>
```

### Component Rules
- **✅ REQUIRED**: All interactive elements must have `cursor-pointer`
- **✅ REQUIRED**: All action components must have loading states
- **✅ REQUIRED**: All form inputs must have validation feedback
- **✅ REQUIRED**: All data components must have empty states
- **✅ REQUIRED**: All components must handle error states gracefully
- **✅ REQUIRED**: Financial data must show loading skeletons during fetch

### Styling Rules
- **✅ REQUIRED**: Use design system tokens from `@snduk/style`
- **✅ REQUIRED**: Follow responsive breakpoints defined in system
- **❌ FORBIDDEN**: Inline styles (use Tailwind classes or CSS modules)
- **✅ REQUIRED**: RTL-compatible layouts for Arabic as default language
- **✅ REQUIRED**: LTR support for English secondary language
- **✅ REQUIRED**: Multi-currency formatting support (EGP, SAR, etc.)

### Data Handling Rules
- **✅ REQUIRED**: Loading states for all async operations (fund data, charts, scores)
- **✅ REQUIRED**: Error boundaries for component error handling
- **✅ REQUIRED**: Retry mechanisms for failed API calls
- **✅ REQUIRED**: Optimistic updates where appropriate (fund comparisons)
- **❌ FORBIDDEN**: Blocking UI during data operations
- **✅ REQUIRED**: Proper handling of missing fund data or scores

### Asset Rules
- **✅ REQUIRED**: Optimized images (WebP, AVIF when supported)
- **✅ REQUIRED**: Lazy loading for images below the fold
- **✅ REQUIRED**: Alt text for all images (fund logos, charts)
- **✅ REQUIRED**: Icon consistency (use Lucide React icons)
- **❌ FORBIDDEN**: Large unoptimized assets
- **✅ REQUIRED**: Fund logo placeholder for missing images

### Accessibility Rules
- **✅ REQUIRED**: Semantic HTML elements
- **✅ REQUIRED**: ARIA labels for complex interactions (charts, comparisons)
- **✅ REQUIRED**: Keyboard navigation support
- **✅ REQUIRED**: Focus indicators visible and consistent
- **✅ REQUIRED**: Screen reader announcements for dynamic content
- **✅ REQUIRED**: WCAG AA compliance for financial platform users

### Form Rules
- **✅ REQUIRED**: Client-side validation with server-side backup
- **✅ REQUIRED**: Clear error messages with recovery guidance
- **✅ REQUIRED**: Required field indicators
- **✅ REQUIRED**: Form submission loading states
- **✅ REQUIRED**: Success confirmation after form submission
- **✅ REQUIRED**: Investment questionnaire progress indicators

### Navigation Rules
- **✅ REQUIRED**: Current page/section highlighting
- **✅ REQUIRED**: Mobile-friendly navigation patterns
- **✅ REQUIRED**: Loading indicators during page transitions
- **❌ FORBIDDEN**: Navigation that breaks browser back button
- **✅ REQUIRED**: Breadcrumbs for deep fund/manager pages

### Financial Data Rules
- **✅ REQUIRED**: Multi-currency formatting support (EGP, SAR, etc.)
- **✅ REQUIRED**: Percentage formatting with appropriate decimal places
- **✅ REQUIRED**: Date formatting consistent with Arabic/English locales
- **✅ REQUIRED**: Loading states for charts and performance data
- **✅ REQUIRED**: Error handling for missing or invalid financial data
- **✅ REQUIRED**: Tooltips for complex financial metrics
- **✅ REQUIRED**: RTL-compatible number and currency display

---

## Code Patterns

### Translation Usage
```typescript
// Component with translations
import { useTranslation } from '@kit/i18n';

function FundCard({ fund }) {
  const { t } = useTranslation();
  
  return (
    <div>
      <h2>{t('fund.card.title')}</h2>
      <p>{t('fund.card.performance', { return: fund.return })}</p>
      <button>{t('fund.actions.compare')}</button>
    </div>
  );
}
```

### Loading State Pattern
```typescript
// Component with loading state
function FundPerformanceChart({ fundId }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  
  if (loading) {
    return <ChartSkeleton />;
  }
  
  if (error) {
    return <ErrorMessage message={t('fund.chart.error')} onRetry={refetch} />;
  }
  
  return <PerformanceChart data={data} />;
}
```

### Financial Data Formatting
```typescript
// Currency and percentage formatting
import { formatCurrency, formatPercentage } from '@kit/shared/utils';

function FundMetrics({ fund }) {
  const { t } = useTranslation();
  
  return (
    <div>
      <span>{t('fund.price')}: {formatCurrency(fund.price, 'EGP')}</span>
      <span>{t('fund.return')}: {formatPercentage(fund.return)}</span>
    </div>
  );
}
```

### Permission Gates Pattern
```typescript
// Component with tier-based access
function AdvancedAnalysis({ fund, userTier }) {
  const { t } = useTranslation();
  
  if (userTier === 'visitor') {
    return (
      <div className="blur-sm">
        <AnalysisContent fund={fund} />
        <div className="absolute inset-0 flex items-center justify-center">
          <RegisterPrompt message={t('access.register.required')} />
        </div>
      </div>
    );
  }
  
  if (userTier === 'registered' && fund.premiumAnalysis) {
    return (
      <div>
        <AnalysisPreview fund={fund} />
        <UpgradePrompt message={t('access.premium.required')} />
      </div>
    );
  }
  
  return <AnalysisContent fund={fund} />;
}
```

---

## Quality Checklist

Before any component or page is considered complete, verify:

### Content Compliance
- [ ] All text uses translation keys
- [ ] Arabic RTL layout works correctly
- [ ] Financial terminology is appropriate for Egyptian market
- [ ] Currency formatting uses EGP
- [ ] Date/time formatting matches locale

### Functionality Compliance
- [ ] Loading states for all async operations
- [ ] Error handling with user-friendly messages
- [ ] Empty states for missing data
- [ ] Permission gates work correctly
- [ ] Mobile responsive design
- [ ] Keyboard navigation functional
- [ ] Screen reader accessibility

### Performance Compliance
- [ ] Images optimized and lazy loaded
- [ ] Charts render efficiently
- [ ] No blocking operations
- [ ] Proper caching for fund data
- [ ] Core Web Vitals optimized

---

## Notes

### Egyptian Market Considerations
- Mobile-first design essential (high mobile usage)
- Arabic language support with proper RTL layout
- EGP currency formatting and Egyptian financial terminology
- Professional appearance to build trust in financial platform
- Fast loading for users with varying internet speeds

### Fund Platform Specific Rules
- Fund comparison limited to 5 funds maximum
- Visitor access limits (3 comparisons, then registration required)
- Registered user limits (3 recommendations per month)
- Premium unlimited access
- All financial calculations must be transparent and explainable
- Historical data charts must handle missing data gracefully
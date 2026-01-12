# Design Coherence Guidelines

**Website Type**: HOOK
**Aesthetic Direction**: Transparent Clarity
**Created**: January 12, 2026

---

## Coherence Philosophy

### What Coherence Means for SNDUK
All elements work together to create a sophisticated, trustworthy financial platform that feels authentically designed for Arabic-speaking investors. Every interaction, message, and visual element reinforces the core mission of transparent, culturally-respectful financial guidance.

---

## Visual Coherence Rules

### Color Application Rules
**Consistent color usage across all components and applications:**

- **Primary Teal (`--primary`)**: All financial actions (compare, recommend, investment decisions)
- **Secondary Mint (`--secondary`)**: Supporting elements, success states, growth indicators  
- **Accent Light Teal (`--accent`)**: Highlights, premium badges, hover states
- **Semantic Consistency**: 
  - Green: Always positive/growth/success
  - Amber: Warnings and cautions (never red - too harsh for financial context)
  - Teal: Trust, reliability, primary actions
- **Premium Enhancement**: Gradient combinations (`--premium-border-gradient`) only for premium features
- **Cultural Sensitivity**: Colors tested for cultural appropriateness in MENA markets

### Typography Hierarchy Rules
**IBM Plex Arabic/Sans creates consistent information clarity:**

- **H1 (32px, `--font-size-h1`)**: Fund names, page titles - always primary language first
- **H2 (24px, `--font-size-h2`)**: Section headers, key metrics - bilingual when needed
- **H3 (20px, `--font-size-h3`)**: Subsections, fund categories - consistent weight (500)
- **Body (16px, `--font-size-body`)**: All explanatory content, fund descriptions
- **Small (14px, `--font-size-small`)**: Metadata, timestamps, secondary information
- **Tiny (12px, `--font-size-tiny`)**: Legal disclaimers, data sources only

**Typography Consistency Rules:**
- Arabic text always uses `--font-arabic` variable
- English text uses `--font-sans` variable
- Line heights respect Arabic text rendering requirements
- Premium content gets enhanced typography spacing

### Spacing Rhythm Rules
**Generous spacing creates trust and prevents cognitive overload:**

- **Major Sections**: Always `--spacing-8` (32px) between primary content areas
- **Fund Cards**: `--spacing-6` (24px) between individual cards
- **Form Elements**: `--spacing-4` (16px) between related inputs
- **Arabic Text**: Additional `--spacing-1` (4px) vertical spacing for proper rendering
- **Premium Content**: Extra `--spacing-2` (8px) padding for enhanced feel
- **Mobile Adaptation**: Spacing scales down proportionally on smaller screens

### Component Composition Rules
**How elements combine into cohesive patterns:**

- **Fund Cards**: Always include price, return %, risk level, compare button in consistent order
- **Comparison Tables**: Maximum 5 columns, highlight best/worst with color coding
- **Forms**: Group related fields with visual connections using `--border-subtle`
- **Navigation**: Consistent active states across web and admin applications
- **Premium Indicators**: Always top-right placement with `.premium-badge` styling
- **Data Visualization**: Consistent chart styling with teal accent colors

### Motion Timing Rules
**Unified animation timing across all interactions:**

- **Micro Interactions**: `--motion-duration-fast` (0.15s) for immediate feedback
- **Standard Transitions**: `--motion-duration-normal` (0.25s) for hover states
- **Content Reveals**: `--motion-duration-slow` (0.35s) for modals and premium content
- **Data Animations**: 0.8s for number count-ups and chart loading
- **Cultural Timing**: Slightly slower transitions for Arabic text rendering

---

## Background & Atmosphere

### Background Approach: Layered Transparency
**Description**: Clean white foundation with sophisticated layered elements that create depth without distraction

**Reasoning**: Financial platforms require absolute clarity for data comprehension. Layered transparency adds sophistication while maintaining focus on fund information and building trust through visual cleanliness.

**Implementation Strategy:**
- **Base Layer**: Clean white (`--background`) with subtle warm undertone
- **Card Layer**: Pure white (`--card`) with soft shadows (`--shadow-sm`) for elevation
- **Premium Layer**: Subtle gradient overlays (5% opacity) using teal palette
- **Navigation Layer**: Glass morphism effect (`.nav-glass`) for modern sophistication
- **Decorative Layer**: Minimal geometric patterns inspired by Islamic art (premium features only)

### Depth Creation System
**Multi-layered shadow approach for visual hierarchy:**

- **Standard Elements**: `--shadow-sm` for subtle elevation without distraction
- **Interactive Elements**: `--shadow-md` on hover for clear feedback
- **Premium Features**: `--shadow-premium` for luxury feel and value indication
- **Modal System**: Strong backdrop blur with progressive shadow layering
- **Cultural Consideration**: Shadows respect RTL layout patterns

### Decorative Elements Philosophy
**Minimal geometric accents with cultural sensitivity:**

- **Approach**: Subtle geometric patterns referencing Islamic design heritage
- **Usage Context**: Premium card borders, loading states, empty state illustrations
- **Color Restriction**: Always within brand teal palette, never competing with content
- **Cultural Respect**: Modern interpretation that honors tradition without appropriation
- **Premium Exclusivity**: Decorative elements enhance premium user experience

---

## Accessibility Commitments

### WCAG AA Compliance Standard
**Why AA over AAA**: Provides excellent accessibility while maintaining usability for complex financial data presentation. AAA requirements can sometimes conflict with information density needs of financial platforms.

### Color Contrast Requirements
- **Primary Text**: Minimum 4.5:1 ratio (exceeds AA requirement of 4.5:1)
- **Interactive Elements**: Minimum 3:1 ratio for non-text UI components
- **Premium Indicators**: Maintain contrast ratios even with gradient effects
- **Arabic Text**: Higher contrast ratios due to script complexity and reading requirements
- **Data Visualization**: Ensure chart colors meet accessibility standards

### Keyboard Navigation Support
- **Tab Order**: Logical flow respecting Arabic RTL reading patterns
- **Focus Indicators**: Prominent teal rings (`--ring`) with 2px width and subtle glow
- **Skip Links**: "تخطي إلى المحتوى الرئيسي" for Arabic users, "Skip to main content" for English
- **Modal Management**: Focus trapping with ESC key support and return focus
- **Premium Features**: Enhanced keyboard navigation for premium interactive elements

### Focus Indicators Approach
- **Standard Focus**: Teal ring (2px) with 4px offset using `--ring` color
- **Premium Focus**: Enhanced glow effect (`--premium-glow`) for premium elements
- **RTL Compatibility**: Focus indicators work correctly with Arabic text direction
- **High Contrast**: Visible against all background colors in design system
- **Keyboard-Only Navigation**: Clear visual progression through interface elements

---

## Content Coherence & Translation Strategy

### Arabic Voice & Tone Guidelines
**Professional yet warm, respectful of cultural values:**

**Tone Characteristics for Translation Files:**
- **Respectful Politeness**: "يرجى التحقق من" instead of "خطأ" (polite vs harsh)
- **Suggestive Guidance**: "نوصي بـ" instead of "يجب" (recommend vs command)
- **Confidence Building**: Financial terminology that reduces anxiety, builds trust
- **Cultural Sensitivity**: Language that respects traditional values while embracing modern finance
- **Educational Approach**: Explanatory rather than directive messaging

**Translation JSON Structure for Arabic Voice:**
```json
{
  "errors": {
    "validation": {
      "polite_prefix": "يرجى التحقق من",
      "field_required": "يرجى إدخال {fieldName}",
      "invalid_format": "يرجى التأكد من صحة تنسيق {fieldName}"
    }
  },
  "recommendations": {
    "suggest_prefix": "نوصي بـ",
    "fund_suggestion": "نوصي بهذا الصندوق لأنه يناسب أهدافك الاستثمارية",
    "risk_guidance": "هذا الصندوق قد يناسب مستوى المخاطرة المفضل لديك"
  },
  "financial_terms": {
    "confidence_building": {
      "return": "العائد المحقق",
      "risk": "مستوى المخاطرة",
      "investment": "الاستثمار الذكي"
    }
  }
}
```

### English Voice Guidelines
**Clear, transparent, educational approach:**

- **Transparency**: "We recommend" not "You should"
- **Educational**: "Here's why" explanations for every recommendation
- **Accessible**: Technical terms explained in simple language
- **Trustworthy**: Honest communication about limitations and uncertainties
- **Professional**: Appropriate for serious financial decisions

### Unified Translation System Architecture

**Flexible Content Source Pattern:**
The `t()` function must seamlessly handle both static JSON translations and dynamic database content using the same interface.

**Implementation Strategy:**
```typescript
// Unified translation function supporting multiple sources
function t(key: string, params?: Record<string, any>, source?: 'json' | 'database'): string {
  // 1. Check for database content first (dynamic fund data, user-specific content)
  if (isDatabaseKey(key)) {
    return getDatabaseTranslation(key, params);
  }
  
  // 2. Fall back to JSON translations (static UI content)
  return getJSONTranslation(key, params);
}

// Usage examples:
t('fund.name', { fundId: 'ABC123' }) // Database: Fund name
t('ui.buttons.compare') // JSON: Static UI text
t('fund.description', { fundId: 'ABC123' }) // Database: Fund description
t('errors.validation.required') // JSON: Static error message
```

**Content Source Strategy:**
- **JSON Files**: Static UI content, error messages, navigation labels
- **Database**: Dynamic fund data, user-specific content, personalized recommendations
- **Hybrid**: Some content combines both (e.g., fund recommendation with static template + dynamic data)

---

## Design Pattern Architecture

### Presentational-Container Pattern Implementation

**Philosophy**: Maintain clear separation between data logic and visual presentation to ensure consistency across the entire SNDUK system.

**Container Components (Data & Logic):**
```typescript
// Container handles data fetching, state management, business logic
const FundComparisonContainer = () => {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Data fetching logic
  const fetchFunds = async () => { /* ... */ };
  
  // Business logic
  const handleAddToComparison = (fundId) => { /* ... */ };
  
  // Pass data and handlers to presentational component
  return (
    <FundComparisonPresentation
      funds={funds}
      loading={loading}
      error={error}
      onAddToComparison={handleAddToComparison}
    />
  );
};
```

**Presentational Components (Visual & Interaction):**
```typescript
// Presentational component focuses purely on visual rendering and user interaction
const FundComparisonPresentation = ({ funds, loading, error, onAddToComparison }) => {
  if (loading) return <FundCardSkeleton />;
  if (error) return <ErrorMessage message={t('errors.fund_loading')} />;
  
  return (
    <div className="space-y-section">
      {funds.map(fund => (
        <FundCard
          key={fund.id}
          fund={fund}
          onCompare={() => onAddToComparison(fund.id)}
        />
      ))}
    </div>
  );
};
```

**Pattern Benefits for SNDUK:**
- **Consistency**: Visual components reused across web and admin apps
- **Testability**: Business logic separated from UI rendering
- **Maintainability**: Changes to data logic don't affect visual presentation
- **Premium Features**: Easy to wrap containers with premium logic
- **Cultural Adaptation**: Presentational components handle RTL/LTR without affecting data logic

### Component Architecture Guidelines

**Naming Conventions:**
- **Containers**: `[Feature]Container` (e.g., `FundComparisonContainer`)
- **Presentations**: `[Feature]Presentation` (e.g., `FundComparisonPresentation`)
- **Shared UI**: `[Component]` (e.g., `FundCard`, `Button`)

**Responsibility Separation:**
- **Containers**: API calls, state management, business logic, premium feature gates
- **Presentations**: Visual rendering, user interactions, animations, cultural adaptations
- **Shared Components**: Reusable UI elements following design system tokens

---

## Cross-Application Coherence

### Multi-App Consistency (Web + Admin)
**Shared foundation across all frontend applications:**

- **Design Tokens**: Both apps use identical `@snduk/style` variables
- **Component Behavior**: Consistent button states, form validation, loading patterns
- **Typography System**: Same IBM Plex fonts across user and admin interfaces
- **Premium Indicators**: Consistent styling and behavior in all contexts
- **Motion Language**: Identical animation timing and easing across applications

### Multi-Language Coherence Strategy
**True bilingual design, not translation adaptation:**

- **Layout Adaptation**: Complete RTL/LTR flow transformation, not just text direction
- **Component Mirroring**: Navigation, forms, cards flip appropriately for reading direction
- **Cultural Patterns**: Different interaction expectations for Arabic vs English users
- **Content Strategy**: Parallel content structure respecting cultural communication patterns
- **Premium Features**: Consistent value proposition across both languages

---

## Quality Standards

### Excellence Criteria for SNDUK
**What defines exceptional execution:**

- **Information Clarity**: Complex fund data becomes immediately understandable
- **Cultural Authenticity**: Interface feels designed for Arabic speakers, not translated
- **Financial Credibility**: Professional appearance competing with traditional banks
- **Premium Value**: Paid features provide genuine additional insight and functionality
- **Performance Excellence**: Smooth operation on mobile devices common in MENA markets
- **Accessibility Leadership**: Usable by investors with varying technical abilities
- **Trust Building**: Every interaction reinforces platform reliability and transparency

### Critical Pitfalls to Avoid
**Common mistakes that would break coherence:**

- **Information Overload**: Presenting data without clear visual hierarchy
- **Cultural Insensitivity**: Forcing Western interaction patterns onto Arabic interface
- **Generic Fintech Aesthetics**: Purple gradients and cryptocurrency-style design
- **Aggressive Premium Gates**: Pushy subscription prompts that break user flow
- **Performance Degradation**: Slow loading on lower-end devices common in target market
- **Accessibility Gaps**: Poor keyboard navigation or insufficient color contrast
- **Inconsistent Messaging**: Mixed tone between respectful and commanding language
- **Translation Artifacts**: UI that feels adapted rather than natively designed

---

## Implementation Guidelines

### Design System Integration
**How coherence rules integrate with existing design tokens:**

```css
/* Coherence-specific utility classes */
.coherent-spacing {
  margin-bottom: var(--spacing-8); /* Major section breaks */
}

.coherent-card-grid {
  gap: var(--spacing-6); /* Consistent card spacing */
}

.coherent-form-group {
  gap: var(--spacing-4); /* Related form elements */
}

.coherent-arabic-text {
  padding-top: var(--spacing-1); /* Extra Arabic text spacing */
}

.coherent-premium-enhancement {
  padding: calc(var(--spacing-4) + var(--spacing-2)); /* Premium padding */
}
```

## Notes

This coherence system ensures SNDUK maintains its distinctive **Transparent Clarity** aesthetic while providing:

- **Cultural Authenticity** through respectful Arabic-first design
- **Financial Credibility** through professional, trustworthy interactions  
- **Premium Value** through meaningful subscription enhancements
- **System Consistency** across web and admin applications
- **Content Flexibility** supporting both static and dynamic translation sources
- **Architectural Clarity** through presentational-container pattern separation

Every design decision reinforces SNDUK's mission of providing transparent, culturally-respectful financial guidance to MENA investors through sophisticated, trustworthy digital experiences.
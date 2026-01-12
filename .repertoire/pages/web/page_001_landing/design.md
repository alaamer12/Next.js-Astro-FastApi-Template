# Page Design: Landing Page

**Page ID**: page_001_landing
**Frontend App**: web
**Page Type**: Landing/First-Touch
**Website Type**: Hook
**First-Touch Page**: Yes
**Created**: January 13, 2026
**Last Updated**: January 13, 2026

---

## CRITICAL: Project Context Reference

**⚠️ MANDATORY**: This page design MUST reference the consolidated project context at `.repertoire/design/project_context.md` for:
- Design system foundation (colors, typography, spacing, motion)
- Aesthetic direction and philosophy (Transparent Clarity)
- System rules and constraints
- Cross-app consistency requirements

---

## App Context

### Frontend Application
- **App Name**: Web App (@snduk/web)
- **App Purpose**: User-facing platform for fund discovery, comparison, and recommendations
- **App Framework**: Next.js 16.1.1 with App Router
- **Target Users**: Cautious and data-driven investors seeking fund analysis

### Cross-App Considerations
- **Shared Components**: Uses @kit/ui components with @snduk/style design tokens
- **App-Specific Styling**: Arabic-first responsive design for MENA markets
- **Navigation Context**: Primary entry point for entire user journey
- **User Journey**: Landing → Fund Discovery → Profile → Comparison → Questionnaire → Recommendations

---

## Page Purpose

### Primary Goal
Create immediate emotional impact and demonstrate SNDUK's unique value proposition through interactive "What if you invested X?" widget, leading users to fund exploration or personalized recommendations.

### User Context
- **Arrival method**: SEO, social media marketing, direct marketing campaigns
- **Expected time**: 5-10 minutes (HOOK mode engagement)
- **Next steps**: Fund exploration, account registration, or questionnaire
- **First impression**: Professional credibility competing with traditional banks, transparent methodology

### System Context
- **Authentication**: Not required, but navbar supports auth-state awareness
- **User role matters**: No - accessible to all visitors
- **Data dependency**: No real user data required - uses placeholders and static content
- **Other context**: Must handle both logged-out and logged-in navigation states

---

## Page Structure

### Layout Type
**Value-First Story Arc**: Hero-focused layout with progressive trust building through scroll experience

**Reasoning**: First-touch page in HOOK mode needs immediate value demonstration followed by credibility building to convert visitors into users.

### Section Breakdown

#### Hero Section
- **Purpose**: Immediate value proposition with interactive demonstration
- **User question answered**: "How much difference does smart fund selection make?"
- **Position in flow**: Primary hook and emotional engagement
- **Content**: Interactive calculator widget, primary CTAs, value proposition

#### Problem Section  
- **Purpose**: Articulate why fund selection is confusing without proper analysis
- **User question answered**: "Why is choosing funds so difficult?"
- **Position in flow**: Problem awareness after initial hook
- **Content**: Pain points of traditional fund selection, complexity visualization

#### Solution Section
- **Purpose**: Introduce SNDUK's 5-dimensional scoring system
- **User question answered**: "How does SNDUK make this easier?"
- **Position in flow**: Solution presentation with methodology preview
- **Content**: 5-dimensional analysis explanation, transparency messaging

#### Featured Funds Section
- **Purpose**: Social proof and system demonstration
- **User question answered**: "What do actual results look like?"
- **Position in flow**: Proof of concept with real examples
- **Content**: Admin-selected funds with scoring previews, performance highlights

#### Trust Building Section
- **Purpose**: Credibility establishment and methodology transparency
- **User question answered**: "Can I trust this platform with my investment decisions?"
- **Position in flow**: Final trust building before conversion
- **Content**: Methodology transparency, data sources, no-conflict positioning

#### CTA Section
- **Purpose**: Clear conversion paths to core functionality
- **User question answered**: "What should I do next?"
- **Position in flow**: Final conversion opportunity
- **Content**: Primary and secondary CTAs, value reinforcement

---

## Story Flow (First-Touch Page)

### Scroll Experience
Progressive value demonstration starting with immediate impact, building through problem awareness, solution presentation, proof, and trust establishment, culminating in clear conversion paths.

### Story Arc
**Value-First with Proof**: Demonstrates value immediately, then builds credibility

1. **Hero Section**: "What if you invested X?" - Immediate value demonstration
2. **Problem Section**: Fund selection complexity - Problem awareness
3. **Solution Section**: 5-dimensional analysis - Solution presentation  
4. **Featured Funds**: Real examples - Proof of concept
5. **Trust Building**: Methodology transparency - Credibility establishment
6. **CTA Section**: Clear next steps - Conversion opportunity

### Emotional Journey
- **Initial feeling**: Curiosity and intrigue from interactive widget
- **Middle feeling**: Understanding and confidence from methodology transparency
- **Final feeling**: Trust and readiness to take action

---

## Hero Section

### Hero Treatment
**Interactive Widget Focused**: Primary focus on "What if you invested X?" calculator with supporting visual elements

**Reasoning**: Demonstrates immediate, tangible value and differentiates from static competitor landing pages. Interactive element creates engagement and memorable first impression.

### Hero Elements
- **Headline**: `t('landing.hero.headline')` - "What if you invested [X] in the right fund?"
- **Subheadline**: `t('landing.hero.subheadline')` - "See how smart fund selection changes everything"
- **Primary CTA**: `t('landing.cta.explore')` - "Explore Funds"
- **Secondary CTA**: `t('landing.cta.recommend')` - "Get Recommendations"
- **Interactive Widget**: Investment calculator with amount input, time period selector, and results display
- **Visual**: Subtle gradient mesh background (no hero image provided)

### Hero Layout
```
[LOGO] ────────────────── [AUTH-AWARE NAVIGATION]

        What if you invested [X|] in the right fund?
           See how smart fund selection changes everything

    ┌─────────────────────────────────────────┐
    │  Investment Amount: [1000|] {CURRENCY}  │
    │  Time Period: [6 months ▼]             │
    │                                         │
    │  ⟳ Calculating your potential...        │
    │                                         │
    │  Smart Fund: +12.5% → 1,125 {CURRENCY} │
    │  Average Fund: +3.2% → 1,032 {CURRENCY}│
    │  Bank Savings: +0.8% → 1,008 {CURRENCY}│
    └─────────────────────────────────────────┘

              Explore Funds    Get Recommendations
```

**Multi-Currency Support via Query Parameters:**
- **URL Pattern**: `/?lang=ar&locale=eg` or `/?lang=ar&locale=sa`
- **Dynamic Currency**: EGP (Egypt), SAR (Saudi), AED (UAE), etc.
- **Localized Amounts**: Default amounts adjust per market (1000 EGP = 250 SAR = 920 AED)
- **Cultural Adaptation**: Investment ranges appropriate for each market

**Enhanced Interaction States:**
- **Idle State**: Type-flowing placeholder with market-appropriate amounts and currency
- **Typing State**: Real cursor, live number input with currency formatting
- **Results State**: Smooth reveal with localized currency and market-specific performance data

---

## Component Inventory

### Components on This Page

1. **Navigation Component (Auth-State Aware)**
- Purpose: Top navigation with authentication state awareness
- Behavior: Different menu items for logged-out vs logged-in users
- Content: Logo, main navigation links, auth buttons/user menu
- Source: @kit/ui with app-specific auth logic
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: cursor-pointer on nav items, hover color changes, focus rings
  - Loading States: Page transition indicators during navigation
  - Error Handling: Failed navigation handling (404, network errors)
  - Success Feedback: Smooth page transitions, active page highlighting
  - Accessibility: Keyboard navigation, screen reader support, skip links

2. **Hero Calculator Widget**
- Purpose: Interactive "What if invested" value demonstration with sophisticated typing UX and multi-currency support
- Behavior: Natural typing interaction with elegant loading, results animation, and dynamic currency localization
- Content: Smart input field with type-flowing placeholders, currency-aware calculation logic, localized results visualization
- Source: App-specific component with @kit/ui form elements and @kit/i18n currency utilities
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: 
    - **Idle State**: Type-flowing placeholder with market-appropriate amounts and currency at 40% opacity
    - **Focus State**: Real cursor appears, placeholder fades, input becomes fully opaque with currency formatting
    - **Typing State**: Live number input with keyboard listener, currency-aware formatting, cursor follows typing
    - **Loading State**: Elegant loading animation with localized "Calculating your potential in {currency}..." message
  - Loading States: Sophisticated calculation animation with branded styling and currency context (500ms delay for UX)
  - Error Handling: Input validation for non-numbers, currency-specific min/max warnings with gentle shake
  - Success Feedback: Staggered results reveal with color-coded performance, localized currency formatting
  - Form Feedback: Real-time validation, natural placeholder behavior, currency-aware input formatting
  - **Enhanced UX Features**:
    - **Multi-Currency Support**: Dynamic currency detection via `locale` query parameter
    - **Market Adaptation**: Default amounts adjust per market (1000 EGP = 250 SAR = 920 AED = 75 KWD)
    - **Keyboard Listener**: Automatically captures number input when widget is in viewport
    - **Natural Placeholders**: Type-flowing effect with market-appropriate amounts in local currency
    - **Cursor Simulation**: Blinking cursor (|) in headline and input field during idle state
    - **Smooth Transitions**: All state changes use Professional Confidence timing (300ms ease-out)
    - **Currency Formatting**: Proper number formatting per locale (Arabic numerals, thousands separators)

3. **Featured Funds Cards**
- Purpose: Showcase admin-selected funds with scoring previews
- Behavior: Hover effects, click navigation to fund profiles
- Content: Fund logos, names, 5-dimensional scores, key metrics
- Source: @kit/ui Card components with app-specific fund data
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: Card hover lift effects, cursor-pointer on clickable areas
  - Loading States: Skeleton screens while fund data loads
  - Error Handling: Failed data loads with retry options, empty state messaging
  - Success Feedback: Smooth navigation to fund profile pages
  - Content Feedback: Loading placeholders, "No featured funds" empty state

4. **Search Interface Component**
- Purpose: Entry point to fund discovery functionality
- Behavior: Autocomplete search with quick filter buttons
- Content: Search input, filter buttons, advanced search link
- Source: @kit/ui Input and Button components with search logic
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: Search input focus, filter button active states
  - Loading States: Search suggestions loading, autocomplete spinner
  - Error Handling: No results handling, search error recovery
  - Success Feedback: Successful search navigation, filter selection feedback
  - Form Feedback: Search validation, placeholder text, clear button

5. **How It Works Section**
- Purpose: 5-dimensional analysis methodology explanation
- Behavior: Static informational content with visual icons
- Content: 5 scoring dimensions with descriptions and icons
- Source: App-specific content with @kit/ui typography and icons
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: N/A (informational content)
  - Loading States: N/A (static content)
  - Error Handling: N/A (static content)
  - Success Feedback: N/A (informational content)
  - Accessibility: Proper heading hierarchy, alt text for icons

6. **Trust Building Section**
- Purpose: Credibility establishment and transparency messaging
- Behavior: Static content with emphasis on methodology transparency
- Content: Trust indicators, data sources, no-conflict messaging
- Source: App-specific content with @kit/ui typography
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: N/A (informational content)
  - Loading States: N/A (static content)
  - Error Handling: N/A (static content)
  - Success Feedback: N/A (informational content)
  - Accessibility: Proper semantic markup, readable contrast ratios

7. **CTA Section**
- Purpose: Final conversion opportunity with clear action paths
- Behavior: Primary and secondary button actions
- Content: CTA buttons leading to fund exploration and recommendations
- Source: @kit/ui Button components with app-specific routing
- **MANDATORY FEEDBACK DOCUMENTED:**
  - Interactive States: Button hover effects, active states, cursor-pointer
  - Loading States: Navigation loading indicators
  - Error Handling: Failed navigation handling
  - Success Feedback: Smooth transitions to target pages
  - Accessibility: Proper button labeling, keyboard navigation

---

## Feedback Patterns Summary

### System-Wide Feedback Compliance
✅ **Interactive Elements**: All clickable elements have cursor-pointer and hover states
✅ **Action Components**: All buttons have loading, success, and error states  
✅ **Data Components**: Featured funds have loading skeletons and empty states
✅ **Form Components**: Calculator widget has validation, error messaging, and success feedback
✅ **Navigation**: All nav elements have active states and transition feedback
✅ **Accessibility**: All components have proper focus management and screen reader support

---

## Page Appearance

### Page Appearance

### Visual Treatment
**Sophisticated Gradient Mesh with Scroll Coherence**: Dynamic background treatment that evolves during scroll experience

**Background System**: 
- **Base Layer**: Sophisticated blue-teal gradient mesh from design system
- **Opacity Management**: 5-10% opacity maintaining excellent content readability
- **Position**: Top-right corner radiating down with subtle parallax effect
- **Scroll Interaction**: Gentle parallax movement (0.3x scroll speed) for depth
- **Performance**: CSS transform-based for GPU acceleration

**Scroll-Aware Visual Coherence:**
- **Navigation Background**: Transparent → Solid transition with subtle shadow
- **Section Backgrounds**: Consistent gradient mesh treatment throughout
- **Content Contrast**: Maintains optimal readability at all scroll positions
- **Animation Consistency**: All scroll animations use Professional Confidence timing (300ms ease-out)

**Reasoning**: Creates atmospheric depth supporting the "Transparent Clarity" aesthetic while maintaining excellent content readability. The scroll-aware system ensures visual coherence throughout the user journey, with subtle parallax effects adding sophistication without distraction.

### Atmosphere
Visual treatment creates sense of sophisticated transparency and trustworthiness, with the gradient mesh suggesting data visualization and analytical depth. The scroll-coherent system maintains this atmosphere consistently, with navigation and content transitions reinforcing the professional, trustworthy feeling appropriate for financial decision-making.

---

## Responsive Behavior

### Mobile (< 768px)
- **Layout changes**: Hero widget stacks vertically, navigation becomes hamburger menu
- **Hidden elements**: Some secondary trust indicators may be condensed
- **Navigation**: Slide-out drawer menu with smooth animation
- **Priority**: Calculator widget remains prominent, CTAs maintain visibility

### Tablet (768px - 1024px)
- **Layout**: Hero widget maintains side-by-side layout, featured funds in 2-column grid
- **Changes**: Navigation remains horizontal, content spacing optimized for tablet

### Desktop (> 1024px)
- **Layout**: Full desktop layout with prominent hero widget positioning
- **Features**: Featured funds in 3-column grid, full navigation menu visible

---

## Accessibility Notes

### Page-Specific Considerations
- **Heading hierarchy**: H1 for main headline, H2 for section headers, H3 for subsections
- **Focus management**: Logical tab order through hero widget, navigation, and CTAs
- **Images**: Alt text for all icons and visual elements (when added)
- **Keyboard navigation**: All interactive elements accessible via keyboard
- **Screen reader**: Proper ARIA labels for calculator widget and form elements

---

## Content Status

### Content We Have
- Logo (present)
- Primary CTAs: "Explore Funds" (`t('landing.cta.explore')`), "Get Recommendations" (`t('landing.cta.recommend')`)
- Translation key structure defined for all text elements
- 5-dimensional scoring methodology content
- Interactive calculator logic and behavior

### Content Missing (Designed with Empty States)
- Hero headline/subheadline (designed with translation key placeholders)
- Hero background image/visual (designed with gradient mesh fallback)
- Featured funds data (designed with empty state showing admin contact message)
- Detailed methodology content (designed with placeholder sections and "Coming Soon" messaging)

### Empty State Approach
Missing content handled with professional placeholder messaging using translation keys, maintaining page structure while clearly indicating content areas that need population.

---

## System Coherence Check

✅ **Colors**: Uses sophisticated blue-teal palette from design system consistently
✅ **Typography**: IBM Plex Sans Arabic/Sans for bilingual sophistication
✅ **Spacing**: Generous Clarity (8px base unit) for Arabic text spacing needs
✅ **Motion**: Professional Confidence timing for all animations and transitions
✅ **Aesthetic**: Aligns with Transparent Clarity direction - crystal-clear information architecture
✅ **Components**: Uses appropriate @kit/ui components with @snduk/style tokens
✅ **Multi-App**: Maintains coherence with overall SNDUK platform design

---

## System Rules Compliance

✅ **Text Handling**: All text uses translation functions (no hardcoded strings)
✅ **Translation Keys**: All text has proper translation keys defined with Arabic-first approach
✅ **Component Feedback**: All interactive elements have mandatory feedback patterns documented
✅ **Loading States**: All action components have loading indicators and skeleton screens
✅ **Error Handling**: All components handle error states gracefully with recovery options
✅ **Accessibility**: Meets WCAG AA compliance requirements from rules.md
✅ **Performance**: Follows asset optimization and bundle size requirements
✅ **Styling Rules**: Uses design system tokens and follows responsive patterns

**Translation Keys Used:**
- `t('landing.hero.headline')` - Main hero headline
- `t('landing.hero.subheadline')` - Hero description
- `t('landing.cta.explore')` - Primary CTA button
- `t('landing.cta.recommend')` - Secondary CTA button
- `t('landing.widget.amount_label')` - Calculator amount label
- `t('landing.widget.period_label')` - Calculator time period label
- `t('landing.widget.calculate')` - Calculate button
- `t('landing.search.placeholder')` - Search input placeholder
- `t('landing.how_it_works.title')` - Methodology section title
- `t('landing.scores.performance')` - Performance score label
- `t('landing.scores.risk')` - Risk assessment label
- `t('landing.scores.cost')` - Cost analysis label
- `t('landing.scores.stability')` - Stability check label
- `t('landing.scores.diversification')` - Diversification label

**Multi-Currency Localization Keys:**
- `t('currency.{locale}.code')` - Dynamic currency codes (EGP, SAR, AED, KWD, BHD, etc.)
- `t('currency.{locale}.symbol')` - Currency symbols (ج.م, ر.س, د.إ, د.ك, د.ب, etc.)
- `t('currency.{locale}.name')` - Full currency names (Egyptian Pound, Saudi Riyal, etc.)
- `t('landing.widget.calculating', { currency })` - "Calculating your potential in {currency}..."
- `t('landing.results.smart_fund', { amount, currency })` - "Smart Fund: +12.5% → {amount} {currency}"
- `t('landing.results.average_fund', { amount, currency })` - "Average Fund: +3.2% → {amount} {currency}"
- `t('landing.results.bank_savings', { amount, currency })` - "Bank Savings: +0.8% → {amount} {currency}"

**Query Parameter Integration:**
- **URL Pattern**: `/?lang=ar&locale=eg` (Egypt), `/?lang=ar&locale=sa` (Saudi), `/?lang=ar&locale=ae` (UAE)
- **Currency Detection**: Automatic currency selection based on `locale` parameter
- **Fallback Strategy**: Defaults to EGP if locale not recognized or parameter missing
- **Market Adaptation**: Default investment amounts adjust per market economic context

**System Rules Reference:**
- Rules file: `.repertoire/pages/web/rules.md`
- All implementation follows documented system traits and Arabic-first design principles

---

## Component Breakdown

### Navigation Component (Auth-State Aware)
- **Purpose**: Provide consistent navigation across platform with authentication awareness
- **Behavior**: Shows different menu items based on user authentication state
- **Content**: Logo, main navigation links, authentication buttons or user menu
- **Edge Cases**: Handles authentication state changes, mobile menu overflow, dropdown positioning
- **State Management**: Responds to authentication context, maintains active page indication

### Hero Calculator Widget
- **Purpose**: Demonstrate immediate value through sophisticated typing interaction, investment calculation, and multi-currency localization
- **Behavior**: Natural typing UX with elegant loading, animated results display, and dynamic currency adaptation
- **Content**: Smart input with type-flowing placeholders, time period selector, currency-aware calculation results with comparison
- **Edge Cases**: 
  - **Non-numeric Input**: Gentle shake animation with helpful message "Numbers only, please"
  - **Out of Range**: Currency-specific range validation with guidance (e.g., "Try amounts between 100 and 1,000,000 SAR")
  - **Calculation Errors**: Graceful fallback with static example results in appropriate currency
  - **Mobile Touch**: Touch-optimized with larger targets, haptic feedback, and currency-aware keyboards
  - **Keyboard Navigation**: Full accessibility with tab order, screen reader support, and currency announcements
  - **Unsupported Locale**: Graceful fallback to EGP with user notification
- **State Management**: 
  - **Idle State**: Type-flowing placeholder animation with market-appropriate amounts and currency
  - **Active State**: Real cursor, live input, keyboard listener activation with currency formatting
  - **Loading State**: Elegant calculation animation with localized currency context
  - **Results State**: Staggered reveal with color-coded performance comparison in local currency
  - **Error State**: Gentle feedback with recovery guidance and currency-specific validation

**Enhanced UX Specifications:**
- **Multi-Currency Type-Flowing**: Idle animation cycles through market-appropriate amounts:
  - **Egypt (EGP)**: "1000" → "5000" → "10000" → "25000" 
  - **Saudi (SAR)**: "250" → "1250" → "2500" → "6250"
  - **UAE (AED)**: "920" → "4600" → "9200" → "23000"
  - **Kuwait (KWD)**: "75" → "375" → "750" → "1875"
- **Currency Detection**: Automatic locale detection via query parameter with fallback strategy
- **Cursor Simulation**: Blinking cursor (|) in both headline "[X|]" and input field at 40% opacity during idle
- **Keyboard Listener**: Global number key capture when widget is in viewport (non-intrusive)
- **Natural Transitions**: All state changes use Professional Confidence timing (300ms ease-out)
- **Loading Animation**: Sophisticated spinner with localized "⟳ Calculating your potential in {currency}..." text
- **Results Stagger**: Performance comparison reveals with 100ms delays between items, currency-formatted
- **Number Formatting**: Proper locale-specific formatting (Arabic numerals, thousands separators, currency symbols)

### Featured Funds Cards
- **Purpose**: Showcase selected funds with scoring system preview
- **Behavior**: Interactive cards with hover effects and navigation to fund profiles
- **Content**: Fund information, logos, 5-dimensional scores, key performance metrics
- **Edge Cases**: Empty state when no featured funds, failed data loading, missing fund logos
- **State Management**: Loading states for fund data, error handling for failed requests

### Search Interface Component
- **Purpose**: Provide entry point to comprehensive fund discovery
- **Behavior**: Search input with autocomplete and quick filter options
- **Content**: Search field, filter buttons, advanced search link
- **Edge Cases**: No search results, search API failures, autocomplete loading
- **State Management**: Search state, filter selections, autocomplete suggestions

### How It Works Section
- **Purpose**: Explain 5-dimensional analysis methodology for transparency
- **Behavior**: Static informational content with visual hierarchy
- **Content**: Five scoring dimensions with descriptions and supporting icons
- **Edge Cases**: N/A (static content)
- **State Management**: N/A (static informational content)

### Trust Building Section
- **Purpose**: Establish credibility through transparency and methodology openness
- **Behavior**: Static content emphasizing platform trustworthiness
- **Content**: Trust indicators, data source transparency, conflict-free positioning
- **Edge Cases**: N/A (static content)
- **State Management**: N/A (static informational content)

### CTA Section
- **Purpose**: Provide clear conversion paths to core platform functionality
- **Behavior**: Primary and secondary call-to-action buttons with navigation
- **Content**: Action buttons leading to fund exploration and recommendation questionnaire
- **Edge Cases**: Navigation failures, authentication requirements for certain actions
- **State Management**: Navigation loading states, authentication checks

---

## Component Interactions

### Cross-Component Dependencies
- **Navigation ↔ Auth State**: Navigation component updates based on user authentication
- **Calculator Widget ↔ CTA Section**: Calculator results influence CTA prominence and messaging
- **Search Interface ↔ Navigation**: Search actions navigate to funds page with pre-applied filters
- **Featured Funds ↔ Navigation**: Fund card clicks navigate to individual fund profile pages

### State Sharing
- **Authentication State**: Shared between Navigation and CTA components for personalized messaging
- **Search State**: Search interface can pre-populate funds page filters
- **Calculator Results**: May influence CTA messaging and recommendation flow entry

---

## Interaction Patterns

### Page-Level Interactions

#### Navigation Patterns
- **Entry**: Users arrive from SEO, social media, or direct marketing campaigns
- **Exit**: Primary exits to fund exploration, recommendation questionnaire, or authentication
- **Internal navigation**: Smooth scroll to sections, progressive disclosure of information

#### Scroll Behavior
- **Scroll triggers**: Sophisticated scroll-based animations maintaining system coherence
- **Sticky elements**: Navigation with scroll-aware styling changes
- **Scroll restoration**: Maintains scroll position on back navigation
- **System Coherence on Scroll**: Comprehensive scroll interaction system

**Enhanced Scroll System Specifications:**

**Navigation Scroll Coherence:**
- **Scroll State 0-100px**: Full navigation with transparent background
- **Scroll State 100px+**: Navigation background becomes solid with subtle shadow
- **Scroll Transition**: Smooth 300ms transition using Professional Confidence timing
- **Logo Treatment**: Maintains consistent branding throughout scroll states

**Section Entry Animations:**
- **Hero Section**: Immediate visibility (no animation delay)
- **Problem Section**: Fade-up animation triggered at 20% viewport entry
- **Solution Section**: Staggered reveal of 5-dimensional icons (100ms delays)
- **Featured Funds**: Cards animate in with subtle scale and fade (150ms stagger)
- **Trust Building**: Fade-up with slight delay for emphasis
- **CTA Section**: Prominent entrance animation to reinforce conversion

**Calculator Widget Scroll Behavior:**
- **In Viewport**: Keyboard listener active, type-flowing animation continues
- **Out of Viewport**: Keyboard listener pauses, maintains last state
- **Re-entry**: Smooth state restoration without jarring transitions
- **Mobile Scroll**: Touch-optimized with reduced motion for performance

**Scroll Performance Optimization:**
- **Intersection Observer**: Efficient viewport detection for animations
- **Transform-based Animations**: GPU-accelerated for smooth performance
- **Reduced Motion Support**: Respects user accessibility preferences
- **Mobile Optimization**: Lighter animations for MENA market mobile performance

### Component Interactions

#### Navigation Component (Auth-State Aware)
- **Hover states**: Menu item background color changes with scroll-aware contrast adjustments
- **Focus states**: Keyboard focus rings with high contrast maintained across scroll states
- **Active states**: Current page indication with subtle underline, consistent across scroll positions
- **Loading states**: Page transition indicators with scroll-position awareness
- **Error states**: Graceful handling of navigation failures with consistent positioning
- **Scroll States**: 
  - **Top Position (0-100px)**: Transparent background, full logo, expanded menu items
  - **Scrolled Position (100px+)**: Solid background with shadow, optimized spacing
  - **Transition**: Smooth 300ms Professional Confidence timing for all state changes
  - **Mobile Scroll**: Hamburger menu maintains accessibility throughout scroll

#### Hero Calculator Widget
- **Hover states**: Button hover effects with Professional Confidence timing, consistent across scroll positions
- **Focus states**: Input field focus with border color changes, maintained visibility during scroll
- **Active states**: Button press feedback with subtle scale animation, scroll-position aware
- **Loading states**: Calculation spinner with branded styling, consistent positioning
- **Error states**: Input validation errors with clear messaging, scroll-aware positioning
- **Scroll Integration**:
  - **In Viewport**: Full keyboard listener activation, type-flowing animation active
  - **Partially Visible**: Reduced animation intensity, maintained functionality
  - **Out of Viewport**: Keyboard listener paused, state preserved for re-entry
  - **Mobile Scroll**: Touch-optimized with reduced motion for performance
  - **Viewport Re-entry**: Smooth state restoration without jarring transitions

#### Featured Funds Cards
- **Hover states**: Card lift effect with shadow enhancement, scroll-position aware depth
- **Focus states**: Keyboard focus outline maintaining visibility across scroll positions
- **Active states**: Click feedback with subtle scale animation, consistent timing
- **Loading states**: Skeleton screens maintaining card layout, scroll-coherent styling
- **Error states**: Error cards with retry options, consistent with scroll system
- **Scroll Animation**:
  - **Entry Trigger**: Animation starts when 20% of card enters viewport
  - **Stagger Pattern**: 150ms delay between cards for elegant reveal
  - **Animation Type**: Fade-up with subtle scale (0.95 → 1.0) using Professional Confidence timing
  - **Performance**: Transform-based animations for smooth scroll performance
  - **Mobile Optimization**: Reduced animation complexity for MENA market mobile performance

#### Search Interface Component
- **Hover states**: Search input and filter button hover effects
- **Focus states**: Search input focus with clear visual indication
- **Active states**: Filter button selection with color and state changes
- **Loading states**: Autocomplete loading spinner and suggestion loading states
- **Error states**: Search error handling with clear user guidance

---

## State Management

### Page State
- **Initial state**: Clean landing page with all components in default state
- **State transitions**: Progressive engagement through scroll and interaction
- **State persistence**: Minimal - calculator inputs may persist during session

### User Actions
- **Primary actions**: Calculate investment potential, explore funds, get recommendations
- **Secondary actions**: Search funds, navigate to authentication, browse featured funds
- **Action feedback**: All actions provide immediate visual feedback and clear next steps

---

## Special Considerations

### App-Specific Features
- **Arabic-First Design**: True RTL layout thinking with scroll-aware text rendering
- **Cultural Sensitivity**: Respectful messaging for MENA market financial decisions
- **Mobile Optimization**: MENA market mobile-first approach with scroll-optimized touch interactions
- **SEO Optimization**: Structured data and meta tags with scroll-based content discovery
- **Multi-Currency Localization**: Dynamic currency support via query parameters for regional expansion
- **Enhanced UX Innovation**: 
  - **Sophisticated Typing Interface**: Natural cursor simulation with type-flowing placeholders
  - **Scroll Coherence System**: Comprehensive scroll-aware visual and interaction consistency
  - **Performance Optimization**: GPU-accelerated animations with mobile-optimized fallbacks
  - **Accessibility Integration**: Reduced motion support with scroll-aware focus management
  - **Regional Adaptation**: Market-specific currency, amounts, and cultural considerations

**Multi-Currency System Specifications:**
- **Supported Markets**: Egypt (EGP), Saudi Arabia (SAR), UAE (AED), Kuwait (KWD), Bahrain (BHD)
- **URL Pattern**: `/?lang=ar&locale={country_code}` (eg, sa, ae, kw, bh)
- **Currency Detection**: Automatic locale-based currency selection with graceful fallbacks
- **Market Adaptation**: Investment amounts, ranges, and examples appropriate for each market's economic context
- **Cultural Localization**: Currency symbols, number formatting, and financial messaging per market
- **Performance**: Efficient currency switching without page reload, cached exchange rate context

### Cross-App Integration
- **Shared Design System**: Scroll patterns consistent with admin panel and platform applications
- **Navigation Coherence**: Landing page scroll behavior establishes patterns used throughout platform
- **Authentication Flow**: Seamless integration with scroll-aware authentication state management
- **Performance Standards**: Scroll system sets performance benchmarks for other platform pages

### Unique Aspects
- **Interactive Value Demonstration**: Calculator widget with sophisticated typing UX differentiates from static competitors
- **Methodology Transparency**: Open approach to scoring algorithms with scroll-enhanced presentation
- **No-Conflict Positioning**: Clear messaging about platform independence with consistent scroll reinforcement
- **Egyptian Market Focus**: Specialized content and cultural considerations with scroll-optimized mobile performance
- **Scroll Innovation**: Advanced scroll coherence system creating premium user experience

### Edge Cases
- **No Featured Funds**: Professional empty state with scroll-consistent styling
- **Calculator API Failure**: Graceful degradation with scroll-aware error positioning
- **Authentication State Changes**: Smooth navigation updates with scroll-position preservation
- **Mobile Performance**: Scroll system optimized for slower MENA market mobile connections
- **Reduced Motion Preferences**: Comprehensive accessibility support with scroll-aware alternatives
- **Viewport Size Changes**: Responsive scroll behavior adapting to orientation and size changes
- **Multi-Currency Edge Cases**:
  - **Unsupported Locale**: Graceful fallback to EGP with user notification
  - **Invalid Query Parameters**: Default to Arabic/Egypt with proper error handling
  - **Currency API Failure**: Static currency data fallback with cached exchange rates
  - **Mixed Language/Currency**: Intelligent detection and correction (e.g., English + SAR → Arabic + SAR)
  - **Mobile Currency Input**: Currency-aware keyboard types and input validation per market

### State Management
- **Authentication Awareness**: All components respond to user login state with scroll-position context
- **Search State Persistence**: Search queries carry over to funds discovery with scroll restoration
- **Calculator State**: Investment calculations persist during session with scroll-aware state management
- **Navigation State**: Active page indication and scroll position maintained across navigation
- **Scroll Performance**: Intersection Observer-based system with efficient animation management
- **Search State Persistence**: Search queries may carry over to funds discovery page
- **Calculator State**: Investment calculations persist during session for user reference
- **Navigation State**: Active page indication and breadcrumb context maintenance

---

## Notes

**Design Philosophy Integration**: This landing page successfully establishes the "Transparent Clarity" aesthetic through clean information hierarchy, interactive value demonstration, and methodology transparency. The "Even Forced" interaction philosophy ensures consistent feedback across all interactive elements, with the enhanced scroll coherence system maintaining this consistency throughout the user journey.

**Cultural Authenticity**: Arabic-first design approach evident in spacing decisions, typography choices, and respectful messaging tone appropriate for Egyptian financial decision-making context. The scroll system respects cultural reading patterns and interaction preferences.

**Conversion Optimization**: Multiple conversion paths accommodate different user preferences - immediate exploration vs. personalized recommendations - while maintaining clear value proposition throughout the scroll experience.

**Technical Innovation**: The sophisticated typing interface with cursor simulation and type-flowing placeholders creates a premium, memorable first impression. The comprehensive scroll coherence system ensures visual and interaction consistency that differentiates SNDUK from competitors. The multi-currency localization system enables seamless regional expansion while maintaining cultural authenticity.

**Performance Excellence**: All scroll animations are GPU-accelerated with mobile optimization for MENA market performance. Intersection Observer-based system ensures efficient resource usage while maintaining smooth user experience. Currency switching is optimized for instant response without page reloads.

**Regional Expansion Ready**: The multi-currency system via query parameters enables immediate market entry across MENA region with proper cultural and economic adaptation. Each market receives appropriate investment amounts, currency formatting, and cultural messaging while maintaining consistent brand experience.

**Accessibility Leadership**: Comprehensive reduced motion support with scroll-aware focus management ensures inclusive experience for all users, exceeding WCAG AA requirements.

**Technical Considerations**: All components designed with feature flag awareness and progressive enhancement, allowing for graceful degradation and future feature additions without breaking existing functionality.

**Future Enhancements**: Page structure accommodates future additions like testimonials, press coverage, or advanced calculator features without requiring redesign of core layout or interaction patterns.
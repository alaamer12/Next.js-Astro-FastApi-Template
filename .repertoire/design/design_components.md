# Design Components - SNDUK Interaction Vocabulary

**Aesthetic Direction**: Transparent Clarity
**Interaction Philosophy**: Even Forced
**Created**: January 12, 2026

---

## Component Behavior Philosophy

SNDUK uses a distinctive **"Financial Confidence"** interaction language that builds trust through sophisticated, culturally-aware behaviors. Every component respects Arabic-first design patterns while providing premium differentiation that adds genuine value.

### Core Principles
1. **Cultural Authenticity**: All interactions respect Arabic reading patterns and cultural preferences
2. **Financial Gravitas**: Behaviors appropriate for serious financial decision-making
3. **Transparent Feedback**: Every action provides clear, honest communication
4. **Premium Value**: Enhanced experiences that justify subscription costs
5. **Edge Case Resilience**: Graceful handling of real-world scenarios

---

## Toast & Notification System

### "Financial Confidence" Toast Behaviors

**Stacking System (Critical for Financial Platform):**
- **Maximum Visible**: 3 toasts simultaneously (prevents cognitive overload)
- **Overflow Handling**: 4th toast pushes oldest out with fade-dissolve animation
- **Priority System**: Financial errors always take precedence over success messages
- **Position**: Top-right for LTR, Top-left for RTL (respects Arabic reading)

**Toast Types & Timing:**
- **Success**: 4 seconds auto-dismiss with gentle fade-out
- **Warning**: 6 seconds auto-dismiss with amber accent
- **Error**: Manual dismiss only (financial errors require acknowledgment)
- **Info**: 5 seconds auto-dismiss with subtle blue accent

**Distinctive Animations:**
- **Entrance**: Slide-in with gentle bounce (0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55))
- **Stacking**: New toasts push existing ones down with elastic easing
- **Dismissal**: Fade-out with scale-down (0.3s ease-out)
- **Premium Enhancement**: Subtle glow borders on success toasts

### Edge Case: Multiple Error Scenario
**Scenario**: 5 fund comparison errors occur simultaneously

**Behavior**:
```
Toast 1: "صندوق الأهلي - خطأ في البيانات" (Manual dismiss, highest priority)
Toast 2: "صندوق مصر - فشل في التحميل" (Manual dismiss)  
Toast 3: "صندوق CIB - انتهت صلاحية البيانات" (Manual dismiss)
[Toasts 4 & 5 queue and appear as user dismisses others]
```

**Implementation**:
- Error queue maintains order of occurrence
- User sees "2 more errors" indicator on visible toasts
- Dismissing one toast triggers next in queue with smooth transition
- All errors logged for support purposes

---

## Form & Input Components

### "Arabic-First Intelligence" Form Behaviors

**Validation Philosophy:**
- **Timing**: Validates on blur, not on keystroke (respects user focus)
- **Grouping**: Related errors group visually with connecting amber lines
- **Messaging**: Culturally appropriate Arabic tone - "يرجى التحقق من" not "خطأ"
- **Recovery**: Clear guidance on how to fix each error

**Input States (All Documented):**
- **Default**: Clean border, proper Arabic text spacing
- **Focus**: Smooth border transition to primary teal (0.2s ease-out)
- **Valid**: Subtle green checkmark with calligraphy-style flourish
- **Error**: Amber crescent indicator with gentle shake (0.3s)
- **Loading**: Elegant spinner positioned for RTL/LTR
- **Disabled**: 50% opacity with clear visual indication

**Premium Form Enhancements:**
- **Enhanced Tooltips**: Detailed explanations with soft shadow bloom
- **Smart Suggestions**: Auto-complete for fund names with smooth dropdown
- **Advanced Validation**: Real-time fund data validation

### Edge Case: Investment Questionnaire with 8 Validation Errors

**Scenario**: User submits questionnaire with multiple invalid fields

**Behavior**:
1. First 3 errors show immediately with amber crescents
2. Progress indicator shows "3 of 8 fields completed"
3. Remaining errors appear as user fixes initial ones
4. Success animation when all fields valid
5. Form enables submit only when all validations pass

**Implementation**:
- Error state management tracks all validation issues
- Visual feedback prioritizes most critical errors first
- Success states provide positive reinforcement
- Form submission disabled until all errors resolved

---

## Fund Card Components

### "Financial Gravitas" Data Behaviors

**Loading States (Distinctive Approach):**
- **Skeleton Animation**: Shimmer moves in Arabic reading direction (RTL)
- **Data Population**: Numbers count up from 0 to actual value (0.8s duration)
- **Error State**: Card gently shakes (0.3s) then shows amber warning border
- **Premium Cards**: Enhanced loading with progress circles for each metric

**Interaction States:**
- **Default**: Clean card with subtle shadow, clear hierarchy
- **Hover**: Reveals data preview strip sliding up from bottom
- **Premium Hover**: Additional geometric border pattern with gentle pulse
- **Loading**: Expanding concentric circles mirroring fund's risk level
- **Error**: Amber border with retry mechanism
- **Selected**: Teal border with checkmark for comparison selection

**Data Update Behaviors:**
- **Number Changes**: Cascade animation with brief teal highlight
- **Status Changes**: Smooth color transitions for risk level indicators
- **Premium Updates**: Enhanced transitions with subtle glow effects

### Edge Case: 20 Fund Cards Loading Simultaneously

**Scenario**: User loads fund discovery page with many results

**Behavior**:
1. Cards load in staggered waves (5 cards every 0.2s)
2. Failed cards show error state without disrupting successful ones
3. "Load More" button appears: "عرض 15 صندوق إضافي"
4. Individual retry mechanism for failed cards only
5. Loading progress indicator shows overall completion

**Implementation**:
- Staggered loading prevents UI freeze
- Error isolation maintains partial functionality
- Progressive loading with clear user control
- Individual card error recovery

---

## Comparison System Components

### "Intelligent Stacking" Behaviors

**Add to Compare Animation:**
- Fund card duplicates and shrinks as it flies to comparison bar
- Visual connection line shows relationship
- Comparison counter updates with smooth number transition
- Maximum 5 funds with clear limit indication

**Comparison Bar Behaviors:**
- **Fund Thumbnails**: Connected with relationship lines
- **Remove Action**: Card dissolves into particles forming performance curve
- **Full Comparison**: Sophisticated table morph transition
- **Save Comparison**: Premium feature with elegant save animation

**Edge Case: Comparison Limit Reached**

**Scenario**: User tries to add 6th fund to comparison

**Behavior**:
1. Gentle shake animation on comparison bar
2. Toast appears: "الحد الأقصى 5 صناديق للمقارنة"
3. Option to replace existing fund with new selection
4. Clear visual indication of which fund would be replaced

---

## Chart & Data Visualization Components

### "Numbers That Matter" Interactions

**Chart Loading Behaviors:**
- **Data Points**: Grow from baseline like financial growth
- **Staggered Timing**: Creates rhythm (0.1s intervals)
- **Premium Charts**: Interactive depth with z-axis transitions
- **Time Periods**: Sliding highlight moves like liquid mercury

**Interaction States:**
- **Hover**: Contextual data cards with soft shadow bloom
- **Mobile Touch**: Long press reveals detailed tooltip
- **No Data**: Elegant empty state with geometric pattern
- **Partial Data**: Dotted lines with contextual tooltips
- **Data Updates**: Smooth transitions with brief highlights

### Edge Case: Chart Data Update During User Interaction

**Scenario**: User hovering on chart when new data arrives

**Behavior**:
1. Maintains current hover state during update
2. Smooth transition to new data values
3. Brief highlight on changed values
4. Tooltip updates with new information
5. No disruption to user's current interaction

---

## Navigation Components

### "Cultural Flow" Navigation Patterns

**Arabic-First Behaviors:**
- **Menu Expansion**: Flows from right edge in Arabic, left in English
- **Breadcrumbs**: Right-to-left flow with Arabic separators (‹)
- **Active States**: Underline flows in culturally appropriate direction
- **Mobile Menu**: Respects Arabic thumb zones

**Navigation States:**
- **Default**: Clean typography with proper Arabic spacing
- **Hover**: Subtle background shift with scale (1.02x)
- **Active**: Teal underline with smooth slide animation
- **Focus**: Prominent ring for keyboard navigation
- **Premium**: Gold accent threading through elements

### Edge Case: Language Switch During Form Completion

**Scenario**: User switches from Arabic to English mid-form

**Behavior**:
1. Form data preserved during transition
2. Validation messages smoothly transition to new language
3. Layout flows from RTL to LTR with wave animation
4. No data loss or form reset
5. User position maintained in form

---

## Modal & Overlay Components

### "Respectful Interruption" Behaviors

**Modal Stack Management:**
- **Maximum Stack**: 3 modals with increasing backdrop blur
- **Mobile Adaptation**: Full-screen on small devices
- **Keyboard Navigation**: Focus trap with ESC to close
- **Arabic Layout**: Content flows RTL with appropriate close button position

**Modal States:**
- **Entrance**: Fade + scale animation (0.3s ease-out)
- **Backdrop**: Semi-transparent with blur effect
- **Dismissal**: Click outside, ESC key, or close button
- **Premium**: Enhanced styling with gradient borders

### Edge Case: Multiple Modals with Form Data

**Scenario**: User opens fund details modal, then comparison modal

**Behavior**:
1. Previous modal dims but remains in stack
2. New modal appears with increased backdrop blur
3. Form data preserved in background modals
4. Closing top modal returns to previous state
5. ESC key closes top modal only

---

## Premium Feature Components

### "Subscription Elegance" Behaviors

**Premium Feature Reveals:**
- **Teaser Animation**: Blurred preview sharpens on hover (0.5s)
- **Upgrade Prompt**: Elegant slide-up from bottom
- **Premium Badge**: Subtle breathing animation (3s cycle)
- **Border Animation**: Gentle gradient rotation (20s cycle)

**Premium States:**
- **Badge Pulse**: Barely perceptible breathing effect
- **Enhanced Shadows**: Multi-layered depth
- **Glow Effects**: Subtle hover enhancements
- **Exclusive Content**: Smooth accordion reveals

### Edge Case: Premium User Downgrades Mid-Session

**Scenario**: Premium subscription expires during active session

**Behavior**:
1. Premium features gracefully disable with fade-out
2. Gentle notification: "انتهت صلاحية الاشتراك المميز"
3. Premium data remains visible but becomes read-only
4. Upgrade prompts appear with "restore access" messaging
5. No harsh interruption of user workflow

---

## Error Handling & Recovery Components

### "Trust Building" Error Recovery

**Network Error Behaviors:**
- **Offline Detection**: Gentle notification with cultural appropriate messaging
- **Auto-Retry**: Exponential backoff with visual countdown
- **Cached Data**: Shows last known data with timestamp
- **Reconnection**: Success animation when restored

**API Error Handling:**
- **Rate Limiting**: Graceful degradation with explanation
- **Calculation Errors**: Fallback to last known good data
- **Partial Failures**: Shows available data with clear indicators
- **Support Access**: Easy help contact for persistent errors

### Edge Case: Multiple Simultaneous API Failures

**Scenario**: Fund data, news, and calculation APIs all fail

**Behavior**:
1. System prioritizes critical data (fund prices) over nice-to-have (news)
2. Shows partial interface with clear unavailability indicators
3. Queues failed requests for automatic retry
4. Provides manual refresh for each failed section
5. Maintains user workflow with available data

---

## Implementation Guidelines

### CSS Classes for Component States

```css
/* Toast System */
.toast-enter { /* Slide-in with bounce */ }
.toast-stack { /* Stacking behavior */ }
.toast-premium { /* Premium glow border */ }

/* Form Components */
.input-focus-ar { /* Arabic-aware focus states */ }
.validation-group { /* Error grouping */ }
.form-premium { /* Enhanced form styling */ }

/* Fund Cards */
.card-hover-preview { /* Data preview strip */ }
.card-loading-ar { /* RTL shimmer animation */ }
.card-premium-border { /* Geometric pattern */ }

/* Navigation */
.nav-flow-ar { /* Arabic navigation flow */ }
.nav-active-ar { /* RTL active states */ }
.nav-premium { /* Gold accent threading */ }
```

### Animation Timing Constants

```css
:root {
  /* SNDUK-specific timings */
  --toast-entrance: 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --card-hover: 0.25s ease-out;
  --form-validation: 0.3s ease-in-out;
  --premium-pulse: 3s ease-in-out infinite;
  --data-count-up: 0.8s ease-out;
  --language-transition: 0.6s ease-in-out;
}
```

---

## Quality Assurance Checklist

### Component Behavior Validation

For every component implementation, verify:

- [ ] **Arabic RTL Support**: All animations flow in correct direction
- [ ] **Premium Differentiation**: Enhanced states provide clear value
- [ ] **Edge Case Handling**: Graceful degradation in failure scenarios
- [ ] **Cultural Sensitivity**: Appropriate messaging and interaction patterns
- [ ] **Financial Context**: Behaviors suitable for serious financial decisions
- [ ] **Performance**: Smooth animations on mobile devices
- [ ] **Accessibility**: Keyboard navigation and screen reader support

### Error Scenario Testing

- [ ] **Multiple Errors**: Stacking and priority handling
- [ ] **Network Issues**: Offline/online transitions
- [ ] **API Failures**: Partial data scenarios
- [ ] **User Interruptions**: Mid-action state preservation
- [ ] **Premium Changes**: Subscription state transitions

---

## Notes

This component behavior system creates SNDUK's distinctive interaction vocabulary that:
- **Builds Financial Confidence** through trustworthy, professional behaviors
- **Respects Arabic Culture** with authentic interaction patterns
- **Provides Premium Value** through meaningful enhancements
- **Handles Edge Cases** gracefully without breaking user workflow
- **Maintains Performance** on devices common in MENA markets

Every component behavior serves the core mission of helping MENA investors make confident financial decisions through transparent, culturally-appropriate interactions.
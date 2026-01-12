# Design Motion & Interactions

**Interaction Philosophy**: Even Forced
**Motion Character**: Professional Confidence
**Created**: January 12, 2026

---

## Motion Philosophy

### Motion Character
**Professional Confidence**: Smooth, purposeful animations that reinforce trust and sophistication without being flashy or distracting from financial data.

### Motion Principles
1. **Purposeful Movement**: Every animation serves a functional purpose - guiding attention, providing feedback, or enhancing understanding
2. **Financial Credibility**: Motion feels professional and trustworthy, appropriate for serious financial decisions
3. **Performance First**: Animations are optimized for performance, especially on mobile devices common in MENA markets
4. **Cultural Sensitivity**: Motion respects Arabic reading patterns and cultural preferences for subtle, respectful interactions

---

## Interaction Philosophy

### Chosen Approach: EVEN FORCED
**Why This Approach:**
Even Forced provides consistent, harmonious feedback across all interaction types - hover, focus, scroll, and system events. This creates a unified experience that builds trust through predictable, professional responses.

**What This Means:**
- **Consistent Feedback**: All interactive elements provide clear, immediate feedback
- **Harmonious Feel**: Interactions feel unified and intentional across the platform
- **Accessibility First**: Strong focus indicators and keyboard navigation support
- **Premium Enhancement**: Premium users get enhanced interaction feedback

---

## System-Wide Component Behaviors

### Buttons
- **Hover**: Subtle background color shift (0.2s ease-out) + slight scale (1.02x)
- **Focus**: Prominent teal ring (2px) with subtle glow effect
- **Active**: Quick scale down (0.95x) for 0.1s, then return
- **Premium**: Enhanced shadow and subtle gradient shift
- **Reasoning**: Professional feedback that builds confidence in financial actions

### Form Inputs
- **Focus**: Smooth border color transition to primary teal (0.2s ease-out)
- **Error**: Gentle shake animation (0.3s) + red border transition
- **Success**: Subtle green checkmark fade-in + border color change
- **Loading**: Elegant spinner with teal color, positioned appropriately for RTL/LTR
- **Reasoning**: Clear feedback for financial data entry builds trust

### Cards & Data Containers
- **Hover**: Subtle elevation increase (shadow transition 0.3s ease-out)
- **Premium Cards**: Enhanced hover with gradient border glow
- **Loading**: Skeleton animation with subtle shimmer effect
- **Data Updates**: Smooth number transitions for changing financial values
- **Reasoning**: Professional presentation of financial information

### Navigation
- **Page Transitions**: Smooth fade transitions (0.2s) to prevent jarring changes
- **Active States**: Teal underline slides in from appropriate direction (RTL/LTR aware)
- **Mobile Menu**: Slide-in animation with backdrop blur (0.3s ease-out)
- **Language Toggle**: Smooth flip animation when switching AR/EN
- **Reasoning**: Seamless navigation builds platform confidence

### Charts & Data Visualization
- **Load Animation**: Data points grow from baseline like financial growth (0.1s stagger)
- **Hover**: Smooth tooltip with contextual data cards and soft shadow bloom
- **Premium**: Enhanced interactivity with smooth zoom, pan, and z-axis transitions
- **Updates**: Smooth transitions when data changes (0.5s ease-out) with brief teal highlights
- **Time Period Selection**: Sliding highlight moves like liquid mercury across periods
- **Reasoning**: Professional data presentation that doesn't distract from financial analysis

### Fund Cards (SNDUK-Specific)
- **Hover**: Reveals data preview strip sliding up from bottom with key metrics
- **Premium Cards**: Additional geometric border pattern with gentle pulse (3s cycle)
- **Loading**: Expanding concentric circles mirroring fund's risk level visualization
- **Data Updates**: Numbers count up from 0 to actual value (0.8s duration) with cascade highlights
- **Error State**: Gentle shake (0.3s) followed by amber warning border
- **Comparison Selection**: Smooth checkmark animation with teal accent
- **Reasoning**: Builds confidence in financial data through sophisticated, trustworthy animations

### Toast System (Financial Platform Specific)
- **Entrance**: Slide-in with gentle bounce (0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55))
- **Stacking**: New toasts push existing ones down with elastic easing
- **Dismissal**: Fade-out with scale-down (0.3s ease-out) for satisfying closure
- **Priority Handling**: Financial errors take precedence with enhanced visual treatment
- **Premium Enhancement**: Subtle glow borders on success toasts
- **Reasoning**: Critical financial notifications need confident, professional presentation

### Comparison System
- **Add to Compare**: Fund card duplicates and shrinks as it flies to comparison bar
- **Visual Connection**: Connecting lines show relationships between compared funds
- **Remove Animation**: Card dissolves into particles forming fund's performance curve
- **Table Morph**: Sophisticated transition from cards to comparison table
- **Reasoning**: Makes complex fund comparison feel intuitive and visually connected

### Premium Features
- **Badge Animation**: Subtle pulse effect on premium badges (2s interval)
- **Border Gradients**: Gentle rotation animation on premium card borders
- **Exclusive Reveals**: Smooth slide-down animation for premium content
- **Upgrade Prompts**: Gentle fade-in, non-intrusive timing
- **Reasoning**: Premium features feel special without being pushy

### Notifications & Feedback
- **Success Messages**: Slide down from top with checkmark animation
- **Error Messages**: Gentle shake + fade in from relevant context
- **Loading States**: Professional spinners and skeleton screens
- **Data Refresh**: Subtle pulse animation on updated elements
- **Reasoning**: Clear system communication builds trust

---

## Animation Specifications

### Timing Functions
- **Standard Ease**: `cubic-bezier(0.4, 0.0, 0.2, 1)` - Professional, smooth
- **Ease Out**: `cubic-bezier(0.0, 0.0, 0.2, 1)` - Natural deceleration
- **Ease In**: `cubic-bezier(0.4, 0.0, 1, 1)` - Gentle acceleration
- **Bounce**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Subtle playfulness (used sparingly)

### Duration Standards
- **Micro Interactions**: 0.1s - 0.2s (button presses, focus states)
- **Standard Transitions**: 0.2s - 0.3s (hover effects, color changes)
- **Content Transitions**: 0.3s - 0.5s (page changes, content reveals)
- **Data Animations**: 0.5s - 1.0s (chart loading, number transitions)

### Performance Considerations
- **GPU Acceleration**: Use `transform` and `opacity` for smooth animations
- **Reduced Motion**: Respect `prefers-reduced-motion` for accessibility
- **Mobile Optimization**: Shorter durations on mobile devices
- **Battery Awareness**: Pause non-essential animations on low battery

---

## Cultural & Accessibility Considerations

### Arabic/RTL Adaptations
- **Direction Awareness**: Slide animations respect RTL reading direction
- **Text Animations**: Account for Arabic text rendering differences
- **Icon Transitions**: Mirror appropriately for RTL layouts
- **Navigation Flow**: Animation directions follow cultural reading patterns

### Accessibility Features
- **Focus Management**: Clear focus indicators with smooth transitions
- **Screen Reader Support**: Animations don't interfere with assistive technology
- **Keyboard Navigation**: Smooth focus transitions between elements
- **Motion Sensitivity**: Respect user preferences for reduced motion

### Premium Accessibility
- **Enhanced Focus**: Premium users get more prominent focus indicators
- **Better Feedback**: Richer haptic and visual feedback for premium interactions
- **Smoother Transitions**: Premium features get slightly enhanced animation quality

---

## Implementation Guidelines

### CSS Custom Properties
```css
:root {
  /* Timing */
  --motion-duration-fast: 0.15s;
  --motion-duration-normal: 0.25s;
  --motion-duration-slow: 0.35s;
  
  /* Easing */
  --motion-ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1);
  --motion-ease-out: cubic-bezier(0.0, 0.0, 0.2, 1);
  --motion-ease-in: cubic-bezier(0.4, 0.0, 1, 1);
  
  /* Premium enhancements */
  --motion-premium-glow: 0 0 20px rgba(var(--primary-rgb), 0.3);
  --motion-premium-scale: 1.02;
}
```

### Component Animation Classes
```css
.animate-button-hover {
  transition: all var(--motion-duration-normal) var(--motion-ease-standard);
}

.animate-premium-glow {
  transition: box-shadow var(--motion-duration-normal) var(--motion-ease-out);
}

.animate-data-update {
  transition: all var(--motion-duration-slow) var(--motion-ease-out);
}
```

---

## Quality Standards

### Animation Quality Checklist
- [ ] Animations serve a functional purpose
- [ ] Performance is optimized (60fps target)
- [ ] RTL/LTR directions are handled correctly
- [ ] Accessibility preferences are respected
- [ ] Premium enhancements add value without being distracting
- [ ] Financial data transitions are smooth and trustworthy

### Professional Standards
- **Consistency**: All similar interactions behave identically
- **Purposefulness**: No animation without clear functional benefit
- **Performance**: Smooth on mobile devices common in MENA markets
- **Trust Building**: Motion reinforces platform credibility and professionalism

---

## Notes

The motion system prioritizes professional credibility and user trust above visual flair. Every animation should reinforce SNDUK's position as a serious financial decision-support platform while providing the smooth, modern experience users expect from premium financial tools.

Premium motion enhancements are subtle but meaningful - they make premium users feel valued without compromising the platform's professional integrity.
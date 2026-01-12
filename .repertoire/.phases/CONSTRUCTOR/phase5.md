# Phase 5: Visual Coherence Guidelines

**Completed**: January 12, 2026
**Duration**: Phase 5 completion

## User Responses

**User Approval**: User confirmed the coherence approach was "good" and requested to proceed

**Specific User Requirements:**
- **Arabic Voice Guidelines**: Emphasized the importance of respectful, culturally-appropriate Arabic messaging
  - "يرجى التحقق من" instead of "خطأ" (polite vs harsh)
  - "نوصي بـ" instead of "يجب" (suggest vs command)
  - Financial terminology that builds confidence, not anxiety

- **Translation System Flexibility**: Requested unified `t()` function supporting both:
  - Static JSON translations for UI content
  - Dynamic database content for fund data
  - Same function interface for both sources

- **Design Pattern Architecture**: Emphasized need for presentational-container pattern
  - Clear separation between data logic and visual presentation
  - Consistency across the whole system
  - Maintainable and testable architecture

## User Context

**Images Shared**: None in this phase
**External References**: None specific to this phase
**Special Requirements**: 
- Arabic cultural sensitivity in messaging
- Flexible content management system
- Architectural pattern for system coherence

## Decisions Made

**Visual Coherence Rules:**
- **Color Application**: Consistent semantic meaning across all components
- **Typography Hierarchy**: IBM Plex Arabic/Sans with clear size relationships
- **Spacing Rhythm**: Generous spacing with Arabic text considerations
- **Component Composition**: Standardized patterns for fund cards, forms, navigation
- **Motion Timing**: Unified animation timing across all interactions

**Background & Atmosphere:**
- **Layered Transparency**: Clean white foundation with sophisticated depth
- **Depth Creation**: Multi-layered shadow system for visual hierarchy
- **Decorative Elements**: Minimal geometric accents with cultural sensitivity

**Accessibility Commitments:**
- **WCAG AA Compliance**: Balanced accessibility with financial data density needs
- **Color Contrast**: Enhanced ratios for Arabic text complexity
- **Keyboard Navigation**: RTL-aware focus management
- **Focus Indicators**: Prominent teal rings with cultural adaptations

**Content Coherence Strategy:**
- **Arabic Voice**: Professional yet warm, respectful cultural messaging
- **Translation JSON Structure**: Organized by context (errors, recommendations, financial terms)
- **English Voice**: Clear, transparent, educational approach
- **Unified Translation System**: Single `t()` function for JSON and database content

**Design Pattern Architecture:**
- **Presentational-Container Pattern**: Clear separation of concerns
- **Container Components**: Handle data fetching, state management, business logic
- **Presentational Components**: Focus on visual rendering and user interaction
- **Naming Conventions**: Clear distinction between containers and presentations
- **Cross-App Consistency**: Shared components across web and admin applications

**Quality Standards:**
- **Excellence Criteria**: Information clarity, cultural authenticity, financial credibility
- **Critical Pitfalls**: Documented common mistakes that break coherence
- **Implementation Guidelines**: CSS classes and TypeScript patterns for consistency

## Next Phase

Ready for Phase 6: Design System Documentation
- Generate complete system-level design files
- Create complementary pages documentation
- Finalize design system handoff
- Prepare for Context Builder mode

**Files Created:**
- `.repertoire/design/design_coherence.md` - Comprehensive coherence guidelines (3,000+ words)

**Key Achievements:**
- **Cultural Sensitivity**: Respectful Arabic voice guidelines with specific examples
- **Technical Flexibility**: Unified translation system supporting multiple content sources
- **Architectural Clarity**: Presentational-container pattern for system consistency
- **Accessibility Leadership**: WCAG AA compliance with cultural considerations
- **Cross-App Coherence**: Consistent experience across web and admin applications
- **Quality Assurance**: Clear standards and pitfall avoidance guidelines

**Translation System Innovation:**
- Unified `t()` function interface for JSON and database content
- Arabic voice consistency across all content sources
- Cultural context awareness in translation application
- Flexible content management supporting static and dynamic sources
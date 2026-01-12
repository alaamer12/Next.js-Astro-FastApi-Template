# Design Shell

**Aesthetic Direction**: Transparent Clarity
**Created**: January 12, 2026

---

## Aesthetic Commitment

### Design Direction
**Transparent Clarity**: Crystal-clear information architecture with trustworthy transparency that makes complex financial data immediately understandable.

### What Makes This Distinctive
- **IBM Plex Arabic/Sans**: Sophisticated bilingual typography designed for complex information systems
- **Information-dense but breathable**: Compact data presentation with generous spacing for clarity
- **Premium visual hierarchy**: Subtle indicators that enhance paid subscriber experience
- **Arabic-first sophistication**: Professional-grade design optimized for Arabic reading patterns

### What We're Avoiding
- **Generic Arabic fonts**: Using IBM's sophisticated Arabic typography instead of basic options
- **Cramped data presentation**: Information-dense but with breathing room
- **Obvious premium gates**: Subtle, elegant premium indicators rather than harsh paywalls
- **Western-adapted layouts**: True Arabic-first design thinking

---

## Color System

**Note**: Colors are defined in `packages/style/globals.css` using the existing sophisticated blue-teal palette.

### Core Color Variables
- `--background`, `--foreground` - Base background and text colors
- `--card`, `--card-foreground` - Card container colors
- `--popover`, `--popover-foreground` - Popover/dropdown colors
- `--primary`, `--primary-foreground` - Main brand colors (teal-blue)
- `--secondary`, `--secondary-foreground` - Secondary colors (mint green)
- `--muted`, `--muted-foreground` - Muted/subdued colors
- `--accent`, `--accent-foreground` - Accent colors (light teal)
- `--destructive`, `--destructive-foreground` - Error/danger colors
- `--border`, `--input`, `--ring` - Border and input styling colors

### Chart & Data Visualization Colors
- `--chart-1`, `--chart-2`, `--chart-3`, `--chart-4`, `--chart-5` - Chart color palette

### Sidebar Colors
- `--sidebar`, `--sidebar-foreground` - Sidebar background and text
- `--sidebar-primary`, `--sidebar-primary-foreground` - Sidebar primary elements
- `--sidebar-accent`, `--sidebar-accent-foreground` - Sidebar accent elements
- `--sidebar-border`, `--sidebar-ring` - Sidebar borders and focus rings

### Legacy/Additional Colors
- `--bg-primary`, `--bg-secondary` - Background variations (RGB format)
- `--border-default`, `--border-subtle` - Border variations (RGB format)
- `--text-tertiary` - Tertiary text color (RGB format)
- `--color-muted-foreground` - Muted text reference

### Premium System Colors
- `--primary-rgb` - Primary color in RGB format for alpha usage
- `--premium-border-gradient` - Gradient for premium borders

### Color Philosophy
The existing teal-blue palette perfectly embodies financial trust and transparency. The sophisticated color relationships create a professional atmosphere that builds confidence in financial decision-making while maintaining warmth and approachability.

---

## Layout & Navigation System

### Global Layout Structure
```
┌─────────────────────────────────────────┐
│ Header/Navigation (nav-glass effect)    │
├─────────────────────────────────────────┤
│ Main Content Area                       │
│ ┌─────────────────────────────────────┐ │
│ │ Page Content with Cards/Sections    │ │
│ │ (generous spacing, clear hierarchy) │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ Footer                                  │
└─────────────────────────────────────────┘
```

### Navigation Design
**Type**: Top navigation with mobile-responsive hamburger menu

#### Navigation Elements
- **Logo/Brand**: SNDUK logo (left side for LTR, right side for RTL)
- **Primary Navigation**: Fund discovery, comparison, recommendations, about
- **Secondary Elements**: Language toggle (AR/EN), user menu, premium upgrade CTA
- **Premium Indicator**: Subtle "Pro" badge next to user avatar for premium subscribers

#### Navigation Behavior
- **Desktop**: Horizontal navigation with glass effect (`nav-glass` class)
- **Mobile**: Collapsible hamburger menu with smooth animations
- **Scroll Behavior**: Sticky navigation with subtle backdrop blur
- **Active States**: Teal underline/highlight for current page
- **RTL Support**: Complete layout flip for Arabic, not just text direction

### Layout Characteristics
- **Container Strategy**: Max-width 1200px, responsive padding (16px mobile, 24px tablet, 32px desktop)
- **Content Grid**: 12-column grid system with generous gutters
- **Vertical Rhythm**: 8px base unit with generous spacing (24px, 32px, 48px between sections)
- **Breakpoint Philosophy**: Mobile-first with Arabic-optimized responsive behavior

### Persistent UI Elements
- **Premium Badge**: Subtle "Pro" indicator on premium features (top-right of cards)
- **Language Toggle**: AR/EN switcher in header
- **User Status**: Clear indication of subscription tier
- **Help Tooltips**: Contextual explanations for complex financial terms

### Layout Philosophy
The layout system prioritizes information clarity while respecting Arabic reading patterns. Generous spacing prevents cognitive overload when processing complex financial data, while the sophisticated grid system maintains professional credibility.

---

## Typography System

### Font Family Variables
- `--font-sans` - IBM Plex Sans with Arabic fallback
- `--font-arabic` - IBM Plex Sans Arabic with Sans fallback  
- `--font-serif` - Hanuman serif font
- `--font-mono` - Fira Code monospace font
- `--font-geist-mono` - Fira Code alternative reference

### Font Families
- **Arabic Display & Body**: IBM Plex Sans Arabic
  - Why chosen: Sophisticated, designed for complex information systems
  - Character: Professional, corporate-grade, excellent Arabic support
  - NOT using: Basic Arabic fonts or Google Fonts alternatives

- **English Display & Body**: IBM Plex Sans
  - Why chosen: Perfect pairing with Arabic variant, consistent design language
  - Character: Clean, modern, optimized for data presentation
  - Reasoning: Maintains visual consistency across languages

### Type Scale Variables (Information-Dense)
- `--font-size-h1` - 2rem (32px) - Page titles, major fund names
- `--font-size-h2` - 1.5rem (24px) - Section headers, key metrics  
- `--font-size-h3` - 1.25rem (20px) - Subsection headers
- `--font-size-body` - 1rem (16px) - Main content, descriptions
- `--font-size-small` - 0.875rem (14px) - Secondary info, captions
- `--font-size-tiny` - 0.75rem (12px) - Fine print, disclaimers

### Line Height Variables
- `--line-height-h1` - 1.2 (38.4px)
- `--line-height-h2` - 1.3 (31.2px)
- `--line-height-h3` - 1.4 (28px)
- `--line-height-body` - 1.5 (24px)
- `--line-height-small` - 1.4 (19.6px)
- `--line-height-tiny` - 1.3 (15.6px)

### Typography Philosophy
IBM Plex Arabic/Sans provides the sophisticated, professional appearance needed for financial decision-making while maintaining excellent readability in both languages. The information-dense scale maximizes data presentation without sacrificing clarity, essential for fund comparison tables and financial metrics.

---

## Spacing System

### Spacing Variables (Generous Clarity)
- `--spacing-1` - 0.25rem (4px) - Micro spacing, icon gaps
- `--spacing-2` - 0.5rem (8px) - Small spacing, button padding
- `--spacing-4` - 1rem (16px) - Medium spacing, card padding
- `--spacing-6` - 1.5rem (24px) - Large spacing, section gaps
- `--spacing-8` - 2rem (32px) - XL spacing, major section breaks
- `--spacing-12` - 3rem (48px) - XXL spacing, page section dividers
- `--spacing-16` - 4rem (64px) - XXXL spacing, hero sections
- `--spacing-24` - 6rem (96px) - Maximum spacing, major page breaks

### Legacy Spacing Variables
- `--spacing` - 0.25rem (base spacing reference)

### Scale (Base unit: 8px)
**Optimized for Arabic text spacing needs:**
- **4px** (0.25rem) - Micro spacing, icon gaps
- **8px** (0.5rem) - Small spacing, button padding
- **16px** (1rem) - Medium spacing, card padding
- **24px** (1.5rem) - Large spacing, section gaps
- **32px** (2rem) - XL spacing, major section breaks
- **48px** (3rem) - XXL spacing, page section dividers
- **64px** (4rem) - XXXL spacing, hero sections
- **96px** (6rem) - Maximum spacing, major page breaks

### Spacing Philosophy
Generous spacing prevents cognitive overload when processing complex financial data. The 8px base unit provides enough breathing room for Arabic text (which requires more vertical space) while maintaining information density. This creates a sophisticated, uncluttered feel that builds trust through visual clarity.

---

## Premium Subscription Visual System

### Premium System Variables
- `--primary-rgb` - Primary color in RGB format for alpha usage
- `--premium-glow` - Box shadow for premium glow effects
- `--premium-scale` - Scale transform for premium hover effects (1.02)
- `--premium-border-gradient` - Gradient definition for premium borders
- `--shadow-premium` - Enhanced shadow for premium elements

### Subtle Premium Indicators

#### Premium Badge
- **Design**: Small, elegant "Pro" badge using primary teal color
- **CSS Class**: `.premium-badge`
- **Variables Used**: `--premium-border-gradient`, `--font-size-tiny`

#### Enhanced Borders
- **Premium Sections**: Subtle gradient borders using teal palette
- **CSS Class**: `.premium-border`
- **Variables Used**: `--premium-border-gradient`, `--background`

#### Exclusive Icons
- **Premium Features**: Special iconography with teal accent color
- **CSS Class**: `.premium-glow` (with hover effects)
- **Variables Used**: `--premium-glow`, `--premium-scale`

#### Richer Shadows
- **Premium Cards**: More sophisticated shadow treatments
- **CSS Class**: `.premium-shadow`
- **Variables Used**: `--shadow-premium`

### Premium Experience Philosophy
Premium indicators are sophisticated and subtle - they enhance the experience without being pushy. Premium users feel valued through refined visual treatments that justify their subscription while maintaining the platform's professional credibility.

---

## Motion & Animation System

### Motion Timing Variables
- `--motion-duration-fast` - 0.15s - Micro interactions
- `--motion-duration-normal` - 0.25s - Standard transitions
- `--motion-duration-slow` - 0.35s - Content transitions

### Motion Easing Variables
- `--motion-ease-standard` - cubic-bezier(0.4, 0.0, 0.2, 1) - Professional, smooth
- `--motion-ease-out` - cubic-bezier(0.0, 0.0, 0.2, 1) - Natural deceleration
- `--motion-ease-in` - cubic-bezier(0.4, 0.0, 1, 1) - Gentle acceleration

### Animation Utility Classes
- `.animate-button-hover` - Button hover animations
- `.animate-premium-glow` - Premium glow effects
- `.animate-data-update` - Data transition animations

---

## Shadow & Effects System

### Shadow Variables
- `--shadow-x`, `--shadow-y`, `--shadow-blur`, `--shadow-spread` - Shadow parameters
- `--shadow-opacity`, `--shadow-color` - Shadow appearance
- `--shadow-2xs`, `--shadow-xs`, `--shadow-sm` - Small shadows
- `--shadow`, `--shadow-md`, `--shadow-lg` - Medium shadows
- `--shadow-xl`, `--shadow-2xl` - Large shadows
- `--shadow-premium` - Enhanced premium shadows

### Border Radius Variables
- `--radius` - Base border radius (0.75rem light, 0.5rem dark)

### Special Effect Variables
- `--radix-accordion-content-height` - Accordion animation height
- `--tracking-normal` - Letter spacing (0em)

---

## Utility Classes & Patterns

### Glass Effects
- `.glass` - Standard glass morphism effect
- `.nav-glass` - Navigation-specific glass effect

### Typography Utilities
- `.font-arabic` - Arabic font family
- `.text-h1`, `.text-h2`, `.text-h3` - Heading styles
- `.text-body`, `.text-small`, `.text-tiny` - Body text styles

### Spacing Utilities
- `.space-y-generous` - Generous vertical spacing
- `.space-y-section` - Section-level spacing
- `.space-y-page` - Page-level spacing

### Premium Utilities
- `.premium-badge` - Premium subscription badge
- `.premium-border` - Premium gradient border
- `.premium-shadow` - Premium shadow effect
- `.premium-glow` - Premium hover glow

---

## Component Patterns

### Navigation Components
- **Mobile Menu**: Slide-in drawer with glass effect background
- **Language Toggle**: Elegant AR/EN switcher with smooth transitions
- **User Menu**: Dropdown with premium status indicator

### Premium Feature Cards
- **Enhanced Styling**: Gradient borders, richer shadows, premium badges
- **Exclusive Content**: Sections visible only to premium users
- **Upgrade Prompts**: Subtle, non-intrusive suggestions for free users

### Data Presentation
- **Fund Cards**: Clean cards with clear hierarchy and premium indicators
- **Comparison Tables**: Information-dense but readable with generous spacing
- **Charts**: Professional styling with premium users getting enhanced interactivity

### Reusable Layout Patterns
- **Hero Sections**: Large, impactful areas with generous spacing (96px)
- **Content Sections**: Well-spaced content blocks (32px between sections)
- **Card Grids**: Responsive grid layouts with consistent spacing
- **Data Tables**: Information-dense but readable with proper spacing

---

## Notes

This design shell creates a sophisticated, trustworthy foundation for SNDUK that:
- Uses professional-grade IBM Plex typography for both Arabic and English
- Balances information density with generous spacing for clarity
- Provides subtle premium differentiation that adds value without being pushy
- Maintains Arabic-first design thinking throughout
- Builds trust through sophisticated visual hierarchy and transparency
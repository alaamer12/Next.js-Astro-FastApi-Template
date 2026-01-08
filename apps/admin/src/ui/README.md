# Symphony UI Primitives

Radix-inspired, accessible primitive components for the Symphony website built with Astro and Tailwind CSS.

## Features

### Core Principles (Radix-Inspired)

- ✅ **WAI-ARIA Compliance** - Correct ARIA attributes and role semantics
- ✅ **Keyboard Navigation** - Full keyboard support (Arrow keys, Escape, Enter, Tab)
- ✅ **Focus Management** - Granular focus control, focus trapping, restoration
- ✅ **Screen Reader Support** - Proper semantics for assistive technology
- ✅ **State Management** - Uncontrolled by default, controllable when needed
- ✅ **Composability** - Granular access to component parts
- ✅ **Unstyled Variant** - `variant="none"` for complete control over appearance
- ✅ **TypeScript Support** - Fully-typed API with complete definitions
- ✅ **Data Attributes** - Exposed data attributes for styling (`data-state`, `data-disabled`, etc.)
- ✅ **Static-first** - Minimal client-side JavaScript, progressive enhancement

## Components

### Button

Versatile button component with multiple variants, sizes, and icon support. **Replaces IconButton** - now supports icon-only mode.

```astro
---
import Button from '../ui/Button.astro';
---

<!-- Primary button -->
<Button variant="primary" size="md"> Click me </Button>

<!-- Button with icon -->
<Button variant="primary" icon="add" iconPosition="left"> Add Item </Button>

<!-- Icon-only button (replaces IconButton) -->
<Button icon="settings" iconOnly aria-label="Settings" variant="ghost" />

<!-- Rounded button -->
<Button variant="primary" rounded> Rounded Button </Button>

<!-- Link as button -->
<Button href="/download" variant="secondary"> Download </Button>

<!-- Icon component -->
<Button icon="star" variant="primary"> Favorite </Button>

<!-- Icon component with IconProps -->
<Button
  icon={{ name: 'mdi:github', size: 'md', variant: 'primary' }}
  variant="outline"
>
  GitHub
</Button>

<!-- Unstyled button -->
<Button variant="none" class="custom-styles"> Custom Styled </Button>
```

**Props:**

- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'none'
- `size`: 'sm' | 'md' | 'lg'
- `icon`: string (Material Icons name)
- `iconOnly`: boolean (icon-only mode, auto-rounds)
- `iconPosition`: 'left' | 'right'
- `rounded`: boolean (force rounded style)
- `disabled`: boolean
- `type`: 'button' | 'submit' | 'reset'
- `href`: string (renders as `<a>`)
- `class`: string (additional classes)
- ARIA attributes: `aria-label`, `aria-pressed`, `aria-expanded`, etc.

### Input

Accessible input field with validation states.

```astro
---
import Input from '../ui/Input.astro';
import Label from '../ui/Label.astro';
---

<Label for="email" required>Email</Label>
<Input
  type="email"
  id="email"
  name="email"
  placeholder="you@example.com"
  required
  aria-describedby="email-error"
/>
```

**Props:**

- `type`: 'text' | 'email' | 'password' | 'number' | etc.
- `size`: 'sm' | 'md' | 'lg'
- `variant`: 'default' | 'error'
- `disabled`, `required`, `readonly`: boolean
- ARIA attributes: `aria-invalid`, `aria-describedby`, etc.

### Card

Container component with multiple variants.

```astro
---
import Card from '../ui/Card.astro';
---

<Card variant="glass" padding="lg" hover>
  <Heading level={3}>Card Title</Heading>
  <p>Card content</p>
</Card>
```

**Props:**

- `variant`: 'default' | 'glass' | 'bordered' | 'elevated'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `hover`: boolean (adds hover effects)
- `role`: string
- ARIA attributes

### Label

Accessible label for form inputs.

```astro
---
import Label from '../ui/Label.astro';
---

<Label for="username" required size="md"> Username </Label>
```

**Props:**

- `for`: string (input id)
- `required`: boolean (shows asterisk)
- `size`: 'sm' | 'md' | 'lg'

### Icon

Optimized SVG icon component using `astro-icon` with SVGO optimization. Supports both local icons and Iconify icon sets.

```astro
---
import Icon from '../ui/Icon.astro';
---

<!-- Iconify icon -->
<Icon name="mdi:home" size="md" />

<!-- Local icon from src/icons/ -->
<Icon name="logo" size="lg" />

<!-- With variant styling -->
<Icon name="heroicons:check" variant="success" size="sm" />

<!-- Custom size and color -->
<Icon name="lucide:settings" size={32} class="text-blue-500" />

<!-- With accessibility -->
<Icon name="tabler:x" title="Close" desc="Close dialog" />
```

**Props:**

- `name`: string (Iconify: 'mdi:home', Local: 'filename')
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number | string
- `width`: number | string (overrides size)
- `height`: number | string (overrides size)
- `variant`: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'none'
- `title`: string (accessibility)
- `desc`: string (accessibility)
- `is:inline`: boolean (inline rendering)
- `class`: string (additional classes)

**Supported Icon Sets:**

- Material Design Icons (`mdi:*`)
- Heroicons (`heroicons:*`)
- Lucide Icons (`lucide:*`)
- Tabler Icons (`tabler:*`)
- Local icons from `src/icons/`

### Image

Optimized image component with automatic SVG detection. SVG files from `src/icons/` are automatically routed through the Icon component for SVGO optimization.

```astro
---
import Image from '../ui/Image.astro';
---

<!-- Raster image (lazy-loaded by default) -->
<Image src="/photo.jpg" alt="Photo" width={800} height={600} />

<!-- Local SVG (uses Icon component automatically) -->
<Image src="logo.svg" alt="Logo" width={48} height={48} />

<!-- Public SVG (standard Astro Image) -->
<Image src="/icon.svg" alt="Icon" width={24} height={24} />

<!-- Above-the-fold image (use priority for LCP optimization) -->
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  rounded="lg"
  aspectRatio="16/9"
  objectFit="cover"
  priority
/>

<!-- Below-the-fold image (explicit lazy loading) -->
<Image
  src="/footer-logo.png"
  alt="Footer Logo"
  width={200}
  height={100}
  loading="lazy"
/>
```

**Props:**

- `src`: ImageMetadata | string
- `alt`: string (required)
- `width`: number
- `height`: number
- `loading`: 'lazy' | 'eager' | 'auto' (default: 'lazy')
- `decoding`: 'async' | 'sync' | 'auto' (default: 'async')
- `rounded`: 'none' | 'sm' | 'md' | 'lg' | 'full'
- `aspectRatio`: '1/1' | '16/9' | '4/3' | '3/2' | '21/9'
- `objectFit`: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
- `priority`: boolean - Sets loading='eager' and fetchpriority='high' for LCP images
- `fetchpriority`: 'high' | 'low' | 'auto' - Browser fetch priority hint
- `class`: string

**Performance Guidelines:**

- **Above the fold** (visible on page load): Use `priority` prop for hero images and critical content
- **Below the fold** (requires scrolling): Use default `loading="lazy"` (automatic)
- **Navigation/Header**: Use `loading="eager"` for logos in fixed headers
- **Footer**: Use `loading="lazy"` for footer logos and images

### Badge

Small status or category indicator.

```astro
---
import Badge from '../ui/Badge.astro';
---

<Badge variant="primary" size="md"> POPULAR </Badge>

<!-- Unstyled badge -->
<Badge variant="none" class="custom-badge"> Custom </Badge>
```

**Props:**

- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'none'
- `size`: 'sm' | 'md' | 'lg'
- `class`: string
- ARIA attributes: `aria-label`

### Container

Responsive container with max-width constraints.

```astro
---
import Container from '../ui/Container.astro';
---

<Container size="lg" padding>
  <slot />
</Container>
```

**Props:**

- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `padding`: boolean (adds horizontal padding)

### Heading

Semantic heading with gradient support.

```astro
---
import Heading from '../ui/Heading.astro';
---

<Heading level={1} size="3xl" gradient> Symphony IDE </Heading>
```

**Props:**

- `level`: 1 | 2 | 3 | 4 | 5 | 6
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
- `gradient`: boolean (applies Symphony gradient)
- `id`: string (for anchor links)

### Text

Flexible text component with variants.

```astro
---
import Text from '../ui/Text.astro';
---

<Text variant="secondary" size="lg" weight="medium"> Description text </Text>
```

**Props:**

- `variant`: 'primary' | 'secondary' | 'tertiary' | 'accent'
- `size`: 'xs' | 'sm' | 'base' | 'lg' | 'xl'
- `weight`: 'normal' | 'medium' | 'semibold' | 'bold'
- `align`: 'left' | 'center' | 'right'
- `as`: 'p' | 'span' | 'div'

### SChart

Static chart component using Chartist.js for data visualization with zero client-side hydration overhead.

```astro
---
import { SChart } from '../ui';
---

<!-- Line Chart -->
<SChart
  type="line"
  data={{
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    series: [[12, 9, 7, 8, 5]],
  }}
  variant="default"
  aria-label="Weekly activity chart"
/>

<!-- Bar Chart -->
<SChart
  type="bar"
  data={{
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: [[800, 1200, 1400, 1300]],
  }}
  variant="bordered"
/>

<!-- Pie Chart -->
<SChart
  type="pie"
  data={{
    labels: ['Chrome', 'Firefox', 'Safari'],
    series: [45, 30, 25],
  }}
/>

<!-- Donut Chart -->
<SChart
  type="donut"
  data={{
    labels: ['Desktop', 'Mobile', 'Tablet'],
    series: [60, 30, 10],
  }}
/>
```

**Props:**

- `type`: 'line' | 'bar' | 'pie' | 'donut' (required)
- `data`: ChartData object with labels and series (required)
- `options`: ChartOptions for customization
- `variant`: 'default' | 'minimal' | 'bordered'
- `class`: string
- ARIA attributes: `aria-label`

**Features:**

- ✅ Static rendering (no hydration)
- ✅ Automatic animations
- ✅ Design system colors
- ✅ Responsive by default
- ✅ Accessible with ARIA

### Table

Responsive, accessible table component with composable parts. See [Table.example.md](./Table.example.md) for detailed usage.

```astro
---
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
  TableCaption,
} from '../ui';
---

<Table variant="striped" size="md" hoverable>
  <TableCaption>User Activity Report</TableCaption>

  <TableHead>
    <TableRow>
      <TableHeader sortable>Name</TableHeader>
      <TableHeader sortable align="center">Status</TableHeader>
      <TableHeader sortable align="right">Score</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell align="center">Active</TableCell>
      <TableCell align="right">95</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**Table Props:**

- `variant`: 'default' | 'bordered' | 'striped' | 'minimal'
- `size`: 'sm' | 'md' | 'lg'
- `hoverable`: boolean (row hover effects)
- `responsive`: boolean (horizontal scroll on overflow)

**TableHeader Props:**

- `align`: 'left' | 'center' | 'right'
- `sortable`: boolean (enables sorting with visual indicators)

**TableCell Props:**

- `align`: 'left' | 'center' | 'right'

**Features:**

- ✅ Composable parts (Head, Body, Row, Header, Cell, Footer, Caption)
- ✅ Sortable columns with events
- ✅ Multiple variants and sizes
- ✅ Responsive overflow handling
- ✅ Accessible with proper semantics

## New Features

### Variant="none" Support

All UI components now support `variant="none"` for unstyled, semantic HTML output:

```astro
<!-- Unstyled components with custom styling -->
<Button variant="none" class="my-custom-button">Click</Button>
<Input variant="none" class="my-custom-input" />
<Card variant="none" class="my-custom-card">Content</Card>
```

**Benefits:**

- ✅ Semantic HTML preserved
- ✅ ARIA attributes maintained
- ✅ Accessibility intact
- ✅ Complete styling control
- ✅ SEO-friendly

### Component Consolidation

- **IconButton Removed**: Use `<Button icon="name" iconOnly />` instead
- **DropdownLabel Enhanced**: Now uses `Label` component internally with `variant="none"`
- **Logo Component**: Updated to use `Image` component for optimization

## Usage Example

```astro
---
import { Button, Card, Heading, Text, Badge, Icon } from '../ui';
---

<Card variant="glass" padding="lg" hover>
  <div class="flex items-center justify-between mb-4">
    <div class="flex items-center gap-2">
      <Icon name="mdi:star" variant="primary" size="sm" />
      <Heading level={3} size="lg">Feature Title</Heading>
    </div>
    <Badge variant="primary">NEW</Badge>
  </div>

  <Text variant="secondary" size="base" class="mb-6">
    Feature description goes here
  </Text>

  <Button
    variant="primary"
    size="md"
    icon="arrow-forward"
    iconPosition="right"
    href="/learn-more"
  >
    Learn More
  </Button>
</Card>
```

## Customization

### Using Class Prop

All components accept a `class` prop for additional Tailwind classes:

```astro
<Button class="w-full shadow-2xl" variant="primary">
  Custom styled button
</Button>
```

### Using Variant="none"

For complete control, use `variant="none"` and apply all styling via `class`:

```astro
<Button
  variant="none"
  class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
>
  Fully custom button
</Button>
```

## Accessibility

All components follow WCAG 2.1 guidelines:

- Semantic HTML elements
- ARIA attributes support
- Keyboard navigation
- Focus states
- Screen reader friendly
- `variant="none"` preserves all accessibility features

## Icon System

### Setup

1. **Install dependencies:**

```bash
bun add astro-icon
bun add -D @iconify-json/mdi @iconify-json/heroicons @iconify-json/lucide @iconify-json/tabler
```

2. **Configure in `astro.config.mjs`:**

```js
import icon from 'astro-icon';

export default defineConfig({
  integrations: [
    icon({
      iconDir: 'src/icons',
      include: {
        mdi: ['*'],
        heroicons: ['*'],
        lucide: ['*'],
        tabler: ['*'],
      },
    }),
  ],
});
```

3. **Use icons:**

```astro
<!-- Iconify icons -->
<Icon name="mdi:home" />
<Icon name="heroicons:user" />

<!-- Local icons from src/icons/ -->
<Icon name="custom-logo" />
```

### Image Component Behavior

- **Local SVGs** (`icon.svg`) → Routed through `Icon` component (SVGO optimized)
- **Public SVGs** (`/logo.svg`) → Standard Astro Image handling
- **Raster images** (`/photo.jpg`) → Astro Image optimization

## Available Components

**Form Components:** Button, Input, Textarea, Select, Checkbox, Radio, Switch, Label

**Display Components:** Card, Badge, Alert, Avatar, Progress, Skeleton, Image, Icon, Spinner, Modal, Divider, EmptyState, Kbd, SChart, Table, TableHead, TableBody, TableRow, TableHeader, TableCell, TableFooter, TableCaption

**Layout Components:** Container, Heading, Text, Separator

**Interactive Components:** Dialog, Tooltip, Dropdown, DropdownItem, DropdownSeparator, DropdownLabel, Tabs, TabsList, TabsTrigger, TabsContent, Accordion, AccordionItem, AccordionTrigger, AccordionContent

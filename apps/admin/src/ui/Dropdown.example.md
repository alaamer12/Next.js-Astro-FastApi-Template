# Dropdown Component

A professional, accessible dropdown menu component built with Tippy.js for positioning and Popper.js for collision detection.

## Features

- ✅ **Accessible** - Full keyboard navigation and ARIA support
- ✅ **Flexible Positioning** - 12 placement options with automatic collision detection
- ✅ **Theme Aware** - Automatically adapts to light/dark mode
- ✅ **Smooth Animations** - GPU-accelerated transitions
- ✅ **Interactive** - Click, hover, or focus triggers
- ✅ **SEO Friendly** - Server-rendered content, progressively enhanced
- ✅ **Zero Dependencies** - Uses CDN-loaded Tippy.js (no build step required)

## Basic Usage

```astro
---
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
} from '../ui';
---

<Dropdown>
  <Button slot="trigger" variant="none"> Open Menu </Button>

  <div slot="content">
    <DropdownItem href="/profile" icon="person"> Profile </DropdownItem>
    <DropdownItem href="/settings" icon="settings"> Settings </DropdownItem>
    <DropdownSeparator />
    <DropdownItem icon="logout" variant="danger"> Sign Out </DropdownItem>
  </div>
</Dropdown>
```

## User Menu Example

```astro
---
import { Avatar, Dropdown, DropdownItem, DropdownSeparator } from '../ui';
---

<Dropdown placement="bottom-end">
  <div slot="trigger" class="flex items-center gap-2 cursor-pointer">
    <Avatar alt="User" size="sm" fallback="JD" />
    <span class="material-icons text-sm">expand_more</span>
  </div>

  <div slot="content">
    <!-- User Info -->
    <div class="px-4 py-3 border-b border-border-subtle">
      <p class="text-sm font-medium">john@example.com</p>
      <p class="text-xs text-text-tertiary">Signed in</p>
    </div>

    <!-- Menu Items -->
    <DropdownItem href="/dashboard" icon="dashboard"> Dashboard </DropdownItem>
    <DropdownItem href="/profile" icon="person"> Profile </DropdownItem>
    <DropdownItem href="/settings" icon="settings"> Settings </DropdownItem>

    <DropdownSeparator />

    <DropdownItem icon="logout" variant="danger"> Sign Out </DropdownItem>
  </div>
</Dropdown>
```

## Props

### Dropdown

| Prop           | Type                            | Default        | Description                              |
| -------------- | ------------------------------- | -------------- | ---------------------------------------- |
| `id`           | `string`                        | auto-generated | Unique identifier for the dropdown       |
| `trigger`      | `'click' \| 'hover' \| 'focus'` | `'click'`      | How to trigger the dropdown              |
| `placement`    | `string`                        | `'bottom-end'` | Dropdown position (see placements below) |
| `offset`       | `[number, number]`              | `[0, 8]`       | Offset from trigger [skidding, distance] |
| `interactive`  | `boolean`                       | `true`         | Allow interaction with dropdown content  |
| `arrow`        | `boolean`                       | `true`         | Show arrow pointing to trigger           |
| `animation`    | `string`                        | `'shift-away'` | Animation style                          |
| `theme`        | `'light' \| 'dark' \| 'auto'`   | `'auto'`       | Color theme                              |
| `class`        | `string`                        | -              | Additional CSS classes for trigger       |
| `contentClass` | `string`                        | -              | Additional CSS classes for content       |

### DropdownItem

| Prop        | Type                                                           | Default     | Description                           |
| ----------- | -------------------------------------------------------------- | ----------- | ------------------------------------- |
| `href`      | `string`                                                       | -           | Link URL (renders as `<a>`)           |
| `icon`      | `string`                                                       | -           | Material Icons icon name (left side)  |
| `iconRight` | `string`                                                       | -           | Material Icons icon name (right side) |
| `variant`   | `'default' \| 'danger' \| 'success' \| 'warning' \| 'primary'` | `'default'` | Visual style                          |
| `disabled`  | `boolean`                                                      | `false`     | Disable interaction                   |
| `active`    | `boolean`                                                      | `false`     | Show active/selected state            |
| `kbd`       | `string`                                                       | -           | Keyboard shortcut to display          |
| `class`     | `string`                                                       | -           | Additional CSS classes                |

### DropdownSeparator

| Prop      | Type                                                           | Default   | Description                       |
| --------- | -------------------------------------------------------------- | --------- | --------------------------------- |
| `variant` | `'solid' \| 'dashed' \| 'dotted' \| 'invisible' \| 'gradient'` | `'solid'` | Separator style                   |
| `spacing` | `'sm' \| 'md' \| 'lg'`                                         | `'md'`    | Vertical spacing around separator |
| `class`   | `string`                                                       | -         | Additional CSS classes            |

### DropdownLabel

| Prop    | Type     | Default | Description            |
| ------- | -------- | ------- | ---------------------- |
| `class` | `string` | -       | Additional CSS classes |

## Placement Options

```
top-start    top         top-end
left-start   [trigger]   right-start
left         [trigger]   right
left-end     [trigger]   right-end
bottom-start bottom      bottom-end
```

## Advanced Examples

### With Sections

```astro
<Dropdown>
  <Button slot="trigger" variant="none">Actions</Button>

  <div slot="content">
    <DropdownLabel>Account</DropdownLabel>
    <DropdownItem icon="person">Profile</DropdownItem>
    <DropdownItem icon="settings">Settings</DropdownItem>

    <DropdownSeparator />

    <DropdownLabel>Workspace</DropdownLabel>
    <DropdownItem icon="group">Team</DropdownItem>
    <DropdownItem icon="business">Organization</DropdownItem>

    <DropdownSeparator />

    <DropdownItem icon="logout" variant="danger"> Sign Out </DropdownItem>
  </div>
</Dropdown>
```

### Hover Trigger

```astro
<Dropdown trigger="hover" placement="bottom">
  <Button slot="trigger" variant="none">Hover Me</Button>

  <div slot="content">
    <DropdownItem>Quick Action 1</DropdownItem>
    <DropdownItem>Quick Action 2</DropdownItem>
  </div>
</Dropdown>
```

### Custom Styling

```astro
<Dropdown contentClass="min-w-[20rem] max-w-md" class="custom-trigger">
  <div slot="trigger" class="p-4 bg-symphony-primary text-white rounded-lg">
    Custom Trigger
  </div>

  <div slot="content">
    <div class="p-4">
      <Heading level={3} class="font-bold mb-2">Custom Content</Heading>
      <p class="text-sm text-text-secondary">You can put any content here!</p>
    </div>
  </div>
</Dropdown>
```

### With Client-Side Interaction

```astro
<Dropdown id="my-dropdown">
  <Button slot="trigger" variant="none">Open</Button>

  <div slot="content">
    <DropdownItem id="action-1">Action 1</DropdownItem>
    <DropdownItem id="action-2">Action 2</DropdownItem>
  </div>
</Dropdown>

<script>
  document.getElementById('action-1')?.addEventListener('click', () => {
    console.log('Action 1 clicked');
  });

  document.getElementById('action-2')?.addEventListener('click', () => {
    console.log('Action 2 clicked');
  });
</script>
```

### All Variants

```astro
<Dropdown>
  <Button slot="trigger" variant="none">All Variants</Button>

  <div slot="content">
    <DropdownItem icon="home" variant="default"> Default Item </DropdownItem>
    <DropdownItem icon="star" variant="primary"> Primary Item </DropdownItem>
    <DropdownItem icon="check_circle" variant="success">
      Success Item
    </DropdownItem>
    <DropdownItem icon="warning" variant="warning"> Warning Item </DropdownItem>
    <DropdownItem icon="delete" variant="danger"> Danger Item </DropdownItem>

    <DropdownSeparator />

    <DropdownItem icon="radio_button_checked" active>
      Active Item
    </DropdownItem>
    <DropdownItem icon="block" disabled> Disabled Item </DropdownItem>
  </div>
</Dropdown>
```

### With Keyboard Shortcuts

```astro
<Dropdown>
  <Button slot="trigger" variant="none">File Menu</Button>

  <div slot="content">
    <DropdownItem icon="add" kbd="⌘N"> New File </DropdownItem>
    <DropdownItem icon="folder_open" kbd="⌘O"> Open </DropdownItem>
    <DropdownItem icon="save" kbd="⌘S"> Save </DropdownItem>
    <DropdownItem icon="save_as" kbd="⌘⇧S"> Save As... </DropdownItem>

    <DropdownSeparator />

    <DropdownItem icon="close" kbd="⌘W" variant="danger"> Close </DropdownItem>
  </div>
</Dropdown>
```

### With Right Icons

```astro
<Dropdown>
  <Button slot="trigger" variant="none">Navigation</Button>

  <div slot="content">
    <DropdownItem icon="dashboard" iconRight="arrow_forward">
      Dashboard
    </DropdownItem>
    <DropdownItem icon="settings" iconRight="arrow_forward">
      Settings
    </DropdownItem>

    <DropdownSeparator />

    <DropdownItem icon="language" iconRight="expand_more">
      Language
    </DropdownItem>
    <DropdownItem icon="palette" iconRight="expand_more"> Theme </DropdownItem>
  </div>
</Dropdown>
```

### Complex Menu

```astro
<Dropdown placement="bottom-start">
  <Button slot="trigger" variant="none">Actions</Button>

  <div slot="content" class="min-w-[16rem]">
    <DropdownLabel>Quick Actions</DropdownLabel>
    <DropdownItem icon="add" variant="primary" kbd="⌘K">
      Create New
    </DropdownItem>
    <DropdownItem icon="upload" variant="success"> Upload File </DropdownItem>

    <DropdownSeparator />

    <DropdownLabel>Edit</DropdownLabel>
    <DropdownItem icon="edit" kbd="⌘E"> Edit </DropdownItem>
    <DropdownItem icon="content_copy" kbd="⌘C"> Duplicate </DropdownItem>

    <DropdownSeparator />

    <DropdownLabel>Danger Zone</DropdownLabel>
    <DropdownItem icon="archive" variant="warning"> Archive </DropdownItem>
    <DropdownItem icon="delete_forever" variant="danger" kbd="⌘⌫">
      Delete
    </DropdownItem>
  </div>
</Dropdown>
```

### Separator Variants

```astro
<Dropdown>
  <Button slot="trigger" variant="none">Separator Styles</Button>

  <div slot="content">
    <DropdownLabel>Solid (Default)</DropdownLabel>
    <DropdownItem>Item 1</DropdownItem>
    <DropdownItem>Item 2</DropdownItem>
    <DropdownSeparator variant="solid" />

    <DropdownLabel>Dashed Line</DropdownLabel>
    <DropdownItem>Item 3</DropdownItem>
    <DropdownItem>Item 4</DropdownItem>
    <DropdownSeparator variant="dashed" />

    <DropdownLabel>Dotted Line</DropdownLabel>
    <DropdownItem>Item 5</DropdownItem>
    <DropdownItem>Item 6</DropdownItem>
    <DropdownSeparator variant="dotted" />

    <DropdownLabel>Gradient Fade</DropdownLabel>
    <DropdownItem>Item 7</DropdownItem>
    <DropdownItem>Item 8</DropdownItem>
    <DropdownSeparator variant="gradient" />

    <DropdownLabel>Invisible (Spacing Only)</DropdownLabel>
    <DropdownItem>Item 9</DropdownItem>
    <DropdownItem>Item 10</DropdownItem>
  </div>
</Dropdown>
```

### Separator Spacing

```astro
<Dropdown>
  <Button slot="trigger" variant="none">Spacing Options</Button>

  <div slot="content">
    <!-- Small spacing - compact -->
    <DropdownItem>Compact Item 1</DropdownItem>
    <DropdownItem>Compact Item 2</DropdownItem>
    <DropdownSeparator spacing="sm" />

    <!-- Medium spacing - default -->
    <DropdownItem>Normal Item 1</DropdownItem>
    <DropdownItem>Normal Item 2</DropdownItem>
    <DropdownSeparator spacing="md" />

    <!-- Large spacing - spacious -->
    <DropdownItem>Spacious Item 1</DropdownItem>
    <DropdownItem>Spacious Item 2</DropdownItem>
    <DropdownSeparator spacing="lg" />

    <DropdownItem>Final Item</DropdownItem>
  </div>
</Dropdown>
```

### Mixed Separators

```astro
<Dropdown>
  <Button slot="trigger" variant="none">Professional Menu</Button>

  <div slot="content">
    <DropdownLabel>Recent Files</DropdownLabel>
    <DropdownItem icon="description">Document.pdf</DropdownItem>
    <DropdownItem icon="image">Photo.jpg</DropdownItem>
    <DropdownSeparator variant="gradient" spacing="md" />

    <DropdownLabel>Actions</DropdownLabel>
    <DropdownItem icon="folder_open">Open</DropdownItem>
    <DropdownItem icon="share" variant="primary">Share</DropdownItem>
    <DropdownSeparator variant="dashed" spacing="sm" />

    <DropdownItem icon="info">Properties</DropdownItem>
    <DropdownSeparator variant="invisible" />

    <DropdownItem icon="delete" variant="danger">Delete</DropdownItem>
  </div>
</Dropdown>
```

## Accessibility

The dropdown component follows WAI-ARIA best practices:

- **Keyboard Navigation**:
  - `Enter`/`Space` - Open/close dropdown
  - `Escape` - Close dropdown
  - `Tab` - Navigate through items
  - Arrow keys work within the dropdown

- **Screen Readers**:
  - Proper ARIA labels and roles
  - Focus management
  - State announcements

- **Focus Management**:
  - Visible focus indicators
  - Focus trap when open
  - Returns focus to trigger on close

## Performance

- **Lazy Loading**: Tippy.js is loaded only when needed
- **GPU Acceleration**: Smooth animations using transform
- **Minimal Bundle**: No build-time dependencies
- **CDN Cached**: Tippy.js loaded from CDN (cached across sites)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

### How It Works

1. **Server-Side Rendering**: Content is rendered in a `<template>` tag
2. **Progressive Enhancement**: Works without JavaScript (content is accessible)
3. **Client-Side Enhancement**: Tippy.js adds positioning and interactions
4. **Automatic Cleanup**: Instances destroyed on page navigation

### Theme Integration

The dropdown automatically adapts to your site's theme:

```typescript
// Watches for theme changes
const observer = new MutationObserver(() => {
  const isDark = document.documentElement.classList.contains('dark');
  instance.setProps({
    theme: isDark ? 'symphony-dark' : 'symphony-light',
  });
});
```

### Astro View Transitions

Fully compatible with Astro's view transitions:

- Initializes on `DOMContentLoaded`
- Re-initializes on `astro:after-swap`
- Cleans up on `astro:before-swap`

## Troubleshooting

### Dropdown not appearing

1. Check that Tippy.js CSS is loaded in your layout
2. Verify the trigger element exists
3. Check browser console for errors

### Positioning issues

1. Ensure parent containers don't have `overflow: hidden`
2. Try different `placement` values
3. Adjust `offset` prop

### Theme not updating

1. Verify your theme toggle updates `document.documentElement.classList`
2. Check that you're using `theme="auto"`
3. Ensure CSS custom properties are defined

## Related Components

- [Avatar](./Avatar.astro) - User avatars
- [Button](./Button.astro) - Action buttons
- [Dialog](./Dialog.astro) - Modal dialogs
- [Tooltip](./Tooltip.astro) - Hover tooltips

# Enhanced Modal Component - Usage Guide

## Features Inspired by picoModal

### ✅ Core Features

- **Observable Pattern**: Lifecycle events (beforeShow, afterShow, beforeClose, afterClose)
- **Focus Management**: Automatic focus trap and restoration
- **Tab Trapping**: Keyboard navigation loops within modal
- **Body Overflow Control**: Prevents background scrolling
- **Escape Key Support**: Configurable escape key handling
- **Backdrop Click**: Configurable backdrop click to close
- **Multiple Instances**: Support for multiple modals on same page
- **Accessibility**: Full ARIA support and keyboard navigation

## Basic Usage

```astro
---
import { Modal, Button } from '../ui';
---

<Button onclick="openModal('basic-modal')"> Open Modal </Button>

<Modal id="basic-modal" title="Basic Modal">
  <p>This is a basic modal with all default settings.</p>
  <div class="flex justify-end gap-2 mt-4">
    <Button variant="ghost" onclick="closeModal('basic-modal')">
      Cancel
    </Button>
    <Button variant="primary"> Confirm </Button>
  </div>
</Modal>
```

## Advanced Configuration

### Disable Features

```astro
<Modal
  id="custom-modal"
  title="Custom Modal"
  closeOnBackdrop={false}
  closeOnEscape={false}
  focusTrap={false}
  bodyOverflow={false}
  closeButton={false}
>
  <p>Fully customized modal behavior</p>
</Modal>
```

### Size Variants

```astro
<!-- Small modal -->
<Modal id="small-modal" size="sm" title="Small">
  <p>Small modal content</p>
</Modal>

<!-- Medium (default) -->
<Modal id="medium-modal" size="md" title="Medium">
  <p>Medium modal content</p>
</Modal>

<!-- Large -->
<Modal id="large-modal" size="lg" title="Large">
  <p>Large modal content</p>
</Modal>

<!-- Extra Large -->
<Modal id="xl-modal" size="xl" title="Extra Large">
  <p>Extra large modal content</p>
</Modal>

<!-- Full Width -->
<Modal id="full-modal" size="full" title="Full Width">
  <p>Full width modal content</p>
</Modal>
```

## Lifecycle Events

Access modal instance and hook into lifecycle events:

```astro
<Modal id="lifecycle-modal" title="Lifecycle Demo">
  <p>Check console for lifecycle events</p>
</Modal>

<script>
  // Get modal instance
  const modal = getModalInstance('lifecycle-modal');

  if (modal) {
    // Before show event
    modal.beforeShow.watch((detail) => {
      console.log('Before show:', detail);
      // Return false to prevent modal from opening
      // return false;
    });

    // After show event
    modal.afterShow.watch((detail) => {
      console.log('After show:', detail);
      console.log('Trigger:', detail.trigger); // 'api', 'manual', etc.
    });

    // Before close event
    modal.beforeClose.watch((detail) => {
      console.log('Before close:', detail);
      // Return false to prevent modal from closing
      // return confirm('Are you sure you want to close?');
    });

    // After close event
    modal.afterClose.watch((detail) => {
      console.log('After close:', detail);
      console.log('Closed via:', detail.trigger); // 'escape', 'backdrop', 'close-button', 'api'
    });
  }
</script>
```

## Programmatic Control

```astro
<script>
  // Open modal
  openModal('my-modal');

  // Close modal
  closeModal('my-modal');

  // Get instance for advanced control
  const modal = getModalInstance('my-modal');

  if (modal) {
    // Check if visible
    if (modal.isVisible()) {
      console.log('Modal is open');
    }

    // Force close (bypasses beforeClose event)
    modal.forceClose();

    // Open with trigger tracking
    modal.show('custom-trigger');
  }
</script>
```

## Confirmation Modal Pattern

```astro
<Modal id="confirm-modal" title="Confirm Action" size="sm">
  <p class="text-text-secondary mb-6">
    Are you sure you want to delete this item? This action cannot be undone.
  </p>
  <div class="flex justify-end gap-2">
    <Button variant="ghost" onclick="closeModal('confirm-modal')">
      Cancel
    </Button>
    <Button variant="danger" onclick="handleDelete()"> Delete </Button>
  </div>
</Modal>

<script>
  function handleDelete() {
    // Perform delete action
    console.log('Deleting...');
    closeModal('confirm-modal');
  }
</script>
```

## Form Modal Pattern

```astro
<Modal id="form-modal" title="Create New Item" size="md">
  <form id="item-form" class="space-y-4">
    <div>
      <Label for="item-name">Name</Label>
      <Input id="item-name" name="name" required />
    </div>

    <div>
      <Label for="item-description">Description</Label>
      <Textarea id="item-description" name="description" rows={3} />
    </div>

    <div class="flex justify-end gap-2 pt-4">
      <Button type="button" variant="ghost" onclick="closeModal('form-modal')">
        Cancel
      </Button>
      <Button type="submit" variant="primary"> Create </Button>
    </div>
  </form>
</Modal>

<script>
  import { toast } from '../lib/toast';

  document.getElementById('item-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    // Process form data
    console.log('Form data:', Object.fromEntries(formData));

    closeModal('form-modal');
    toast.success('Item created successfully!');
  });
</script>
```

## Prevent Close on Unsaved Changes

```astro
<Modal id="edit-modal" title="Edit Item">
  <form id="edit-form">
    <Input id="edit-input" />
    <div class="flex justify-end gap-2 mt-4">
      <Button type="button" variant="ghost" onclick="closeModal('edit-modal')">
        Cancel
      </Button>
      <Button type="submit" variant="primary"> Save </Button>
    </div>
  </form>
</Modal>

<script>
  let hasUnsavedChanges = false;

  document.getElementById('edit-input')?.addEventListener('input', () => {
    hasUnsavedChanges = true;
  });

  const modal = getModalInstance('edit-modal');
  if (modal) {
    modal.beforeClose.watch(() => {
      if (hasUnsavedChanges) {
        return confirm(
          'You have unsaved changes. Are you sure you want to close?',
        );
      }
      return true;
    });
  }

  document.getElementById('edit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    hasUnsavedChanges = false;
    closeModal('edit-modal');
  });
</script>
```

## Custom ARIA Labels

```astro
<Modal
  id="custom-aria-modal"
  aria-labelledby="custom-title"
  aria-describedby="custom-description"
>
  <Heading level={2} id="custom-title" class="text-xl font-bold mb-2">
    Custom Title
  </Heading>
  <p id="custom-description" class="text-text-secondary">
    This modal uses custom ARIA labels for better accessibility.
  </p>
</Modal>
```

## API Reference

### Props

| Prop               | Type                                     | Default     | Description                       |
| ------------------ | ---------------------------------------- | ----------- | --------------------------------- |
| `id`               | `string`                                 | required    | Unique modal identifier           |
| `title`            | `string`                                 | `undefined` | Modal title (optional)            |
| `size`             | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'`      | Modal size                        |
| `closeOnBackdrop`  | `boolean`                                | `true`      | Close when clicking backdrop      |
| `closeOnEscape`    | `boolean`                                | `true`      | Close when pressing Escape        |
| `closeButton`      | `boolean`                                | `true`      | Show close button                 |
| `focusTrap`        | `boolean`                                | `true`      | Enable focus trapping             |
| `bodyOverflow`     | `boolean`                                | `true`      | Manage body overflow              |
| `aria-labelledby`  | `string`                                 | auto        | Custom ARIA label reference       |
| `aria-describedby` | `string`                                 | auto        | Custom ARIA description reference |

### Global Functions

```typescript
// Open a modal
openModal(id: string): ModalInstance | null

// Close a modal
closeModal(id: string): void

// Get modal instance for advanced control
getModalInstance(id: string): ModalInstance | undefined
```

### ModalInstance Methods

```typescript
// Show the modal
show(trigger?: string): void

// Close the modal
close(trigger?: string): void

// Force close (bypasses beforeClose)
forceClose(): void

// Check if modal is visible
isVisible(): boolean

// Lifecycle hooks
beforeShow.watch(callback: (detail) => boolean | void)
afterShow.watch(callback: (detail) => void)
beforeClose.watch(callback: (detail) => boolean | void)
afterClose.watch(callback: (detail) => void)
```

## Best Practices

1. **Always provide unique IDs** for each modal
2. **Use lifecycle events** for complex interactions
3. **Provide ARIA labels** for accessibility
4. **Keep modals focused** - one purpose per modal
5. **Handle form submissions** properly before closing
6. **Test keyboard navigation** - Tab, Shift+Tab, Escape
7. **Consider mobile UX** - use appropriate sizes
8. **Prevent data loss** - warn on unsaved changes

## Accessibility Features

- ✅ ARIA `role="dialog"` and `aria-modal="true"`
- ✅ Automatic focus management
- ✅ Tab key trapping within modal
- ✅ Escape key to close
- ✅ Focus restoration on close
- ✅ Screen reader announcements
- ✅ Keyboard-only navigation support

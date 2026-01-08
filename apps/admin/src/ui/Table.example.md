# Table Component - Usage Guide

## Features

### ✅ Core Features

- **Composable Parts**: Head, Body, Row, Header, Cell, Footer, Caption
- **Multiple Variants**: Default, bordered, striped, minimal
- **Responsive Design**: Automatic horizontal scroll on overflow
- **Sortable Columns**: Built-in sorting with visual indicators
- **Hover Effects**: Optional row hover states
- **Flexible Sizing**: Small, medium, large sizes
- **Accessibility**: Proper semantic HTML and ARIA attributes
- **Alignment Options**: Left, center, right alignment for cells

## Basic Usage

```astro
---
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from '../ui';
---

<Table>
  <TableHead>
    <TableRow>
      <TableHeader>Name</TableHeader>
      <TableHeader>Email</TableHeader>
      <TableHeader>Role</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>john@example.com</TableCell>
      <TableCell>Admin</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Jane Smith</TableCell>
      <TableCell>jane@example.com</TableCell>
      <TableCell>User</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Variants

### Default Table

```astro
<Table variant="default">
  <TableHead>
    <TableRow>
      <TableHeader>Product</TableHeader>
      <TableHeader>Price</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Widget</TableCell>
      <TableCell>$19.99</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Bordered Table

```astro
<Table variant="bordered">
  <TableHead>
    <TableRow>
      <TableHeader>ID</TableHeader>
      <TableHeader>Status</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>001</TableCell>
      <TableCell>Active</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Striped Table

```astro
<Table variant="striped">
  <TableHead>
    <TableRow>
      <TableHeader>Date</TableHeader>
      <TableHeader>Event</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>2024-01-01</TableCell>
      <TableCell>New Year</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>2024-12-25</TableCell>
      <TableCell>Christmas</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Minimal Table

```astro
<Table variant="minimal">
  <TableHead>
    <TableRow>
      <TableHeader>Key</TableHeader>
      <TableHeader>Value</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>API Key</TableCell>
      <TableCell>sk_test_123</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Sizes

```astro
<!-- Small -->
<Table size="sm">
  <TableHead>
    <TableRow>
      <TableHeader>Compact</TableHeader>
      <TableHeader>Data</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Small</TableCell>
      <TableCell>Text</TableCell>
    </TableRow>
  </TableBody>
</Table>

<!-- Medium (default) -->
<Table size="md">
  <TableHead>
    <TableRow>
      <TableHeader>Standard</TableHeader>
      <TableHeader>Size</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Medium</TableCell>
      <TableCell>Text</TableCell>
    </TableRow>
  </TableBody>
</Table>

<!-- Large -->
<Table size="lg">
  <TableHead>
    <TableRow>
      <TableHeader>Spacious</TableHeader>
      <TableHeader>Layout</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Large</TableCell>
      <TableCell>Text</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Hoverable Rows

```astro
<Table hoverable>
  <TableHead>
    <TableRow>
      <TableHeader>User</TableHeader>
      <TableHeader>Action</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Alice</TableCell>
      <TableCell>View Profile</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Bob</TableCell>
      <TableCell>View Profile</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Cell Alignment

```astro
<Table>
  <TableHead>
    <TableRow>
      <TableHeader align="left">Product</TableHeader>
      <TableHeader align="center">Status</TableHeader>
      <TableHeader align="right">Price</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell align="left">Widget Pro</TableCell>
      <TableCell align="center">✓ In Stock</TableCell>
      <TableCell align="right">$29.99</TableCell>
    </TableRow>
    <TableRow>
      <TableCell align="left">Gadget Plus</TableCell>
      <TableCell align="center">✗ Out of Stock</TableCell>
      <TableCell align="right">$49.99</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Sortable Columns

```astro
<Table id="sortable-table" variant="striped" hoverable>
  <TableHead>
    <TableRow>
      <TableHeader sortable>Name</TableHeader>
      <TableHeader sortable align="center">Status</TableHeader>
      <TableHeader sortable align="right">Score</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>Alice Johnson</TableCell>
      <TableCell align="center">Active</TableCell>
      <TableCell align="right">95</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Bob Smith</TableCell>
      <TableCell align="center">Inactive</TableCell>
      <TableCell align="right">87</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Charlie Brown</TableCell>
      <TableCell align="center">Active</TableCell>
      <TableCell align="right">92</TableCell>
    </TableRow>
  </TableBody>
</Table>

<script>
  // Listen for sort events
  const table = document.getElementById('sortable-table');

  table?.addEventListener('table-sort', ((event: CustomEvent) => {
    const { column, direction, header } = event.detail;

    console.log('Sort triggered:', { column, direction });

    if (direction === 'none') {
      // Reset to original order
      return;
    }

    // Get table body and rows
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody?.querySelectorAll('tr') || []);

    // Sort rows
    rows.sort((a, b) => {
      const aCell = a.cells[column]?.textContent?.trim() || '';
      const bCell = b.cells[column]?.textContent?.trim() || '';

      // Try numeric comparison first
      const aNum = parseFloat(aCell);
      const bNum = parseFloat(bCell);

      if (!isNaN(aNum) && !isNaN(bNum)) {
        return direction === 'asc' ? aNum - bNum : bNum - aNum;
      }

      // Fall back to string comparison
      return direction === 'asc'
        ? aCell.localeCompare(bCell)
        : bCell.localeCompare(aCell);
    });

    // Re-append sorted rows
    rows.forEach((row) => tbody?.appendChild(row));
  }) as EventListener);
</script>
```

## With Caption

```astro
<Table variant="default">
  <TableCaption> User Activity Report - Last 30 Days </TableCaption>

  <TableHead>
    <TableRow>
      <TableHeader>User</TableHeader>
      <TableHeader align="right">Sessions</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell align="right">45</TableCell>
    </TableRow>
  </TableBody>
</Table>

<!-- Caption at bottom -->
<Table variant="default">
  <TableHead>
    <TableRow>
      <TableHeader>Metric</TableHeader>
      <TableHeader>Value</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>Total Users</TableCell>
      <TableCell>1,234</TableCell>
    </TableRow>
  </TableBody>

  <TableCaption position="bottom"> Data as of January 2024 </TableCaption>
</Table>
```

## With Footer

```astro
<Table variant="striped">
  <TableHead>
    <TableRow>
      <TableHeader>Item</TableHeader>
      <TableHeader align="right">Quantity</TableHeader>
      <TableHeader align="right">Price</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>Widget</TableCell>
      <TableCell align="right">5</TableCell>
      <TableCell align="right">$99.95</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Gadget</TableCell>
      <TableCell align="right">3</TableCell>
      <TableCell align="right">$149.97</TableCell>
    </TableRow>
  </TableBody>

  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell align="right">8</TableCell>
      <TableCell align="right">$249.92</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

## Complex Example with Actions

```astro
---
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
  Button,
  Badge,
} from '../ui';
---

<Table variant="default" size="md" hoverable>
  <TableHead>
    <TableRow>
      <TableHeader>User</TableHeader>
      <TableHeader align="center">Status</TableHeader>
      <TableHeader align="center">Role</TableHeader>
      <TableHeader align="right">Actions</TableHeader>
    </TableRow>
  </TableHead>

  <TableBody>
    <TableRow>
      <TableCell>
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 rounded-full bg-symphony-primary/20 flex items-center justify-center"
          >
            <span class="text-sm font-medium">JD</span>
          </div>
          <div>
            <div class="font-medium">John Doe</div>
            <div class="text-xs text-text-tertiary">john@example.com</div>
          </div>
        </div>
      </TableCell>
      <TableCell align="center">
        <Badge variant="success" size="sm">Active</Badge>
      </TableCell>
      <TableCell align="center">
        <Badge variant="primary" size="sm">Admin</Badge>
      </TableCell>
      <TableCell align="right">
        <div class="flex justify-end gap-2">
          <Button variant="ghost" size="sm">Edit</Button>
          <Button variant="ghost" size="sm">Delete</Button>
        </div>
      </TableCell>
    </TableRow>

    <TableRow>
      <TableCell>
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 rounded-full bg-symphony-secondary/20 flex items-center justify-center"
          >
            <span class="text-sm font-medium">JS</span>
          </div>
          <div>
            <div class="font-medium">Jane Smith</div>
            <div class="text-xs text-text-tertiary">jane@example.com</div>
          </div>
        </div>
      </TableCell>
      <TableCell align="center">
        <Badge variant="warning" size="sm">Pending</Badge>
      </TableCell>
      <TableCell align="center">
        <Badge variant="secondary" size="sm">User</Badge>
      </TableCell>
      <TableCell align="right">
        <div class="flex justify-end gap-2">
          <Button variant="ghost" size="sm">Edit</Button>
          <Button variant="ghost" size="sm">Delete</Button>
        </div>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Responsive Table

```astro
<!-- Automatically scrolls horizontally on small screens -->
<Table responsive variant="bordered">
  <TableHead>
    <TableRow>
      <TableHeader>ID</TableHeader>
      <TableHeader>Name</TableHeader>
      <TableHeader>Email</TableHeader>
      <TableHeader>Phone</TableHeader>
      <TableHeader>Address</TableHeader>
      <TableHeader>City</TableHeader>
      <TableHeader>Country</TableHeader>
      <TableHeader>Status</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>001</TableCell>
      <TableCell>John Doe</TableCell>
      <TableCell>john@example.com</TableCell>
      <TableCell>+1 234 567 8900</TableCell>
      <TableCell>123 Main St</TableCell>
      <TableCell>New York</TableCell>
      <TableCell>USA</TableCell>
      <TableCell>Active</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Empty State

```astro
---
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
  EmptyState,
} from '../ui';
---

<Table variant="default">
  <TableHead>
    <TableRow>
      <TableHeader>Name</TableHeader>
      <TableHeader>Email</TableHeader>
      <TableHeader>Status</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell colspan="3">
        <EmptyState
          title="No users found"
          description="There are no users to display at this time."
        />
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## API Reference

### Table Props

| Prop               | Type                                                | Default     | Description                |
| ------------------ | --------------------------------------------------- | ----------- | -------------------------- |
| `id`               | `string`                                            | `undefined` | Unique table identifier    |
| `variant`          | `'default' \| 'bordered' \| 'striped' \| 'minimal'` | `'default'` | Table style variant        |
| `size`             | `'sm' \| 'md' \| 'lg'`                              | `'md'`      | Table size                 |
| `hoverable`        | `boolean`                                           | `false`     | Enable row hover effects   |
| `responsive`       | `boolean`                                           | `true`      | Enable responsive overflow |
| `class`            | `string`                                            | `undefined` | Additional CSS classes     |
| `aria-label`       | `string`                                            | `undefined` | Accessibility label        |
| `aria-describedby` | `string`                                            | `undefined` | Accessibility description  |

### TableHeader Props

| Prop       | Type                            | Default     | Description    |
| ---------- | ------------------------------- | ----------- | -------------- |
| `align`    | `'left' \| 'center' \| 'right'` | `'left'`    | Text alignment |
| `sortable` | `boolean`                       | `false`     | Enable sorting |
| `variant`  | `'default' \| 'none'`           | `'default'` | Style variant  |

### TableCell Props

| Prop      | Type                            | Default     | Description    |
| --------- | ------------------------------- | ----------- | -------------- |
| `align`   | `'left' \| 'center' \| 'right'` | `'left'`    | Text alignment |
| `variant` | `'default' \| 'none'`           | `'default'` | Style variant  |

### TableCaption Props

| Prop       | Type                  | Default     | Description      |
| ---------- | --------------------- | ----------- | ---------------- |
| `position` | `'top' \| 'bottom'`   | `'top'`     | Caption position |
| `variant`  | `'default' \| 'none'` | `'default'` | Style variant    |

## Events

### table-sort Event

Dispatched when a sortable column header is clicked.

```typescript
interface TableSortEvent {
  column: number; // Column index
  direction: 'asc' | 'desc' | 'none'; // Sort direction
  header: HTMLElement; // Header element
}
```

**Usage:**

```astro
<script>
  document
    .getElementById('my-table')
    ?.addEventListener('table-sort', (event) => {
      const { column, direction, header } = event.detail;
      // Implement custom sorting logic
    });
</script>
```

## Best Practices

1. **Use semantic HTML** - Always use proper table structure (thead, tbody, tfoot)
2. **Provide captions** - Use `TableCaption` for accessibility
3. **Align numbers right** - Right-align numeric data for better readability
4. **Keep tables simple** - Avoid overly complex nested structures
5. **Use responsive prop** - Enable horizontal scroll for wide tables on mobile
6. **Add hover effects** - Use `hoverable` for interactive tables
7. **Sort client-side** - Implement sorting for better UX on small datasets
8. **Consider pagination** - For large datasets, implement pagination
9. **Use proper ARIA** - Add `aria-label` for screen readers
10. **Test keyboard navigation** - Ensure tab navigation works correctly

## Accessibility Features

- ✅ Semantic HTML (`<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<caption>`)
- ✅ Proper scope attributes on headers
- ✅ ARIA attributes support
- ✅ Keyboard navigation for sortable columns
- ✅ Focus states for interactive elements
- ✅ Screen reader friendly
- ✅ High contrast support

## Performance Tips

1. **Limit rows** - Use pagination for tables with >100 rows
2. **Virtual scrolling** - Consider virtual scrolling for very large datasets
3. **Lazy loading** - Load data on demand for better initial load time
4. **Optimize sorting** - Cache sorted results when possible
5. **Use CSS containment** - Add `contain: layout` for better rendering performance

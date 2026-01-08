// @ts-nocheck
// Export all UI primitives for easy importing
// TypeScript doesn't understand Astro component imports, but they work at runtime

// Layout & Typography
export { default as Container } from './Container.astro';
export { default as Heading } from './Heading.astro';
export { default as Text } from './Text.astro';
export { default as Separator } from './Separator.astro';

// Theme & Branding
export { default as Logo } from '../components/Global/Logo.astro';

// Form Components
export { default as Button } from './Button.astro';
export { default as Link } from './Link.astro';
export { default as Input } from './Input.astro';
export { default as OTPInput } from '../components/VerifyEmail/OTPInput.astro';
export { default as Textarea } from './Textarea.astro';
export { default as Label } from './Label.astro';
export { default as Select } from './Select.astro';
export { default as Checkbox } from './Checkbox.astro';
export { default as Radio } from './Radio.astro';
export { default as Switch } from './Switch.astro';

// Display Components
export { default as Card } from './Card.astro';
export { default as Badge } from './Badge.astro';
export { default as Avatar } from './Avatar.astro';
export { default as Alert } from './Alert.astro';
export { default as Progress } from './Progress.astro';
export { default as Skeleton } from './Skeleton.astro';
export { default as Tooltip } from './Tooltip.astro';
export { default as Image } from './Image.astro';
export { default as Icon } from './Icon.astro';
export { default as Spinner } from './Spinner.astro';
export { default as Modal } from './Modal.astro';
export { default as Divider } from './Divider.astro';
export { default as EmptyState } from './EmptyState.astro';
export { default as Kbd } from './Kbd.astro';
export { default as SChart } from './SChart.astro';
export { default as Table } from './Table.astro';
export { default as TableHead } from './TableHead.astro';
export { default as TableBody } from './TableBody.astro';
export { default as TableRow } from './TableRow.astro';
export { default as TableHeader } from './TableHeader.astro';
export { default as TableCell } from './TableCell.astro';
export { default as TableFooter } from './TableFooter.astro';
export { default as TableCaption } from './TableCaption.astro';

// Interactive Components
export { default as Dialog } from './Dialog.astro';
export { default as Dropdown } from './Dropdown.astro';
export { default as DropdownItem } from './DropdownItem.astro';
export { default as DropdownSeparator } from './DropdownSeparator.astro';
export { default as DropdownLabel } from './DropdownLabel.astro';
export { default as Tabs } from './Tabs.astro';
export { default as TabsList } from './TabsList.astro';
export { default as TabsTrigger } from './TabsTrigger.astro';
export { default as TabsContent } from './TabsContent.astro';
export { default as Accordion } from './Accordion.astro';
export { default as AccordionItem } from './AccordionItem.astro';
export { default as AccordionTrigger } from './AccordionTrigger.astro';
export { default as AccordionContent } from './AccordionContent.astro';

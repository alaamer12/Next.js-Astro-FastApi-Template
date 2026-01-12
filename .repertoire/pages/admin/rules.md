# System Rules: Admin Panel

**Frontend App**: admin
**Framework**: Astro 5.14.4
**Created**: January 12, 2026
**Last Updated**: January 12, 2026

---

## Framework Version Details
Astro 5.14.4 provides:
- Static site generation with dynamic islands
- Built-in TypeScript support
- Component-based architecture
- Optimized build output
- Server-side rendering capabilities
- Integration with various UI frameworks

## System Traits

### Internationalization (i18n)
- **Supported Languages**: Arabic (ar), English (en) - Admin interface English only
- **Default Language**: English ('en') - Admin users typically English-proficient
- **RTL Support**: Not required for admin interface
- **Translation System**: Optional - can use hardcoded English for admin efficiency
- **Translation Function**: `t('key.path')` where beneficial, hardcoded acceptable for MVP

### Technical Constraints
- **Browser Support**: Modern browsers (admin users typically have updated browsers)
- **Mobile Support**: Responsive design for tablet/mobile admin access
- **Framework Version**: Astro 5.14.4 with static generation
- **Performance**: Fast loading for admin operations and data management

---

## Implementation Rules

### Text and Content Rules
- **✅ PREFERRED**: Use translation keys for user-facing admin messages
- **✅ ACCEPTABLE**: Hardcoded English text for internal admin labels (can be refactored later)
- **✅ REQUIRED**: Meaningful labels and descriptions for all admin functions
- **✅ REQUIRED**: Clear error messages for admin operations
- **✅ REQUIRED**: Consistent terminology across admin interface

**Example:**
```typescript
// ✅ Preferred - using translation
<button>{t('admin.fund.create')}</button>

// ✅ Acceptable for MVP - hardcoded admin text
<button>Create New Fund</button>
```

### Component Rules
- **✅ REQUIRED**: All interactive elements must have `cursor-pointer`
- **✅ REQUIRED**: All action components must have loading states
- **✅ REQUIRED**: All form inputs must have validation feedback
- **✅ REQUIRED**: All data tables must have empty states
- **✅ REQUIRED**: All components must handle error states gracefully
- **✅ REQUIRED**: Confirmation dialogs for destructive actions

### Styling Rules
- **✅ REQUIRED**: Use design system tokens from `@snduk/style`
- **✅ REQUIRED**: Follow responsive breakpoints for tablet/mobile admin access
- **✅ REQUIRED**: Consistent admin theme (professional, clean interface)
- **✅ REQUIRED**: Clear visual hierarchy for admin operations
- **❌ FORBIDDEN**: Inline styles (use Tailwind classes or CSS modules)

### Data Handling Rules
- **✅ REQUIRED**: Loading states for all async operations (fund CRUD, data imports)
- **✅ REQUIRED**: Error boundaries for component error handling
- **✅ REQUIRED**: Retry mechanisms for failed API calls
- **✅ REQUIRED**: Optimistic updates for admin operations
- **❌ FORBIDDEN**: Blocking UI during data operations
- **✅ REQUIRED**: Proper validation before data submission

### Asset Rules
- **✅ REQUIRED**: Optimized images for fund logos and admin assets
- **✅ REQUIRED**: Lazy loading for large data tables
- **✅ REQUIRED**: Alt text for all images
- **✅ REQUIRED**: Icon consistency (use approved icon library)
- **❌ FORBIDDEN**: Large unoptimized assets
- **✅ REQUIRED**: File upload validation and size limits

### Accessibility Rules
- **✅ REQUIRED**: Semantic HTML elements
- **✅ REQUIRED**: ARIA labels for complex admin interfaces
- **✅ REQUIRED**: Keyboard navigation support
- **✅ REQUIRED**: Focus indicators visible and consistent
- **✅ REQUIRED**: Screen reader support for admin users with disabilities

### Form Rules
- **✅ REQUIRED**: Client-side validation with server-side backup
- **✅ REQUIRED**: Clear error messages with specific guidance
- **✅ REQUIRED**: Required field indicators
- **✅ REQUIRED**: Form submission loading states
- **✅ REQUIRED**: Success confirmation after operations
- **✅ REQUIRED**: Auto-save for long forms (fund creation/editing)

### Navigation Rules
- **✅ REQUIRED**: Current section highlighting in admin sidebar
- **✅ REQUIRED**: Breadcrumbs for deep admin pages
- **✅ REQUIRED**: Loading indicators during page transitions
- **❌ FORBIDDEN**: Navigation that breaks browser back button
- **✅ REQUIRED**: Quick access to frequently used admin functions

### Admin-Specific Rules
- **✅ REQUIRED**: Confirmation dialogs for destructive actions (delete fund, bulk operations)
- **✅ REQUIRED**: Audit logging for all admin actions
- **✅ REQUIRED**: Role-based access control (admin-only access)
- **✅ REQUIRED**: Data validation before database operations
- **✅ REQUIRED**: Bulk operation progress indicators
- **✅ REQUIRED**: CSV import/export functionality with error reporting

---

## Code Patterns

### Admin Authentication
```typescript
// Admin route protection
import { getSession } from '@kit/auth';

export async function getServerSideProps(context) {
  const session = await getSession(context);
  
  if (!session || session.user.tier !== 'admin') {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }
  
  return { props: { user: session.user } };
}
```

### Data Management Pattern
```typescript
// Fund management component
function FundManager() {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const handleDelete = async (fundId) => {
    const confirmed = await showConfirmDialog('Delete this fund?');
    if (!confirmed) return;
    
    try {
      setLoading(true);
      await deleteFund(fundId);
      setFunds(funds.filter(f => f.id !== fundId));
      showSuccessMessage('Fund deleted successfully');
    } catch (error) {
      showErrorMessage('Failed to delete fund');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage error={error} />}
      <FundTable funds={funds} onDelete={handleDelete} />
    </div>
  );
}
```

### CSV Import Pattern
```typescript
// CSV import component
function CSVImporter({ onImportComplete }) {
  const [file, setFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [results, setResults] = useState(null);
  
  const handleImport = async () => {
    if (!file) return;
    
    setImporting(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/admin/import-funds', {
        method: 'POST',
        body: formData,
      });
      
      const results = await response.json();
      setResults(results);
      
      if (results.success) {
        showSuccessMessage(`Imported ${results.imported} funds`);
        onImportComplete();
      } else {
        showErrorMessage(`Import failed: ${results.errors.length} errors`);
      }
    } catch (error) {
      showErrorMessage('Import failed');
    } finally {
      setImporting(false);
    }
  };
  
  return (
    <div>
      <FileUpload onFileSelect={setFile} accept=".csv" />
      <button onClick={handleImport} disabled={!file || importing}>
        {importing ? 'Importing...' : 'Import CSV'}
      </button>
      {results && <ImportResults results={results} />}
    </div>
  );
}
```

### Admin Form Pattern
```typescript
// Fund creation/editing form
function FundForm({ fund, onSave }) {
  const [formData, setFormData] = useState(fund || {});
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    const validationErrors = validateFundData(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setSaving(true);
    try {
      const savedFund = await saveFund(formData);
      showSuccessMessage('Fund saved successfully');
      onSave(savedFund);
    } catch (error) {
      showErrorMessage('Failed to save fund');
      setErrors(error.fieldErrors || {});
    } finally {
      setSaving(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <FormField
        label="Fund Name"
        value={formData.name}
        onChange={(value) => setFormData({...formData, name: value})}
        error={errors.name}
        required
      />
      {/* More form fields */}
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Fund'}
      </button>
    </form>
  );
}
```

---

## Quality Checklist

Before any admin component or page is considered complete, verify:

### Functionality Compliance
- [ ] Admin authentication required
- [ ] Loading states for all operations
- [ ] Error handling with clear messages
- [ ] Confirmation dialogs for destructive actions
- [ ] Form validation (client and server-side)
- [ ] Success feedback for completed operations

### Data Management Compliance
- [ ] CRUD operations work correctly
- [ ] Bulk operations have progress indicators
- [ ] CSV import/export functionality
- [ ] Data validation before submission
- [ ] Audit logging for admin actions

### User Experience Compliance
- [ ] Responsive design for tablet/mobile admin access
- [ ] Clear navigation and breadcrumbs
- [ ] Consistent styling across admin interface
- [ ] Keyboard navigation functional
- [ ] Empty states for no data scenarios

---

## Notes

### Admin Panel Specific Considerations
- Primary users are fund managers and platform administrators
- English-only interface acceptable for MVP (admin users typically English-proficient)
- Focus on efficiency and data management capabilities
- Clear audit trails for all administrative actions
- Robust error handling for data operations
- CSV import/export essential for fund data management

### Security Considerations
- Admin-only access with proper authentication
- Role-based permissions for different admin functions
- Secure file upload handling
- Input validation and sanitization
- Audit logging for compliance and debugging

### Performance Considerations
- Efficient data tables with pagination
- Lazy loading for large datasets
- Optimized CSV processing
- Caching for frequently accessed admin data
- Fast response times for admin operations
# Form Validation Patterns

**Purpose**: Form handling and validation patterns (framework-agnostic)
**Last Updated**: [Date]

> **📖 Related Documentation:**
> - **Container/Presentation Pattern**: See `.repertoire/practice/data_fetching.md` for comprehensive DO's and DON'Ts
> - **React Patterns**: See `.repertoire/practice/react_patterns.md` for React-specific implementations
> 
> **Note**: Form handling typically splits into:
> - **Container**: Handles form submission, API calls, and business logic
> - **Presentational Form**: Handles form state, validation, and UI rendering
> 
> See `password-sign-in-container.tsx` and `password-sign-in-form.tsx` for real examples.

---

## Form Validation Philosophy

**Approach**: Client-side validation with server-side backup
**Timing**: Validate on blur (not on keystroke) to respect user focus
**Feedback**: Clear, actionable error messages with recovery guidance
**Cultural**: Respectful Arabic messaging ("يرجى التحقق من" not "خطأ")

---

## Basic Form Pattern

### Pattern 1: Simple Form with Validation

**Conceptual Structure**:
```typescript
// Apply this pattern with your form library (React Hook Form, Formik, etc.)

function LoginForm() {
  const { t } = useTranslation();
  
  // 1. Initialize form with validation schema
  const form = useFormLibrary({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: {
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      },
      password: {
        required: true,
        minLength: 8,
      },
    },
    validateOn: 'blur', // Validate when user leaves field
  });
  
  // 2. Handle form submission
  const handleSubmit = async (values) => {
    try {
      await loginUser(values);
      // Success handling
      toast.success(t('auth.login.success'));
    } catch (error) {
      // Error handling
      toast.error(t('auth.login.error'));
    }
  };
  
  // 3. Render form with validation feedback
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
      <FormField
        label={t('auth.form.email.label')}
        error={form.errors.email}
        touched={form.touched.email}
      >
        <Input
          type="email"
          value={form.values.email}
          onChange={form.handleChange('email')}
          onBlur={form.handleBlur('email')}
          placeholder={t('auth.form.email.placeholder')}
        />
      </FormField>
      
      <FormField
        label={t('auth.form.password.label')}
        error={form.errors.password}
        touched={form.touched.password}
      >
        <Input
          type="password"
          value={form.values.password}
          onChange={form.handleChange('password')}
          onBlur={form.handleBlur('password')}
          placeholder={t('auth.form.password.placeholder')}
        />
      </FormField>
      
      <Button 
        type="submit" 
        disabled={form.isSubmitting || !form.isValid}
      >
        {form.isSubmitting ? t('actions.loading') : t('auth.login.submit')}
      </Button>
    </form>
  );
}
```

**Key Points**:
- Validate on blur, not on keystroke (respects user focus)
- Show errors only after field is touched
- Disable submit button during submission
- Provide loading state feedback
- Use translation keys for all text

---

## Validation Rules Patterns

### Pattern 2: Common Validation Rules

**Conceptual validation schema**:
```typescript
// Define validation rules (adapt to your validation library)

const validationRules = {
  // Required field
  required: {
    rule: (value) => value !== '' && value !== null && value !== undefined,
    message: (field) => t('validation.required', { field }),
  },
  
  // Email format
  email: {
    rule: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: () => t('validation.email'),
  },
  
  // Minimum length
  minLength: (min) => ({
    rule: (value) => value.length >= min,
    message: (field) => t('validation.minLength', { field, min }),
  }),
  
  // Maximum length
  maxLength: (max) => ({
    rule: (value) => value.length <= max,
    message: (field) => t('validation.maxLength', { field, max }),
  }),
  
  // Numeric range
  range: (min, max) => ({
    rule: (value) => {
      const num = Number(value);
      return num >= min && num <= max;
    },
    message: (field) => t('validation.range', { field, min, max }),
  }),
  
  // Pattern matching
  pattern: (regex, patternName) => ({
    rule: (value) => regex.test(value),
    message: (field) => t('validation.pattern', { field, pattern: patternName }),
  }),
  
  // Custom validation
  custom: (validatorFn, errorMessage) => ({
    rule: validatorFn,
    message: () => errorMessage,
  }),
};

// Usage example
const userFormSchema = {
  email: [
    validationRules.required,
    validationRules.email,
  ],
  password: [
    validationRules.required,
    validationRules.minLength(8),
    validationRules.pattern(/[A-Z]/, 'uppercase'),
  ],
  age: [
    validationRules.required,
    validationRules.range(18, 100),
  ],
};
```

---

## Form Field Component Pattern

### Pattern 3: Reusable Form Field Wrapper

**Conceptual structure**:
```typescript
// Reusable form field component with validation feedback

interface FormFieldProps {
  label: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

function FormField({ 
  label, 
  error, 
  touched, 
  required, 
  hint, 
  children 
}: FormFieldProps) {
  const showError = touched && error;
  
  return (
    <div className="space-y-2">
      {/* Label */}
      <label className="text-body-sm font-medium">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </label>
      
      {/* Input (passed as children) */}
      <div className={cn(
        'relative',
        showError && 'animate-shake' // Gentle shake on error
      )}>
        {children}
      </div>
      
      {/* Error message */}
      {showError && (
        <p className="text-destructive text-sm flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          {error}
        </p>
      )}
      
      {/* Hint text */}
      {hint && !showError && (
        <p className="text-muted-foreground text-sm">{hint}</p>
      )}
    </div>
  );
}

// Usage
<FormField
  label={t('form.email.label')}
  error={form.errors.email}
  touched={form.touched.email}
  required
  hint={t('form.email.hint')}
>
  <Input {...form.getFieldProps('email')} />
</FormField>
```

---

## Multi-Field Validation Pattern

### Pattern 4: Related Field Validation

**Example: Password confirmation**:
```typescript
function RegistrationForm() {
  const { t } = useTranslation();
  
  const form = useFormLibrary({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validate: (values) => {
      const errors = {};
      
      // Individual field validation
      if (!values.password) {
        errors.password = t('validation.required', { field: t('form.password.label') });
      } else if (values.password.length < 8) {
        errors.password = t('validation.minLength', { field: t('form.password.label'), min: 8 });
      }
      
      // Cross-field validation
      if (values.confirmPassword !== values.password) {
        errors.confirmPassword = t('validation.passwordMismatch');
      }
      
      return errors;
    },
  });
  
  return (
    <form onSubmit={form.handleSubmit}>
      <FormField
        label={t('form.password.label')}
        error={form.errors.password}
        touched={form.touched.password}
      >
        <Input type="password" {...form.getFieldProps('password')} />
      </FormField>
      
      <FormField
        label={t('form.confirmPassword.label')}
        error={form.errors.confirmPassword}
        touched={form.touched.confirmPassword}
      >
        <Input type="password" {...form.getFieldProps('confirmPassword')} />
      </FormField>
      
      <Button type="submit">{t('actions.register')}</Button>
    </form>
  );
}
```

---

## Async Validation Pattern

### Pattern 5: Server-Side Validation

**Example: Check if email exists**:
```typescript
function EmailField() {
  const { t } = useTranslation();
  const [isChecking, setIsChecking] = useState(false);
  const [asyncError, setAsyncError] = useState('');
  
  const checkEmailAvailability = async (email: string) => {
    if (!email) return;
    
    setIsChecking(true);
    setAsyncError('');
    
    try {
      const response = await fetch(`/api/check-email?email=${email}`);
      const data = await response.json();
      
      if (data.exists) {
        setAsyncError(t('validation.emailTaken'));
      }
    } catch (error) {
      // Handle error silently or show generic message
    } finally {
      setIsChecking(false);
    }
  };
  
  // Debounce the check
  const debouncedCheck = useDebouncedCallback(checkEmailAvailability, 500);
  
  return (
    <FormField
      label={t('form.email.label')}
      error={asyncError}
      touched={true}
    >
      <div className="relative">
        <Input
          type="email"
          onChange={(e) => {
            form.handleChange('email')(e);
            debouncedCheck(e.target.value);
          }}
          onBlur={form.handleBlur('email')}
        />
        {isChecking && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <Spinner className="w-4 h-4" />
          </div>
        )}
      </div>
    </FormField>
  );
}
```

---

## Complex Form Pattern

### Pattern 6: Multi-Step Form with Validation

**Conceptual structure**:
```typescript
function InvestmentQuestionnaire() {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;
  
  const form = useFormLibrary({
    initialValues: {
      // Step 1
      investmentDuration: '',
      // Step 2
      riskTolerance: '',
      // ... more steps
    },
    validate: (values) => {
      // Validate only current step fields
      return validateStep(currentStep, values);
    },
  });
  
  const handleNext = async () => {
    // Validate current step
    const stepErrors = await form.validateFields(getStepFields(currentStep));
    
    if (Object.keys(stepErrors).length === 0) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };
  
  const handleSubmit = async (values) => {
    try {
      await submitQuestionnaire(values);
      // Navigate to results
    } catch (error) {
      toast.error(t('questionnaire.error'));
    }
  };
  
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
      {/* Progress indicator */}
      <ProgressBar current={currentStep} total={totalSteps} />
      
      {/* Step content */}
      {currentStep === 1 && <Step1Fields form={form} />}
      {currentStep === 2 && <Step2Fields form={form} />}
      {/* ... more steps */}
      
      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          {t('actions.previous')}
        </Button>
        
        {currentStep < totalSteps ? (
          <Button type="button" onClick={handleNext}>
            {t('actions.next')}
          </Button>
        ) : (
          <Button type="submit" disabled={form.isSubmitting}>
            {form.isSubmitting ? t('actions.submitting') : t('actions.submit')}
          </Button>
        )}
      </div>
    </form>
  );
}
```

---

## Form State Management

### Pattern 7: Form State Patterns

**Loading states**:
```typescript
function FormWithStates() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  
  const handleSubmit = async (values) => {
    setFormState('submitting');
    
    try {
      await submitData(values);
      setFormState('success');
      // Show success message
      toast.success(t('form.success'));
      // Reset form or redirect
    } catch (error) {
      setFormState('error');
      // Show error message
      toast.error(t('form.error'));
    }
  };
  
  return (
    <form>
      {/* Form fields */}
      
      <Button 
        type="submit" 
        disabled={formState === 'submitting'}
      >
        {formState === 'submitting' && <Spinner className="mr-2" />}
        {formState === 'submitting' ? t('actions.submitting') : t('actions.submit')}
      </Button>
      
      {formState === 'success' && (
        <Alert variant="success">
          <CheckCircle className="w-4 h-4" />
          <AlertDescription>{t('form.successMessage')}</AlertDescription>
        </Alert>
      )}
      
      {formState === 'error' && (
        <Alert variant="destructive">
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>{t('form.errorMessage')}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
```

---

## Anti-Patterns to Avoid

### ❌ Anti-Pattern 1: Using watch() and setValue() Instead of Controller

**DON'T manually control inputs with watch/setValue**:
```typescript
// ❌ BAD - Causes unnecessary re-renders
function LoginForm() {
  const { watch, setValue } = useForm();
  const email = watch('email');

  return (
    <input
      value={email}
      onChange={(e) => setValue('email', e.target.value)}
    />
  );
}

// ✅ GOOD - Use register or Controller
function LoginForm() {
  const { register } = useForm();

  return <input {...register('email')} />;
}

// ✅ GOOD - For controlled components
function LoginForm() {
  const { control } = useForm();

  return (
    <Controller
      name="email"
      control={control}
      render={({ field }) => <Input {...field} />}
    />
  );
}
```

**Why it's bad**: Causes entire component to re-render on every keystroke, breaks `setFocus()` and `dirtyFields` tracking.

---

### ❌ Anti-Pattern 2: Using getValues() in Submit Handler

**DON'T manually read values in submit handler**:
```typescript
// ❌ BAD - Bypasses validation
function LoginForm() {
  const { getValues } = useForm();

  const onSubmit = async (e) => {
    e.preventDefault();
    const values = getValues();
    await loginUser(values); // No validation!
  };

  return <form onSubmit={onSubmit}>...</form>;
}

// ✅ GOOD - Use handleSubmit
function LoginForm() {
  const { handleSubmit } = useForm();

  const onSubmit = async (values) => {
    await loginUser(values); // Only called if valid
  };

  const onError = (errors) => {
    console.error('Validation failed:', errors);
  };

  return <form onSubmit={handleSubmit(onSubmit, onError)}>...</form>;
}
```

**Why it's bad**: Skips validation, doesn't show error messages, allows invalid data submission.

---

### ❌ Anti-Pattern 3: Manual trigger() Instead of mode Configuration

**DON'T manually trigger validation on every change**:
```typescript
// ❌ BAD - Manual validation triggering
function LoginForm() {
  const { watch, setValue, trigger } = useForm();
  const email = watch('email');

  return (
    <input
      value={email}
      onChange={(e) => {
        setValue('email', e.target.value);
        trigger('email'); // Manual trigger on every keystroke!
      }}
    />
  );
}

// ✅ GOOD - Configure validation mode
function LoginForm() {
  const { register } = useForm({
    mode: 'onChange', // Validate on change
    reValidateMode: 'onChange', // Re-validate on change
  });

  return <input {...register('email')} />;
}
```

**Why it's bad**: Verbose, error-prone, defeats the purpose of React Hook Form's built-in validation.

---

### ❌ Anti-Pattern 4: Validating on Every Keystroke

**DON'T validate while user is typing**:
```typescript
// ❌ BAD - Annoying for users
const form = useForm({
  mode: 'onChange', // Validates on every keystroke
});

// ✅ GOOD - Validate on blur
const form = useForm({
  mode: 'onBlur', // Validates when user leaves field
  reValidateMode: 'onChange', // Re-validate on change after first error
});
```

**Why it's bad**: Interrupts user flow, shows errors before user finishes typing, poor UX.

---

### ❌ Anti-Pattern 5: Showing Errors Before User Interaction

**DON'T show errors immediately**:
```typescript
// ❌ BAD - Shows errors on mount
function FormField({ error }: Props) {
  return (
    <div>
      <input />
      {error && <span className="error">{error.message}</span>}
    </div>
  );
}

// ✅ GOOD - Show errors only after touched
function FormField({ error, touched }: Props) {
  const showError = touched && error;

  return (
    <div>
      <input />
      {showError && <span className="error">{error.message}</span>}
    </div>
  );
}
```

**Why it's bad**: Confuses users, shows errors before they've had a chance to input anything.

---

### ❌ Anti-Pattern 6: Not Disabling Submit During Submission

**DON'T allow multiple form submissions**:
```typescript
// ❌ BAD - Can submit multiple times
function LoginForm() {
  const { handleSubmit } = useForm();

  const onSubmit = async (values) => {
    await loginUser(values); // Takes 2 seconds
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <button type="submit">Login</button>
    </form>
  );
}

// ✅ GOOD - Disable during submission
function LoginForm() {
  const { handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = async (values) => {
    await loginUser(values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

**Why it's bad**: Can cause duplicate submissions, race conditions, data corruption.

---

### ❌ Anti-Pattern 7: Generic Error Messages

**DON'T use vague error messages**:
```typescript
// ❌ BAD - Not helpful
const errors = {
  required: 'This field is required',
  invalid: 'Invalid input',
  error: 'Error',
};

// ✅ GOOD - Specific, actionable messages
const errors = {
  email: {
    required: 'Please enter your email address',
    invalid: 'Please enter a valid email address (e.g., user@example.com)',
  },
  password: {
    required: 'Please enter your password',
    minLength: 'Password must be at least 8 characters',
    pattern: 'Password must include uppercase, lowercase, and a number',
  },
};
```

**Why it's bad**: Doesn't help users understand what's wrong or how to fix it.

---

### ❌ Anti-Pattern 8: Not Handling Async Validation Properly

**DON'T block UI during async validation**:
```typescript
// ❌ BAD - No loading state
const validateEmail = async (email: string) => {
  const response = await fetch(`/api/check-email?email=${email}`);
  const data = await response.json();
  return data.available || 'Email already taken';
};

// ✅ GOOD - Show loading state
function EmailField() {
  const [isChecking, setIsChecking] = useState(false);

  const validateEmail = async (email: string) => {
    setIsChecking(true);
    try {
      const response = await fetch(`/api/check-email?email=${email}`);
      const data = await response.json();
      return data.available || 'Email already taken';
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="relative">
      <input {...register('email', { validate: validateEmail })} />
      {isChecking && <Spinner className="absolute right-2" />}
    </div>
  );
}
```

**Why it's bad**: User doesn't know validation is happening, appears unresponsive.

---

### ❌ Anti-Pattern 9: Nested State Updates

**DON'T create complex nested state logic**:
```typescript
// ❌ BAD - Complex nested state
function ComplexForm() {
  const [formData, setFormData] = useState({
    user: { name: '', email: '' },
    address: { street: '', city: '' },
    preferences: { theme: 'light', notifications: true },
  });

  const updateUserName = (name: string) => {
    setFormData(prev => ({
      ...prev,
      user: { ...prev.user, name },
    }));
  };

  // More nested update functions...
}

// ✅ GOOD - Use form library
function ComplexForm() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      'user.name': '',
      'user.email': '',
      'address.street': '',
      'address.city': '',
      'preferences.theme': 'light',
      'preferences.notifications': true,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('user.name')} />
      <input {...register('user.email')} />
      {/* Form library handles nested state */}
    </form>
  );
}
```

**Why it's bad**: Verbose, error-prone, hard to maintain, causes unnecessary re-renders.

---

### ❌ Anti-Pattern 10: Not Resetting Form After Submission

**DON'T leave form in submitted state**:
```typescript
// ❌ BAD - Form stays filled after submission
function CreateTodoForm() {
  const { handleSubmit } = useForm();

  const onSubmit = async (values) => {
    await createTodo(values);
    toast.success('Todo created');
    // Form still has values!
  };

  return <form onSubmit={handleSubmit(onSubmit)}>...</form>;
}

// ✅ GOOD - Reset form after successful submission
function CreateTodoForm() {
  const { handleSubmit, reset } = useForm();

  const onSubmit = async (values) => {
    await createTodo(values);
    toast.success('Todo created');
    reset(); // Clear form
  };

  return <form onSubmit={handleSubmit(onSubmit)}>...</form>;
}
```

**Why it's bad**: Confusing UX, user might accidentally submit duplicate data.

---

### ❌ Anti-Pattern 11: Validating with Regex Without Explanation

**DON'T use complex regex without helpful messages**:
```typescript
// ❌ BAD - Cryptic error
{
  pattern: {
    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
    message: 'Invalid password format',
  }
}

// ✅ GOOD - Clear requirements
{
  pattern: {
    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
    message: 'Password must be at least 8 characters and include uppercase, lowercase, and a number',
  }
}

// ✅ EVEN BETTER - Show requirements upfront
<FormField
  label="Password"
  hint="Must be at least 8 characters with uppercase, lowercase, and a number"
  error={errors.password}
>
  <input type="password" {...register('password', { pattern: ... })} />
</FormField>
```

**Why it's bad**: Users don't understand what's wrong, leads to frustration.

---

### ❌ Anti-Pattern 12: Not Handling Network Errors

**DON'T ignore network failures**:
```typescript
// ❌ BAD - No error handling
const onSubmit = async (values) => {
  await fetch('/api/submit', {
    method: 'POST',
    body: JSON.stringify(values),
  });
  toast.success('Submitted!');
};

// ✅ GOOD - Handle all error cases
const onSubmit = async (values) => {
  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    toast.success('Submitted successfully!');
  } catch (error) {
    if (error instanceof TypeError) {
      toast.error('Network error. Please check your connection.');
    } else {
      toast.error('Submission failed. Please try again.');
    }
  }
};
```

**Why it's bad**: User thinks submission succeeded when it failed, data loss.

---

### ❌ Anti-Pattern 13: Harsh Error Language

**DON'T use harsh or technical error messages**:
```typescript
// ❌ BAD - Harsh and technical
const errors = {
  ar: {
    required: 'خطأ! هذا الحقل مطلوب', // "Error! This field is required"
    invalid: 'بيانات غير صحيحة', // "Incorrect data"
  },
};

// ✅ GOOD - Respectful and helpful
const errors = {
  ar: {
    required: 'يرجى ملء هذا الحقل', // "Please fill this field"
    invalid: 'يرجى التحقق من البيانات المدخلة', // "Please check the entered data"
  },
};
```

**Why it's bad**: Makes users feel blamed, poor cultural sensitivity, especially in Arabic.

---

### ❌ Anti-Pattern 14: Not Providing Loading Feedback

**DON'T submit forms without visual feedback**:
```typescript
// ❌ BAD - No feedback during submission
<button type="submit">Submit</button>

// ✅ GOOD - Clear loading state
<button type="submit" disabled={isSubmitting}>
  {isSubmitting ? (
    <>
      <Spinner className="mr-2" />
      Submitting...
    </>
  ) : (
    'Submit'
  )}
</button>
```

**Why it's bad**: User doesn't know if form is processing, might click multiple times.

---

## Best Practices

### DO's ✅
- Validate on blur, not on keystroke (respects user focus)
- Show errors only after field is touched
- Provide clear, actionable error messages
- Use loading states during submission
- Disable submit button when form is invalid or submitting
- Group related validation errors visually
- Use respectful Arabic messaging
- Provide hint text for complex fields
- Handle both client-side and server-side validation
- Reset form after successful submission
- Use `handleSubmit` for validation
- Use `register` or `Controller` for inputs

### DON'Ts ❌
- Don't validate on every keystroke (annoying for users)
- Don't show errors before user interacts with field
- Don't use generic error messages ("Invalid input")
- Don't allow multiple form submissions
- Don't forget to handle network errors
- Don't use harsh error language
- Don't forget to reset form state after successful submission
- Don't use `watch` and `setValue` for controlled inputs
- Don't use `getValues` in submit handler
- Don't manually trigger validation
- Don't ignore async validation loading states

---

## Validation Message Patterns

### Cultural Sensitivity (Arabic-First)

**Respectful messaging**:
```typescript
// ✅ GOOD - Respectful Arabic
t('validation.required') // "يرجى التحقق من هذا الحقل"
t('validation.email') // "يرجى إدخال بريد إلكتروني صحيح"

// ❌ BAD - Harsh Arabic
// "خطأ!" (Error!)
// "هذا خطأ" (This is wrong)
```

**Guidance-focused**:
```typescript
// ✅ GOOD - Provides guidance
t('validation.passwordWeak') // "نوصي باستخدام كلمة مرور أقوى"

// ❌ BAD - Just states problem
// "كلمة المرور ضعيفة" (Password is weak)
```

---

## Notes

- Apply these patterns with your chosen form library (React Hook Form, Formik, etc.)
- All validation messages should use translation keys
- Validate on blur to respect user focus and reduce annoyance
- Always provide loading states during form submission
- Handle both client-side and server-side validation
- Use respectful, guidance-focused error messages
- Group related errors visually for better UX
- Never use `watch` and `setValue` for controlled inputs - use `Controller` or `register`
- Always use `handleSubmit` for form submission
- Configure validation mode instead of manually triggering validation

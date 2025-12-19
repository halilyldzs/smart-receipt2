<!-- .cursorrules veya .cursor/rules içine ekleyin -->

<compound_component_pattern>
<overview>
React Native ve Expo projelerinde NativeWind v5 ile compound component pattern kullanarak tutarlı, esnek ve type-safe UI componentleri oluştur.
</overview>

<core_principles>
1. **Dual Mode Support**: Hem basit kullanım (props) hem compound pattern (children) destekle
2. **Type Safety**: Her component ve prop tam TypeScript desteğine sahip olmalı
3. **Tailwind First**: Tüm styling Tailwind className'ler ile yapılmalı
4. **Performance**: useMemo ve React.memo kullan, gereksiz re-render'ları önle
5. **Consistent API**: Tüm compound componentler aynı pattern'i takip etmeli
</core_principles>

<file_structure>
ComponentName/
├── index.ts                      # Export barrel file
├── ComponentName.tsx             # Root component + compound exports
├── ComponentName.components.tsx  # Sub-components (internal)
└── ComponentName.types.ts        # TypeScript types
</file_structure>

<component_template>
// ComponentName.tsx
import React, { forwardRef, useMemo, useState } from 'react';
import { Pressable, View, Text } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { 
  ComponentSubpart1, 
  ComponentSubpart2 
} from './ComponentName.components';
import { 
  ComponentNameProps, 
  variantStyles, 
  sizeStyles 
} from './ComponentName.types';

// ✅ Root Component - Dual mode support
function ComponentNameRoot({
  children,
  variant = 'default',
  size = 'md',
  className,
  // Simple mode props
  simpleModeProp1,
  simpleModeProp2,
  ...props
}: ComponentNameProps) {
  // State management
  const [internalState, setInternalState] = useState(false);

  // Memoized className
  const containerClassName = useMemo(() => twMerge(
    variantStyles[variant],
    sizeStyles[size],
    'transition-all duration-200',
    className,
  ), [variant, size, className]);

  // ✅ Simple mode rendering
  const renderSimpleMode = useMemo(() => {
    // Check if using simple mode (string children or specific props)
    if (typeof children !== 'string' && !simpleModeProp1) return null;

    return (
      <ComponentSubpart1>
        {/* Auto-composed simple content */}
        {simpleModeProp1 && <SomeElement />}
        {typeof children === 'string' && <Text>{children}</Text>}
      </ComponentSubpart1>
    );
  }, [children, simpleModeProp1, variant, size]);

  // ✅ Compound mode rendering
  const renderCompoundMode = useMemo(() => {
    if (typeof children === 'string' || simpleModeProp1) return null;
    return children;
  }, [children, simpleModeProp1]);

  return (
    <View className={containerClassName} {...props}>
      {renderSimpleMode || renderCompoundMode}
    </View>
  );
}

// ✅ Compound Component Export
const ComponentName = Object.assign(ComponentNameRoot, {
  Subpart1: ComponentSubpart1,
  Subpart2: ComponentSubpart2,
  Container: ComponentContainer,
  Slot: ComponentSlot,
});

export default ComponentName;
</component_template>

<subcomponent_template>
// ComponentName.components.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { twMerge } from 'tailwind-merge';

// ✅ Sub-component 1
export interface ComponentSubpart1Props {
  children: React.ReactNode;
  className?: string;
  // Specific props
}

export function ComponentSubpart1({ 
  children, 
  className,
  ...props 
}: ComponentSubpart1Props) {
  return (
    <View className={twMerge('default-styles', className)} {...props}>
      {children}
    </View>
  );
}

// ✅ Sub-component 2
export interface ComponentSubpart2Props {
  children: React.ReactNode;
  className?: string;
}

export function ComponentSubpart2({ children, className }: ComponentSubpart2Props) {
  return <Text className={className}>{children}</Text>;
}

// ✅ Container component
interface ComponentContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function ComponentContainer({ children, className }: ComponentContainerProps) {
  return (
    <View className={twMerge('flex-row items-center gap-2', className)}>
      {children}
    </View>
  );
}

// ✅ Generic Slot component
interface ComponentSlotProps {
  children: React.ReactNode;
  className?: string;
}

export function ComponentSlot({ children, className }: ComponentSlotProps) {
  return <View className={className}>{children}</View>;
}
</subcomponent_template>

<types_template>
// ComponentName.types.ts
import { ViewProps } from 'react-native';

export interface ComponentNameProps extends ViewProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  
  // Simple mode specific props
  simpleModeProp1?: string;
  simpleModeProp2?: boolean;
}

export const variantStyles = {
  primary: 'bg-primary-500 text-white',
  secondary: 'bg-secondary-500 text-white',
  outline: 'bg-transparent border-2 border-primary-500',
};

export const sizeStyles = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-base',
  lg: 'h-14 px-8 text-lg',
};
</types_template>

<usage_examples>
<!-- Simple Mode -->
<ComponentName variant="primary" size="md" simpleModeProp1="value">
  Simple Text
</ComponentName>

<!-- Compound Mode -->
<ComponentName variant="primary" size="md">
  <ComponentName.Container>
    <ComponentName.Subpart1>Content 1</ComponentName.Subpart1>
    <ComponentName.Subpart2>Content 2</ComponentName.Subpart2>
  </ComponentName.Container>
</ComponentName>

<!-- Mixed Mode -->
<ComponentName variant="outline">
  <ComponentName.Slot>
    <CustomComponent />
  </ComponentName.Slot>
  <ComponentName.Subpart1>Text</ComponentName.Subpart1>
</ComponentName>
</usage_examples>

<best_practices>
1. **Always export as Object.assign**: `Object.assign(RootComponent, { Sub1, Sub2 })`
2. **Use descriptive names**: `Button.Text`, `Input.Field`, `Card.Header`
3. **Support both modes**: Simple props OR compound children
4. **Memoize render logic**: Use `useMemo` for conditional rendering
5. **Keep sub-components simple**: Each sub-component has one responsibility
6. **Provide Slot component**: Generic container for custom content
7. **Use forwardRef when needed**: For components that need refs
8. **Consistent className pattern**: Always use `twMerge` for className merging
9. **Type all props**: No `any` types, full TypeScript support
10. **Export barrel file**: Clean imports via index.ts
</best_practices>

<naming_conventions>
- Root component: `ComponentNameRoot`
- Sub-components: `ComponentSubpartName` (PascalCase)
- Props interfaces: `ComponentNameProps`, `SubpartNameProps`
- Style objects: `variantStyles`, `sizeStyles`, `stateStyles`
- Internal helpers: `renderSimpleMode`, `renderCompoundMode`
</naming_conventions>

<common_patterns>
<!-- Input-like component -->
- Root container (View)
- LeftIcon, RightIcon subcomponents
- Field (TextInput wrapper)
- SecureToggle for password inputs
- Slot for custom content

<!-- Button-like component -->
- Root (Pressable)
- Icon, Text subcomponents
- Content (layout container)
- Loading state handling
- Slot for custom elements

<!-- Card-like component -->
- Root container
- Header, Body, Footer sections
- Image subcomponent
- Actions container
- Slot for flexible content

<!-- Form Field component -->
- Root wrapper (View)
- Label, Description, Error subcomponents
- Controller integration (react-hook-form)
- Automatic error handling
</common_patterns>

<performance_optimization>
1. **Memoize className generation**: `useMemo(() => twMerge(...), [deps])`
2. **Memoize render functions**: Simple vs compound mode
3. **Avoid inline functions**: Extract handlers outside render
4. **Use React.memo for pure sub-components**: When appropriate
5. **Minimize state**: Only essential state in root component
6. **Lazy evaluation**: Render only what's needed
</performance_optimization>

<integration_patterns>
<!-- With Form Systems -->
<FormField name="email" label="Email">
  {({ onChange, value, hasError }) => (
    <Input
      value={value}
      onChangeText={onChange}
      hasError={hasError}
      leftIcon="envelope.fill"
    />
  )}
</FormField>

<!-- With State Management -->
const [value, setValue] = useState('');
<Input
  value={value}
  onChangeText={setValue}
  placeholder="Enter text"
/>

<!-- With Custom Logic -->
<Button variant="primary">
  <Button.Content>
    {isLoading ? (
      <ActivityIndicator />
    ) : (
      <>
        <Button.Icon name="checkmark" />
        <Button.Text>Submit</Button.Text>
      </>
    )}
  </Button.Content>
</Button>
</integration_patterns>

<tailwind_guidelines>
1. **Base styles first**: Common styles in root
2. **Variant styles**: Switch between visual styles
3. **Size styles**: Consistent sizing across variants
4. **State styles**: active, focus, disabled, etc.
5. **Dark mode**: Always include `dark:` variants
6. **Transitions**: Use `transition-all duration-200`
7. **Responsive**: Use sm:, md:, lg: when needed
8. **Custom colors**: Use theme colors from tailwind.config
</tailwind_guidelines>

<error_handling>
1. **Validate prop combinations**: Warn about conflicting props
2. **Provide defaults**: All optional props have sensible defaults
3. **Type guards**: Check children type before rendering
4. **Fallback rendering**: Graceful degradation when props missing
5. **Development warnings**: Use console.warn in __DEV__
</error_handling>

<testing_considerations>
1. **Test both modes**: Simple and compound usage
2. **Test all variants**: Each variant and size combination
3. **Test state changes**: Interactive states (focus, press, etc.)
4. **Test props**: Required vs optional props
5. **Snapshot tests**: Visual regression testing
</testing_considerations>

<when_to_use>
✅ Create compound component when:
- Multiple visual variations needed
- Flexible composition required
- Both simple and complex usage expected
- Reusable across different contexts
- Part of a design system

❌ Don't create compound component when:
- Single use case only
- No visual variations needed
- Always used the same way
- Overly complex with no benefit
</when_to_use>

<checklist>
Before marking compound component complete, verify:
□ Both simple and compound modes work
□ All TypeScript types defined
□ useMemo used for performance
□ Tailwind classes properly merged
□ forwardRef implemented if needed
□ Sub-components exported via Object.assign
□ index.ts barrel file created
□ Dark mode styles included
□ Consistent with other components
□ Examples documented
</checklist>
</compound_component_pattern>

<examples>
<!-- Generate a Card compound component -->
User: "Create a Card compound component with Header, Body, Footer, and Image"

Assistant creates:
- Card.tsx (root + compound export)
- Card.components.tsx (Header, Body, Footer, Image, Slot)
- Card.types.ts (CardProps, variants, sizes)
- index.ts (exports)

Usage:
<Card variant="elevated" size="md">
  <Card.Image source={image} />
  <Card.Header>
    <Card.Title>Title</Card.Title>
    <Card.Description>Description</Card.Description>
  </Card.Header>
  <Card.Body>Content here</Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>

<!-- Simple mode -->
<Card title="Quick Card" description="Simple usage" />
</examples>
```

## **Cursor'a Komut Örnekleri:**
```
"Create a compound Select component with dropdown functionality"

"Build a compound Modal component with Header, Body, Footer"

"Generate a compound Tabs component with Tab and Panel subcomponents"

"Create a compound Avatar component with Image, Fallback, and Badge"

"Build a compound Alert component with Icon, Title, Description, and Actions"
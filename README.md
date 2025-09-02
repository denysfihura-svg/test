# UI Components

## Button

Reusable button with variants and sizes.

Import:

```ts
import { Button } from './src/components';
```

Usage:

```tsx
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Settings">⚙️</Button>

<Button isLoading>Saving...</Button>
<Button leftIcon={<span>🌟</span>} rightIcon={<span>➡️</span>}>With Icons</Button>
```
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
# Development - starts PostgreSQL/MailHog containers and runs dev server
pnpm go

# Build
pnpm build

# Run tests
pnpm test
pnpm test -- --run filename.test.tsx  # Run specific test file

# Database
pnpm db:up          # Start Docker containers (PostgreSQL, MailHog)
pnpm db:down        # Stop Docker containers
pnpm db:migrate:dev # Run Prisma migrations in development
pnpm db:push        # Push schema changes to database

# Linting and formatting
pnpm lint
pnpm format

# i18n (translations)
pnpm i18n           # Generate translations + validate
pnpm scan-translations  # Validate translation keys only

# Storybook
pnpm storybook
```

## Architecture Overview

### Monorepo Structure
- **apps/web** - Main Next.js 15 application (App Router)
- **apps/storybook** - Storybook for UI component development
- **packages/** - Shared packages:
  - `database` - Prisma schema and client
  - `types` - Shared TypeScript types
  - `surveys` - Survey rendering logic
  - `js-core` - JavaScript SDK core
  - `cache` - Redis caching service
  - `logger` - Logging utilities
  - `storage` - File storage abstraction
  - `i18n-utils` - Translation utilities

### Web App Structure
```
apps/web/
├── app/                    # Next.js App Router
│   ├── (app)/             # Main app routes (requires auth)
│   │   └── environments/[environmentId]/  # Environment-scoped routes
│   ├── (auth)/            # Authentication routes
│   └── api/               # API routes
├── modules/               # Feature modules
│   └── ee/                # Enterprise Edition features (separate license)
├── lib/                   # Utilities and services
└── locales/               # Translation files (*.json)
```

### Data Hierarchy
```
Organization
└── Project
    └── Environment (production/development)
        ├── Survey
        ├── Contact
        ├── ActionClass
        └── Integration
```

## Key Patterns

### Server Actions
Use Next.js server actions for data mutations. Actions follow this pattern:
```typescript
export const someAction = async (params) => {
  try {
    const result = await service.operation(params);
    return { data: result };
  } catch (error) {
    return { error: error.message };
  }
};
```

### Types
Import shared types from `@formbricks/types`:
```typescript
import { TSurvey } from "@formbricks/types/surveys/types";
import { TResponse } from "@formbricks/types/responses";
import { TEnvironment } from "@formbricks/types/environment";
```

### Caching Strategy
- Use Redis for persistent caching (`packages/cache`)
- Use React `cache()` for request-level deduplication
- Avoid Next.js `unstable_cache()`
- TTLs in milliseconds for cache-manager/Keyv

```typescript
import { cache } from "@/lib/cache";
import { createCacheKey } from "@formbricks/cache";

// Use withCache for database queries
export const getData = (id: string) =>
  cache.withCache(
    () => fetchFromDB(id),
    createCacheKey.environment.data(id),
    60 * 30 * 1000 // 30 minutes
  );
```

### i18n
Use `useTranslate` hook for translations:
```typescript
import { useTranslate } from "@/lib/i18n/translate";

const { t } = useTranslate();
t("section.key_name");  // Use dot notation, lowercase with underscores
```

Add new keys to `apps/web/locales/en-US.json` first, then run `pnpm i18n`.

### Context Providers
Wrap ref cleanup in useEffect properly:
```typescript
useEffect(() => {
  const currentRef = myRef.current;
  return () => {
    if (currentRef) currentRef.cleanup();
  };
}, []);
```

### Testing
- Use Vitest with React Testing Library
- Mock `next/navigation` hooks (`useParams`, `useRouter`, `useSearchParams`)
- Wrap components using context in their providers during tests
- Test files are excluded from translation scanning

## Database

- PostgreSQL with Prisma ORM
- Schema: `packages/database/schema.prisma`
- JSON types: `packages/database/json-types.ts`
- Always scope queries by `environmentId` for multi-tenancy
- Cascade deletes configured for Organization → Project → Environment hierarchy

## Storybook

When creating stories:
- File name: `stories.tsx` (not `.stories.tsx`)
- Import from `"@storybook/react-vite"`
- Organize argTypes into: Behavior, Appearance, Content
- Include Default, Disabled, and variant stories

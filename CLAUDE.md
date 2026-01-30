# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev           # Start development server (http://localhost:3000)
pnpm build         # Build for production
pnpm start         # Run production build
pnpm lint          # Run ESLint
pnpm lint:fix      # Run ESLint with auto-fix
pnpm format        # Format all files with Prettier
pnpm format:check  # Check formatting (useful for CI)
pnpm test          # Run tests in watch mode
pnpm test:run      # Run tests once
pnpm test:coverage # Run tests with coverage report
```

## Architecture

This is a Next.js 16 application using the App Router pattern with React 19.

**Key technologies:**

- **Package manager:** pnpm
- **Styling:** Tailwind CSS 4 (using `@import "tailwindcss"` syntax)
- **TypeScript:** Strict mode enabled

**Project structure:**

- `app/` - App Router pages and layouts (file-based routing)
- `components/` - React components (including `ui/` for shadcn/ui)
- `lib/` - Utility functions and types
- `hooks/` - Custom React hooks
- `public/` - Static assets served at root

**Path alias:** `@/*` maps to the project root

## Code Style

Prettier is configured with:

- Single quotes (including JSX)
- No bracket spacing (`{foo}` not `{ foo }`)
- Semicolons required
- 2-space indentation for JS/TS files

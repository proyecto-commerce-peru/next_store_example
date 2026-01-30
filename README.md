# Store App

A modern store management application built with Next.js 16, React 19, and shadcn/ui. Features a responsive sidebar layout and full CRUD functionality for managing orders.

## Tech Stack

| Technology                               | Version | Purpose                         |
| ---------------------------------------- | ------- | ------------------------------- |
| [Next.js](https://nextjs.org)            | 16      | React framework with App Router |
| [React](https://react.dev)               | 19      | UI library                      |
| [TypeScript](https://typescriptlang.org) | 5       | Type safety                     |
| [Tailwind CSS](https://tailwindcss.com)  | 4       | Styling                         |
| [shadcn/ui](https://ui.shadcn.com)       | latest  | Component library               |
| [Vitest](https://vitest.dev)             | 4       | Testing framework               |
| [pnpm](https://pnpm.io)                  | 10+     | Package manager                 |

## Features

- **Responsive Sidebar Layout** - Collapsible navigation with keyboard shortcut (Ctrl/Cmd + B)
- **Orders Management** - Full CRUD operations (Create, Read, Update, Delete)
- **Status Tracking** - Visual status badges (pending, processing, shipped, delivered, cancelled)
- **Form Validation** - Client-side validation with error handling
- **Modern UI Components** - Built with shadcn/ui (Button, Card, Table, Select, AlertDialog, etc.)
- **Comprehensive Tests** - 75 tests covering components and pages

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- pnpm 10 or later

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd store-app
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   ```

4. **Open in browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
store-app/
├── src/                       # Application source code
│   ├── app/                   # Next.js App Router
│   │   ├── api/v1/orders/     # REST API endpoints
│   │   │   ├── route.ts       # GET all, POST new order
│   │   │   └── [id]/route.ts  # GET, PUT, DELETE single order
│   │   ├── orders/            # Orders pages
│   │   │   ├── page.tsx       # Orders list
│   │   │   ├── create/page.tsx# Create new order
│   │   │   └── [id]/
│   │   │       ├── page.tsx   # View order details
│   │   │       └── edit/page.tsx # Edit order
│   │   ├── layout.tsx         # Root layout with sidebar
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles & CSS variables
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── table.tsx
│   │   │   └── ...
│   │   ├── app-sidebar.tsx    # Main navigation sidebar
│   │   └── order-status-badge.tsx # Status badge component
│   ├── lib/
│   │   ├── store.ts           # In-memory data store
│   │   ├── types.ts           # TypeScript types
│   │   ├── utils.ts           # Utility functions (cn)
│   │   └── test-utils.tsx     # Testing utilities
│   └── hooks/
│       └── use-mobile.ts      # Mobile detection hook
├── public/                    # Static assets served at root
├── vitest.config.ts           # Vitest configuration
├── vitest.setup.ts            # Test setup file
├── tsconfig.json              # TypeScript configuration
├── next.config.ts             # Next.js configuration
├── package.json               # Project dependencies
├── CLAUDE.md                  # AI assistant instructions
└── README.md                  # Project documentation
```

## Available Scripts

| Command              | Description                                       |
| -------------------- | ------------------------------------------------- |
| `pnpm dev`           | Start development server at http://localhost:3000 |
| `pnpm build`         | Build for production                              |
| `pnpm start`         | Run production build                              |
| `pnpm lint`          | Run ESLint                                        |
| `pnpm lint:fix`      | Run ESLint with auto-fix                          |
| `pnpm format`        | Format all files with Prettier                    |
| `pnpm format:check`  | Check formatting (useful for CI)                  |
| `pnpm test`          | Run tests in watch mode                           |
| `pnpm test:run`      | Run tests once                                    |
| `pnpm test:coverage` | Run tests with coverage report                    |

## Development Guide

### Code Style

This project uses Prettier with the following configuration:

- Single quotes (including JSX)
- No bracket spacing (`{foo}` not `{ foo }`)
- Semicolons required
- 2-space indentation

Run `pnpm format` before committing to ensure consistent formatting.

### Adding New Components

1. **shadcn/ui components** - Use the CLI to add pre-built components:

   ```bash
   pnpm dlx shadcn@latest add <component-name>
   ```

2. **Custom components** - Create in `components/` directory following existing patterns

### API Structure

The app uses Next.js API routes with a RESTful design:

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| GET    | `/api/v1/orders`     | List all orders  |
| POST   | `/api/v1/orders`     | Create new order |
| GET    | `/api/v1/orders/:id` | Get single order |
| PUT    | `/api/v1/orders/:id` | Update order     |
| DELETE | `/api/v1/orders/:id` | Delete order     |

### Data Types

```typescript
type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

interface Order {
  id: string;
  product: string;
  quantity: number;
  status: OrderStatus;
}
```

### Testing

Tests are written with Vitest and React Testing Library. Test files are co-located with their source files using the `.test.tsx` extension.

**Running tests:**

```bash
# Watch mode (recommended during development)
pnpm test

# Single run
pnpm test:run

# With coverage
pnpm test:coverage
```

**Test structure:**

- Unit tests for utility functions (`lib/utils.test.ts`)
- Component tests for UI components (`components/*.test.tsx`)
- Integration tests for pages (`app/**/*.test.tsx`)

### Path Aliases

The project uses `@/*` as a path alias to the project root:

```typescript
// Instead of
import {Button} from '../../../components/ui/button';

// Use
import {Button} from '@/components/ui/button';
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

### Other Platforms

Build the production bundle:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

## Troubleshooting

### Common Issues

**Port 3000 already in use**

```bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9
# Or use a different port
pnpm dev -- -p 3001
```

**Dependencies out of sync**

```bash
# Remove node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**TypeScript errors after adding shadcn components**

```bash
# Restart TypeScript server in your editor
# VS Code: Cmd/Ctrl + Shift + P -> "TypeScript: Restart TS Server"
```

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Run `pnpm lint` and `pnpm test:run` to ensure quality
4. Run `pnpm format` to format code
5. Submit a pull request

## License

This project is private and not licensed for public use.

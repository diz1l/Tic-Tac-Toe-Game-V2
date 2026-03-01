# Tic-Tac-Toe Game

A modern Tic-Tac-Toe game built with React, TypeScript, Zustand, and SCSS following Feature-Sliced Design architecture.

## 🏗 Architecture

This project follows **Feature-Sliced Design (FSD)** methodology - a architectural pattern that divides the application into layers and slices.

### Layer Structure

```
src/
├── app/           # Application initialization layer
├── pages/         # Application pages (routes)
├── widgets/       # Complex reusable UI blocks
├── features/      # User interaction features
├── entities/      # Business entities and their logic
├── shared/        # Reusable code without business logic
└── main.tsx       # Entry point
```

### Layer Responsibilities

#### 📱 App Layer (`src/app/`)
- Application initialization
- Global styles and theme system
- Root component configuration

**What it contains:**
```
app/
├── App.tsx              # Root component
├── index.ts             # Public API
└── styles/
    ├── reset.scss       # CSS reset
    ├── globals.scss     # Global styles
    └── theme/
        ├── light.scss   # Light theme variables
        ├── dark.scss    # Dark theme variables
        └── index.scss   # Theme exports
```

#### 📄 Pages Layer (`src/pages/`)
- Top-level components representing routes
- Compose widgets and features into full pages
- Handle page-level logic

**Current pages:**
- `GamePage` - Main game page

#### 🧩 Widgets Layer (`src/widgets/`)
- Complex composite UI components
- Combine multiple entities and features
- Independent and reusable across pages

**Current widgets:**
```
widgets/
├── board/           # Game board (3x3 grid)
├── game-status/     # Displays current game status
└── game-history/    # Shows move history with time travel
```

#### ⚡ Features Layer (`src/features/`)
- User interactions and business operations
- Implements specific use cases
- Can use entities and shared code

**Current features:**
```
features/
└── game-scene/      # Main game scene composition
```

#### 🎯 Entities Layer (`src/entities/`)
- Business entities and their models
- State management (Zustand stores)
- Entity-specific logic

**Current entities:**
```
entities/
├── game/
│   └── model/
│       ├── store.ts           # Zustand store for game state
│       └── useHandleXorO.ts   # Hook for X/O handling logic
└── square/
    └── ui/
        └── Square.tsx         # Single square component
```

**State Structure (Zustand):**
```typescript
{
  squares: Array<string | null>,    // Current board state (9 squares)
  xIsNext: boolean,                  // Is X the next player?
  history: Array<Squares>,           // History of all moves
  setSquares: (squares) => void,     // Update squares
  setXIsNext: (isNext) => void,      // Update current player
  setHistory: (history) => void      // Update history
}
```

#### 🔧 Shared Layer (`src/shared/`)
- Reusable utilities, helpers, types
- UI kit components (if needed)
- No business logic dependencies

**Structure:**
```
shared/
├── lib/
│   ├── calculateWinner.ts    # Check for winner or draw
│   └── useGameActions.ts     # Common game actions (restart, jumpTo)
└── types/
    └── index.ts              # TypeScript types and interfaces
```

## 🎨 Styling Approach

### Theme System

The project uses **CSS Custom Properties** for theming with support for light/dark modes.

**Switching themes:**
```typescript
// Light theme (default)
document.documentElement.setAttribute('data-theme', 'light')

// Dark theme
document.documentElement.setAttribute('data-theme', 'dark')
```

**Theme variables:**
- `--background` - Main background color
- `--foreground` - Main text color
- `--border` - Border color
- `--muted` - Muted background
- `--primary` - Primary accent color
- etc.

### SCSS Modules

Each component has its own `.module.scss` file for scoped styles:
```
Component.tsx
Component.module.scss
```

**Benefits:**
- CSS Modules prevent style conflicts
- Co-located styles with components
- Type-safe class names in TypeScript

## 🔗 Import Aliases

Path aliases are configured for cleaner imports:

| Alias | Path | Usage |
|-------|------|-------|
| `@app` | `src/app` | App layer imports |
| `@pages` | `src/pages` | Page components |
| `@widgets` | `src/widgets` | Widget components |
| `@features` | `src/features` | Feature modules |
| `@entities` | `src/entities` | Business entities |
| `@shared` | `src/shared` | Shared utilities |

**Example:**
```typescript
// Instead of: import { Square } from '../../../entities/square'
import { Square } from '@entities'
```

## 🔄 Data Flow

```
User Interaction
       ↓
Square Component (onClick)
       ↓
useHandleXorO Hook
       ↓
Zustand Store (game state)
       ↓
React Re-render
       ↓
UI Update
```

### Game State Management

1. **Initial State**: Empty board, X starts first
2. **User clicks square**: `handleClick(index)` is called
3. **Validation**: Check if square is empty and game not finished
4. **State Update**: 
   - Update squares array
   - Toggle current player
   - Add move to history
5. **UI Update**: React re-renders affected components
6. **Winner Check**: `calculateWinner()` determines game outcome

## 🛠 Technology Stack

- **React 19** - UI library
- **TypeScript 5.9** - Type safety
- **Zustand 5** - State management
- **Vite 7** - Build tool and dev server
- **SCSS** - Styling with CSS Modules
- **ESLint** - Code quality

## 📦 Project Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## 🚀 Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open browser:**
```
http://localhost:5173
```

## 📝 Code Style

- **Components**: PascalCase (`GamePage`, `Square`)
- **Hooks**: camelCase with `use` prefix (`useHandleXorO`)
- **Files**: Match component name (`Square.tsx`, `Square.module.scss`)
- **Exports**: Use barrel exports (`index.ts` in each folder)
- **Types**: Interfaces for props, types for data structures

## 🎯 Key Features

- ✅ Play Tic-Tac-Toe with X and O
- ✅ Automatic winner detection
- ✅ Draw detection
- ✅ Move history with time travel
- ✅ Game restart functionality
- ✅ Light/Dark theme support
- ✅ Responsive design
- ✅ Type-safe with TypeScript

## 📚 Architecture Benefits

1. **Scalability**: Easy to add new features without affecting existing code
2. **Maintainability**: Clear separation of concerns
3. **Reusability**: Components and logic can be reused
4. **Testability**: Isolated modules are easier to test
5. **Developer Experience**: Clear structure helps new developers onboard faster


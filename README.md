# 👥 Users Dashboard

A modern, responsive dashboard displaying user data from the [DummyJSON Users API](https://dummyjson.com/users) with advanced filtering, sorting, and search capabilities.

![Dashboard preview](./docs/screenshot-main.png)

## 🛠️ Tech Stack

- **React 19** - Modern UI framework with latest features
- **Vite** - Lightning-fast build tool and dev server
- **TypeScript** - Type-safe development experience
- **Redux Toolkit** - State management with RTK Query
- **Native Fetch API** - Efficient data fetching

## Why this architecture

I chose `React + Vite + TypeScript` to keep startup and development fast, while still delivering strict typing and predictable structure.

The app is split into small modules to keep responsibilities isolated:

- `src/api` - API interaction layer (network concerns only)
- `src/types` - shared domain types
- `src/features/users/hooks` - data loading and async states
- `src/features/users/components` - UI blocks (filters, stats, table)

This keeps code easy to scale and test while following KISS and SOLID:

- Single Responsibility: each module solves one clear concern.
- Dependency direction: UI depends on hook output, not on fetch details.
- Minimal abstractions: only what adds clarity and maintenance value.

## ✨ Features

### Core Functionality
- **📊 Real-time Data** - Fetches users from DummyJSON API with caching
- **🔍 Smart Search** - Search by name, email, or company with debounced input
- **🌍 Country Filtering** - Filter users by country with dynamic options
- **📈 Advanced Sorting** - Sort by name or age (ascending/descending)
- **📱 Responsive Design** - Optimized for desktop, tablet, and mobile

### Statistics & Analytics
- **👥 Total Users Count** - Shows total available users from API
- **👁️ Visible Users** - Displays count after filtering
- **📊 Average Age** - Calculates mean age of filtered users
- **🌐 Unique Countries** - Counts distinct countries in results
- **🏆 Top Role** - Shows most common job title

### User Experience
- **⚡ Incremental Loading** - "Load more" button for large datasets
- **🔄 Loading States** - Smooth loading indicators
- **❌ Error Handling** - Graceful error messages
- **🔁 Empty States** - Helpful messages when no results found
- **🎯 Debounced Search** - Reduces API calls during typing

## 📁 Project Structure

```text
src/
├── app/                    # Application setup and configuration
│   ├── api/               # Base API configuration
│   ├── providers/         # React providers (Store, etc.)
│   └── store/             # Redux store setup
├── entities/              # Business entities and data access
│   └── user/              # User entity
│       ├── api/           # User API endpoints
│       ├── lib/           # Entity-specific utilities
│       └── model/         # Entity models and constants
├── features/              # Feature-specific functionality
│   └── users/             # User management features
│       └── ui/            # Feature UI components
├── pages/                 # Page components
│   └── mainPage/          # Main dashboard page
│       └── ui/            # Page UI components
├── shared/                # Shared utilities and types
│   ├── lib/               # Common utilities
│   └── types/             # Shared TypeScript types
├── widgets/               # Reusable UI widgets
│   └── UsersTable/        # Users table component
├── App.tsx                # Root app component
├── main.tsx               # Application entry point
└── index.css              # Global styles
```

### Architecture Principles

- **Feature-Sliced Design** - Clear separation between layers
- **Entity-Driven** - Business logic centered around entities
- **Shared Libraries** - Common utilities and types
- **Widget-Based UI** - Reusable UI components
- **Page Composition** - Pages composed from features and widgets

## 🚀 Quick Start

### Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)

### Installation & Launch

1. **Clone the repository** (if not already done):
```bash
git clone <repository-url>
cd users-dashboard
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to:
```
http://localhost:5173
```
*(Note: Vite may use a different port if 5173 is occupied)*

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Commands

```bash
# Run development server with hot reload
npm run dev

# Run ESLint for code quality checks
npm run lint

# Build the project
npm run build

# Preview production build locally
npm run preview
```

## Quality checks

```bash
npm run lint
npm run build
```

## 📸 Screenshots

### Main Dashboard View
![Dashboard main](./docs/screenshot-main.png)
*Initialview with users list, statistics cards, and filters*

### Search and Filter in Action
![Dashboard filtered](./docs/screenshot-filtered.png)
*Demonstrating search functionality and country filtering*


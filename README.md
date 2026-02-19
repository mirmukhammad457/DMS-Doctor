# 🦷 Dentist Management System – Frontend

Frontend application for the Dentist Management System.

The project is built with a modern React stack, focusing on scalability, clean architecture, and team collaboration.

## Tech Stack
``` 
● React + Vite
● TypeScript
● React Router DOM – routing
● TanStack Query – server state management & caching
● Zustand – global UI state
● ShadCN UI – component system
● Tailwind CSS – styling
● Axios – HTTP client
● React Hook Form – form management
● ESLint – linting
```

## Project Structure
```
src/ 
│ 
├── components/       # Reusable UI components 
│ 
├── ui/               # ShadCN components 
│   ├── layout/       # Layout components (Header, Sidebar) 
│   └── common/       # Shared small components 
│ 
├── features/         # Feature-based architecture 
│   ├── patients/ 
│   └── appointments/ 
│ 
├── pages/            # Route-level pages 
├── store/            # Zustand stores 
├── hooks/            # Custom hooks 
├── services/         # API services (axios instance) 
├── utils/            # Helpers & utility functions 
├── types/            # Global TypeScript types 
│ 
├── App.tsx 
├── main.tsx 
└── index.css
```

## Architecture Principles
### Feature-Based Architecture
Each business domain is isolated inside the features/ directory.
Example:
``` 
features/patients/ 
          ├── components/ 
          ├── api/ 
          └── types.ts
```
**This allows:**
- Parallel team development
- Better scalability
- Fewer Git conflicts
- Clear domain 

## API Layer
```services/api.ts``` contains the base Axios instance (baseURL, interceptors, auth headers).

## 🛠 Installation
```
git clone <repo-url> 
cd front-end 
npm 
```

## Available Scripts
```npm run dev``` Start development server.
```npm run build``` Build project for production.
```npm run lint``` Run ESLint for code quality checks.
```npm run preview``` Preview production build locally.
```npm run format``` It formats the entire project.
```npm run lint:fix``` Automatically fixes fixable issues

## Styling System
**The project uses:**
- Tailwind CSS for utility-first styling
- ShadCN UI for consistent design system components

## Development Guidelines
- Follow feature-based architecture
- Keep components small and reusable
- Do not mix server state and UI state
- Use TanStack Query for API communication
- Use Zustand only for UI/global state
- Strict TypeScript typing for all API responses
- Avoid duplicated components
- Keep business logic out of UI components

## Team Collaboration Rules
- Use feature branches
- Follow project architecture strictly
- Write clear commit messages
- Keep code readable and consistent
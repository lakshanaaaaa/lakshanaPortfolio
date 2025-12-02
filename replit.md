# Lakshana Sampath Portfolio

## Overview

This is a modern portfolio website for Lakshana Sampath, a CSBS student and competitive programmer. The site showcases their skills, projects, achievements, and competitive programming statistics with a clean, Apple-inspired design featuring glassmorphism effects and pastel purple theming.

The application is built as a full-stack TypeScript project with React frontend and Express backend, featuring a contact form with data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**Routing**: Wouter for lightweight client-side routing with a single-page application structure

**UI Component Library**: Shadcn/ui (Radix UI primitives) with the "new-york" style preset, providing accessible, customizable components

**Styling System**: 
- Tailwind CSS for utility-first styling
- Custom CSS variables for theming (pastel lilac/purple color scheme)
- Glassmorphism effects with backdrop blur and transparency
- Light/dark mode support via theme provider

**Animation Library**: Framer Motion for smooth transitions, scroll-based animations, and interactive effects

**Data Visualization**: Recharts for competitive programming statistics (pie charts, line charts, bar charts, area charts)

**State Management**: 
- React Query (TanStack Query) for server state management
- React Context for theme management
- Local component state with React hooks

**Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

**Component Structure**:
- Page components in `client/src/pages/`
- Reusable UI components in `client/src/components/`
- Shadcn/ui components in `client/src/components/ui/`
- Single home page with sectioned layout (Hero, About, Skills, Projects, Analytics, CPStats, Achievements, Contact, Footer)

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**API Design**: RESTful API with JSON responses
- POST `/api/contact` - Submit contact form messages
- GET `/api/contact` - Retrieve all contact messages

**Data Storage**: 
- In-memory storage implementation (`MemStorage`) for development
- Schema defined with Drizzle ORM for PostgreSQL (production-ready)
- Two database tables: `users` and `contact_messages`

**Validation**: Zod schemas for request validation with error handling

**Development Mode**: Vite middleware integration for HMR and development server

**Production Build**: 
- esbuild for server bundling with selective dependency bundling
- Vite for client-side build
- Static file serving from `dist/public`

### Database Schema

**ORM**: Drizzle ORM configured for PostgreSQL

**Connection**: Neon Database serverless driver (@neondatabase/serverless)

**Tables**:
1. `users` - User authentication (id, username, password)
2. `contact_messages` - Contact form submissions (id, name, email, message, createdAt)

**Schema Location**: `shared/schema.ts` for code sharing between client and server

**Migrations**: Drizzle Kit for schema migrations in `migrations/` directory

### Design System

**Typography**: Inter font family (or SF Pro) for both headings and body text

**Color Palette**:
- Primary: Pastel lilac shades (#E8D5F2, #D4B5E8)
- Secondary: Soft purple (#B388D6, #9B6FCC)
- Accent: Vibrant purple (#8B5FBF)
- Neutrals: White, light gray, subtle gray
- Custom CSS variables for theme consistency

**Spacing**: Tailwind's spacing system (multiples of 4px)

**Border Radius**: Custom rounded corners (20-30px for cards, 9px for buttons)

**Effects**:
- Glassmorphism cards with backdrop blur
- Soft shadows with purple tints
- Hover lift animations
- Glow effects on interactive elements

## External Dependencies

### Core Frameworks
- **React 18** - UI library
- **Express** - Backend server framework
- **TypeScript** - Type safety across the stack
- **Vite** - Build tool and development server

### Database & ORM
- **@neondatabase/serverless** - PostgreSQL serverless driver
- **Drizzle ORM** - Type-safe database ORM
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### UI Component Libraries
- **@radix-ui/react-*** - Accessible, unstyled UI primitives (20+ component packages)
- **shadcn/ui** - Pre-built components based on Radix UI
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Component variant handling
- **cmdk** - Command palette component

### Animation & Visualization
- **framer-motion** - Animation library
- **recharts** - Chart library for data visualization
- **embla-carousel-react** - Carousel/slider component

### Form Management
- **react-hook-form** - Form state management
- **zod** - Schema validation
- **@hookform/resolvers** - Integration between react-hook-form and zod

### Routing & State
- **wouter** - Lightweight routing library
- **@tanstack/react-query** - Server state management

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development plugins
- **tsx** - TypeScript execution for development

### Icons
- **lucide-react** - Icon library
- **react-icons** - Additional icon sets (simple-icons for platform logos)

### Utilities
- **clsx** & **tailwind-merge** - Conditional class name handling
- **date-fns** - Date manipulation
- **nanoid** - Unique ID generation
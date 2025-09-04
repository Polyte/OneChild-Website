# Overview

This is a React + Express full-stack web application for the OneChild campaign, a community engagement platform focused on child welfare and social impact. The application features a marketing website with video content, testimonials, community stories, and engagement tools to support child welfare initiatives.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack Query for server state management and data fetching
- **Styling**: Tailwind CSS with custom CSS variables for typography and theming

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Structure**: RESTful API with routes prefixed under `/api`
- **Development Server**: Vite middleware integration for hot module replacement
- **Request Logging**: Custom middleware for API request/response logging
- **Error Handling**: Centralized error handling middleware

## Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Migrations**: Database migrations managed through Drizzle Kit
- **Development Storage**: In-memory storage implementation for development/testing
- **Schema**: User management with username/password authentication structure

## Component Architecture
- **Design System**: Comprehensive UI component library based on Radcn/ui
- **Accessibility**: Built-in accessibility features through Radix UI primitives
- **Responsive Design**: Mobile-first responsive design with Tailwind CSS
- **Code Organization**: Shared schema between client and server in `/shared` directory

## Development Setup
- **Build System**: Vite for frontend bundling, esbuild for server-side builds
- **TypeScript**: Strict TypeScript configuration across client, server, and shared code
- **Development Environment**: Hot reloading with Vite dev server and Express integration
- **Path Aliases**: Configured path aliases for clean imports (`@/`, `@shared/`)

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database using `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe SQL ORM with Zod integration for schema validation
- **Session Storage**: PostgreSQL session storage using `connect-pg-simple`

## UI & Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Shadcn/ui**: Pre-built component library built on Radix UI and Tailwind CSS
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel/slider functionality for testimonials and content

## Development & Build Tools
- **Vite**: Frontend build tool and development server
- **Replit Integration**: Vite plugins for Replit development environment
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **ESBuild**: Server-side bundling for production builds

## Utilities & Helpers
- **Class Variance Authority**: Utility for creating component variants with Tailwind
- **clsx**: Utility for conditionally constructing className strings
- **date-fns**: Date manipulation and formatting library
- **Nanoid**: Unique ID generation for various application needs
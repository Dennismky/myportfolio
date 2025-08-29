# Portfolio Website Project

## Overview

This is a full-stack portfolio website built for Dennis Kyalo, a Software Engineer. The application showcases professional skills, projects, and services while providing a consultation booking system. The project features a modern, responsive design with multi-language support and is built using React for the frontend and Express.js for the backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form validation and user input handling
- **Routing**: Wouter for lightweight client-side routing
- **Internationalization**: Custom language provider supporting English, Kiswahili, Spanish, and French

### Backend Architecture
- **Framework**: Express.js with TypeScript for API development
- **Database Integration**: Drizzle ORM with PostgreSQL support for type-safe database operations
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development and database implementation for production
- **API Design**: RESTful API endpoints for booking management and user operations
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Database Schema
- **Users Table**: Stores user credentials with username and hashed passwords
- **Bookings Table**: Manages consultation bookings with client information, service details, and scheduling data
- **Schema Validation**: Drizzle-Zod integration for runtime type validation

### Component Architecture
- **UI Components**: Modular shadcn/ui components for buttons, forms, cards, navigation, and feedback
- **Custom Components**: Portfolio-specific components for navigation, booking forms, profile management, and language switching
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

### Development Environment
- **Build Tool**: Vite for fast development and optimized production builds
- **Development Server**: Hot module replacement and error overlay for efficient development
- **Type Checking**: Comprehensive TypeScript configuration with strict type checking
- **Code Organization**: Clear separation between client, server, and shared code

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless UI primitives for accessible component foundations
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Modern icon library for consistent iconography
- **Google Fonts**: Web fonts for typography (DM Sans, Fira Code, Geist Mono)

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for forms and API data

### Development Tools
- **Replit Integration**: Development environment plugins for in-browser coding
- **PostCSS**: CSS processing with Tailwind CSS integration
- **ESBuild**: Fast JavaScript bundler for production builds

### Utility Libraries
- **Class Variance Authority**: Type-safe CSS class management
- **clsx**: Conditional CSS class utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation for entities
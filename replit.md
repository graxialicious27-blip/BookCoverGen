# Silent Spark Press - Literary Publishing Platform

## Overview

Silent Spark Press is a literary publishing platform designed for wholesale book distribution. The application showcases a curated catalog of classic literature and contemporary works, targeting businesses who value exceptional storytelling. This is not a direct-to-consumer e-commerce site but rather a wholesale showcase platform where books are displayed without purchasing functionality, directing potential business clients to contact the company for wholesale orders.

## Recent Development

**Shopify Theme Creation (August 2025)**: Completed a comprehensive Shopify-compatible theme version of the Silent Spark Press website. The theme maintains the professional literary aesthetic and wholesale focus while adding full e-commerce functionality. Key components include:

- Complete Liquid template structure (layout, sections, templates)
- Professional styling with literary color scheme (browns, creams, golds)
- Responsive design optimized for book catalog display
- Wholesale inquiry functionality integrated with e-commerce features
- SEO optimization with meta tags and structured data
- Customizable theme settings for branding and content management

The Shopify theme allows Silent Spark Press to operate as both a wholesale showcase and an e-commerce platform, providing flexibility for different business models while maintaining the sophisticated literary branding.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for component-based UI development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TailwindCSS** for utility-first styling with custom literary theme
- **Shadcn/ui** component library for consistent, accessible UI components

**Design System:**
- Custom color palette focused on literary aesthetics (browns, creams, golds)
- Typography system using Playfair Display for headings and Inter for body text
- Responsive design with mobile-first approach
- Component-based architecture with reusable UI elements

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript for REST API endpoints
- **In-memory storage** using Map data structures for development/demo purposes
- RESTful API design with endpoints for book catalog operations

**API Structure:**
- `GET /api/books` - Retrieve all books
- `GET /api/books/:id` - Get specific book details
- `GET /api/books/category/:category` - Filter books by category

### Data Layer

**Database Setup:**
- **Drizzle ORM** configured for PostgreSQL with type-safe schema definitions
- Database schema includes users and books tables
- Ready for production database integration (currently using in-memory storage)

**Data Models:**
- Users: Basic user management structure
- Books: Comprehensive book catalog with metadata (title, description, category, image URL)

### State Management

**Client State:**
- **TanStack Query (React Query)** for server state management and caching
- Custom query functions with error handling and retry logic
- Optimized data fetching with background refetching disabled for static content

### Routing & Navigation

**Client-side Routing:**
- Single-page application with declarative routing using Wouter
- Pages: Home, Catalog, About, Contact, Book Detail, 404 Not Found
- Mobile-responsive navigation with hamburger menu

### Content Strategy

**Business Model Considerations:**
- No e-commerce functionality (add to cart disabled by design)
- Focus on wholesale inquiries and business partnerships
- Professional presentation for B2B customers
- Contact forms replaced with direct email communication

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless** - PostgreSQL database connectivity
- **drizzle-orm** and **drizzle-kit** - Type-safe database ORM and migration tools
- **@tanstack/react-query** - Server state management and data fetching
- **wouter** - Lightweight React routing library
- **clsx** and **tailwind-merge** - Utility libraries for conditional CSS classes

### UI Component Libraries
- **@radix-ui/** components - Accessible, unstyled UI primitives (accordion, dialog, dropdown, etc.)
- **class-variance-authority** - Type-safe CSS class composition
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel/slider functionality

### Development Tools
- **Vite** with React plugin for fast development and building
- **TypeScript** for type safety across the entire application
- **PostCSS** with Autoprefixer for CSS processing
- **@replit/vite-plugin-runtime-error-modal** - Development error handling

### External Services Integration
- **Book cover images** hosted on Shopify CDN
- **Google Fonts** for typography (Playfair Display, Inter)
- Ready for email service integration for contact form handling

### Production Considerations
- **esbuild** for server-side bundling in production
- **connect-pg-simple** for PostgreSQL session storage
- Environment variable configuration for database connections
- Static asset serving with proper caching headers
# Gezichten van Verzet - Interactive Podcast Experience

## Overview

Gezichten van Verzet is an interactive web application that brings to life the stories of four Dutch resistance fighters from World War II, whose names now grace the streets of Almere's Verzetswijk (Resistance District). The project combines a podcast series with interactive digital storytelling, featuring detailed character profiles, an interactive map of the Netherlands, timeline visualizations, and memorial features. The application serves as both an educational resource and a digital memorial, making historical narratives accessible through modern web technologies while maintaining historical authenticity and respect for the subject matter.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using **React 18** with **TypeScript** for type safety and enhanced developer experience. The application uses **Wouter** for lightweight client-side routing instead of React Router, providing efficient navigation between story pages. State management is handled through **TanStack Query (React Query)** for server state management and caching, with React's built-in useState and useContext for local component state.

The UI framework leverages **shadcn/ui** components built on top of **Radix UI** primitives, ensuring accessibility and consistent design patterns. Styling is implemented using **Tailwind CSS** with custom CSS variables for theme management, including specialized color schemes for memorial themes (greys, blues, and orange accents that evoke wartime aesthetics).

Animation and interactivity are powered by **Framer Motion**, providing smooth transitions, parallax effects, and engaging micro-interactions that enhance the storytelling experience without being distracting from the serious subject matter.

### Backend Architecture
The backend follows a **REST API** pattern built with **Express.js** and **TypeScript**. The server implements a clean separation between route handlers, storage logic, and business logic. The architecture uses dependency injection patterns for the storage layer, allowing for easy testing and potential database migrations.

The server provides endpoints for:
- Story management (retrieving resistance fighter narratives)
- Location data (for the interactive map)
- Timeline events (chronological historical events)
- Memorial wall functionality (user-generated tributes)

### Data Storage Solutions
The application uses **Drizzle ORM** with **PostgreSQL** as the primary database solution. Database schemas are defined using Drizzle's schema builder with Zod validation for type-safe data operations. The current implementation includes a fallback **in-memory storage** system for development and testing purposes.

Key database tables include:
- `stories`: Resistance fighter narratives with embedded Spotify podcast links
- `locations`: Geographic data for the interactive Netherlands map
- `timeline_events`: Chronological historical events
- `memorials`: User-generated memorial messages and digital candles
- `users`: Basic user management (required for potential future authentication)

### Authentication and Authorization
The current implementation includes a basic user schema and authentication framework but does not actively enforce authentication for most features. This design allows public access to historical content while maintaining the infrastructure for future user-specific features like personalized memorial contributions.

### Design and Styling Philosophy
The visual design implements a "wartime aesthetic" using period-appropriate typography (Bebas Neue, Special Elite typewriter font), muted color palettes reminiscent of 1940s documentation, and subtle visual effects like film grain overlays and paper textures. The design balances historical authenticity with modern usability standards.

## External Dependencies

### Third-Party Services
- **Spotify Integration**: Embedded podcast players using Spotify's embed API for audio content delivery
- **1Almere Branding**: Integration with the local journalism organization's visual identity and content

### Development and Build Tools
- **Vite**: Modern build tool providing fast development server and optimized production builds
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Used for server-side bundling in production builds
- **PostCSS & Autoprefixer**: CSS processing and browser compatibility

### UI and Animation Libraries
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Pre-built component library
- **Framer Motion**: Animation and interaction library
- **Lucide React**: Icon library for consistent iconography

### Database and ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL
- **Drizzle Kit**: Database migration and schema management tools
- **@neondatabase/serverless**: Serverless PostgreSQL connection handling

### Form Handling and Validation
- **React Hook Form**: Efficient form state management
- **Zod**: Runtime type validation and schema definition
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Date and Time Management
- **date-fns**: Comprehensive date manipulation and formatting library with Dutch locale support for proper historical date presentation

### Development Quality Tools
- **@replit/vite-plugin**: Development environment integration
- **Connect-pg-simple**: PostgreSQL session store for potential future session management
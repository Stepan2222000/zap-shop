# Vehicle Spare Parts E-Commerce Platform

## Overview

This is a Russian-language e-commerce platform specializing in spare parts for vehicles (motorcycles, ATVs/UTVs, watercraft, and automobiles). The MVP focuses on brand-based navigation, comprehensive product filtering, and cart management without checkout/payment functionality.

**Core User Flows:**
- Brand selection → filtered catalog → product detail → cart
- SKU/part number search → product results → cart
- Advanced filtering by brand/category/vehicle type/price/availability

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18+ with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query v5 for server state
- **UI Components**: Shadcn/ui (Radix UI primitives) with Tailwind CSS
- **Build Tool**: Vite

**Design System:**
- Based on Material Design principles adapted for e-commerce
- Custom color palette with professional blue primary (#210 85% 40%)
- Typography: Inter for UI, Roboto Mono for SKU/part numbers
- Responsive-first approach with mobile filtering prioritization
- **Hero Section**: Multi-layered animated background with gradient mesh, glowing orbs (blue/cyan, purple/pink, indigo/blue, red/orange), animated grid pattern, hexagonal SVG overlay, and scan line effect for modern visual appeal

**Component Architecture:**
- Atomic design pattern with reusable UI components in `/client/src/components/ui`
- Feature-specific components (BrandCard, ProductCard, FilterSidebar, etc.)
- Page-level components in `/client/src/pages`

**Key Pages:**
1. **Home** (`/`) - Brand grid selection with search bar
2. **Parts Catalog** (`/parts`) - Product listing with comprehensive filters (brand, vehicle type, category, price, availability) and pagination
3. **Product Detail** (`/parts/:slug`) - Individual product page
4. **Cart** (`/cart`) - Shopping cart management (no checkout)
5. **Admin Panel** (`/admin`) - Complete CRUD interface for managing brands, categories, vehicle types, site settings, and external database synchronization

**Filtering System:**
- **FilterSidebar Component**: Accordion-based filter panel with multiple categories
  - Brand filters with product counts
  - Vehicle type filters (Мотоциклы, Квадроциклы, Водная техника, Снегоходы)
  - Category filters (Фильтры, Масла, Тормоза, Ремни, Цепи, etc.)
  - Price range filters (min/max in RUB)
  - Availability filter (in stock only)
- **URL Parameter Support**: Filters can be pre-applied via URL params (e.g., `/parts?vehicleType=5`)
- **Header Navigation Integration**: Navigation links in header automatically apply vehicle type filters
- **Real-time Updates**: Products reload dynamically when filters change via TanStack Query

**State Management Approach:**
- Server state managed via TanStack Query
- Local UI state via React hooks
- Cart state currently in component state (can be migrated to context/localStorage)

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL via Neon (serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Session Management**: Connect-pg-simple for PostgreSQL-backed sessions

**API Design:**
- RESTful API with `/api` prefix
- Centralized route registration in `server/routes.ts`
- Storage abstraction layer (`server/storage.ts`) - currently in-memory, ready for DB implementation

**Data Layer:**
- Schema definitions in `shared/schema.ts` (shared between client/server)
- Drizzle ORM for type-safe database queries
- Database migrations managed in `/migrations` directory

**Server Structure:**
- Development: Vite dev server with HMR
- Production: Static file serving with Express
- Middleware: JSON parsing, URL encoding, request logging

**Notable Design Decisions:**
- **PostgreSQL Database Active**: All data (products, brands, categories, vehicle types, cart items, site settings) is stored in PostgreSQL via Neon with session-based cart persistence
- **Shared Schema**: Database schemas in `/shared` folder accessible to both client and server for type safety
- **WebSocket for Development**: Neon database uses WebSocket connection in dev mode
- **Admin Panel**: Complete CRUD interface at `/admin` with tabs for Settings, Synchronization, Products, Brands, Categories, and Vehicle Types
- **External Database Sync**: Admin panel supports connecting to external PostgreSQL database and syncing products/brands/categories/vehicle types (server/external-db.ts)
  - Connection string stored securely in siteSettings
  - Test connection before sync
  - Automatic ID mapping between external and internal databases
  - Updates existing products or creates new ones based on slug
  - Supports images as text[] URLs and sku as text[] or text
- **Cyrillic↔Latin Search Normalization**: Server-side search utility handles common Cyrillic/Latin character substitutions (А↔A, В↔B, О↔O, С↔C, etc.)

### Database Schema

**Current Schema** (from `shared/schema.ts`):
- **users** table: Basic user authentication (id, username, password)
- **brands** table: Brand data with slug and logo (id, name, slug, logoUrl, productCount)
- **categories** table: Product categories (id, name, slug)
- **vehicleTypes** table: Vehicle type classification (id, name, slug)
- **products** table: Spare parts with full details (id, slug, name, brandId, **sku: text[]** (array of part numbers), description, priceCurrentRub, priceOldRub, inStock, quantityAvailable, images[], categoryId, vehicleTypeId)
- **compatibleModels** table: Vehicle compatibility mapping (id, productId, vehicleModel)
- **cartItems** table: Shopping cart items (id, sessionId, productId, quantity)
- **cartSessions** table: Session management for carts (id, userId, createdAt, updatedAt)
- **siteSettings** table: Configurable site settings (id, key, value, description)

**Recent Schema Changes (Oct 2025):**
- **Multi-SKU Support**: products.sku migrated from `text` to `text[]` (PostgreSQL array) to support multiple part numbers per product
  - Existing data successfully migrated using `ALTER TABLE ... USING ARRAY[sku]`
  - Search updated to use `EXISTS (SELECT 1 FROM unnest(products.sku) AS s WHERE ...)` for efficient array queries
  - Admin panel supports adding/removing multiple SKUs via react-hook-form fieldArray
  - Display components (ProductCard, ProductDetail) show all SKUs joined with ", "

**Schema Extension Pattern:**
- Use Drizzle ORM's `pgTable` for table definitions
- Generate Zod schemas with `drizzle-zod` for validation
- Run migrations via `npm run db:push`

### External Dependencies

**Third-Party UI Libraries:**
- **Radix UI**: Headless accessible component primitives (accordion, dialog, dropdown, popover, select, etc.)
- **Lucide React**: Icon library
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant styling
- **cmdk**: Command palette component

**Database & Infrastructure:**
- **Neon Database**: Serverless PostgreSQL hosting
- **@neondatabase/serverless**: Neon's serverless driver with WebSocket support
- **Drizzle ORM**: Type-safe SQL ORM
- **connect-pg-simple**: PostgreSQL session store for Express

**Development Tools:**
- **Vite**: Build tool and dev server
- **tsx**: TypeScript execution for server
- **esbuild**: Production server bundling
- **Replit plugins**: Development tooling for Replit environment

**Form & Validation:**
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Validation resolver integration
- **zod**: Schema validation (via drizzle-zod)

**Utilities:**
- **date-fns**: Date manipulation
- **clsx** + **tailwind-merge**: Conditional className utilities
- **wouter**: Lightweight routing library

**Missing Integrations** (to be added):
- Payment gateway (explicitly excluded from MVP)
- Image hosting/CDN (currently placeholder images)
- Search service (currently client-side filtering)
- Analytics/tracking
- Email service
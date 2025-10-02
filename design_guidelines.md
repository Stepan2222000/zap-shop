# Design Guidelines: Vehicle Spare Parts E-Commerce Platform

## Design Approach

**Selected Framework**: Design System Approach with E-Commerce Best Practices
- **Primary Inspiration**: Material Design principles for clarity and structure, combined with Amazon/AliExpress patterns for parts-heavy catalogs
- **Rationale**: This is a utility-focused e-commerce platform where efficiency, trust, and clear product presentation are paramount. Users need to quickly find specific parts by SKU/brand, compare options, and make confident purchase decisions.

## Core Design Principles

1. **Clarity Over Creativity**: Information hierarchy and scannability trump decorative elements
2. **Trust & Professionalism**: Establish credibility for B2C and B2B customers
3. **Speed & Efficiency**: Visual design should never slow down the shopping flow
4. **Mobile-First Filtering**: Complex filters must work seamlessly on all devices

## Color Palette

**Light Mode (Primary)**:
- **Primary Brand**: 210 85% 40% (Professional blue - trust, technical)
- **Accent**: 145 50% 45% (Muted teal - highlights stock availability)
- **Background**: 0 0% 98% (Soft white)
- **Surface**: 0 0% 100% (Pure white cards)
- **Text Primary**: 220 15% 15% (Near black)
- **Text Secondary**: 220 10% 50% (Medium gray)
- **Success**: 145 60% 40% (In stock indicator)
- **Warning**: 35 85% 55% (Low stock)
- **Error**: 0 70% 50% (Out of stock)

**Dark Mode**:
- **Primary Brand**: 210 75% 55% (Lighter blue)
- **Background**: 220 15% 12% (Dark charcoal)
- **Surface**: 220 12% 18% (Card background)
- **Text Primary**: 0 0% 95% (Near white)

## Typography

**Font Stack**:
- **Primary**: 'Inter' (Google Fonts) - Clean, legible, excellent for data-heavy interfaces
- **Mono**: 'Roboto Mono' (Google Fonts) - For SKU/part numbers

**Scale**:
- **Hero/H1**: text-4xl font-bold (Brand selection page)
- **H2/Section**: text-3xl font-semibold (Page titles)
- **H3/Card Title**: text-xl font-semibold (Product names)
- **Body**: text-base (Descriptions, filters)
- **Small**: text-sm (SKU, metadata, labels)
- **Tiny**: text-xs (Badges, auxiliary info)

**Special Treatment**:
- SKU/Part Numbers: Always in monospace, slightly reduced opacity for distinction
- Prices: font-semibold, larger relative size (text-lg to text-2xl depending on context)
- Currency Symbol (₽): Consistent placement after number with thin space

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 as primary rhythm
- **Micro spacing**: gap-2, p-2 (within components)
- **Component spacing**: gap-4, p-4 (cards, form fields)
- **Section spacing**: gap-8, py-12 to py-20 (page sections)
- **Macro spacing**: mb-16, py-24 (between major page areas)

**Container Strategy**:
- **Max Width**: max-w-7xl for main content, max-w-4xl for focused content (product detail)
- **Grid Systems**: 
  - Homepage brands: grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4
  - Catalog products: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
  - Filters sidebar: Fixed 280px width on desktop, full-width drawer on mobile

## Component Library

### Navigation
- **Header**: Sticky top navigation with logo, search bar, cart icon (with badge), language toggle (RU/EN)
- **Breadcrumbs**: Always visible on catalog/product pages with clear hierarchy
- **Mobile Menu**: Slide-out drawer with search prominence

### Homepage - Brand Selection
- **Layout**: Hero banner (optional - short, 40vh) with value props, followed by prominent brand grid
- **Brand Cards**: Logo-centric cards with hover lift effect, white/light gray background, subtle border
- **Search Bar**: Prominent, centered position with placeholder "Введите артикул или название" and icon
- **CTA Buttons**: "Все запчасти" button - primary color, large size

### Product Catalog
- **Filter Sidebar** (Desktop): Left-aligned, sticky scroll, collapsible sections with checkbox groups, price range slider, clear all button
- **Mobile Filters**: Bottom sheet or full-screen overlay with "Apply" and "Reset" buttons
- **Product Cards**:
  - Square aspect ratio product image (1:1) with hover zoom
  - Brand badge (top-left corner of image)
  - Stock indicator (colored badge: green=in stock, orange=low stock, gray=order only)
  - SKU in monospace below brand
  - Product name (2 lines max, ellipsis)
  - Price (large, bold) with old price struck through if applicable
  - "Add to Cart" button (full width at card bottom)
  - "Details" link (subtle, secondary style)
- **Active Filters**: Chip-style tags above product grid with × to remove
- **Sort Controls**: Dropdown aligned right, clean Material-style select

### Product Detail Page
- **Layout**: Two-column on desktop (image gallery left, details right), stacked on mobile
- **Image Gallery**: Main image large (60% width), thumbnails below or on left side
- **Info Panel**:
  - Breadcrumb at top
  - Brand + Product name (H2)
  - SKU prominently displayed
  - Price (extra large) + old price + stock status
  - Quantity selector (stepper control) + Add to Cart button (extra large, primary)
  - Accordion sections for: Specifications, Compatibility, Cross-references
- **Related Products**: Horizontal scrolling carousel below main content

### Shopping Cart
- **Layout**: Split layout - Items list (70%) | Summary sidebar (30%) on desktop
- **Cart Items**: Table-like structure with thumbnail, name, SKU, unit price, quantity stepper, subtotal, remove icon
- **Cart Summary**: Sticky on desktop, clear subtotal → delivery → total breakdown, Continue Shopping + Checkout buttons
- **Empty State**: Large icon, friendly message, "Browse Catalog" CTA

### Admin Panel
- **Login**: Centered card on neutral background, simple form with password field
- **Dashboard**: Side navigation (collapsed on mobile), data table for connections with action buttons
- **Forms**: Material-style form fields with clear labels, validation states

## Animations

Use sparingly for feedback only:
- **Card Hover**: Subtle lift (translateY(-4px)) + shadow increase, 200ms ease
- **Button Press**: Scale(0.98) on active state, 100ms
- **Add to Cart**: Brief scale pulse + check icon animation
- **Filter Toggle**: Smooth height transition for accordion sections
- **Page Transitions**: None - instant for performance

## Images

**Hero Section**: NOT required for homepage (brand grid takes priority). If used, keep to 40vh max with dark overlay for text legibility.

**Product Images**: 
- Primary source of trust - high-quality, white background preferred
- Placeholder: Clean SVG with wrench/gear icon on light gray background
- Aspect ratio: 1:1 for catalog, allow portrait for detail page

**Brand Logos**: 
- Collected from official sources or provided by client
- Uniform sizing within grid containers
- Transparent background PNG format

## Accessibility & Localization

- **Language**: Primary Russian with potential English toggle
- **RTL Support**: Not required, but structure allows for future implementation
- **Keyboard Navigation**: Full support for filter navigation, cart management
- **Screen Readers**: Proper ARIA labels for all interactive elements, especially filters and cart controls
- **Color Contrast**: WCAG AA minimum on all text/background combinations
- **Dark Mode**: Full implementation with proper contrast maintenance across all components

## Critical UX Patterns

1. **Search Normalization Visual Feedback**: Highlight matched SKU fragments in yellow background
2. **URL Persistence**: All filter states visible in URL parameters for shareability
3. **Loading States**: Skeleton screens for catalog, spinner for individual cart updates
4. **Error States**: Inline validation messages, API error toasts (non-intrusive)
5. **Mobile Cart Badge**: Always visible counter on cart icon
6. **Stock Urgency**: "Only X left" message for low stock items (orange badge)

This design prioritizes **functional excellence** over visual flair, ensuring Russian-speaking customers can efficiently find parts by SKU, filter technical specifications, and complete purchases with confidence.
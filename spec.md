# Clothing Brand Website

## Current State
New project with no existing pages or components.

## Requested Changes (Diff)

### Add
- Homepage with hero section, featured collections, and brand story section
- Shop/catalog page with category filters and product cards (name, price, image, description)
- Product detail page with image, description, price, and add-to-cart button (non-functional, UI only)
- About page with brand mission and core values
- Contact page with a contact form (name, email, message)
- Navigation header with links to all pages
- Footer with social media links
- Sample clothing product data (10-15 items across categories: tops, bottoms, outerwear, accessories)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store product catalog data (id, name, price, category, description, imageUrl) with query functions to list all products, get by id, and filter by category
2. Frontend: Multi-page React app with React Router
   - `/` Homepage
   - `/shop` Catalog page with category filter tabs
   - `/shop/:id` Product detail page
   - `/about` About page
   - `/contact` Contact page
3. Shared layout: sticky navigation header and footer
4. Responsive grid layouts for product cards
5. Contact form with local state (no backend submission needed)

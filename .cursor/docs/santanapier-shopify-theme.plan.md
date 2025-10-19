<!-- 809f9fa1-7926-4f34-96e1-f30dc74fc3e4 2a704910-6a71-47b3-b44b-5f1bb16d18a8 -->

# SantanaPier Shopify Theme Development Plan

## Overview

Build a complete custom Shopify theme from scratch based on Dawn's modern architecture, incorporating Tailwind CSS for styling, vanilla JavaScript for interactions, and comprehensive templates for the multi-level collection structure.

## Phase 1: Theme Foundation & Structure

### 1.1 Core Theme Files

- Create standard Shopify theme directory structure:
- `/assets/` - CSS, JS, images
- `/config/` - Theme settings and schema
- `/layout/` - Base theme.liquid layout
- `/locales/` - Translation files (en.default.json)
- `/sections/` - Reusable sections
- `/snippets/` - Reusable code blocks
- `/templates/` - Page templates
- `/templates/customers/` - Customer account templates

### 1.2 Configuration Files

- `config/settings_schema.json` - Theme customizer settings (colors, fonts, logo, etc.)
- `config/settings_data.json` - Default theme settings
- `.shopifyignore` - Files to exclude from theme upload
- `package.json` - Dependencies (TypeScript, Vite, Tailwind CSS, PostCSS)
- `tsconfig.json` - TypeScript configuration
- `vite.config.ts` - Vite build configuration for TypeScript and Tailwind
- `tailwind.config.ts` - Tailwind configuration
- `postcss.config.js` - PostCSS setup for Tailwind

### 1.3 Base Layout

- `layout/theme.liquid` - Main layout with:
- SEO meta tags and schema markup
- Accessibility features (skip links, ARIA labels)
- Header, main content area, footer
- Cart drawer functionality
- Asset loading (CSS, JS)

## Phase 2: Reusable Components

### 2.1 Sections

- `sections/header.liquid` - Site header with:
- Logo
- Navigation menu (mega menu support)
- Search bar with predictive search
- Account and cart icons
- `sections/announcement-bar.liquid` - Promotional messages
- `sections/footer.liquid` - Footer with links, policies, social media
- `sections/hero-slider.liquid` - Homepage hero carousel
- `sections/featured-products.liquid` - Product grid display
- `sections/featured-collections.liquid` - Collection showcase
- `sections/newsletter.liquid` - Email signup form

### 2.2 Snippets

- `snippets/product-card.liquid` - Product thumbnail component
- `snippets/icon.liquid` - SVG icon system
- `snippets/breadcrumbs.liquid` - Navigation breadcrumbs
- `snippets/pagination.liquid` - Collection pagination
- `snippets/price.liquid` - Product price display
- `snippets/media.liquid` - Product image/video handling
- `snippets/cart-drawer.liquid` - Side cart functionality

## Phase 3: Template Development

### 3.1 Homepage

- `templates/index.json` - Homepage template with:
- Announcement bar
- Hero slider (3 slides)
- Featured products section
- Featured collections section
- Best sellers section
- Newsletter signup

### 3.2 Collection Templates

- `templates/collection.json` - Default collection template
- `templates/collection.all.json` - All products collection with custom filters
- `templates/collection.toys-landing.json` - Toys top-level landing page
- `templates/collection.toys-all.json` - All toys products listing
- `templates/collection.toys-subcollection.json` - Toys subcollection template
- Additional templates for future top-level collections (Horror, Hotwheels, Holidays)

### 3.3 Product Template

- `templates/product.json` - Product detail page with:
- Breadcrumb navigation
- Product media gallery with thumbnails
- Product info (title, rating, description)
- Variant selectors (color, size)
- Quantity selector
- Add to cart & Buy now buttons
- Long description and features
- Related products ("You might also like")

### 3.4 Supporting Templates

- `templates/cart.json` - Cart page
- `templates/page.contact.json` - Contact page
- `templates/404.json` - Error page
- `templates/search.json` - Search results
- Customer account templates (login, register, account, orders)

## Phase 4: Styling & Assets

### 4.1 Tailwind CSS Setup

- Configure Tailwind with custom color palette (placeholder values)
- Set up responsive breakpoints
- Define custom spacing and typography scales
- Create utility classes for common patterns

### 4.2 CSS Files

- `assets/base.css` - CSS reset and base styles
- `assets/component-*.css` - Component-specific styles
- `assets/theme.css` - Compiled Tailwind output

### 4.3 JavaScript

- `assets/global.js` - Core functionality (cart, search, navigation)
- `assets/product.js` - Product page interactions
- `assets/collection-filters.js` - Filtering and sorting
- `assets/slider.js` - Hero slider functionality
- `assets/predictive-search.js` - Search autocomplete

## Phase 5: Accessibility & SEO

### 5.1 Accessibility (WCAG 2.1)

- Semantic HTML structure
- ARIA labels for all interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader optimization
- Skip links

### 5.2 SEO Optimization

- Meta titles and descriptions
- Open Graph tags
- Twitter Card tags
- Structured data (Product, BreadcrumbList, Organization schema)
- Optimized image alt texts
- Canonical URLs
- XML sitemap support

### 5.3 Performance

- Lazy loading for images
- Deferred JavaScript loading
- Critical CSS inlining
- Asset minification
- Responsive images with srcset

## Phase 6: GitHub Actions & Deployment

### 6.1 CI/CD Pipeline

- `.github/workflows/deploy-theme.yml` - Automated deployment workflow:
- Trigger on push to main branch
- Build Tailwind CSS
- Deploy to Shopify using Shopify CLI
- Support for staging and production environments

### 6.2 Version Control

- `.gitignore` - Exclude node_modules, compiled assets, env files
- `README.md` - Setup instructions and documentation
- Environment variable configuration for Shopify credentials

## Phase 7: Documentation

### 7.1 Project Documentation

- `REQUIREMENTS.md` - Save the complete requirements document
- `README.md` - Setup, installation, and development guide
- `THEME_CUSTOMIZATION.md` - Guide for customizing theme settings
- Inline code comments for complex logic

### 7.2 Theme Settings Documentation

- Document all theme customizer options
- Provide examples for common customization tasks
- Collection structure and template usage guide

## Key Features Implemented

- **Multi-level Collection Architecture**: Support for top-level collections (Toys, Horror, Hotwheels) with sub-collections and "All" variants
- **Advanced Filtering**: Price range, category tags, availability, sorting options
- **Predictive Search**: Real-time search with product suggestions
- **Cart Drawer**: Side cart for quick checkout
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Payment Methods**: Support for Credit Card, PayPal, Venmo, Apple Pay, Google Pay (configured in Shopify admin)
- **Reviews Integration**: Ready for Shopify product reviews app
- **Newsletter Integration**: Email capture for marketing
- **Holiday/Seasonal Collections**: Template structure for holiday-specific collections
- **"All Sales Final" Policy**: Configurable notice in theme settings

## Technical Stack

- **Platform**: Shopify (Liquid templating)
- **CSS**: Tailwind CSS + PostCSS
- **JavaScript**: Vanilla ES6+
- **Build Tools**: npm scripts for Tailwind compilation
- **Deployment**: GitHub Actions + Shopify CLI
- **Version Control**: Git/GitHub

### To-dos

- [ ] Create core Shopify theme directory structure and configuration files
- [ ] Set up Tailwind CSS with PostCSS and build configuration
- [ ] Build layout/theme.liquid with SEO, accessibility, and asset loading
- [ ] Create header and footer sections with navigation and search
- [ ] Build core snippets (product-card, icons, breadcrumbs, pagination, etc.)
- [ ] Create homepage template with hero slider, featured products, and collections
- [ ] Build collection templates (all, toys-landing, toys-all, subcollections)
- [ ] Create product detail page with gallery, variants, and related products
- [ ] Implement cart page and cart drawer functionality
- [ ] Build JavaScript for interactions (slider, filters, search, cart)
- [ ] Implement WCAG 2.1 compliance and SEO optimization (schema, meta tags)
- [ ] Set up GitHub Actions workflow for automated theme deployment
- [ ] Create README, requirements doc, and customization guides

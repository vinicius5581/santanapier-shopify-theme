# Technical Specifications

## Build System

- **TypeScript**: All JavaScript functionality
- **Vite**: Build tool and bundler
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing

## File Structure

```
src/assets/          # TypeScript source files
├── theme.ts        # Main theme entry point
├── global.ts       # Global functionality (cart, search, nav)
├── product.ts      # Product page interactions
├── collection-filters.ts  # Collection filtering/sorting
├── slider.ts       # Hero slider functionality
└── predictive-search.ts   # Search autocomplete

assets/             # Compiled output (auto-generated)
config/             # Theme settings and schema
layout/             # Base theme layout
sections/           # Reusable sections
snippets/           # Reusable code blocks
templates/          # Page templates
```

## Collection Template Naming

- `collection.{name}-landing.json` - Top-level landing page
- `collection.{name}-all.json` - All products in category
- `collection.{name}-subcollection.json` - Subcollection template
- `collection.all.json` - All products with advanced filtering

## Key Features

- Multi-level collection architecture
- Advanced filtering and sorting
- Predictive search with real-time suggestions
- Cart drawer for quick checkout
- Mobile-first responsive design
- WCAG 2.1 accessibility compliance
- SEO optimization with structured data

## Performance Targets

- Lighthouse Score: 90+ on all metrics
- Core Web Vitals: Optimized for LCP, FID, CLS
- Mobile-first approach
- Lazy loading for images
- Minimal JavaScript bundle size

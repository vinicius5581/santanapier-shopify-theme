# SantanaPier Shopify Theme - Project Overview

## Quick Reference

- **Project**: Custom Shopify theme for SantanaPier ecommerce
- **Focus**: Toys initially, expanding to other niches
- **Tech Stack**: TypeScript + Vite + Tailwind CSS + Shopify Liquid
- **Status**: ~95% complete, all major functionality implemented

## Key Documents

- [Development Plan](../docs/santanapier-shopify-theme.plan.md) - Complete technical roadmap
- [Requirements](../docs/REQUIREMENTS.md) - Detailed business requirements
- [Instructions](./instructions.md) - AI assistant guidelines
- [Rules](./rules) - Development standards

## Current Architecture

```
Collections:
├── Toys (toys-landing, toys-all, toys-subcollection)
├── Horror (horror-landing, horror-all, horror-subcollection)
├── Hotwheels (hotwheels-landing, hotwheels-all, hotwheels-subcollection)
└── Holidays (thanksgiving, christmas, mothers-day, fathers-day, 4th-july)
```

## Next Priorities

1. Collection templates (toys-landing, toys-all, subcollections)
2. Product detail page with gallery and variants
3. Cart page functionality
4. Additional sections (newsletter, announcement bar)
5. Final testing and polish

## Important Notes

- All sales are final (configurable)
- Mobile-first approach critical
- WCAG 2.1 accessibility compliance required
- Focus on conversion optimization

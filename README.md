# SantanaPier Shopify Theme

A modern, performance-focused Shopify theme built with TypeScript, Tailwind CSS, and Vite.

## 🚀 Features

- **Modern Tech Stack**: TypeScript, Tailwind CSS, Vite build system
- **Performance Optimized**: Lazy loading, optimized images, minimal JavaScript
- **Accessibility First**: WCAG 2.1 compliant with keyboard navigation and screen reader support
- **Mobile Responsive**: Mobile-first design with Tailwind CSS
- **SEO Ready**: Structured data, meta tags, and optimized page speed
- **Multi-level Collections**: Support for top-level collections with sub-collections
- **Advanced Filtering**: Price range, category, and availability filters
- **Predictive Search**: Real-time search with product suggestions
- **Cart Drawer**: Side cart for quick checkout
- **Payment Ready**: Support for multiple payment methods

## 🛠 Development Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Shopify CLI
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/santanapier/santanapier-shopify-theme.git
   cd santanapier-shopify-theme
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   SHOPIFY_CLI_THEME_TOKEN=your_theme_token
   SHOPIFY_CLI_STORE=your-store.myshopify.com
   ```

4. **Build the theme**
   ```bash
   npm run build
   ```

5. **Deploy to Shopify**
   ```bash
   npm run shopify:deploy
   ```

## 📁 Project Structure

```
santanapier-shopify-theme/
├── assets/                 # Compiled CSS and JS
├── config/                 # Theme settings and schema
├── layout/                 # Base theme layout
├── locales/               # Translation files
├── sections/              # Reusable sections
├── snippets/              # Reusable code blocks
├── templates/             # Page templates
├── src/                   # TypeScript source files
│   └── assets/           # TypeScript modules
├── .github/              # GitHub Actions workflows
├── package.json          # Dependencies and scripts
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite build configuration
└── README.md
```

## 🎨 Customization

### Theme Settings

The theme includes comprehensive settings in the Shopify admin:

- **Colors**: Primary, secondary, accent colors
- **Typography**: Font families and sizes
- **Layout**: Logo, announcement bar, footer
- **Product**: Display options, policies
- **Collection**: Filtering and sorting options
- **Social Media**: Social media links

### Adding New Sections

1. Create a new `.liquid` file in the `sections/` directory
2. Add the section schema at the bottom of the file
3. Include the section in your templates

### Modifying Styles

1. Edit the `src/assets/base.css` file for global styles
2. Use Tailwind classes in your Liquid templates
3. Run `npm run build` to compile changes

### Adding TypeScript Functionality

1. Create new `.ts` files in `src/assets/`
2. Import them in `src/assets/theme.ts`
3. Run `npm run build` to compile

## 🚀 Deployment

### Automatic Deployment

The theme is set up with GitHub Actions for automatic deployment:

- **Main branch**: Deploys to production
- **Pull requests**: Deploys to preview

### Manual Deployment

```bash
# Build the theme
npm run build

# Deploy to Shopify
npm run shopify:deploy
```

## 📱 Collection Templates

The theme includes specialized templates for different collection types:

- `collection.all.json` - All products with advanced filtering
- `collection.toys-landing.json` - Toys landing page
- `collection.toys-all.json` - All toys products
- `collection.toys-subcollection.json` - Toys subcollections

## 🎯 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: WebP format with fallbacks
- **Code Splitting**: JavaScript loaded only when needed
- **Caching**: Optimized asset caching

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: Meets accessibility standards
- **Focus Management**: Clear focus indicators

## 🔍 SEO Features

- **Structured Data**: Product, breadcrumb, and organization schema
- **Meta Tags**: Optimized titles and descriptions
- **Open Graph**: Social media sharing optimization
- **Sitemap**: Automatic sitemap generation
- **Canonical URLs**: Proper canonical URL structure

## 🛒 E-commerce Features

- **Product Variants**: Color, size, and custom options
- **Inventory Management**: Stock status and availability
- **Cart Functionality**: Add, remove, and update items
- **Checkout Integration**: Seamless checkout process
- **Payment Methods**: Multiple payment options support

## 📊 Analytics

The theme is ready for analytics integration:

- Google Analytics 4
- Google Tag Manager
- Facebook Pixel
- Shopify Analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@santanapier.com or create an issue in this repository.

## 🔄 Changelog

### v1.0.0
- Initial release
- TypeScript and Tailwind CSS integration
- Multi-level collection support
- Advanced filtering and search
- Mobile-responsive design
- Accessibility compliance
- SEO optimization

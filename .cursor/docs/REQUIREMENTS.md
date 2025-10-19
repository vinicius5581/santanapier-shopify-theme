# SantanaPier Website Development Requirements

## 🗺️ SiteMap

- Home - /
- Products - /products
- Cart - /cart
- Checkout - /checkout
- Product - /product-name

## 🎯 Overview

We are looking to develop a robust, scalable, and visually appealing website for SantanaPier.com using modern development practices. The site will initially focus on toys, with future plans to expand into other niches.

### Key objectives:
- **Version Control**: Use GitHub for all code management.
- **SEO Optimization**: Optimize for search engines with metadata, schema markup, and fast page loading.
- **Product Enrichment**: Add high-quality photos, feature descriptions, and enhancements to boost sales.
- **Accessibility (a11y)**: Ensure compliance with WCAG 2.1 standards for an inclusive shopping experience.
- **High conversion product page**

## 🛠 Technical Scope

- **Platform**: Shopify (or another CMS/e-commerce platform) with custom templates.
- **Version Control**: Maintain the entire codebase on GitHub, including JSON templates and front-end assets.
- **Deployment Pipeline**: Automate deployments via GitHub Actions (CI/CD)

## 💻 Website Structure and Pages

### Pages

1. **Home Page**
2. **Collection**
   - All Products
   - Top Level Collection
     - Top Level Collection All Products
     - Top Level Collection Sub Collections
3. **Product Details**
4. **Contact**

### Collection Types

- **Holidays**
  - Thanksgiving
  - Christmas
  - Mothers day
  - Fathers day
  - 4th of july

### Homepage Banners:
- Promotions
- Products Announcements
- Seasons and Holidays

### Announcement Bar Banners:

### Collections Templates:

- **Toys**
- **Hotwheels**
- **Horror Section**

### Policies
- All sales are final

## 1️⃣ Home Page - santanapier.com

The home page will provide a captivating introduction to the brand with featured products from all collections, best sellers, and promotional banners.

### Components:
- **Announcement bar**: Show seasonal messages or free shipping offers.
- **Header**:
  - Logo
  - Main menu (dynamic links based on collections)
  - Search bar with ALL prefix (with predictive search)
  - User account & Cart icon
- **Hero Slider**:
  - Slide 1: Highlight featured collection.
  - Slide 2: Showcase promotions (e.g., seasonal sales).
  - Slide 3: Spotlight new arrivals or best sellers.
- **Featured Products**: Grid of top-performing products across collections.
- **Featured Collections**: Dynamic block highlighting major product categories.
- **Best Sellers**: Display the most-purchased items.
- **Footer**: Quick links to collections, policies, customer support, and social media.

## 2️⃣ All collection - santanapier.com/collections/all

This page displays products from all collections offering filtering and sorting options.

### Components:
- **Announcement bar**: Show seasonal messages or free shipping offers.
- **Header**:
  - Logo
  - Main menu (dynamic links based on collections)
  - Search bar with ALL prefix (with predictive search)
  - User account & Cart icon
- **Filters**:
  - Price range slider
  - Category tags
  - Availability status (In stock/Out of stock)
- **Sorting**: Sort by relevance, popularity, price (low-to-high, high-to-low).
- **Collection Links**: Quick access to major collections (e.g., Toys).
- **Pagination**: Display products in batches (e.g., 24 per page).
- **Products list**: Product thumbnail, short description, price, buy now button.
- **Footer**: Quick links to collections, policies, customer support, and social media.

### Shopify Template:
It should have its own unique template to accommodate the custom filters and links that will only show for this collection.

## 3️⃣ Top level collection - santanapier.com/collections/toys

These pages serve as landing pages for each top-level collection, similar to the home page but customized for specific niches. The themes might differ between different top-level collections.

- **Announcement bar**: Show seasonal messages or free shipping offers.
- **Header**:
  - Logo
  - Main menu (dynamic links based on collections)
  - Search bar (with predictive search)
  - User account & Cart icon
- **Hero Slider**:
  - Slide 1: Toys promotions.
  - Slide 2:
  - Slide 3:
- **Featured Products**: Grid of top-performing products across the top level collection.
- **Featured Collections**: Dynamic block highlighting selected sub collections.
- **Best Sellers**: Display the most-purchased items within the top level collection.
- **Footer**: Quick links to collections, policies, customer support, and social media.

### Shopify Template:
Each top level collection must have unique templates, like toys-landing-collection, to allow further customization of headers, footers and styles.

## 4️⃣ Top level - All collection - santanapier.com/collections/toys-all

This page lists all products within a top-level collection (e.g., Toys). It's similar to the All Collections page structure but specific to that category. It includes the list of all products under the top level collection

Every Top level collection should have an "All collection", which is the list of all products under Toys categories, a search bar, filters, sorting and pagination.

For example, for Toys, the template will be named toys-all-collection.

## 5️⃣ Top level - Sub collections - santanapier.com/collection/toys-age-0-3

Top level collections can have as many sub collections as necessary or none.

For example, for Toys, the template will be named toys-age-0-3-collection.

**Note**: look into filtering with tags instead of creating collections.

## 6️⃣ Product details

The Product Details Page will contain all necessary elements to convert visitors into buyers.

### Components:
- **Announcement bar**: Show seasonal messages or free shipping offers.
- **Header**:
  - Logo
  - Main menu (dynamic links based on collections)
  - Search bar (with predictive search)
  - User account & Cart icon
- **Breadcrumb Navigation**: Help users quickly navigate within the collection.
- **Product Media**:
  - Default selected image.
  - Thumbnails for additional images/videos (click-to-select).
- **Product Information**:
  - Product title
  - Star rating (with number of reviews).
  - Short description (highlights benefits).
  - Price (with discounts or offers if applicable).
  - Color, Size and other Variants: Display swatches or dropdowns.
  - Quantity Chooser: Preselect quantity with +/- controls.
- **Call to Action**:
  - Add to cart button.
  - Buy Now button (direct checkout).
- **Product Long Description**: In-depth information.
- **Features List**: Bullet points with product benefits.
- **You might also like section**
- **Footer**: Policies, links to similar products, and recommendations.

## 💲 Payment

- Credit Card
- PayPal
- Venmo
- Apple Pay
- Google Pay

## 🔍 Additional Features & Enhancements

- **Lazy Loading**: Ensure fast page load speeds by loading images and content as needed.
- **Responsive Design**: Ensure the site looks perfect on all devices (desktop, mobile, tablet).
- **SEO Optimization**:
  - Optimize meta titles, descriptions, and image alt texts.
  - Use structured data for product schema (for better search visibility).
- **Accessibility (a11y)**:
  - Add ARIA labels and keyboard navigation for all interactive elements.
  - Ensure color contrast meets WCAG guidelines.
  - Support for screen readers.
- **Reviews Section**: Allow customers to leave reviews with images.
- **Wishlist Feature**: Option to save products for future purchase.
- **Newsletter Signup**: Pop-up or footer block for capturing leads.
- **Advanced Analytics**: Integrate Google Analytics or Shopify analytics to track KPIs and customer behavior.

## 🎯 Future Plans and Expansion

- **Internationalization (i18n)**: Prepare for multi-language support.
- **Multi-Currency Support**: Enable currency switching for international customers.
- **Loyalty Program**: Develop a points-based rewards system
- **Email marketing**

## 🎗️ Addendum

- **Shopify Theme Customization Studies** - Santana Pier
- **Payment Gateway Candidates** - Santana Pier

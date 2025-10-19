// Product page functionality
// This file will be compiled to assets/product.js

interface ProductVariant {
  id: number;
  title: string;
  price: number;
  compare_at_price: number | null;
  available: boolean;
  option1: string | null;
  option2: string | null;
  option3: string | null;
}

interface Product {
  id: number;
  title: string;
  variants: ProductVariant[];
  options: string[];
  images: Array<{
    id: number;
    src: string;
    alt: string;
  }>;
}

class ProductManager {
  private product: Product | null = null;
  private currentVariant: ProductVariant | null = null;
  private selectedOptions: Record<string, string> = {};
  private quantityInput: HTMLInputElement | null = null;
  private addToCartBtn: HTMLButtonElement | null = null;
  private buyNowBtn: HTMLButtonElement | null = null;
  private priceDisplay: HTMLElement | null = null;
  private comparePriceDisplay: HTMLElement | null = null;
  private variantSelectors: NodeListOf<HTMLSelectElement> | null = null;

  constructor() {
    this.initializeProduct();
  }

  private initializeProduct(): void {
    // Get product data from the page
    const productData = document.querySelector('#ProductJson');
    if (productData) {
      this.product = JSON.parse(productData.textContent || '{}');
      this.setupProduct();
    }
  }

  private setupProduct(): void {
    if (!this.product) return;

    // Get DOM elements
    this.quantityInput = document.querySelector('.quantity-input');
    this.addToCartBtn = document.querySelector('.add-to-cart-btn');
    this.buyNowBtn = document.querySelector('.buy-now-btn');
    this.priceDisplay = document.querySelector('.price-display');
    this.comparePriceDisplay = document.querySelector('.compare-price-display');
    this.variantSelectors = document.querySelectorAll('.variant-selector');

    // Set up event listeners
    this.setupVariantSelectors();
    this.setupQuantityControls();
    this.setupAddToCart();
    this.setupBuyNow();
    this.setupImageGallery();
    this.setupShareButtons();

    // Initialize with first variant
    this.updateVariant(this.product.variants[0]);
  }

  private setupVariantSelectors(): void {
    if (!this.variantSelectors) return;

    this.variantSelectors.forEach(selector => {
      selector.addEventListener('change', (e) => {
        const target = e.target as HTMLSelectElement;
        const optionName = target.name;
        const optionValue = target.value;
        
        this.selectedOptions[optionName] = optionValue;
        this.updateVariantFromOptions();
      });
    });
  }

  private updateVariantFromOptions(): void {
    if (!this.product) return;

    const variant = this.product.variants.find(v => {
      return Object.keys(this.selectedOptions).every(optionName => {
        const optionValue = this.selectedOptions[optionName];
        const optionIndex = this.product!.options.indexOf(optionName);
        
        if (optionIndex === 0) return v.option1 === optionValue;
        if (optionIndex === 1) return v.option2 === optionValue;
        if (optionIndex === 2) return v.option3 === optionValue;
        return false;
      });
    });

    if (variant) {
      this.updateVariant(variant);
    }
  }

  private updateVariant(variant: ProductVariant): void {
    this.currentVariant = variant;
    this.updatePrice();
    this.updateAvailability();
    this.updateImage(variant);
    this.updateURL(variant);
  }

  private updatePrice(): void {
    if (!this.currentVariant || !this.priceDisplay) return;

    const price = (this.currentVariant.price / 100).toFixed(2);
    this.priceDisplay.textContent = `$${price}`;

    if (this.comparePriceDisplay) {
      if (this.currentVariant.compare_at_price && this.currentVariant.compare_at_price > this.currentVariant.price) {
        const comparePrice = (this.currentVariant.compare_at_price / 100).toFixed(2);
        this.comparePriceDisplay.textContent = `$${comparePrice}`;
        this.comparePriceDisplay.classList.remove('hidden');
      } else {
        this.comparePriceDisplay.classList.add('hidden');
      }
    }
  }

  private updateAvailability(): void {
    if (!this.addToCartBtn || !this.buyNowBtn) return;

    if (this.currentVariant?.available) {
      this.addToCartBtn.disabled = false;
      this.addToCartBtn.textContent = 'Add to Cart';
      this.buyNowBtn.disabled = false;
    } else {
      this.addToCartBtn.disabled = true;
      this.addToCartBtn.textContent = 'Sold Out';
      this.buyNowBtn.disabled = true;
    }
  }

  private updateImage(variant: ProductVariant): void {
    // This would update the main product image based on variant
    // Implementation depends on your image gallery setup
    console.log('Update image for variant:', variant);
  }

  private updateURL(variant: ProductVariant): void {
    // Update URL to reflect selected variant
    const url = new URL(window.location.href);
    url.searchParams.set('variant', variant.id.toString());
    window.history.replaceState({}, '', url.toString());
  }

  private setupQuantityControls(): void {
    const quantityDecrease = document.querySelector('.quantity-decrease');
    const quantityIncrease = document.querySelector('.quantity-increase');

    quantityDecrease?.addEventListener('click', () => {
      if (this.quantityInput) {
        const currentValue = parseInt(this.quantityInput.value) || 1;
        if (currentValue > 1) {
          this.quantityInput.value = (currentValue - 1).toString();
        }
      }
    });

    quantityIncrease?.addEventListener('click', () => {
      if (this.quantityInput) {
        const currentValue = parseInt(this.quantityInput.value) || 1;
        this.quantityInput.value = (currentValue + 1).toString();
      }
    });
  }

  private setupAddToCart(): void {
    this.addToCartBtn?.addEventListener('click', async () => {
      if (!this.currentVariant || !this.quantityInput) return;

      const quantity = parseInt(this.quantityInput.value) || 1;
      
      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: this.currentVariant.id,
            quantity
          })
        });

        if (response.ok) {
          this.showNotification('Item added to cart!', 'success');
          // Trigger cart update event
          document.dispatchEvent(new CustomEvent('cart:updated'));
        } else {
          throw new Error('Failed to add item to cart');
        }
      } catch (error) {
        console.error('Error adding item to cart:', error);
        this.showNotification('Failed to add item to cart', 'error');
      }
    });
  }

  private setupBuyNow(): void {
    this.buyNowBtn?.addEventListener('click', async () => {
      if (!this.currentVariant || !this.quantityInput) return;

      const quantity = parseInt(this.quantityInput.value) || 1;
      
      try {
        // Add item to cart first
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: this.currentVariant.id,
            quantity
          })
        });

        if (response.ok) {
          // Redirect to checkout
          window.location.href = '/checkout';
        } else {
          throw new Error('Failed to add item to cart');
        }
      } catch (error) {
        console.error('Error adding item to cart:', error);
        this.showNotification('Failed to add item to cart', 'error');
      }
    });
  }

  private setupImageGallery(): void {
    const mainImage = document.querySelector('.product-image-main') as HTMLImageElement;
    const thumbnails = document.querySelectorAll('.product-image-thumbnail');

    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target as HTMLImageElement;
        if (mainImage && target.src) {
          mainImage.src = target.src;
          mainImage.alt = target.alt;
        }
      });
    });
  }

  private setupShareButtons(): void {
    const shareButtons = document.querySelectorAll('.share-button');
    
    shareButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = button.getAttribute('data-platform');
        this.shareProduct(platform);
      });
    });
  }

  private shareProduct(platform: string | null): void {
    if (!this.product) return;

    const url = window.location.href;
    const title = this.product.title;
    const text = `Check out this product: ${title}`;

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'pinterest':
        const image = this.product.images[0]?.src || '';
        window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url).then(() => {
          this.showNotification('Link copied to clipboard!', 'success');
        });
        break;
    }
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type} fixed top-4 right-4 p-4 rounded shadow-lg z-50`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

// Initialize product manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.product-page')) {
    new ProductManager();
  }
});

export { ProductManager };

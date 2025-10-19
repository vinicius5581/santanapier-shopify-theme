// Global functionality for the theme
// This file will be compiled to assets/global.js

interface CartItem {
  id: number;
  quantity: number;
  properties?: Record<string, string>;
  image?: string;
  title?: string;
  variant_title?: string;
  price?: number;
}

interface Cart {
  items: CartItem[];
  total_price: number;
  item_count: number;
}

class CartManager {
  private cart: Cart | null = null;
  private cartDrawer: HTMLElement | null = null;

  constructor() {
    this.cartDrawer = document.querySelector('.cart-drawer');
    this.initializeCart();
  }

  private async initializeCart(): Promise<void> {
    try {
      const response = await fetch('/cart.js');
      this.cart = await response.json();
      this.updateCartUI();
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  }

  async addItem(variantId: number, quantity: number = 1, properties: Record<string, string> = {}): Promise<void> {
    try {
      const response = await fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: variantId,
          quantity,
          properties
        })
      });

      if (response.ok) {
        const data = await response.json();
        this.cart = data;
        this.updateCartUI();
        this.showCartDrawer();
        this.showNotification('Item added to cart!', 'success');
      } else {
        throw new Error('Failed to add item to cart');
      }
    } catch (error) {
      console.error('Error adding item to cart:', error);
      this.showNotification('Failed to add item to cart', 'error');
    }
  }

  async updateItem(line: number, quantity: number): Promise<void> {
    try {
      const response = await fetch('/cart/change.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          line,
          quantity
        })
      });

      if (response.ok) {
        const data = await response.json();
        this.cart = data;
        this.updateCartUI();
      } else {
        throw new Error('Failed to update cart item');
      }
    } catch (error) {
      console.error('Error updating cart item:', error);
      this.showNotification('Failed to update cart item', 'error');
    }
  }

  async removeItem(line: number): Promise<void> {
    await this.updateItem(line, 0);
  }

  private updateCartUI(): void {
    if (!this.cart) return;

    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      cartCount.textContent = this.cart.item_count.toString();
    }

    // Update cart drawer content
    this.updateCartDrawer();
  }

  private updateCartDrawer(): void {
    if (!this.cartDrawer || !this.cart) return;

    const cartItems = this.cartDrawer.querySelector('.cart-items');
    if (!cartItems) return;

    if (this.cart.items.length === 0) {
      cartItems.innerHTML = '<p class="text-center text-gray-500">Your cart is empty</p>';
      return;
    }

    cartItems.innerHTML = this.cart.items.map(item => `
      <div class="cart-item flex items-center gap-4 p-4 border-b">
        <img src="${item.image || '/placeholder.jpg'}" alt="${item.title}" class="w-16 h-16 object-cover rounded">
        <div class="flex-1">
          <h3 class="font-medium">${item.title}</h3>
          <p class="text-sm text-gray-500">${item.variant_title || ''}</p>
          <div class="flex items-center gap-2 mt-2">
            <button class="quantity-btn" data-line="${item.id}" data-action="decrease">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn" data-line="${item.id}" data-action="increase">+</button>
          </div>
        </div>
        <div class="text-right">
          <p class="font-medium">$${((item.price || 0) / 100).toFixed(2)}</p>
          <button class="remove-btn text-red-500 text-sm" data-line="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');

    // Add event listeners for cart item controls
    this.setupCartItemListeners();
  }

  private setupCartItemListeners(): void {
    const quantityBtns = this.cartDrawer?.querySelectorAll('.quantity-btn');
    quantityBtns?.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.target as HTMLButtonElement;
        const line = parseInt(target.dataset.line || '0');
        const action = target.dataset.action;
        
        if (action === 'increase') {
          this.updateItem(line, 1);
        } else if (action === 'decrease') {
          this.updateItem(line, -1);
        }
      });
    });

    const removeBtns = this.cartDrawer?.querySelectorAll('.remove-btn');
    removeBtns?.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.target as HTMLButtonElement;
        const line = parseInt(target.dataset.line || '0');
        this.removeItem(line);
      });
    });
  }

  showCartDrawer(): void {
    this.cartDrawer?.classList.add('open');
    document.body.classList.add('cart-drawer-open');
  }

  hideCartDrawer(): void {
    this.cartDrawer?.classList.remove('open');
    document.body.classList.remove('cart-drawer-open');
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type} fixed top-4 right-4 p-4 rounded shadow-lg z-50`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

class SearchManager {
  private searchInput: HTMLInputElement | null = null;
  private searchResults: HTMLElement | null = null;
  private searchTimeout: number | null = null;

  constructor() {
    this.searchInput = document.querySelector('.search-input');
    this.searchResults = document.querySelector('.search-results');
    this.initializeSearch();
  }

  private initializeSearch(): void {
    if (!this.searchInput) return;

    this.searchInput.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value.trim();
      
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout);
      }

      if (query.length < 2) {
        this.hideResults();
        return;
      }

      this.searchTimeout = window.setTimeout(() => {
        this.performSearch(query);
      }, 300);
    });

    // Hide results when clicking outside
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.search-container')) {
        this.hideResults();
      }
    });
  }

  private async performSearch(query: string): Promise<void> {
    try {
      const response = await fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product&resources[limit]=5`);
      const data = await response.json();
      
      if (data.resources?.results?.products) {
        this.displayResults(data.resources.results.products);
      }
    } catch (error) {
      console.error('Search error:', error);
    }
  }

  private displayResults(products: any[]): void {
    if (!this.searchResults) return;

    if (products.length === 0) {
      this.searchResults.innerHTML = '<p class="p-4 text-gray-500">No products found</p>';
    } else {
      this.searchResults.innerHTML = products.map(product => `
        <a href="${product.url}" class="search-result-item flex items-center gap-3 p-3 hover:bg-gray-50">
          <img src="${product.image}" alt="${product.title}" class="w-12 h-12 object-cover rounded">
          <div>
            <h4 class="font-medium">${product.title}</h4>
            <p class="text-sm text-gray-500">$${(product.price / 100).toFixed(2)}</p>
          </div>
        </a>
      `).join('');
    }

    this.showResults();
  }

  private showResults(): void {
    this.searchResults?.classList.remove('hidden');
  }

  private hideResults(): void {
    this.searchResults?.classList.add('hidden');
  }
}

class MobileMenuManager {
  private menuToggle: HTMLElement | null = null;
  private mobileMenu: HTMLElement | null = null;

  constructor() {
    this.menuToggle = document.querySelector('.mobile-menu-toggle');
    this.mobileMenu = document.querySelector('.mobile-menu');
    this.initializeMobileMenu();
  }

  private initializeMobileMenu(): void {
    if (!this.menuToggle || !this.mobileMenu) return;

    this.menuToggle.addEventListener('click', () => {
      this.toggleMobileMenu();
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.mobile-menu') && !target.closest('.mobile-menu-toggle')) {
        this.closeMobileMenu();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMobileMenu();
      }
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenu?.classList.toggle('open');
    document.body.classList.toggle('mobile-menu-open');
  }

  closeMobileMenu(): void {
    this.mobileMenu?.classList.remove('open');
    document.body.classList.remove('mobile-menu-open');
  }
}

// Initialize managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CartManager();
  new SearchManager();
  new MobileMenuManager();
});

// Export classes for use in other modules
export { CartManager, SearchManager, MobileMenuManager };

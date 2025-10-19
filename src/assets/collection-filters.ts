// Collection filters and sorting functionality
// This file will be compiled to assets/collection-filters.js

// interface FilterOption {
//   value: string;
//   label: string;
//   count: number;
//   checked: boolean;
// }

// interface SortOption {
//   value: string;
//   label: string;
// }

class CollectionFilters {
  private filtersContainer: HTMLElement | null = null;
  private sortSelect: HTMLSelectElement | null = null;
  private productsContainer: HTMLElement | null = null;
  private paginationContainer: HTMLElement | null = null;
  private currentFilters: Record<string, string[]> = {};
  private currentSort: string = 'relevance';
  private currentPage: number = 1;
  private isLoading: boolean = false;

  constructor() {
    this.initializeFilters();
  }

  private initializeFilters(): void {
    this.filtersContainer = document.querySelector('.collection-filters');
    this.sortSelect = document.querySelector('.collection-sort');
    this.productsContainer = document.querySelector('.collection-products');
    this.paginationContainer = document.querySelector('.collection-pagination');

    if (!this.filtersContainer || !this.productsContainer) return;

    this.setupFilterListeners();
    this.setupSortListener();
    this.setupPaginationListeners();
    this.loadInitialFilters();
  }

  private setupFilterListeners(): void {
    // Price range filter
    const priceMin = document.querySelector('.price-filter-min') as HTMLInputElement;
    const priceMax = document.querySelector('.price-filter-max') as HTMLInputElement;
    
    if (priceMin && priceMax) {
      [priceMin, priceMax].forEach(input => {
        input.addEventListener('change', () => {
          this.updatePriceFilter();
        });
      });
    }

    // Checkbox filters
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    filterCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        const filterName = target.name;
        const filterValue = target.value;
        
        this.updateCheckboxFilter(filterName, filterValue, target.checked);
      });
    });

    // Clear filters button
    const clearFiltersBtn = document.querySelector('.clear-filters-btn');
    clearFiltersBtn?.addEventListener('click', () => {
      this.clearAllFilters();
    });
  }

  private setupSortListener(): void {
    this.sortSelect?.addEventListener('change', (e) => {
      const target = e.target as HTMLSelectElement;
      this.currentSort = target.value;
      this.applyFilters();
    });
  }

  private setupPaginationListeners(): void {
    const paginationLinks = document.querySelectorAll('.pagination-link');
    paginationLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target as HTMLAnchorElement;
        const page = parseInt(target.dataset.page || '1');
        this.goToPage(page);
      });
    });
  }

  private loadInitialFilters(): void {
    // Load filters from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    
    // Load sort
    this.currentSort = urlParams.get('sort') || 'relevance';
    if (this.sortSelect) {
      this.sortSelect.value = this.currentSort;
    }

    // Load filters
    urlParams.forEach((value, key) => {
      if (key.startsWith('filter.')) {
        const filterName = key.replace('filter.', '');
        const filterValues = value.split(',');
        this.currentFilters[filterName] = filterValues;
      }
    });

    // this.updateFilterUI();
  }

  private updatePriceFilter(): void {
    const priceMin = document.querySelector('.price-filter-min') as HTMLInputElement;
    const priceMax = document.querySelector('.price-filter-max') as HTMLInputElement;
    
    if (priceMin && priceMax) {
      const minPrice = priceMin.value;
      const maxPrice = priceMax.value;
      
      if (minPrice || maxPrice) {
        this.currentFilters['price'] = [`${minPrice || '0'}-${maxPrice || '999999'}`];
      } else {
        delete this.currentFilters['price'];
      }
      
      this.applyFilters();
    }
  }

  private updateCheckboxFilter(filterName: string, filterValue: string, checked: boolean): void {
    if (!this.currentFilters[filterName]) {
      this.currentFilters[filterName] = [];
    }

    if (checked) {
      if (!this.currentFilters[filterName].includes(filterValue)) {
        this.currentFilters[filterName].push(filterValue);
      }
    } else {
      this.currentFilters[filterName] = this.currentFilters[filterName].filter(v => v !== filterValue);
      if (this.currentFilters[filterName].length === 0) {
        delete this.currentFilters[filterName];
      }
    }

    this.applyFilters();
  }

  private clearAllFilters(): void {
    this.currentFilters = {};
    this.currentSort = 'relevance';
    this.currentPage = 1;
    
    // Reset UI
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    filterCheckboxes.forEach(checkbox => {
      (checkbox as HTMLInputElement).checked = false;
    });

    const priceMin = document.querySelector('.price-filter-min') as HTMLInputElement;
    const priceMax = document.querySelector('.price-filter-max') as HTMLInputElement;
    if (priceMin) priceMin.value = '';
    if (priceMax) priceMax.value = '';

    if (this.sortSelect) {
      this.sortSelect.value = 'relevance';
    }

    this.applyFilters();
  }

  private async applyFilters(): Promise<void> {
    if (this.isLoading) return;

    this.isLoading = true;
    this.showLoadingState();

    try {
      const params = new URLSearchParams();
      
      // Add sort parameter
      if (this.currentSort !== 'relevance') {
        params.set('sort', this.currentSort);
      }

      // Add filter parameters
      Object.keys(this.currentFilters).forEach(filterName => {
        const values = this.currentFilters[filterName];
        if (values.length > 0) {
          params.set(`filter.${filterName}`, values.join(','));
        }
      });

      // Add page parameter
      if (this.currentPage > 1) {
        params.set('page', this.currentPage.toString());
      }

      // Update URL
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, '', newUrl);

      // Fetch filtered products
      const response = await fetch(`${window.location.pathname}?${params.toString()}&view=json`);
      const data = await response.json();

      this.updateProducts(data.products);
      this.updatePagination(data.pagination);
      this.updateFilterCounts(data.filters);

    } catch (error) {
      console.error('Error applying filters:', error);
      this.showError('Failed to load products. Please try again.');
    } finally {
      this.isLoading = false;
      this.hideLoadingState();
    }
  }

  private updateProducts(products: any[]): void {
    if (!this.productsContainer) return;

    if (products.length === 0) {
      this.productsContainer.innerHTML = `
        <div class="col-span-full text-center py-12">
          <h3 class="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p class="text-gray-500">Try adjusting your filters or search terms.</p>
        </div>
      `;
      return;
    }

    this.productsContainer.innerHTML = products.map(product => `
      <div class="product-card group">
        <div class="product-card-image">
          <a href="${product.url}">
            <img src="${product.featured_image}" alt="${product.title}" class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
          </a>
          ${product.compare_at_price > product.price ? '<span class="badge badge--sale">Sale</span>' : ''}
          ${!product.available ? '<span class="badge badge--sold-out">Sold Out</span>' : ''}
        </div>
        <div class="product-card-content p-4">
          <h3 class="product-card-title font-medium text-gray-900 mb-2">
            <a href="${product.url}" class="hover:text-primary-600">${product.title}</a>
          </h3>
          <div class="product-card-price">
            ${product.compare_at_price > product.price ? 
              `<span class="text-sm text-gray-500 line-through">$${(product.compare_at_price / 100).toFixed(2)}</span>` : ''
            }
            <span class="font-semibold text-lg">$${(product.price / 100).toFixed(2)}</span>
          </div>
          <div class="product-card-actions mt-4">
            <button class="button button--primary w-full add-to-cart-btn" data-variant-id="${product.variants[0]?.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Re-attach add to cart event listeners
    this.setupAddToCartButtons();
  }

  private setupAddToCartButtons(): void {
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const target = e.target as HTMLButtonElement;
        const variantId = parseInt(target.dataset.variantId || '0');
        
        if (variantId) {
          try {
            const response = await fetch('/cart/add.js', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                id: variantId,
                quantity: 1
              })
            });

            if (response.ok) {
              this.showNotification('Item added to cart!', 'success');
              document.dispatchEvent(new CustomEvent('cart:updated'));
            } else {
              throw new Error('Failed to add item to cart');
            }
          } catch (error) {
            console.error('Error adding item to cart:', error);
            this.showNotification('Failed to add item to cart', 'error');
          }
        }
      });
    });
  }

  private updatePagination(pagination: any): void {
    if (!this.paginationContainer) return;

    const { current_page, total_pages } = pagination;
    
    if (total_pages <= 1) {
      this.paginationContainer.innerHTML = '';
      return;
    }

    let paginationHTML = '<div class="pagination flex justify-center items-center gap-2">';
    
    // Previous button
    if (current_page > 1) {
      paginationHTML += `<a href="#" class="pagination-link px-3 py-2 border rounded" data-page="${current_page - 1}">Previous</a>`;
    }

    // Page numbers
    const startPage = Math.max(1, current_page - 2);
    const endPage = Math.min(total_pages, current_page + 2);

    for (let i = startPage; i <= endPage; i++) {
      const isActive = i === current_page;
      paginationHTML += `<a href="#" class="pagination-link px-3 py-2 border rounded ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-gray-50'}" data-page="${i}">${i}</a>`;
    }

    // Next button
    if (current_page < total_pages) {
      paginationHTML += `<a href="#" class="pagination-link px-3 py-2 border rounded" data-page="${current_page + 1}">Next</a>`;
    }

    paginationHTML += '</div>';
    this.paginationContainer.innerHTML = paginationHTML;

    // Re-attach pagination event listeners
    this.setupPaginationListeners();
  }

  private updateFilterCounts(filters: any): void {
    // Update filter option counts based on current results
    Object.keys(filters).forEach(filterName => {
      const filterOptions = filters[filterName];
      filterOptions.forEach((option: any) => {
        const checkbox = document.querySelector(`input[name="${filterName}"][value="${option.value}"]`) as HTMLInputElement;
        if (checkbox) {
          const countElement = checkbox.parentElement?.querySelector('.filter-count');
          if (countElement) {
            countElement.textContent = `(${option.count})`;
          }
        }
      });
    });
  }

  private goToPage(page: number): void {
    this.currentPage = page;
    this.applyFilters();
  }

  private showLoadingState(): void {
    if (this.productsContainer) {
      this.productsContainer.classList.add('loading');
    }
  }

  private hideLoadingState(): void {
    if (this.productsContainer) {
      this.productsContainer.classList.remove('loading');
    }
  }

  private showError(message: string): void {
    if (this.productsContainer) {
      this.productsContainer.innerHTML = `
        <div class="col-span-full text-center py-12">
          <h3 class="text-lg font-medium text-red-600 mb-2">Error</h3>
          <p class="text-gray-500">${message}</p>
        </div>
      `;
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

// Initialize collection filters when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.collection-page')) {
    new CollectionFilters();
  }
});

export { CollectionFilters };

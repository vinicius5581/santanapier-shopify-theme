// Predictive search functionality
// This file will be compiled to assets/predictive-search.js

// interface SearchResult {
//   title: string;
//   url: string;
//   image: string;
//   price: number;
//   compare_at_price?: number;
//   vendor?: string;
//   type: 'product' | 'collection' | 'page' | 'article';
// }

// interface SearchSuggestion {
//   title: string;
//   url: string;
//   type: 'product' | 'collection' | 'page' | 'article';
// }

class PredictiveSearch {
  private searchInput: HTMLInputElement | null = null;
  private searchResults: HTMLElement | null = null;
  private searchOverlay: HTMLElement | null = null;
  private searchTimeout: number | null = null;
  private isOpen: boolean = false;
  private currentQuery: string = '';

  constructor() {
    this.initializeSearch();
  }

  private initializeSearch(): void {
    this.searchInput = document.querySelector('.search-input');
    this.searchResults = document.querySelector('.search-results');
    this.searchOverlay = document.querySelector('.search-overlay');

    if (!this.searchInput) return;

    this.setupEventListeners();
    this.createSearchOverlay();
  }

  private setupEventListeners(): void {
    if (!this.searchInput) return;

    // Input event
    this.searchInput.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value.trim();
      this.handleSearchInput(query);
    });

    // Focus event
    this.searchInput.addEventListener('focus', () => {
      if (this.currentQuery.length >= 2) {
        this.showResults();
      }
    });

    // Keydown event for navigation
    this.searchInput.addEventListener('keydown', (e) => {
      this.handleKeyNavigation(e);
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.search-container')) {
        this.hideResults();
      }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.hideResults();
        this.searchInput?.blur();
      }
    });
  }

  private createSearchOverlay(): void {
    if (!this.searchInput || this.searchOverlay) return;

    const searchContainer = this.searchInput.closest('.search-container');
    if (!searchContainer) return;

    // Create overlay
    this.searchOverlay = document.createElement('div');
    this.searchOverlay.className = 'search-overlay fixed inset-0 bg-black bg-opacity-50 z-40 hidden';
    
    // Create results container
    this.searchResults = document.createElement('div');
    this.searchResults.className = 'search-results absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-lg z-50 max-h-96 overflow-y-auto hidden';
    
    // Position results relative to search input
    (searchContainer as HTMLElement).style.position = 'relative';
    searchContainer.appendChild(this.searchResults);
    
    // Add overlay to body
    document.body.appendChild(this.searchOverlay);
  }

  private handleSearchInput(query: string): void {
    this.currentQuery = query;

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
  }

  private async performSearch(query: string): Promise<void> {
    try {
      const response = await fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product,collection,page,article&resources[limit]=8`);
      const data = await response.json();
      
      if (data.resources?.results) {
        this.displayResults(data.resources.results, query);
      } else {
        this.showNoResults();
      }
    } catch (error) {
      console.error('Search error:', error);
      this.showError();
    }
  }

  private displayResults(results: any, query: string): void {
    if (!this.searchResults) return;

    let html = '';

    // Products
    if (results.products && results.products.length > 0) {
      html += '<div class="search-section p-4 border-b">';
      html += '<h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Products</h3>';
      html += '<div class="space-y-2">';
      
      results.products.forEach((product: any) => {
        const price = (product.price / 100).toFixed(2);
        const comparePrice = product.compare_at_price ? (product.compare_at_price / 100).toFixed(2) : null;
        
        html += `
          <a href="${product.url}" class="search-result-item flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
            <img src="${product.image || '/placeholder.jpg'}" alt="${product.title}" class="w-12 h-12 object-cover rounded">
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-900 truncate">${product.title}</h4>
              <div class="flex items-center gap-2">
                ${comparePrice ? `<span class="text-sm text-gray-500 line-through">$${comparePrice}</span>` : ''}
                <span class="text-sm font-semibold text-primary-600">$${price}</span>
              </div>
            </div>
          </a>
        `;
      });
      
      html += '</div></div>';
    }

    // Collections
    if (results.collections && results.collections.length > 0) {
      html += '<div class="search-section p-4 border-b">';
      html += '<h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Collections</h3>';
      html += '<div class="space-y-2">';
      
      results.collections.forEach((collection: any) => {
        html += `
          <a href="${collection.url}" class="search-result-item flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
            <div class="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-900 truncate">${collection.title}</h4>
              <p class="text-sm text-gray-500">Collection</p>
            </div>
          </a>
        `;
      });
      
      html += '</div></div>';
    }

    // Pages
    if (results.pages && results.pages.length > 0) {
      html += '<div class="search-section p-4 border-b">';
      html += '<h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Pages</h3>';
      html += '<div class="space-y-2">';
      
      results.pages.forEach((page: any) => {
        html += `
          <a href="${page.url}" class="search-result-item flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
            <div class="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-900 truncate">${page.title}</h4>
              <p class="text-sm text-gray-500">Page</p>
            </div>
          </a>
        `;
      });
      
      html += '</div></div>';
    }

    // Articles
    if (results.articles && results.articles.length > 0) {
      html += '<div class="search-section p-4">';
      html += '<h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Articles</h3>';
      html += '<div class="space-y-2">';
      
      results.articles.forEach((article: any) => {
        html += `
          <a href="${article.url}" class="search-result-item flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
            <div class="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-900 truncate">${article.title}</h4>
              <p class="text-sm text-gray-500">Article</p>
            </div>
          </a>
        `;
      });
      
      html += '</div></div>';
    }

    // View all results link
    if (html) {
      html += `
        <div class="search-footer p-4 border-t bg-gray-50">
          <a href="/search?q=${encodeURIComponent(query)}" class="block text-center text-primary-600 font-medium hover:text-primary-700">
            View all results for "${query}"
          </a>
        </div>
      `;
    }

    this.searchResults.innerHTML = html;
    this.showResults();
  }

  private showNoResults(): void {
    if (!this.searchResults) return;

    this.searchResults.innerHTML = `
      <div class="p-8 text-center">
        <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No results found</h3>
        <p class="text-gray-500">Try different keywords or check your spelling</p>
      </div>
    `;
    this.showResults();
  }

  private showError(): void {
    if (!this.searchResults) return;

    this.searchResults.innerHTML = `
      <div class="p-8 text-center">
        <svg class="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Search error</h3>
        <p class="text-gray-500">Please try again in a moment</p>
      </div>
    `;
    this.showResults();
  }

  private showResults(): void {
    if (!this.searchResults || !this.searchOverlay) return;

    this.searchResults.classList.remove('hidden');
    this.searchOverlay.classList.remove('hidden');
    this.isOpen = true;
  }

  private hideResults(): void {
    if (!this.searchResults || !this.searchOverlay) return;

    this.searchResults.classList.add('hidden');
    this.searchOverlay.classList.add('hidden');
    this.isOpen = false;
  }

  private handleKeyNavigation(e: KeyboardEvent): void {
    if (!this.isOpen || !this.searchResults) return;

    const resultItems = this.searchResults.querySelectorAll('.search-result-item');
    const currentActive = this.searchResults.querySelector('.search-result-item.active');
    
    let activeIndex = -1;
    if (currentActive) {
      activeIndex = Array.from(resultItems).indexOf(currentActive as Element);
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = activeIndex < resultItems.length - 1 ? activeIndex + 1 : 0;
      this.setActiveResult(resultItems, nextIndex);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = activeIndex > 0 ? activeIndex - 1 : resultItems.length - 1;
      this.setActiveResult(resultItems, prevIndex);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentActive) {
        (currentActive as HTMLAnchorElement).click();
      }
    }
  }

  private setActiveResult(resultItems: NodeListOf<Element>, index: number): void {
    resultItems.forEach(item => item.classList.remove('active'));
    if (resultItems[index]) {
      resultItems[index].classList.add('active');
    }
  }
}

// Initialize predictive search when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new PredictiveSearch();
});

export { PredictiveSearch };

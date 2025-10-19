// Main theme TypeScript file
// This file will be compiled to assets/theme.js

import './global';
import './product';
import './collection-filters';
import './slider';
import './predictive-search';

// Initialize theme when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('SantanaPier Theme loaded');
  
  // Initialize any global theme functionality
  initializeTheme();
});

function initializeTheme(): void {
  // Add any global theme initialization logic here
  setupAccessibility();
  setupLazyLoading();
  setupSmoothScrolling();
}

function setupAccessibility(): void {
  // Skip link functionality
  const skipLink = document.querySelector('.skip-to-content-link') as HTMLAnchorElement;
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(skipLink.getAttribute('href') || '');
      if (target) {
        (target as HTMLElement).focus();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Keyboard navigation for custom elements
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Close any open modals, drawers, or dropdowns
      closeAllModals();
    }
  });
}

function setupLazyLoading(): void {
  // Lazy load images
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        img.src = img.dataset.src || '';
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

function setupSmoothScrolling(): void {
  // Smooth scrolling for anchor links
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a[href^="#"]') as HTMLAnchorElement;
    
    if (link) {
      e.preventDefault();
      const targetId = link.getAttribute('href')?.substring(1);
      const targetElement = document.getElementById(targetId || '');
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

function closeAllModals(): void {
  // Close cart drawer
  const cartDrawer = document.querySelector('.cart-drawer');
  if (cartDrawer) {
    cartDrawer.classList.remove('open');
  }

  // Close mobile menu
  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.remove('open');
  }

  // Close search overlay
  const searchOverlay = document.querySelector('.search-overlay');
  if (searchOverlay) {
    searchOverlay.classList.remove('open');
  }
}

// Export functions for use in other modules
export { closeAllModals };

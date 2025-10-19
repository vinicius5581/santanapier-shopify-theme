// Slider/carousel functionality
// This file will be compiled to assets/slider.js

interface SliderOptions {
  autoplay?: boolean;
  autoplayDelay?: number;
  loop?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  slidesToShow?: number;
  slidesToScroll?: number;
  responsive?: Array<{
    breakpoint: number;
    settings: Partial<SliderOptions>;
  }>;
}

class Slider {
  private container: HTMLElement;
  private slides: NodeListOf<HTMLElement>;
  private currentSlide: number = 0;
  private totalSlides: number = 0;
  private options: SliderOptions;
  private autoplayInterval: number | null = null;
  private isTransitioning: boolean = false;

  constructor(container: HTMLElement, options: SliderOptions = {}) {
    this.container = container;
    this.slides = container.querySelectorAll('.slide');
    this.totalSlides = this.slides.length;
    this.options = {
      autoplay: true,
      autoplayDelay: 5000,
      loop: true,
      showDots: true,
      showArrows: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      ...options
    };

    if (this.totalSlides === 0) return;

    this.init();
  }

  private init(): void {
    this.setupSlider();
    this.createControls();
    this.setupEventListeners();
    this.updateSlidePositions();
    
    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }

  private setupSlider(): void {
    this.container.classList.add('slider');
    this.container.style.position = 'relative';
    this.container.style.overflow = 'hidden';

    this.slides.forEach((slide, index) => {
      slide.classList.add('slide');
      slide.style.position = 'absolute';
      slide.style.top = '0';
      slide.style.left = '0';
      slide.style.width = '100%';
      slide.style.opacity = index === 0 ? '1' : '0';
      slide.style.transition = 'opacity 0.5s ease-in-out';
    });
  }

  private createControls(): void {
    // Create controls container
    const controlsContainer = document.createElement('div');
    controlsContainer.className = 'slider-controls';
    controlsContainer.style.position = 'absolute';
    controlsContainer.style.bottom = '20px';
    controlsContainer.style.left = '50%';
    controlsContainer.style.transform = 'translateX(-50%)';
    controlsContainer.style.zIndex = '10';

    // Create dots
    if (this.options.showDots) {
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'slider-dots flex gap-2';
      
      for (let i = 0; i < this.totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = `slider-dot w-3 h-3 rounded-full border-2 ${
          i === 0 ? 'bg-white border-white' : 'bg-transparent border-white'
        }`;
        dot.setAttribute('data-slide', i.toString());
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dotsContainer.appendChild(dot);
      }
      
      controlsContainer.appendChild(dotsContainer);
    }

    // Create arrows
    if (this.options.showArrows) {
      const prevArrow = document.createElement('button');
      prevArrow.className = 'slider-arrow slider-arrow--prev absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all';
      prevArrow.innerHTML = '←';
      prevArrow.setAttribute('aria-label', 'Previous slide');
      
      const nextArrow = document.createElement('button');
      nextArrow.className = 'slider-arrow slider-arrow--next absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all';
      nextArrow.innerHTML = '→';
      nextArrow.setAttribute('aria-label', 'Next slide');

      this.container.appendChild(prevArrow);
      this.container.appendChild(nextArrow);
    }

    this.container.appendChild(controlsContainer);
  }

  private setupEventListeners(): void {
    // Dot navigation
    const dots = this.container.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        this.goToSlide(index);
      });
    });

    // Arrow navigation
    const prevArrow = this.container.querySelector('.slider-arrow--prev');
    const nextArrow = this.container.querySelector('.slider-arrow--next');

    prevArrow?.addEventListener('click', () => {
      this.previousSlide();
    });

    nextArrow?.addEventListener('click', () => {
      this.nextSlide();
    });

    // Keyboard navigation
    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        this.previousSlide();
      } else if (e.key === 'ArrowRight') {
        this.nextSlide();
      }
    });

    // Touch/swipe support
    this.setupTouchEvents();

    // Pause autoplay on hover
    this.container.addEventListener('mouseenter', () => {
      this.pauseAutoplay();
    });

    this.container.addEventListener('mouseleave', () => {
      if (this.options.autoplay) {
        this.startAutoplay();
      }
    });

    // Pause autoplay when not visible
    this.setupVisibilityChange();
  }

  private setupTouchEvents(): void {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;

    this.container.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    });

    this.container.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;
      
      const deltaX = endX - startX;
      const deltaY = endY - startY;
      
      // Only trigger swipe if horizontal movement is greater than vertical
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          this.previousSlide();
        } else {
          this.nextSlide();
        }
      }
    });
  }

  private setupVisibilityChange(): void {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseAutoplay();
      } else if (this.options.autoplay) {
        this.startAutoplay();
      }
    });
  }

  public goToSlide(index: number): void {
    if (this.isTransitioning || index === this.currentSlide) return;

    this.isTransitioning = true;
    this.pauseAutoplay();

    // Hide current slide
    this.slides[this.currentSlide].style.opacity = '0';

    // Show new slide
    this.currentSlide = index;
    this.slides[this.currentSlide].style.opacity = '1';

    // Update dots
    this.updateDots();

    // Restart autoplay after transition
    setTimeout(() => {
      this.isTransitioning = false;
      if (this.options.autoplay) {
        this.startAutoplay();
      }
    }, 500);
  }

  public nextSlide(): void {
    let nextIndex = this.currentSlide + 1;
    
    if (nextIndex >= this.totalSlides) {
      nextIndex = this.options.loop ? 0 : this.totalSlides - 1;
    }
    
    this.goToSlide(nextIndex);
  }

  public previousSlide(): void {
    let prevIndex = this.currentSlide - 1;
    
    if (prevIndex < 0) {
      prevIndex = this.options.loop ? this.totalSlides - 1 : 0;
    }
    
    this.goToSlide(prevIndex);
  }

  private updateSlidePositions(): void {
    this.slides.forEach((slide, index) => {
      slide.style.opacity = index === this.currentSlide ? '1' : '0';
    });
  }

  private updateDots(): void {
    const dots = this.container.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      if (index === this.currentSlide) {
        dot.classList.add('bg-white', 'border-white');
        dot.classList.remove('bg-transparent');
      } else {
        dot.classList.remove('bg-white', 'border-white');
        dot.classList.add('bg-transparent');
      }
    });
  }

  private startAutoplay(): void {
    this.pauseAutoplay();
    
    if (this.options.autoplay && this.options.autoplayDelay) {
      this.autoplayInterval = window.setInterval(() => {
        this.nextSlide();
      }, this.options.autoplayDelay);
    }
  }

  private pauseAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }

  public destroy(): void {
    this.pauseAutoplay();
    // Remove event listeners and clean up
  }
}

// Initialize sliders when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const sliders = document.querySelectorAll('.hero-slider, .product-slider, .collection-slider');
  
  sliders.forEach(slider => {
    const container = slider as HTMLElement;
    const autoplay = container.dataset.autoplay !== 'false';
    const autoplayDelay = parseInt(container.dataset.autoplayDelay || '5000');
    const showDots = container.dataset.showDots !== 'false';
    const showArrows = container.dataset.showArrows !== 'false';
    
    new Slider(container, {
      autoplay,
      autoplayDelay,
      showDots,
      showArrows
    });
  });
});

export { Slider };

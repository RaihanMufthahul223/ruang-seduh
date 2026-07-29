/**
 * HOUSE LIFT GYM - Custom Javascript Logic
 * Handles: Preloader, Responsive Navigation Menu & Intersection Observer for Scroll Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initMobileMenu();
  initScrollAnimations();
});

/**
 * Premium Preloader Animation Functionality
 */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  if (!preloader || !bar) return;

  // Prevent scroll during initial page load
  document.body.classList.add('overflow-hidden');

  // Simulated progress bar animation
  let progress = 0;
  const progressInterval = setInterval(() => {
    if (progress >= 85) {
      clearInterval(progressInterval);
    } else {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress > 85) progress = 85;
      bar.style.width = progress + '%';
    }
  }, 100);

  const handleLoadComplete = () => {
    clearInterval(progressInterval);
    bar.style.width = '100%';

    setTimeout(() => {
      // Add fade-out class (triggers CSS transform slide-up and fade)
      preloader.classList.add('fade-out');
      
      // Restore normal page scrollability
      document.body.classList.remove('overflow-hidden');

      // Trigger Hero Section fade-in-up entrance animation slightly after curtain begins to lift
      setTimeout(() => {
        const heroEntrance = document.querySelector('.hero-animate');
        if (heroEntrance) {
          heroEntrance.classList.add('is-visible');
        }
      }, 200);

      // Clean up DOM by removing preloader after transition ends
      setTimeout(() => {
        preloader.remove();
      }, 800);
    }, 450); // Small pause for UX so user registers 100% complete loading
  };

  // Once all assets (images, stylesheets, fonts) are loaded, complete the loader
  if (document.readyState === 'complete') {
    handleLoadComplete();
  } else {
    window.addEventListener('load', handleLoadComplete);
  }
}


/**
 * Mobile Navigation Toggle Functionality
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu() {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    
    // Toggle ARIA attributes
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    
    if (!isExpanded) {
      // Open Menu
      mobileMenu.classList.remove('hidden');
      // Small timeout to allow transition to trigger
      setTimeout(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-4');
        mobileMenu.classList.add('opacity-100', 'translate-y-0');
      }, 10);
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      document.body.classList.add('overflow-hidden'); // Prevent scrolling behind overlay
    } else {
      // Close Menu
      mobileMenu.classList.remove('opacity-100', 'translate-y-0');
      mobileMenu.classList.add('opacity-0', '-translate-y-4');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      
      // Add hidden after transition finishes
      setTimeout(() => {
        if (menuBtn.getAttribute('aria-expanded') === 'false') {
          mobileMenu.classList.add('hidden');
        }
      }, 300);
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  // Close mobile menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (menuBtn.getAttribute('aria-expanded') === 'true') {
        toggleMenu();
      }
    });
  });

  // Close menu on screen resize to prevent overflow lock on desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      if (menuBtn.getAttribute('aria-expanded') === 'true') {
        toggleMenu();
      }
    }
  });
}

/**
 * Intersection Observer for Elegant Fade-in-up Scroll Animations
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px 0px -60px 0px', // trigger slightly before entering fully
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once animated, stop observing this element
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => {
      observer.observe(el);
    });
  } else {
    // Fallback: immediately show all elements if IntersectionObserver is not supported
    animatedElements.forEach(el => {
      el.classList.add('is-visible');
    });
  }
}

/**
 * Switch Facility Showcase Tabs
 * @param {string} tabId - The ID of the tab to switch to
 */
function switchTab(tabId) {
  // Hide all tab contents
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(content => {
    content.classList.add('hidden');
    content.classList.remove('opacity-100');
    content.classList.add('opacity-0');
  });

  // Deactivate all buttons
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-crimson', 'text-white', 'border-crimson');
    btn.classList.add('border-white/10', 'text-gray-400');
    // Re-enable hovers for inactive buttons
    btn.classList.add('hover:text-white', 'hover:border-white');
  });

  // Show active tab content
  const activeContent = document.getElementById(tabId);
  activeContent.classList.remove('hidden');
  
  // Minimal timeout to allow display change before opacity transition
  setTimeout(() => {
    activeContent.classList.remove('opacity-0');
    activeContent.classList.add('opacity-100');
  }, 50);

  // Activate active button
  const activeBtn = document.getElementById('btn-' + tabId);
  activeBtn.classList.add('bg-crimson', 'text-white', 'border-crimson');
  activeBtn.classList.remove('border-white/10', 'text-gray-400', 'hover:text-white', 'hover:border-white');
}

// Bind to window object to ensure global availability
window.switchTab = switchTab;


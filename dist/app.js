/**
 * Nisa Gorden — Production Application Script
 * Handles Theme Management, Mobile Navigation Hamburger Drawer, Fabric Swatch Switching, & FAQ Accordion.
 */

(function () {
  'use strict';

  // 1. Theme Manager (Dark / Light Mode)
  function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const storageKey = 'nisa_theme';

    const savedTheme = localStorage.getItem(storageKey);
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        htmlElement.classList.toggle('dark');
        const isDark = htmlElement.classList.contains('dark');
        localStorage.setItem(storageKey, isDark ? 'dark' : 'light');
      });
    }
  }

  // 2. Navigation Manager (Mobile Hamburger Drawer)
  function initNavigation() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuContainer = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');
    const navLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuBtn || !menuContainer) return;

    function toggleMenu() {
      const isHidden = menuContainer.classList.contains('hidden');
      if (isHidden) {
        menuContainer.classList.remove('hidden');
        if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
      } else {
        menuContainer.classList.add('hidden');
        if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    }

    function closeMenu() {
      menuContainer.classList.add('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
    }

    menuBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menuContainer.classList.contains('hidden')) {
        closeMenu();
      }
    });
  }

  // 3. Swatch Viewer Manager (Dynamic Fabric Swatches)
  function initSwatchViewer() {
    const waPhone = '6281378643555';

    document.addEventListener('click', function (e) {
      const button = e.target.closest('[data-swatch-target]');
      if (!button) return;

      const series = button.getAttribute('data-swatch-series');
      const imgSrc = button.getAttribute('data-swatch-img');
      const colorName = button.getAttribute('data-swatch-name');
      const priceText = button.getAttribute('data-swatch-price') || '';

      if (!series || !imgSrc || !colorName) return;

      const mainImg = document.getElementById(series + '-main-img');
      const label = document.getElementById(series + '-color-label');
      const waBtn = document.getElementById(series + '-wa-btn');

      if (mainImg) {
        mainImg.style.opacity = '0.2';
        setTimeout(function () {
          mainImg.src = imgSrc;
          mainImg.style.opacity = '1';
        }, 100);
      }

      if (label) {
        label.textContent = 'Seri ' + series.toUpperCase() + ' — ' + colorName;
      }

      if (waBtn) {
        const message = 'Halo Nisa Gorden, saya mau pesan/tanya Gorden Seri ' + series.toUpperCase() + ' (' + priceText + ') warna "' + colorName + '".';
        waBtn.href = 'https://wa.me/' + waPhone + '?text=' + encodeURIComponent(message);
      }

      // Highlight active button border
      const parent = button.parentElement;
      if (parent) {
        const siblings = parent.querySelectorAll('[data-swatch-target]');
        siblings.forEach(function (btn) {
          btn.classList.remove('border-2', 'border-emerald-500');
          btn.classList.add('border', 'border-stone-300', 'dark:border-stone-700');
        });
        button.classList.remove('border', 'border-stone-300', 'dark:border-stone-700');
        button.classList.add('border-2', 'border-emerald-500');
      }
    });
  }

  // 4. Accordion FAQ Manager
  function initAccordion() {
    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-accordion-trigger]');
      if (!trigger) return;

      const targetId = trigger.getAttribute('data-accordion-trigger');
      const content = document.getElementById(targetId);
      const icon = trigger.querySelector('.faq-icon');

      if (!content) return;

      const isOpen = !content.classList.contains('hidden');

      // Close all other accordions
      const allContents = document.querySelectorAll('[data-accordion-content]');
      const allIcons = document.querySelectorAll('.faq-icon');

      allContents.forEach(function (el) {
        el.classList.add('hidden');
      });

      allIcons.forEach(function (ic) {
        ic.style.transform = 'rotate(0deg)';
      });

      if (!isOpen) {
        content.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  }

  // Execute initialization when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTheme();
      initNavigation();
      initSwatchViewer();
      initAccordion();
    });
  } else {
    initTheme();
    initNavigation();
    initSwatchViewer();
    initAccordion();
  }
})();

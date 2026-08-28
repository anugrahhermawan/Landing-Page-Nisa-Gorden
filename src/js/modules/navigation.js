/**
 * Navigation Module — Mobile Hamburger Drawer Manager
 * Controls opening, closing, and accessibility of the mobile navigation menu.
 */

export class NavigationManager {
  constructor() {
    this.menuBtn = document.getElementById('mobile-menu-btn');
    this.menuContainer = document.getElementById('mobile-menu');
    this.hamburgerIcon = document.getElementById('hamburger-icon');
    this.closeIcon = document.getElementById('close-icon');
    this.navLinks = document.querySelectorAll('.mobile-nav-link');

    this.init();
  }

  init() {
    if (!this.menuBtn || !this.menuContainer) return;

    // Toggle menu state on button click
    this.menuBtn.addEventListener('click', () => this.toggleMenu());

    // Auto-close menu when clicking any nav link
    this.navLinks.forEach((link) => {
      link.addEventListener('click', () => this.closeMenu());
    });

    // Close menu when pressing Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.menuContainer.classList.contains('hidden')) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    const isHidden = this.menuContainer.classList.contains('hidden');
    if (isHidden) {
      this.openMenu();
    } else {
      this.closeMenu();
    }
  }

  openMenu() {
    this.menuContainer.classList.remove('hidden');
    if (this.hamburgerIcon) this.hamburgerIcon.classList.add('hidden');
    if (this.closeIcon) this.closeIcon.classList.remove('hidden');
  }

  closeMenu() {
    this.menuContainer.classList.add('hidden');
    if (this.hamburgerIcon) this.hamburgerIcon.classList.remove('hidden');
    if (this.closeIcon) this.closeIcon.classList.add('hidden');
  }
}

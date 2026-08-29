/**
 * Theme Module — Dark / Light Mode Manager
 * Handles user preference persistence via localStorage and system theme detection.
 */

export class ThemeManager {
  constructor(buttonId = 'theme-toggle', storageKey = 'nisa_theme') {
    this.toggleBtn = document.getElementById(buttonId);
    this.storageKey = storageKey;
    this.html = document.documentElement;

    this.init();
  }

  init() {
    // Determine initial theme
    const savedTheme = localStorage.getItem(this.storageKey);

    if (savedTheme === 'dark') {
      this.setDark(true, false);
    } else {
      this.setDark(false, false);
    }

    // Attach click listener
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggle());
    }
  }

  toggle() {
    const isDark = this.html.classList.contains('dark');
    this.setDark(!isDark, true);
  }

  setDark(isDark, saveToStorage = true) {
    if (isDark) {
      this.html.classList.add('dark');
      if (saveToStorage) localStorage.setItem(this.storageKey, 'dark');
    } else {
      this.html.classList.remove('dark');
      if (saveToStorage) localStorage.setItem(this.storageKey, 'light');
    }
  }
}

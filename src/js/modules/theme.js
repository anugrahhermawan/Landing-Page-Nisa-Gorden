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
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      this.setDark(true);
    } else {
      this.setDark(false);
    }

    // Attach click listener
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggle());
    }
  }

  toggle() {
    const isDark = this.html.classList.contains('dark');
    this.setDark(!isDark);
  }

  setDark(isDark) {
    if (isDark) {
      this.html.classList.add('dark');
      localStorage.setItem(this.storageKey, 'dark');
    } else {
      this.html.classList.remove('dark');
      localStorage.setItem(this.storageKey, 'light');
    }
  }
}

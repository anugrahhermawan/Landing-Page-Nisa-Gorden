/**
 * Icons Module — Lucide Icons Initializer
 * Handles initialization and re-rendering of Lucide SVG icons.
 */

export function initIcons() {
  if (typeof window !== 'undefined' && window.lucide) {
    window.lucide.createIcons();
  }
}

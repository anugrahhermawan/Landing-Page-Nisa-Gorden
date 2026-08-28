/**
 * Main Entry Point — Nisa Gorden Landing Page Architecture
 * Initializes core modules when DOM is fully loaded.
 */

import { initIcons } from './modules/icons.js';
import { ThemeManager } from './modules/theme.js';
import { NavigationManager } from './modules/navigation.js';
import { SwatchViewer } from './modules/swatchViewer.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  initIcons();

  // Initialize Theme Manager (Dark/Light mode)
  new ThemeManager();

  // Initialize Navigation Drawer Manager
  new NavigationManager();

  // Initialize Dynamic Swatch Viewer
  new SwatchViewer();
});

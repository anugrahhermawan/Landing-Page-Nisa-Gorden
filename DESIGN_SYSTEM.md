# Nisa Gorden — Design System & Visual Identity

# Design System & Frontend Skill Rules
- Framework: HTML5 Semantik + Tailwind CSS (via CDN/Vite).
- Design Direction: Modern, Clean, Luxury Warm (Beige, Slate, Charcoal, Soft Gold).
- Component Rules:
  * Mobile-first responsive grid (`grid-cols-1 md:grid-cols-3`).
  * Card padding konsisten (`p-6` atau `p-8`), rounded corner halus (`rounded-2xl`).
  * Subtle shadows (`shadow-sm hover:shadow-md transition-all duration-300`).
  * Gambar wajib memiliki aspect ratio tetap (`aspect-[4/3]` atau `aspect-square`) dengan `object-cover`.
- Conversion Focus: Tombol CTA WhatsApp harus selalu memiliki kontras tinggi dan mudah ditekan di HP.

> **Version:** 1.0.0  
> **Brand:** Nisa Gorden (Luxury Curtains, Drapes, Blinds & Custom Window Treatments)  
> **Target Audience:** Homeowners, Interior Designers, Commercial Spaces, Villa & Hotel Developers seeking premium window fashion.

---

## 1. Brand Philosophy & Core Aesthetics

Nisa Gorden represents the pinnacle of window fashion, craftsmanship, and tailored interior elegance. The design system is built around the feeling of **tactile luxury, fluid drapery, rich warmth, and modern glassmorphism**.

### Aesthetic Pillars
- **Tactile Luxury:** Deep jewel tones, golden accent touches, and rich fabric texture hints.
- **Fluid & Motion-Driven:** Smooth transitions mimicking heavy silk and soft velvet drapery folds (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Modern Glassmorphism:** Subtle background blurs, multi-layered shadows, and semi-transparent frosted cards.
- **Precision & Clarity:** High contrast for readability, detailed curtain measurement guides, and clear call-to-action buttons.

---

## 2. Color Palette & Design Tokens

### Primary & Accent Colors
| Role | Color Name | Hex Code | HSL Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Accent** | Royal Amber Gold | `#D4AF37` | `hsl(45, 64%, 52%)` | Brand logo highlight, primary buttons, active badges, pricing |
| **Primary Hover** | Deep Velvet Gold | `#B89320` | `hsl(45, 70%, 42%)` | Primary button hover state |
| **Secondary Accent**| Imperial Emerald | `#0F382C` | `hsl(162, 58%, 14%)` | Luxury dark section backgrounds, subtle brand badges |
| **Secondary Light** | Sage Sheer | `#E2EFEA` | `hsl(156, 28%, 91%)` | Subtle tint backgrounds for badges, highlights |
| **Tertiary Accent** | Velvet Midnight | `#141824` | `hsl(223, 28%, 11%)` | Dark mode primary surface, header background |

### Neutral Palette (Light & Dark Themes)

#### Light Theme Neutrals
- **Canvas / Background:** `#FBF9F5` (`hsl(40, 33%, 97%)`) — Warm Linen White
- **Surface / Card:** `#FFFFFF` (`hsl(0, 0%, 100%)`) — Pure White with `rgba(0,0,0,0.04)` border
- **Subtle Surface:** `#F3EFE6` (`hsl(40, 24%, 93%)`) — Soft Sand
- **Text Main:** `#1C1917` (`hsl(20, 10%, 10%)`) — Deep Charcoal
- **Text Muted:** `#78716C` (`hsl(24, 6%, 45%)`) — Warm Stone Gray
- **Border / Divider:** `#E7E0D3` (`hsl(38, 26%, 87%)`) — Delicate Linen Border

#### Dark Theme Neutrals
- **Canvas / Background:** `#0B0D12` (`hsl(225, 25%, 5%)`) — Obsidian Silk
- **Surface / Card:** `rgba(22, 26, 36, 0.75)` — Glass Frosted Card
- **Glass Border:** `rgba(212, 175, 55, 0.18)` — Golden Glass Highlight Border
- **Text Main:** `#F5F5F4` (`hsl(60, 5%, 96%)`) — Warm Cream White
- **Text Muted:** `#A8A29E` (`hsl(24, 5%, 64%)`) — Soft Cashmere Gray
- **Border / Divider:** `rgba(255, 255, 255, 0.08)` — Subtle Dark Border

---

## 3. Typography System

The typography pairs a timeless, high-contrast serif header font with a crisp, geometric sans-serif body font to balance classical luxury with modern digital utility.

### Font Families
- **Display & Headings:** `'Playfair Display'`, `'Cormorant Garamond'`, Georgia, serif
- **Body & Interface:** `'Plus Jakarta Sans'`, `'Inter'`, system-ui, sans-serif
- **Monospace & Code (Measurements):** `'JetBrains Mono'`, monospace

### Type Scale & Hierarchy
```css
/* Fluid Typography Scale */
--fs-display: clamp(2.5rem, 5vw + 1rem, 4.5rem);  /* Hero Taglines */
--fs-h1:      clamp(2.0rem, 3vw + 1rem, 3.25rem); /* Main Page Titles */
--fs-h2:      clamp(1.5rem, 2vw + 1rem, 2.25rem); /* Section Titles */
--fs-h3:      clamp(1.25rem, 1vw + 1rem, 1.65rem);/* Card & Subsection Titles */
--fs-body-lg: 1.125rem;                            /* Lead Paragraphs */
--fs-body:    1.000rem;                            /* Standard Body */
--fs-sm:      0.875rem;                            /* Captions, Badges, Labels */
--fs-xs:      0.750rem;                            /* Tooltips, Micro-copy */
```

---

## 4. Layout, Spacing & Elevation

### Spacing Scale (8pt System)
```css
--space-1:  0.25rem; /* 4px */
--space-2:  0.50rem; /* 8px */
--space-3:  0.75rem; /* 12px */
--space-4:  1.00rem; /* 16px */
--space-6:  1.50rem; /* 24px */
--space-8:  2.00rem; /* 32px */
--space-12: 3.00rem; /* 48px */
--space-16: 4.00rem; /* 64px */
--space-24: 6.00rem; /* 96px */
```

### Elevation & Glassmorphism Shadows
```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.04);
--shadow-md: 0 8px 24px -4px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 16px 36px -6px rgba(0, 0, 0, 0.12);
--shadow-gold-glow: 0 0 25px rgba(212, 175, 55, 0.25);
--glass-backdrop: blur(16px) saturate(180%);
```

---

## 5. Key UI Components Specification

### 1. Buttons & Call to Actions
- **Primary Luxury Button:** Golden gradient background (`linear-gradient(135deg, #D4AF37 0%, #B89320 100%)`), dark text, subtle shine on hover, gold glow shadow.
- **Secondary Glass Button:** Translucent background, golden/white border, subtle hover scale (`scale(1.02)`).
- **Floating WhatsApp Quick-Consult Button:** Emerald green glow icon anchored at bottom right with pulsing ripple effect.

### 2. Fabric & Curtain Interactive Cards
- **Curtain Preview Card:** Image banner with texture zoom-hover effect, pleat style pill tags (e.g., *Blackout 100%*, *Sheer Silk*, *Wave Fold*), instant price estimator, and color swatch selector.
- **Color Swatch Selector:** Rounded color dots with active ring highlight for real-time fabric render preview.

### 3. Window Measurement & Cost Estimator Widget
- **Inputs:** Width (cm/m), Height (cm/m), Fabric Type select, Pleat Style select (Eyelet, Double Pinch, Ripplefold, Roman).
- **Live Output:** Estimated fabric meters required, total cost calculation, instant WhatsApp quote generator button.

---

## 6. Motion & Micro-Interactions

```css
/* Motion Curves */
--ease-drape: cubic-bezier(0.16, 1, 0.3, 1);
--transition-fast: 200ms var(--ease-drape);
--transition-normal: 350ms var(--ease-drape);
--transition-slow: 600ms var(--ease-drape);
```

- **Hover States:** Smooth upward float (`translateY(-4px)`) combined with shadow expansion.
- **Scroll Animations:** Soft fade-in and slide-up for curtain showcase galleries.
- **Theme Toggle:** Seamless 400ms transition between Linen Light and Obsidian Dark modes.

---

## 7. Global CSS Variable Definitions (`index.css` Blueprint)

```css
:root {
  /* Brand Color Tokens */
  --color-primary: #D4AF37;
  --color-primary-hover: #B89320;
  --color-secondary: #0F382C;
  --color-secondary-light: #E2EFEA;
  
  /* Light Theme Defaults */
  --bg-app: #FBF9F5;
  --bg-surface: #FFFFFF;
  --bg-surface-glass: rgba(255, 255, 255, 0.85);
  --text-main: #1C1917;
  --text-muted: #78716C;
  --border-color: #E7E0D3;
  --shadow-card: 0 10px 30px rgba(0, 0, 0, 0.05);

  /* Typography */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;

  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 9999px;
}

[data-theme="dark"] {
  /* Dark Theme Tokens */
  --bg-app: #0B0D12;
  --bg-surface: #141824;
  --bg-surface-glass: rgba(20, 24, 36, 0.75);
  --text-main: #F5F5F4;
  --text-muted: #A8A29E;
  --border-color: rgba(212, 175, 55, 0.18);
  --shadow-card: 0 12px 40px rgba(0, 0, 0, 0.4);
}
```

---
*Created for Nisa Gorden Web Platform.*

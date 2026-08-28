/**
 * Swatch Viewer Module — Fabric Swatch Selector & WhatsApp Generator
 * Enables dynamic image updates, active button styling, and real-time WhatsApp inquiry link updates.
 */

export class SwatchViewer {
  constructor() {
    this.phone = '6281378643555';
    this.init();
  }

  init() {
    // Event delegation for swatch buttons across all series
    document.addEventListener('click', (e) => {
      const button = e.target.closest('[data-swatch-target]');
      if (!button) return;

      const series = button.dataset.swatchSeries;
      const imgSrc = button.dataset.swatchImg;
      const colorName = button.dataset.swatchName;
      const priceText = button.dataset.swatchPrice || '';

      if (series && imgSrc && colorName) {
        this.updateSeries(series, imgSrc, colorName, priceText, button);
      }
    });
  }

  updateSeries(series, imgSrc, colorName, priceText, activeBtn) {
    const mainImg = document.getElementById(`${series}-main-img`);
    const label = document.getElementById(`${series}-color-label`);
    const waBtn = document.getElementById(`${series}-wa-btn`);

    if (mainImg) {
      mainImg.style.opacity = '0.2';
      setTimeout(() => {
        mainImg.src = imgSrc;
        mainImg.style.opacity = '1';
      }, 100);
    }

    if (label) {
      label.textContent = `Seri ${series.toUpperCase()} — ${colorName}`;
    }

    if (waBtn) {
      const message = `Halo Nisa Gorden, saya mau pesan/tanya Gorden Seri ${series.toUpperCase()} (${priceText}) warna "${colorName}".`;
      waBtn.href = `https://wa.me/${this.phone}?text=${encodeURIComponent(message)}`;
    }

    // Update active border highlighting on siblings
    const parentContainer = activeBtn.parentElement;
    if (parentContainer) {
      const siblings = parentContainer.querySelectorAll('[data-swatch-target]');
      siblings.forEach((btn) => {
        btn.classList.remove('border-2', 'border-emerald-500');
        btn.classList.add('border', 'border-stone-300', 'dark:border-stone-700');
      });
      activeBtn.classList.remove('border', 'border-stone-300', 'dark:border-stone-700');
      activeBtn.classList.add('border-2', 'border-emerald-500');
    }
  }
}

/* Home page — new arrivals, best sellers, collections, Instagram strip. */
(function () {
  'use strict';
  const { $, renderProducts, initReveals } = window.AMIGOS;
  const cfg = window.SITE_CONFIG;

  document.addEventListener('DOMContentLoaded', function () {
    const products = window.PRODUCTS;

    renderProducts('#new-arrivals', products.filter((p) => p.isNew).slice(0, 4));
    renderProducts('#best-sellers', products.filter((p) => p.isBestSeller).slice(0, 4));

    const collections = $('#home-collections');
    if (collections) {
      collections.innerHTML = window.COLLECTIONS.slice(0, 3)
        .map(
          (c) => `
        <a class="collection-card reveal" href="shop.html?category=${c.id}">
          <img src="${c.image}" alt="${c.name} collection" loading="lazy" decoding="async" width="900" height="1125">
          <span class="collection-card-body">
            <h3>${c.name}</h3>
            <p>${c.description}</p>
          </span>
        </a>`
        )
        .join('');
    }

    /* Instagram-inspired strip. Images are placeholders — swap for real posts. */
    const strip = $('#ig-strip');
    if (strip) {
      const tiles = window.PRODUCTS.slice(0, 6);
      strip.innerHTML = tiles
        .map(
          (p, i) => `
        <a class="ig-tile" href="${cfg.instagramUrl}" target="_blank" rel="noopener"
           aria-label="Open AMIGOS CLOTHES on Instagram">
          <img src="${p.images[i % 2]}" alt="AMIGOS CLOTHES look on Instagram" loading="lazy" decoding="async" width="800" height="800">
        </a>`
        )
        .join('');
    }

    initReveals();
  });
})();

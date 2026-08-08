/* Collections page — one card per category with a live product count. */
(function () {
  'use strict';
  const { $, initReveals } = window.AMIGOS;

  document.addEventListener('DOMContentLoaded', function () {
    const grid = $('#collections-grid');
    if (!grid) return;

    grid.innerHTML = window.COLLECTIONS.map((c) => {
      const count = window.PRODUCTS.filter((p) => p.category === c.id).length;
      return `
        <a class="collection-card reveal" href="shop.html?category=${c.id}">
          <img src="${c.image}" alt="${c.name} collection" loading="lazy" decoding="async" width="900" height="1125">
          <span class="collection-card-body">
            <h3>${c.name}</h3>
            <p>${c.description}</p>
            <p style="margin-top:.6rem;letter-spacing:.16em;text-transform:uppercase;font-size:.72rem">${count} ${count === 1 ? 'piece' : 'pieces'}</p>
          </span>
        </a>`;
    }).join('');

    initReveals();
  });
})();

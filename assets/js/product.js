/* Product details page — gallery, size + quantity selectors, WhatsApp order. */
(function () {
  'use strict';
  const { $, money, waLink, orderMessage, renderProducts } = window.AMIGOS;

  const WA_ICON =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.65-1.23-1.46-1.38-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.24.25-.41.09-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42l-.47-.01c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.65 4.2 3.72.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg>';

  function notFound(root) {
    root.innerHTML = `
      <div class="empty">
        <h1 class="h3">Product not found</h1>
        <p class="muted">This product may have been removed or the link is incomplete.</p>
        <a class="btn btn--ghost" href="shop.html">Back to shop</a>
      </div>`;
  }

  function render(root, product) {
    const collection = window.COLLECTIONS.find((c) => c.id === product.category);
    const oldPrice = product.oldPrice ? `<s>${money(product.oldPrice)}</s>` : '';

    root.innerHTML = `
      <div class="pdp">
        <div class="pdp-gallery">
          <figure class="pdp-main">
            <img id="pdp-image" src="${product.images[0]}" alt="${product.name}"
                 width="900" height="1200" fetchpriority="high" decoding="async">
          </figure>
          <div class="pdp-thumbs" role="group" aria-label="Product images">
            ${product.images
              .map(
                (src, i) => `
              <button type="button" data-index="${i}" aria-current="${i === 0}"
                      aria-label="Show image ${i + 1} of ${product.images.length}">
                <img src="${src}" alt="" loading="lazy" decoding="async" width="300" height="400">
              </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="pdp-info">
          <div class="stack-sm">
            <p class="eyebrow">${collection ? collection.name : product.category}</p>
            <h1 class="h3">${product.name}</h1>
            <p class="pdp-price">${oldPrice}${money(product.price)}</p>
          </div>

          <p>${product.description}</p>

          <div class="stack-sm">
            <p class="eyebrow" id="size-label">Size</p>
            <div class="size-list" role="group" aria-labelledby="size-label">
              ${product.sizes
                .map(
                  (s) =>
                    `<button type="button" class="size-opt" data-size="${s}" aria-pressed="false">${s}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="selector-row">
            <div class="stack-sm">
              <label class="eyebrow" for="qty">Quantity</label>
              <div class="qty">
                <button type="button" id="qty-minus" aria-label="Decrease quantity">−</button>
                <input type="number" id="qty" value="1" min="1" max="20" inputmode="numeric" aria-label="Quantity">
                <button type="button" id="qty-plus" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>

          <p class="form-hint" id="pdp-hint" role="status" aria-live="polite"></p>

          <a class="btn btn--wa btn--block" id="order-btn" href="#" target="_blank" rel="noopener">
            ${WA_ICON} Order on WhatsApp
          </a>

          <div class="accordion">
            <details open>
              <summary>Details</summary>
              <ul class="acc-body">
                ${product.details.map((d) => `<li>${d}</li>`).join('')}
              </ul>
            </details>
            <details>
              <summary>Sizes &amp; fit</summary>
              <div class="acc-body">
                <p>Available in ${product.sizes.join(', ')}. Not sure which size to take? Message us on WhatsApp and we'll advise.</p>
              </div>
            </details>
            <details>
              <summary>Delivery &amp; returns</summary>
              <div class="acc-body">
                <p>[EDITABLE PLACEHOLDER] Add the real delivery times, zones, fees and return policy here.</p>
              </div>
            </details>
          </div>
        </div>
      </div>`;

    /* gallery */
    const image = $('#pdp-image');
    root.querySelectorAll('.pdp-thumbs button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.index);
        image.src = product.images[index];
        root
          .querySelectorAll('.pdp-thumbs button')
          .forEach((b) => b.setAttribute('aria-current', String(b === btn)));
      });
    });

    /* selectors */
    let size = '';
    const hint = $('#pdp-hint');
    const orderBtn = $('#order-btn');
    const qtyInput = $('#qty');

    const clampQty = () => {
      let value = parseInt(qtyInput.value, 10);
      if (!Number.isFinite(value) || value < 1) value = 1;
      if (value > 20) value = 20;
      qtyInput.value = value;
      return value;
    };

    const updateLink = () => {
      const qty = clampQty();
      if (!size) {
        orderBtn.removeAttribute('href');
        orderBtn.setAttribute('role', 'button');
        return;
      }
      orderBtn.href = waLink(orderMessage(product, size, qty));
      hint.textContent = '';
    };

    root.querySelectorAll('.size-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        size = btn.dataset.size;
        root
          .querySelectorAll('.size-opt')
          .forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateLink();
      });
    });

    $('#qty-minus').addEventListener('click', () => {
      qtyInput.value = Math.max(1, clampQty() - 1);
      updateLink();
    });
    $('#qty-plus').addEventListener('click', () => {
      qtyInput.value = Math.min(20, clampQty() + 1);
      updateLink();
    });
    qtyInput.addEventListener('change', updateLink);

    orderBtn.addEventListener('click', (e) => {
      if (!size) {
        e.preventDefault();
        hint.textContent = 'Please select a size first.';
        root.querySelector('.size-opt').focus();
      }
    });

    updateLink();
  }

  function jsonLd(product) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images.map((src) => new URL(src, location.href).href),
      description: product.description,
      brand: { '@type': 'Brand', name: 'AMIGOS CLOTHES' },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: 'MAD',
        availability: 'https://schema.org/InStock',
        url: location.href,
      },
    });
    document.head.appendChild(script);
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = $('#pdp-root');
    const id = new URLSearchParams(location.search).get('id');
    const product = window.PRODUCTS.find((p) => p.id === id);

    if (!product) {
      notFound(root);
      return;
    }

    document.title = product.name + ' — AMIGOS CLOTHES';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = product.description;
    $('#crumb').textContent = product.name;

    render(root, product);
    jsonLd(product);

    const related = window.PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const fill = window.PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    renderProducts('#related', related.concat(fill).slice(0, 4));
  });
})();

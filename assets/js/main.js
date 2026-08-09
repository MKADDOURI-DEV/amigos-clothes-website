/*
 * AMIGOS CLOTHES — shared behaviour
 * Header state, mobile drawer, scroll reveals, config injection,
 * WhatsApp links and the shared product-card renderer.
 */
(function () {
  'use strict';

  const cfg = window.SITE_CONFIG;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------------------------------------------------------- money */
  const money = (value) =>
    new Intl.NumberFormat('fr-MA', { maximumFractionDigits: 0 }).format(value) +
    ' ' + cfg.brand.currency;

  /* ------------------------------------------------------------- whatsapp */
  function waLink(message) {
    return 'https://wa.me/' + cfg.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  function orderMessage(product, size, qty) {
    const url = location.origin && location.origin !== 'null'
      ? location.origin + location.pathname + '?id=' + product.id
      : '';
    return cfg.whatsappOrderTemplate
      .replace('{product}', product.name)
      .replace('{size}', size)
      .replace('{qty}', qty)
      .replace('{url}', url)
      .trim();
  }

  /* ---------------------------------------------------------------- header */
  function initHeader() {
    const header = $('.header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const burger = $('.burger');
    const drawer = $('.drawer');
    if (!burger || !drawer) return;

    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
    };

    burger.addEventListener('click', () =>
      setOpen(burger.getAttribute('aria-expanded') !== 'true')
    );
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* --------------------------------------------------------------- reveals */
  function initReveals() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------- config-driven content */
  function initConfig() {
    document.documentElement.style.setProperty('--brand-name', cfg.brand.name);

    $$('[data-wa]').forEach((el) => {
      el.href = waLink(cfg.whatsappGeneralMessage);
    });
    $$('[data-instagram]').forEach((el) => {
      el.href = cfg.instagramUrl;
    });
    $$('[data-ig-handle]').forEach((el) => {
      el.textContent = cfg.instagramHandle;
    });
    $$('[data-contact]').forEach((el) => {
      const key = el.dataset.contact;
      const value = cfg.contact[key];
      if (!value) return;
      el.textContent = value;
      if (key === 'phone') el.href = 'tel:' + value.replace(/\s/g, '');
      if (key === 'email') el.href = 'mailto:' + value;
      if (key === 'address') el.href = cfg.contact.mapUrl;
    });
    $$('[data-year]').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    const tiktok = $('[data-social="tiktok"]');
    if (tiktok) {
      if (cfg.social.tiktok) tiktok.href = cfg.social.tiktok;
      else tiktok.remove();
    }
    const fb = $('[data-social="facebook"]');
    if (fb) {
      if (cfg.social.facebook) fb.href = cfg.social.facebook;
      else fb.remove();
    }
  }

  /* --------------------------------------------------------- product cards */
  function productCard(product, opts) {
    const options = opts || {};
    const badge = product.badge
      ? `<span class="badge${product.badge === 'best' ? ' badge--best' : ''}">${
          product.badge === 'best' ? 'Best Seller' : 'New'
        }</span>`
      : '';
    const alt = product.images[1]
      ? `<img class="card-alt" src="${product.images[1]}" alt="" loading="lazy" decoding="async" width="900" height="1200">`
      : '';
    const oldPrice = product.oldPrice ? `<s>${money(product.oldPrice)}</s>` : '';
    const href = 'product.html?id=' + encodeURIComponent(product.id);

    return `
      <article class="card${options.reveal === false ? '' : ' reveal'}">
        <a class="card-media" href="${href}" aria-label="View ${product.name}">
          ${badge}
          <img class="card-main" src="${product.images[0]}" alt="${product.name}"
               loading="lazy" decoding="async" width="900" height="1200">
          ${alt}
          <span class="card-quick"><span class="btn btn--light btn--sm btn--block">View Product</span></span>
        </a>
        <div class="card-body">
          <h3 class="card-title"><a href="${href}">${product.name}</a></h3>
          <div class="card-meta">
            <span class="card-sizes">${product.sizes.join(' · ')}</span>
            <span class="price">${oldPrice}${money(product.price)}</span>
          </div>
        </div>
      </article>`;
  }

  function renderProducts(target, list, opts) {
    const node = typeof target === 'string' ? $(target) : target;
    if (!node) return;
    node.innerHTML = list.map((p) => productCard(p, opts)).join('');
    initReveals();
  }

  /* ------------------------------------------------------ data readiness */
  // Page scripts (home.js, shop.js, product.js, collections.js) must wait
  // for both the DOM and the Supabase product fetch (data-store.js) before
  // they read window.PRODUCTS / window.COLLECTIONS.
  let domReady = false;
  let dataReady = false;
  const readyQueue = [];

  function fireReady() {
    if (domReady && dataReady) readyQueue.splice(0).forEach((cb) => cb());
  }

  function whenReady(cb) {
    if (domReady && dataReady) cb();
    else readyQueue.push(cb);
  }

  document.addEventListener('DOMContentLoaded', () => { domReady = true; fireReady(); });
  window.addEventListener('amigos:data-ready', () => { dataReady = true; fireReady(); });

  /* ----------------------------------------------------------------- boot */
  window.AMIGOS = { $, $$, money, waLink, orderMessage, productCard, renderProducts, initReveals, whenReady };

  document.addEventListener('DOMContentLoaded', function () {
    initConfig();
    initHeader();
    initReveals();
  });
})();

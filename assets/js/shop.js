/* Shop page — search, category / size / price filters, flags and sorting. */
(function () {
  'use strict';
  const { $, renderProducts } = window.AMIGOS;

  const state = { q: '', category: '', size: '', price: '', sort: 'featured', flag: '' };

  function fillSelects() {
    const cat = $('#category');
    window.COLLECTIONS.forEach((c) => {
      const o = document.createElement('option');
      o.value = c.id;
      o.textContent = c.name;
      cat.appendChild(o);
    });

    const sizes = [...new Set(window.PRODUCTS.flatMap((p) => p.sizes))];
    const sizeSel = $('#size');
    sizes.forEach((s) => {
      const o = document.createElement('option');
      o.value = s;
      o.textContent = 'Size ' + s;
      sizeSel.appendChild(o);
    });
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    state.category = params.get('category') || '';
    state.q = params.get('q') || '';
    state.size = params.get('size') || '';
    const filter = params.get('filter');
    if (filter === 'new' || filter === 'best') state.flag = filter;

    $('#category').value = state.category;
    $('#size').value = state.size;
    $('#q').value = state.q;
    syncChips();
  }

  function syncChips() {
    document.querySelectorAll('.chip[data-flag]').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.flag === state.flag));
    });
  }

  function writeUrl() {
    const params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.category) params.set('category', state.category);
    if (state.size) params.set('size', state.size);
    if (state.flag) params.set('filter', state.flag);
    const qs = params.toString();
    history.replaceState(null, '', qs ? '?' + qs : location.pathname);
  }

  function apply() {
    let list = window.PRODUCTS.slice();

    if (state.q) {
      const q = state.q.toLowerCase();
      list = list.filter((p) =>
        (p.name + ' ' + p.category + ' ' + p.description).toLowerCase().includes(q)
      );
    }
    if (state.category) list = list.filter((p) => p.category === state.category);
    if (state.size) list = list.filter((p) => p.sizes.includes(state.size));
    if (state.price) {
      const [min, max] = state.price.split('-').map(Number);
      list = list.filter((p) => p.price >= min && p.price <= max);
    }
    if (state.flag === 'new') list = list.filter((p) => p.isNew);
    if (state.flag === 'best') list = list.filter((p) => p.isBestSeller);

    const sorters = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
      new: (a, b) => Number(b.isNew) - Number(a.isNew),
      featured: (a, b) =>
        Number(b.isBestSeller) - Number(a.isBestSeller) || Number(b.isNew) - Number(a.isNew),
    };
    list.sort(sorters[state.sort] || sorters.featured);

    renderProducts('#grid', list);
    $('#count').textContent = list.length + (list.length === 1 ? ' product' : ' products');
    $('#empty').hidden = list.length > 0;
    writeUrl();
  }

  function reset() {
    Object.assign(state, { q: '', category: '', size: '', price: '', sort: 'featured', flag: '' });
    $('#q').value = '';
    $('#category').value = '';
    $('#size').value = '';
    $('#price').value = '';
    $('#sort').value = 'featured';
    syncChips();
    apply();
  }

  document.addEventListener('DOMContentLoaded', function () {
    fillSelects();
    readUrl();

    let timer;
    $('#q').addEventListener('input', (e) => {
      clearTimeout(timer);
      state.q = e.target.value.trim();
      timer = setTimeout(apply, 180);
    });

    ['category', 'size', 'price', 'sort'].forEach((key) => {
      $('#' + key).addEventListener('change', (e) => {
        state[key] = e.target.value;
        apply();
      });
    });

    document.querySelectorAll('.chip[data-flag]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.flag = state.flag === chip.dataset.flag ? '' : chip.dataset.flag;
        syncChips();
        apply();
      });
    });

    $('#reset').addEventListener('click', reset);
    $('#reset-2').addEventListener('click', reset);
    $('#filters').addEventListener('submit', (e) => e.preventDefault());

    apply();
  });
})();

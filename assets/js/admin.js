/*
 * AMIGOS CLOTHES — product manager
 * ---------------------------------------------------------------------------
 * Runs entirely in the browser. It loads the current catalogue from
 * assets/js/products.js, keeps a working copy in localStorage while you edit,
 * and exports a ready-to-use products.js file when you are done.
 *
 * The website itself is static, so nothing is saved to the server: publishing
 * means downloading the exported file and replacing assets/js/products.js.
 */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const STORAGE_KEY = 'amigos-admin-draft';
  const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const IMG_DIR = 'assets/img/products/';

  let products = [];
  let collections = [];
  let editingId = null;   // product id being edited, or null when adding
  let previews = {};      // temporary object URLs, keyed by image path

  /* ------------------------------------------------------------ persistence */
  function load() {
    const draft = localStorage.getItem(STORAGE_KEY);
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        products = parsed.products;
        collections = parsed.collections;
        $('#draft-note').hidden = false;
        return;
      } catch (err) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    products = JSON.parse(JSON.stringify(window.PRODUCTS));
    collections = JSON.parse(JSON.stringify(window.COLLECTIONS));
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ products, collections }));
    $('#draft-note').hidden = false;
    renderList();
  }

  /* ------------------------------------------------------------------ toast */
  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  const escape = (value) =>
    String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const srcOf = (path) => previews[path] || path;

  /* ------------------------------------------------------------------- list */
  function renderList() {
    const list = $('#admin-list');
    $('#count').textContent = products.length + (products.length === 1 ? ' product' : ' products');

    if (!products.length) {
      list.innerHTML = '<p class="note">No products yet. Add your first one with the form.</p>';
      return;
    }

    list.innerHTML = products
      .map((p, index) => {
        const collection = collections.find((c) => c.id === p.category);
        const tags =
          (p.isNew ? '<span class="tag tag--new">New</span>' : '') +
          (p.isBestSeller ? '<span class="tag tag--best">Best</span>' : '');
        return `
        <div class="admin-row${p.id === editingId ? ' is-editing' : ''}">
          <img src="${srcOf(p.images[0] || '')}" alt="" onerror="this.style.visibility='hidden'">
          <div class="admin-row-main">
            <b>${escape(p.name)}</b>
            <span class="admin-row-meta">
              ${tags}${p.price} ${window.SITE_CONFIG.brand.currency} ·
              ${collection ? escape(collection.name) : escape(p.category)} ·
              ${p.sizes.join('/')}
            </span>
          </div>
          <div class="admin-row-actions">
            <button class="btn btn--ghost btn--sm" type="button" data-edit="${p.id}">Edit</button>
            <button class="btn btn--ghost btn--sm" type="button" data-move="${index}" data-dir="-1" aria-label="Move up" ${index === 0 ? 'disabled' : ''}>↑</button>
            <button class="btn btn--ghost btn--sm" type="button" data-move="${index}" data-dir="1" aria-label="Move down" ${index === products.length - 1 ? 'disabled' : ''}>↓</button>
            <button class="btn btn--ghost btn--sm danger" type="button" data-delete="${p.id}">Delete</button>
          </div>
        </div>`;
      })
      .join('');
  }

  /* ----------------------------------------------------------------- editor */
  function renderCategoryOptions(selected) {
    $('#f-category').innerHTML = collections
      .map((c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${escape(c.name)}</option>`)
      .join('');
  }

  function renderSizePicker(selected) {
    $('#f-sizes').innerHTML = ALL_SIZES.map(
      (s) => `<label><input type="checkbox" value="${s}"${selected.includes(s) ? ' checked' : ''}><span>${s}</span></label>`
    ).join('');
  }

  function renderImages(images) {
    const list = $('#f-images');
    list.innerHTML = images
      .map(
        (src, i) => `
      <div class="img-item">
        <img src="${srcOf(src)}" alt="" onerror="this.style.visibility='hidden'">
        <input type="text" value="${escape(src)}" data-image-index="${i}" aria-label="Image path ${i + 1}">
        <button class="btn btn--ghost btn--sm" type="button" data-remove-image="${i}" aria-label="Remove image ${i + 1}">✕</button>
      </div>`
      )
      .join('');
  }

  function currentImages() {
    return $$('#f-images input[data-image-index]')
      .map((input) => input.value.trim())
      .filter(Boolean);
  }

  function fillForm(product) {
    editingId = product ? product.id : null;
    $('#editor-title').textContent = product ? 'Edit product' : 'Add a product';
    $('#delete-btn').hidden = !product;

    $('#f-name').value = product ? product.name : '';
    $('#f-id').value = product ? product.id : '';
    $('#f-price').value = product ? product.price : '';
    $('#f-oldprice').value = product && product.oldPrice ? product.oldPrice : '';
    $('#f-description').value = product ? product.description : '';
    $('#f-details').value = product ? product.details.join('\n') : '';
    $('#f-new').checked = product ? !!product.isNew : true;
    $('#f-best').checked = product ? !!product.isBestSeller : false;
    $('#f-badge').value = product && product.badge ? product.badge : '';

    renderCategoryOptions(product ? product.category : collections[0] && collections[0].id);
    renderSizePicker(product ? product.sizes : ['S', 'M', 'L', 'XL']);
    renderImages(product ? product.images.slice() : []);
    renderList();
  }

  function slugify(value) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
  }

  function readForm() {
    const name = $('#f-name').value.trim();
    const id = ($('#f-id').value.trim() || slugify(name));
    const price = Number($('#f-price').value);
    const oldPrice = $('#f-oldprice').value.trim() ? Number($('#f-oldprice').value) : null;
    const sizes = $$('#f-sizes input:checked').map((input) => input.value);
    const images = currentImages();

    if (!name) return { error: 'Give the product a name.' };
    if (!id) return { error: 'Give the product an ID.' };
    if (!Number.isFinite(price) || price <= 0) return { error: 'Enter a valid price.' };
    if (!sizes.length) return { error: 'Select at least one size.' };
    if (!images.length) return { error: 'Add at least one image.' };
    if (products.some((p) => p.id === id && p.id !== editingId))
      return { error: 'Another product already uses the ID "' + id + '".' };

    const product = {
      id: id,
      name: name,
      price: price,
      category: $('#f-category').value,
      sizes: sizes,
      images: images,
      description: $('#f-description').value.trim(),
      details: $('#f-details').value.split('\n').map((line) => line.trim()).filter(Boolean),
      badge: $('#f-badge').value || null,
      isNew: $('#f-new').checked,
      isBestSeller: $('#f-best').checked,
    };
    if (oldPrice) product.oldPrice = oldPrice;
    return { product: product };
  }

  /* ----------------------------------------------------------------- export */
  function quote(value) {
    return "'" + String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'";
  }

  function serialise() {
    const header = `/*
 * AMIGOS CLOTHES — product catalogue
 * Generated with admin.html on ${new Date().toISOString().slice(0, 10)}.
 * Replace assets/js/products.js with this file to publish the changes.
 */

window.COLLECTIONS = [
`;

    const cols = collections
      .map(
        (c) => `  {
    id: ${quote(c.id)},
    name: ${quote(c.name)},
    description: ${quote(c.description)},
    image: ${quote(c.image)},
  },
`
      )
      .join('');

    const items = products
      .map((p) => {
        const lines = [
          `    id: ${quote(p.id)},`,
          `    name: ${quote(p.name)},`,
          `    price: ${p.price},`,
        ];
        if (p.oldPrice) lines.push(`    oldPrice: ${p.oldPrice},`);
        lines.push(
          `    category: ${quote(p.category)},`,
          `    sizes: [${p.sizes.map(quote).join(', ')}],`,
          `    images: [\n${p.images.map((src) => '      ' + quote(src)).join(',\n')},\n    ],`,
          `    description: ${quote(p.description)},`,
          `    details: [${p.details.map(quote).join(', ')}],`,
          `    badge: ${p.badge ? quote(p.badge) : 'null'},`,
          `    isNew: ${!!p.isNew},`,
          `    isBestSeller: ${!!p.isBestSeller},`
        );
        return '  {\n' + lines.join('\n') + '\n  },\n';
      })
      .join('');

    return header + cols + '];\n\nwindow.PRODUCTS = [\n' + items + '];\n';
  }

  function download() {
    const blob = new Blob([serialise()], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'products.js';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('products.js downloaded — replace assets/js/products.js with it.');
  }

  /* -------------------------------------------------------------- image add */
  function addImageFiles(files) {
    const images = currentImages();
    Array.from(files).forEach((file) => {
      const clean = slugify(file.name.replace(/\.[^.]+$/, '')) + '.' + file.name.split('.').pop().toLowerCase();
      const path = IMG_DIR + clean;
      previews[path] = URL.createObjectURL(file);
      images.push(path);
    });
    renderImages(images);
    toast('Remember to copy the image file(s) into ' + IMG_DIR);
  }

  /* ------------------------------------------------------------------ boot */
  document.addEventListener('DOMContentLoaded', function () {
    load();
    fillForm(null);
    renderList();

    /* list actions (delegated) */
    $('#admin-list').addEventListener('click', function (e) {
      const edit = e.target.closest('[data-edit]');
      const del = e.target.closest('[data-delete]');
      const move = e.target.closest('[data-move]');

      if (edit) {
        const product = products.find((p) => p.id === edit.dataset.edit);
        fillForm(product);
        $('#editor-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (del) {
        const product = products.find((p) => p.id === del.dataset.delete);
        if (!confirm('Delete "' + product.name + '"? This cannot be undone.')) return;
        products = products.filter((p) => p.id !== product.id);
        if (editingId === product.id) fillForm(null);
        save();
        toast('Deleted — export to publish the change.');
      }
      if (move) {
        const from = Number(move.dataset.move);
        const to = from + Number(move.dataset.dir);
        if (to < 0 || to >= products.length) return;
        const [item] = products.splice(from, 1);
        products.splice(to, 0, item);
        save();
      }
    });

    /* image rows */
    $('#f-images').addEventListener('click', function (e) {
      const remove = e.target.closest('[data-remove-image]');
      if (!remove) return;
      const images = currentImages();
      images.splice(Number(remove.dataset.removeImage), 1);
      renderImages(images);
    });

    $('#add-image-path').addEventListener('click', function () {
      renderImages(currentImages().concat(IMG_DIR));
    });

    const picker = $('#image-input');
    const dropzone = $('#dropzone');
    dropzone.addEventListener('click', () => picker.click());
    picker.addEventListener('change', (e) => addImageFiles(e.target.files));
    ['dragenter', 'dragover'].forEach((type) =>
      dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-over');
      })
    );
    ['dragleave', 'drop'].forEach((type) =>
      dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-over');
      })
    );
    dropzone.addEventListener('drop', (e) => addImageFiles(e.dataTransfer.files));

    /* auto-fill the id from the name while adding */
    $('#f-name').addEventListener('input', function () {
      if (!editingId) $('#f-id').value = slugify(this.value);
    });

    /* save / cancel / delete */
    $('#product-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const result = readForm();
      if (result.error) {
        toast(result.error);
        return;
      }
      if (editingId) {
        const index = products.findIndex((p) => p.id === editingId);
        products[index] = result.product;
        toast('Saved — export to publish the change.');
      } else {
        products.push(result.product);
        toast('Added — export to publish the change.');
      }
      save();
      fillForm(null);
    });

    $('#new-btn').addEventListener('click', () => fillForm(null));
    $('#cancel-btn').addEventListener('click', () => fillForm(null));
    $('#delete-btn').addEventListener('click', function () {
      const product = products.find((p) => p.id === editingId);
      if (!product || !confirm('Delete "' + product.name + '"?')) return;
      products = products.filter((p) => p.id !== product.id);
      save();
      fillForm(null);
      toast('Deleted — export to publish the change.');
    });

    /* export / reset */
    $('#export-btn').addEventListener('click', download);
    $('#reset-btn').addEventListener('click', function () {
      if (!confirm('Discard all unsaved changes and reload the published catalogue?')) return;
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    });
  });
})();

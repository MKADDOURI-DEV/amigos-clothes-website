/*
 * AMIGOS CLOTHES — data store
 * ---------------------------------------------------------------------------
 * Tries to load the product catalogue from Supabase (live database, updated
 * from admin.html). If Supabase is unreachable, or the table is empty, it
 * keeps whatever was already loaded from the static assets/js/products.js
 * file, so the site never breaks.
 *
 * Once done (either way) it fires "amigos:data-ready" on window. Every page
 * script waits for this event via window.AMIGOS.whenReady(...) before it
 * reads window.PRODUCTS.
 */
(function () {
  'use strict';

  function mapRow(row) {
    return {
      id: row.id,
      name: row.name,
      price: Number(row.price),
      oldPrice: row.old_price ? Number(row.old_price) : undefined,
      category: row.category,
      sizes: row.sizes || [],
      images: row.images || [],
      description: row.description || '',
      details: row.details || [],
      badge: row.badge || null,
      isNew: !!row.is_new,
      isBestSeller: !!row.is_best_seller,
    };
  }

  async function loadFromSupabase() {
    if (!window.supabaseClient) throw new Error('Supabase client not configured');
    const { data, error } = await window.supabaseClient
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error) throw error;
    if (!data || !data.length) throw new Error('No products found in Supabase yet');
    window.PRODUCTS = data.map(mapRow);
  }

  async function init() {
    try {
      await loadFromSupabase();
    } catch (err) {
      // Falls back silently to whatever products.js already set on window.PRODUCTS.
      console.warn('AMIGOS: using local products.js (Supabase not available yet):', err.message);
    }
    window.dispatchEvent(new Event('amigos:data-ready'));
  }

  init();
})();

# AMIGOS CLOTHES — website

Static e-commerce showcase for the Casablanca streetwear label **AMIGOS CLOTHES**.
Orders are placed through WhatsApp — there is no online payment.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.

---

## ⚠ Read this first — placeholder content

The Instagram profile [@amigos_clothes1](https://www.instagram.com/amigos_clothes1/) is
login-gated, so it could not be read directly. Only the following is taken from
publicly visible information about the brand:

| Confirmed | Value |
| --- | --- |
| Brand name | amigos clothes |
| Location | Casablanca, Morocco |
| Sizes | S / M / L / XL |

**Everything else is a clearly marked placeholder** — products, prices, descriptions,
photography, phone number, email, address, delivery claims and the brand story.
Nothing about the brand has been invented as fact; every unverified value is labelled
`PLACEHOLDER` in the source and must be replaced before publishing.

The photography is original AI-generated imagery created for this project. It is a
stand-in for the brand's own product photography — no Instagram images were copied.

---

## Replace the placeholders

| What | Where |
| --- | --- |
| WhatsApp number, phone, email, address, hours, socials, tagline | `assets/js/site-config.js` |
| Products, prices, sizes, descriptions, collections | `assets/js/products.js` |
| Product & brand photography | `assets/img/products/`, `assets/img/brand/` |
| Brand story | `about.html` |
| "Why AMIGOS CLOTHES" claims, announcement bar | `index.html` |
| Delivery & returns text | `assets/js/product.js` (accordion) |
| Domain used in canonical / Open Graph / sitemap URLs | the `<head>` of each page + `sitemap.xml` + `robots.txt` |

The WhatsApp number must be in international format, digits only:
`212600000000` — no `+`, no spaces.

---

## Managing products

### Option A — the product manager (no code)

Open **`admin.html`** in a browser (locally, or on the live site at `/admin.html`).
It lists the whole catalogue and lets the shop owner:

- add a product through a form (name, price, collection, sizes, photos, description, details, badges),
- edit or delete an existing one,
- reorder products with ↑ / ↓ — the order shown is the order used across the site.

Because the site is static there is no server to save to, so changes are held in the
browser until you press **Export products.js**. That downloads a new `products.js`:
replace `assets/js/products.js` with it (drag it into GitHub, or into the hosting
file manager) and the change is live. New photos must also be copied into
`assets/img/products/` under the exact file name shown in the form.

**Discard changes** throws away anything not yet exported and reloads the published
catalogue. `admin.html` is excluded from search engines via `robots.txt` and
`noindex`; delete the file if you would rather it not exist on the live site.

### Option B — edit the file directly

Append an object to `window.PRODUCTS` in `assets/js/products.js`:

```js
{
  id: 'zip-hoodie',                  // unique — used in product.html?id=…
  name: 'Full-Zip Hoodie — Charcoal',
  price: 389,                        // number, currency set in site-config.js
  oldPrice: 449,                     // optional, shown struck through
  category: 'hoodies',               // must match a COLLECTIONS id
  sizes: ['S', 'M', 'L', 'XL'],
  images: ['assets/img/products/zip-hoodie-1.webp',
           'assets/img/products/zip-hoodie-2.webp'],
  description: '…',
  details: ['…', '…'],
  badge: 'new',                      // 'new' | 'best' | null
  isNew: true,
  isBestSeller: false,
}
```

The product then appears automatically in the shop, the filters, the relevant
collection, and (depending on the flags) in New Arrivals and Best Sellers.

Add a new category by appending to `window.COLLECTIONS` in the same file.

---

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home — hero, new arrivals, best sellers, collections, why us, story, Instagram |
| `shop.html` | Catalogue — search, category / size / price filters, sorting, badges |
| `product.html` | Product detail — gallery, size + quantity selector, WhatsApp order |
| `collections.html` | Collection cards |
| `about.html` | Brand story |
| `contact.html` | Contact details + form that opens WhatsApp |
| `admin.html` | Product manager (internal — not linked from the site, `noindex`) |
| `404.html` | Not found |

`shop.html` and `product.html` read URL parameters:
`shop.html?category=hoodies`, `shop.html?filter=new`, `product.html?id=boxy-tee`.

---

## WhatsApp ordering

Selecting a size and quantity on a product page builds a pre-filled message:

> Hello, I would like to order Essential Hoodie — Washed Black, size L, quantity 2. https://…

The template lives in `site-config.js` (`whatsappOrderTemplate`) and supports
`{product}`, `{size}`, `{qty}` and `{url}`. The floating WhatsApp button is on every
page; the order button refuses to open until a size is chosen.

---

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening the files directly with `file://` also works.

## Deploy

Upload the folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages,
or plain shared hosting). Point `404.html` at the host's not-found handler if supported.

## Technical notes

- Mobile-first, fully responsive, no horizontal scroll down to 320px.
- Semantic HTML, skip link, visible focus rings, ARIA on all interactive controls,
  `prefers-reduced-motion` respected.
- All images are WebP, lazy-loaded below the fold, with explicit `width`/`height`
  and descriptive `alt` text; the hero uses `fetchpriority="high"` and an
  art-directed mobile crop.
- SEO: per-page title and description, canonical URLs, Open Graph and Twitter cards,
  JSON-LD (`ClothingStore` on the home page, `Product` on product pages),
  `sitemap.xml`, `robots.txt`, web manifest, favicon.

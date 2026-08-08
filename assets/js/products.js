/*
 * AMIGOS CLOTHES — product catalogue
 * ---------------------------------------------------------------------------
 * HOW TO ADD OR EDIT A PRODUCT
 *
 * Copy one of the objects below and change the values. Only `id` must be
 * unique — it is used in the product page URL (product.html?id=...).
 *
 *   id          unique slug, also used for the image file names
 *   name        product name shown everywhere
 *   price       number, in the currency set in site-config.js
 *   oldPrice    optional number, shown struck through
 *   category    must match one of the COLLECTIONS ids below
 *   sizes       array of available sizes
 *   images      array of image paths (first one is the card image)
 *   description short paragraph shown on the product page
 *   details     array of bullet points (fabric, fit, care...)
 *   badge       'new' | 'best' | null
 *   isNew       true to include in "New Arrivals"
 *   isBestSeller true to include in "Best Sellers"
 *
 * ---------------------------------------------------------------------------
 * ⚠ PLACEHOLDER DATA
 * The products, prices, descriptions and photography below are PLACEHOLDERS.
 * They are NOT real AMIGOS CLOTHES products. Replace them with the brand's
 * real catalogue and real product photography before publishing.
 * The size range S / M / L / XL is the only value taken from the brand's
 * public Instagram account.
 */

const IMG = 'assets/img/products/';

window.COLLECTIONS = [
  {
    id: 'hoodies',
    name: 'Hoodies',
    description: 'Heavyweight hoods built for the cold side of the city.', // PLACEHOLDER
    image: IMG + 'essential-hoodie-1.webp',
  },
  {
    id: 'sweatshirts',
    name: 'Sweatshirts',
    description: 'Clean crewnecks, boxy cuts, everyday weight.', // PLACEHOLDER
    image: IMG + 'crewneck-sweat-1.webp',
  },
  {
    id: 'tees',
    name: 'T-Shirts',
    description: 'Thick cotton tees with a structured boxy shape.', // PLACEHOLDER
    image: IMG + 'boxy-tee-1.webp',
  },
  {
    id: 'bottoms',
    name: 'Bottoms',
    description: 'Relaxed silhouettes that move with you.', // PLACEHOLDER
    image: IMG + 'cargo-pants-1.webp',
  },
  {
    id: 'outerwear',
    name: 'Outerwear',
    description: 'Statement layers for the top of the fit.', // PLACEHOLDER
    image: IMG + 'varsity-jacket-1.webp',
  },
];

window.PRODUCTS = [
  {
    id: 'essential-hoodie',
    name: 'Essential Hoodie — Washed Black', // PLACEHOLDER
    price: 349,
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'essential-hoodie-1.webp', IMG + 'essential-hoodie-2.webp'],
    description:
      'A heavyweight hooded sweatshirt cut with a boxy, relaxed shoulder and a deep kangaroo pocket. Garment-washed for a lived-in hand feel from the first wear.', // PLACEHOLDER
    details: ['Heavyweight brushed fleece', 'Boxy relaxed fit', 'Ribbed cuffs and hem', 'Machine wash cold, inside out'], // PLACEHOLDER
    badge: 'best',
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'cream-hoodie',
    name: 'Essential Hoodie — Cream', // PLACEHOLDER
    price: 349,
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'cream-hoodie-1.webp', IMG + 'cream-hoodie-2.webp'],
    description:
      'The Essential Hoodie in a warm off-white. Same heavyweight fleece, same boxy shape, built to sit over everything in the wardrobe.', // PLACEHOLDER
    details: ['Heavyweight brushed fleece', 'Boxy relaxed fit', 'Double-stitched drawcord hood', 'Machine wash cold, inside out'], // PLACEHOLDER
    badge: 'new',
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'zip-hoodie',
    name: 'Full-Zip Hoodie — Charcoal', // PLACEHOLDER
    price: 389,
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'zip-hoodie-1.webp', IMG + 'zip-hoodie-2.webp'],
    description:
      'A full-zip layer with a squared silhouette and a heavy metal puller. Wears open over a tee or closed as the outer layer.', // PLACEHOLDER
    details: ['Heavyweight fleece', 'Metal zip pull', 'Relaxed boxy fit', 'Machine wash cold'], // PLACEHOLDER
    badge: null,
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 'crewneck-sweat',
    name: 'Crewneck Sweatshirt — Olive', // PLACEHOLDER
    price: 299,
    category: 'sweatshirts',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'crewneck-sweat-1.webp', IMG + 'crewneck-sweat-2.webp'],
    description:
      'A clean crewneck with dropped shoulders and a ribbed collar that holds its shape. The quiet piece that finishes a fit.', // PLACEHOLDER
    details: ['Brushed interior', 'Dropped shoulder seams', 'Ribbed collar, cuffs and hem', 'Machine wash cold'], // PLACEHOLDER
    badge: 'new',
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'boxy-tee',
    name: 'Boxy Tee — Bone', // PLACEHOLDER
    price: 179,
    category: 'tees',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'boxy-tee-1.webp', IMG + 'boxy-tee-2.webp'],
    description:
      'Thick cotton jersey cut short and wide, with a heavy ribbed collar that stays flat wash after wash.', // PLACEHOLDER
    details: ['Heavy cotton jersey', 'Boxy cropped shape', 'Reinforced ribbed collar', 'Machine wash cold'], // PLACEHOLDER
    badge: 'best',
    isNew: false,
    isBestSeller: true,
  },
  {
    id: 'black-tee',
    name: 'Boxy Tee — Washed Black', // PLACEHOLDER
    price: 179,
    category: 'tees',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'black-tee-1.webp', IMG + 'black-tee-2.webp'],
    description:
      'The Boxy Tee in a soft washed black. Heavy enough to hold its shape, light enough for Casablanca summers.', // PLACEHOLDER
    details: ['Heavy cotton jersey', 'Garment washed', 'Boxy shape', 'Machine wash cold'], // PLACEHOLDER
    badge: null,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: 'cargo-pants',
    name: 'Relaxed Cargo Pant — Sand', // PLACEHOLDER
    price: 399,
    category: 'bottoms',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'cargo-pants-1.webp', IMG + 'cargo-pants-2.webp'],
    description:
      'A relaxed cargo with a straight leg and deep utility pockets. Sits low and easy without losing its line.', // PLACEHOLDER
    details: ['Cotton twill', 'Relaxed straight leg', 'Side utility pockets', 'Machine wash cold'], // PLACEHOLDER
    badge: 'new',
    isNew: true,
    isBestSeller: false,
  },
  {
    id: 'varsity-jacket',
    name: 'Varsity Jacket — Cream / Black', // PLACEHOLDER
    price: 749,
    oldPrice: 899,
    category: 'outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [IMG + 'varsity-jacket-1.webp', IMG + 'varsity-jacket-2.webp'],
    description:
      'A varsity silhouette with a structured body and contrast sleeves. The loudest piece in the range, kept intentionally plain.', // PLACEHOLDER
    details: ['Structured body, contrast sleeves', 'Ribbed collar, cuffs and hem', 'Snap-button front', 'Spot clean only'], // PLACEHOLDER
    badge: 'best',
    isNew: false,
    isBestSeller: true,
  },
];

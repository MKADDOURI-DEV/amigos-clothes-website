/*
 * AMIGOS CLOTHES — site configuration
 * ---------------------------------------------------------------------------
 * EDIT THIS FILE FIRST.
 *
 * Every value marked with "PLACEHOLDER" is NOT confirmed brand information.
 * Replace it with the real value before publishing the website.
 *
 * Confirmed from the brand's public Instagram (@amigos_clothes1):
 *   - Brand name .......... amigos clothes
 *   - Location ............ Casablanca, Morocco
 *   - Sizes offered ....... S / M / L / XL
 * Everything else below is an editable placeholder.
 */

window.SITE_CONFIG = {
  brand: {
    name: 'AMIGOS CLOTHES',
    shortName: 'AMIGOS',
    // PLACEHOLDER tagline — replace with the brand's own words.
    tagline: 'Streetwear made in Casablanca.',
    city: 'Casablanca',
    country: 'Morocco',
    currency: 'MAD',
  },

  // PLACEHOLDER — replace with the real WhatsApp business number.
  // International format, digits only, no "+", no spaces. Example: 212600000000
  whatsappNumber: '212600000000',

  instagramUrl: 'https://www.instagram.com/amigos_clothes1/',
  instagramHandle: '@amigos_clothes1',

  contact: {
    phone: '+212 6 00 00 00 00',        // PLACEHOLDER
    email: 'contact@amigosclothes.ma',  // PLACEHOLDER
    address: 'Casablanca, Morocco',     // PLACEHOLDER — add the full street address
    hours: 'Mon – Sat · 10:00 – 20:00', // PLACEHOLDER
    mapUrl: 'https://maps.google.com/?q=Casablanca+Morocco', // PLACEHOLDER
  },

  social: {
    instagram: 'https://www.instagram.com/amigos_clothes1/',
    tiktok: '',   // PLACEHOLDER — leave empty to hide the icon
    facebook: '', // PLACEHOLDER — leave empty to hide the icon
  },

  // Text used for the WhatsApp order message.
  // {product}, {size}, {qty} and {url} are replaced automatically.
  whatsappOrderTemplate:
    'Hello, I would like to order {product}, size {size}, quantity {qty}. {url}',
  whatsappGeneralMessage:
    'Hello AMIGOS CLOTHES, I would like some information about your products.',
};

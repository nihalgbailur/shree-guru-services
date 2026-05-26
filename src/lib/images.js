/**
 * Central Image Manifest for Shri Guru Services
 *
 * All image references go through this file for easy maintenance.
 * Swap paths/URLs here and the entire site updates.
 *
 * Recommended:
 * - Use local paths under /images/... after adding real assets to public/images
 * - Or high-quality external (Unsplash direct, optimized picsum for dev)
 * - Always include descriptive alt text in the consuming component
 */

export const images = {
  // Brand & Logo
  logo: {
    // Simple elegant SVG data URL or path to SVG in public
    // For now we use an inline SVG in components; this can point to /images/logos/sgs.svg
    main: '/images/logos/sgs-main.svg',
    icon: '/images/logos/sgs-icon.svg',
    // Fallback to a nice gradient + text treatment if no asset yet
  },

  // Sales Hub / Home
  sales: {
    hero: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=85',
    mobile: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1100&q=85',
    pc: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1100&q=85',
    components: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85',
  },

  // Shop Page — representative per major category + specific products
  shop: {
    // Category heroes
    mobileHero: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=85',
    pcHero: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1600&q=85',
    componentsHero: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
    allHero: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',

    // Product-level thumbnails (used in cards)
    products: {
      // Smartphones
      1: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85',
      2: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=85',
      3: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85',
      4: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=700&q=85',
      5: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=700&q=85',

      // Accessories
      6: 'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?auto=format&fit=crop&w=700&q=85',
      7: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=700&q=85',
      8: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=700&q=85',

      // Audio
      9: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85',
      10: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=700&q=85',
      11: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=85',

      // PC / Laptops
      15: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85',
      16: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=700&q=85',
      17: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=85',
      18: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85',

      // Desktops / Monitors
      19: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=700&q=85',
      20: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=85',
      21: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85',
      22: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=700&q=85',

      // Components
      25: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=85',
      26: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=700&q=85',
      27: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=700&q=85',
      28: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=700&q=85',
      29: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=700&q=85',
      30: 'https://images.unsplash.com/photo-1600348712270-5af9e3590f66?auto=format&fit=crop&w=700&q=85',
      31: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85',
      32: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=700&q=85',
    },
  },

  // Services Hub illustrative
  services: {
    printing: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=85',
    photo: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    cctv: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85',
  },

  // Portals / Education & Jobs
  portals: {
    scholarships: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=85',
    jobs: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85',
  },

  // Location / Trust
  location: {
    exterior: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    interior: 'https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=1200&q=85',
  },
};

/**
 * Helper to get a product image with graceful fallback
 */
export function getProductImage(id) {
  return images.shop.products[id] || images.shop.products[1];
}

/**
 * Helper for category hero
 */
export function getCategoryHero(category) {
  const map = {
    mobile: images.shop.mobileHero,
    pc: images.shop.pcHero,
    components: images.shop.componentsHero,
    all: images.shop.allHero,
  };
  return map[category] || images.shop.mobileHero;
}

export default images;

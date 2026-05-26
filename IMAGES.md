# Image Layer — Premium Visual Upgrade

This project now features a complete photo-real premium layer on top of the already-excellent glassmorphism + Luma + animation foundation.

## What Changed
- All major surfaces (Home/SalesHub, Shop, Portals) now include high-quality relevant imagery.
- Central manifest at `src/lib/images.js` — the single source of truth.
- Images are lazy-loaded, have proper alt text, and sit behind glass overlays so the premium UI effects remain the star.
- Branding upgraded with a custom SVG logo that matches the existing gradient language.

## Adding or Replacing an Image

1. Drop the optimized file into the correct folder under `public/images/`
2. Update the corresponding entry in `src/lib/images.js`
3. (Optional) Run `npm run build` and verify the new asset is served

That's it — no other files need touching.

## Current Image Strategy (Dev)
We are using stable, fast `picsum.photos` images with fixed seeds for consistent, good-looking tech/service visuals during development.

**To go production-real:**
- Replace the URLs in `src/lib/images.js` with local paths (`/images/products/ram-ddr5.webp`)
- Or keep a few high-quality Unsplash direct links (with attribution)

## Recommended Next Real Assets
See `public/images/README.md` for detailed sourcing + optimization instructions.

Priority order:
1. Real shop / counter photos from the owner (highest trust)
2. High-quality macro shots of RAM, phones, laptops
3. Workshop scenes (technician at work)

## Performance Notes
- All images use `loading="lazy"`
- Thumbnails are intentionally ~100px tall in cards
- Hero banners use strong dark overlays so text always has excellent contrast
- The procedural aurora background (Parallax) remains the primary depth layer — photos are content, not background

## Credits
Photos in the current manifest are from https://picsum.photos (Lorem Picsum) for development. Real production assets should follow the sourcing guidelines in the images folder.

---
Maintained with ❤️ for a premium local service experience in Shivamogga.

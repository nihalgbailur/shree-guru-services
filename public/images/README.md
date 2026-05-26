# Shri Guru Services — Image Assets

This folder contains all custom photography, logos, and visual assets for the premium website experience.

## Directory Structure

- `logos/` — Brand marks, wordmarks, favicons, icon-only versions (SVG preferred for logos)
- `hero/` — Large banner/hero images for category pages and key sections
- `services/` — Illustrative photos for Services Hub (printing, passport, CCTV, etc.)
- `products/` — High-quality thumbnails and detail shots for Shop (phones, laptops, RAM, accessories)
- `location/` — Photos of the physical shop, area, or team (trust signals)
- `misc/` — Textures, subtle backgrounds, or decorative elements (use sparingly)

## Sourcing Guidelines

**Preferred sources (royalty-free):**
- Unsplash (https://unsplash.com) — Best for modern tech/service photography
- Pexels (https://pexels.com)
- Real photos from the business owner (highest authenticity)

**Recommended search terms:**
- Mobile/PC: "smartphone repair", "laptop repair close up", "electronics technician", "computer components macro"
- Printing: "color printer", "professional print shop", "DTP work India"
- Passport/Photo: "passport photo studio", "ID photo"
- Components: "DDR5 RAM", "NVMe SSD product shot", "computer memory module"
- General: "modern Indian tech shop", "cyber cafe counter"

**Style goals:**
- Clean, professional, slightly cinematic (dark backgrounds work beautifully with our Luma dark mode + glassmorphism)
- Good contrast when placed under glass overlays
- Avoid overly bright or busy backgrounds

## Technical Requirements

- **Format**: WebP primary (quality 80-85). Provide JPG/PNG fallback for older browsers if needed.
- **Size targets**:
  - Hero / banners: < 150 KB
  - Card thumbnails: < 60 KB
  - Logo: SVG (tiny) or < 20 KB PNG/WebP
- **Dimensions** (use as reference):
  - Hero: 1920×1080 or 2560×1440 (16:9)
  - Cards: 800×600 or 4:3
  - Thumbnails: 400×400 (1:1) or 600×400
- **Tools**:
  - Online: https://squoosh.app (excellent WebP)
  - CLI (macOS): `brew install webp` then `cwebp -q 82 -m 6 input.jpg -o output.webp`
- Always run images through optimization before committing.

## Usage in Code

Images are referenced via the central manifest at `src/lib/images.js`.

Example:
```jsx
import { images } from '@/lib/images';

<img src={images.products.ram} alt="High-speed DDR5 RAM" />
```

This makes future swaps (stock → real photos) a one-line change.

## Credits & Attribution

- All Unsplash photos must credit the photographer in a small "Photos by Unsplash" or per-image link (see footer or a future Credits page).
- Pexels photos are often more permissive but still good practice to credit.
- When the business provides real photos, no external attribution needed.

## Future Improvements

- [ ] Real shop interior / team photos from owner
- [ ] Consistent illustrated icon set to complement photos (optional)
- [ ] WebP + AVIF + responsive srcset for production performance
- [ ] Simple lightbox or quick-view on shop product images

Last updated: 2026
Maintainer: Team

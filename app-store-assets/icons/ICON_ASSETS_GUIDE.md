# NoBlaze - Icon & Branding Assets Guide

## Required Assets

### 1. App Icon

**Primary App Icon (Required)**
- **Size:** 1024 x 1024 pixels
- **Format:** PNG
- **Transparency:** NO (not allowed)
- **Rounded Corners:** NO (Apple adds them automatically)
- **Color Mode:** sRGB

**File:** `app-icon-1024.png`

**Design Guidelines:**
- Simple, recognizable design
- Works at small sizes (28x28 for notifications)
- No text (illegible at small sizes)
- No photos
- Consistent with app brand

**Concept Direction:**
- Geometric/minimal design aligned with synthwave aesthetic
- Reference: `/planning/visuals/sen_abstract_crest_logo_*.png`
- Primary colors: Gold (#D4A853) on Dark (#0A0A0A)
- Consider: Abstract flame, clear/focused eye, breath circle

---

### 2. Logo Variations

**Logo - White on Transparent**
- **File:** `logo-white.svg`
- **Format:** SVG (vector)
- **Usage:** Dark backgrounds, app UI

**Logo - Dark on Transparent**
- **File:** `logo-dark.svg`
- **Format:** SVG (vector)
- **Usage:** Light backgrounds

**Logo - Gold Accent**
- **File:** `logo-gold.svg`
- **Format:** SVG (vector)
- **Usage:** Premium/marketing materials

**Logo Mark Only (Icon without text)**
- **File:** `logo-mark.svg`
- **Format:** SVG (vector)
- **Usage:** Favicons, small spaces

---

### 3. Social Media / Marketing

**Open Graph Image**
- **File:** `og-image.png`
- **Size:** 1200 x 630 pixels
- **Usage:** Facebook, LinkedIn, default social shares

**Content:**
- App icon or logo mark
- App name "NoBlaze"
- Tagline: "Klar im Kopf. Frei im Leben." / "Clear Mind. Free Life."
- Dark background with brand colors

**Twitter Card Image**
- **File:** `twitter-card.png`
- **Size:** 1200 x 600 pixels
- **Usage:** Twitter/X shares

---

### 4. Favicon Set

**Required Sizes:**

| File | Size | Usage |
|------|------|-------|
| `favicon-16.png` | 16 x 16 | Browser tab (small) |
| `favicon-32.png` | 32 x 32 | Browser tab (standard) |
| `favicon-48.png` | 48 x 48 | Windows taskbar |
| `favicon-96.png` | 96 x 96 | Google TV |
| `favicon-144.png` | 144 x 144 | Windows 8/10 tiles |
| `favicon-192.png` | 192 x 192 | Android Chrome |
| `favicon-512.png` | 512 x 512 | PWA splash |
| `favicon.ico` | 16+32+48 | Legacy browsers |
| `apple-touch-icon.png` | 180 x 180 | iOS home screen |
| `safari-pinned-tab.svg` | Vector | Safari pinned tab |

---

## Brand Colors Reference

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Void Black | #0A0A0A | 10, 10, 10 | Primary background |
| Deep Navy | #1A1A2E | 26, 26, 46 | Secondary background |
| Warm Gold | #D4A853 | 212, 168, 83 | Primary accent |
| Light Gold | #E5B75F | 229, 183, 95 | Hover states |
| Pure White | #FFFFFF | 255, 255, 255 | Text on dark |
| Soft Gray | #CCCCCC | 204, 204, 204 | Secondary text |

---

## App Icon Design Specifications

### Visual Concept

**Option A: Abstract Breath Circle**
- Circular form representing breathing
- Gold outline on dark background
- Gradient from expanded (inhale) position
- Simple, geometric, modern

**Option B: Clear Eye / Focus**
- Stylized eye representing clarity
- Gold iris with dark pupil
- Represents "seeing clearly"
- Minimal line work

**Option C: Rising Smoke / Flame (Inverted)**
- Abstract smoke or flame shape
- Represents what you're leaving behind
- Gold on dark, elegant curves
- Subtle, not literal

**Option D: Geometric Mountain/Peak**
- Reference: `/planning/visuals/sen_ultra-minimal_geometric_mountain_*.png`
- Represents journey, achievement
- Layered bands with gradient

### Technical Requirements

**Safe Zone:**
- Keep main content within center 80% of icon
- iOS rounds corners significantly
- Android may add various masks

**Testing:**
- Test at multiple sizes: 1024, 180, 60, 29 pixels
- Ensure recognizable at all sizes
- Test on both dark and light wallpapers

---

## Adaptive Icon (Android)

**Foreground Layer**
- **File:** `adaptive-icon-foreground.png`
- **Size:** 1024 x 1024 pixels
- **Safe zone:** Center 72% (circle/squircle)
- **Background:** Transparent

**Background Layer**
- **File:** `adaptive-icon-background.png`
- **Size:** 1024 x 1024 pixels
- **Content:** Solid color #0A0A0A or subtle gradient

---

## Asset Generation Tools

### Recommended

1. **Figma** (design)
   - Vector-based
   - Export multiple sizes easily
   - Team collaboration

2. **Sketch** (design, Mac only)
   - Native macOS app
   - Great for icon design

3. **Adobe Illustrator** (design)
   - Professional vector tool
   - Best for complex icons

4. **App Icon Generator** (automation)
   - https://appicon.co
   - Upload 1024x1024, get all sizes

5. **Real Favicon Generator** (favicons)
   - https://realfavicongenerator.net
   - Creates all favicon formats

6. **Maskable.app** (Android)
   - Test adaptive icon safe zones
   - Visualize different masks

---

## File Organization

```
/app-store-assets/icons/
  /app-icon/
    app-icon-1024.png        # Primary (required)
    app-icon-source.ai       # Source file (Illustrator)
    app-icon-source.fig      # Source file (Figma)

  /adaptive-icon/
    adaptive-icon-foreground.png
    adaptive-icon-background.png

  /logo/
    logo-white.svg
    logo-dark.svg
    logo-gold.svg
    logo-mark.svg
    logo-mark.png            # 512x512 PNG version

  /social/
    og-image.png             # 1200x630
    twitter-card.png         # 1200x600

  /favicons/
    favicon-16.png
    favicon-32.png
    favicon-48.png
    favicon-96.png
    favicon-144.png
    favicon-192.png
    favicon-512.png
    favicon.ico
    apple-touch-icon.png
    safari-pinned-tab.svg
    site.webmanifest
```

---

## Site Manifest (for PWA/Website)

**File:** `site.webmanifest`

```json
{
  "name": "NoBlaze",
  "short_name": "NoBlaze",
  "description": "Quit cannabis with real alternatives",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0A0A0A",
  "theme_color": "#D4A853",
  "icons": [
    {
      "src": "/favicons/favicon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/favicons/favicon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## Quality Checklist

Before finalizing icons:

- [ ] App icon is exactly 1024x1024
- [ ] No transparency in app icon
- [ ] No rounded corners in app icon (Apple adds them)
- [ ] Icon is recognizable at 29x29 size
- [ ] Icon works on dark wallpapers
- [ ] Icon works on light wallpapers
- [ ] Logo SVGs are optimized (small file size)
- [ ] All favicon sizes generated
- [ ] OG image is 1200x630 exactly
- [ ] Colors match brand palette
- [ ] Files are properly named
- [ ] Source files are saved for future edits

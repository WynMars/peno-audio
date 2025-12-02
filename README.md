# Peno Audio - Official E-commerce Website

Professional English e-commerce website showcasing Peno Audio's flagship HiFi products.

## 🎧 Products

### H26 - 26-Driver Flagship IEM
- 13 drivers per side (1× JBL 8mm dynamic + 12× Knowles/Sonion BA)
- 6-way crossover, 5Hz-44kHz frequency response
- Perfect for PC/PS5 gaming and audiophile listening
- **Available on Amazon**: https://a.co/d/fVcSKDe

### H14 - 14-Driver Hybrid IEM
- 7 drivers per side (2× dynamic + 5× BA)
- 4-way crossover, 10Hz-40kHz frequency response
- Ideal for mobile gaming and music listening

### HD600 - Open-Back Studio Reference Headphones
- Premium dynamic drivers with walnut wood earcups
- Flat frequency response for professional use
- Perfect for mixing, mastering, and critical listening

## 🚀 Quick Start

### Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open browser
http://localhost:3000
```

### Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or use the Vercel website:
1. Go to https://vercel.com
2. Click "Import Project"
3. Select this directory
4. Click "Deploy"

## 🛠 Tech Stack

- **Framework**: Next.js 16.0.6
- **Styling**: Tailwind CSS 4.1.17
- **Language**: TypeScript
- **Package Manager**: pnpm
- **Node Version**: 22.x

## 📁 Project Structure

```
peno-audio-website/
├── app/
│   ├── page.tsx          # Main homepage
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/
│   └── images/
│       ├── h26-product-new.png
│       ├── h14-product-new.png
│       ├── hd600-product-new.png
│       ├── *-gaming-*.png      # Gaming scenario images
│       ├── *-movie-*.png       # Movie scenario images
│       └── platforms/          # E-commerce platform logos
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json           # Vercel deployment config
```

## 🎨 Design Features

- Dark theme with blue-purple-pink gradient accents
- Responsive layout (mobile, tablet, desktop)
- 3D effects on platform buttons
- Smooth animations and transitions
- Professional audiophile terminology
- Unified brand identity across all elements

## 📦 E-commerce Platforms

- **Amazon**: Active (H26 product)
- **eBay**: Coming Soon
- **Walmart**: Coming Soon
- **TikTok Shop**: Coming Soon

All platform buttons feature unified 3D design with brand-matching blue-purple gradient backgrounds.

## 📄 License

Proprietary software owned by Peno Audio. All rights reserved.

---

**Version**: 1.0.0  
**Last Updated**: December 2, 2025  
**Status**: Production Ready ✅

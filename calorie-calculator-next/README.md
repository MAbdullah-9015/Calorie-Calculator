# Calorie Calculator UK - Next.js 14

A modern, SEO-optimized calorie calculator built with Next.js 14, designed specifically for UK users with NHS-aligned recommendations.

## 🚀 Features

- **Server-Side Rendering (SSR)** - Excellent SEO with pre-rendered pages
- **NHS-Aligned** - Uses NHS recommended 600 kcal deficit guidelines
- **UK-Friendly Units** - Supports Stones/Pounds alongside Metric and US units
- **Multiple BMR Formulas** - Mifflin-St Jeor, Harris-Benedict, Katch-McArdle
- **Zigzag Calorie Cycling** - Built-in alternating calorie schedules
- **Mobile-First Design** - Responsive design that works on all devices
- **Smooth Animations** - Framer Motion powered transitions
- **Blog System** - Built-in blog for content marketing and SEO
- **Structured Data** - Schema.org markup for rich search results

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel (recommended)

## 📦 Installation

1. Navigate to the project folder:
   ```bash
   cd calorie-calculator-next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📂 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── about/            
│   ├── blog/             
│   ├── contact/          
│   ├── disclaimer/       
│   ├── privacy/          
│   ├── terms/            
│   ├── sitemap.ts        # Auto-generated sitemap
│   ├── robots.ts         # Robots.txt
│   └── manifest.ts       # PWA manifest
├── components/
│   ├── calculator/        # Calculator component
│   ├── home/              # Homepage sections
│   ├── layout/            # Header, Footer
│   ├── seo/               # Structured data
│   └── ui/                # UI components
├── hooks/
│   └── useCalculator.ts   # Calculator state management
└── lib/
    └── utils.ts           # Utility functions & calculations
```

## 🔍 SEO Optimization

This project is heavily optimized for SEO:

1. **Server-Side Rendering** - All pages are pre-rendered for search engines
2. **Structured Data** - Schema.org markup for FAQs, Organization, WebSite, SoftwareApplication
3. **Meta Tags** - Comprehensive Open Graph and Twitter Card support
4. **Semantic HTML** - Proper heading hierarchy and accessibility
5. **Dynamic Sitemap** - Auto-generated sitemap.xml
6. **Canonical URLs** - Proper canonical tags on all pages
7. **Mobile-First** - Google's mobile-first indexing ready

## 🎯 Targeting "Calorie Calculator" Keyword

To rank for "Calorie Calculator UK" and related keywords:

1. **On-Page SEO:**
   - Primary keyword in title, H1, and meta description
   - Related keywords throughout content (BMR, TDEE, weight loss, NHS)
   - FAQ section with common search queries

2. **Content Marketing:**
   - Blog articles targeting long-tail keywords
   - Internal linking between calculator and blog posts
   - Regular content updates

3. **Technical SEO:**
   - Fast page load times (Next.js optimized)
   - Core Web Vitals optimized
   - Mobile-friendly design

4. **Off-Page SEO:**
   - Build backlinks from health/fitness websites
   - Social media presence
   - Local UK directories

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Deploy automatically

### Manual Deployment

```bash
npm run build
npm start
```

## 📧 Environment Variables

Create a `.env.local` file for:

```env
# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Google AdSense (optional)
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXX
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is proprietary to CalorieCalculator.uk.

---

Made with ❤️ in the UK

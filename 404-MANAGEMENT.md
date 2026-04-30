# 404 Page & Redirect Management

## ✅ What's Been Implemented

### 1. Custom 404 Page (`src/app/not-found.tsx`)
- **Branded design** matching your site's color scheme (wise-green, near-black)
- **Friendly message** explaining the error
- **Two CTA buttons:**
  - "Back to Homepage" - Returns to main page
  - "Use Calculator" - Direct link to calculator section
- **SEO-safe meta tags:**
  - `robots: { index: false, follow: false }` - Prevents Google from indexing
  - Custom title and description

### 2. 301 Redirect System (`src/middleware.ts`)
- Middleware to handle permanent redirects
- Easy-to-configure redirect mapping
- Runs before page rendering for optimal performance

## 🔧 How to Add 301 Redirects

When you identify a broken URL in Google Analytics:

1. Open `src/middleware.ts`
2. Add the redirect to the `redirects` object:

```typescript
const redirects: Record<string, string> = {
  '/old-calculator': '/',
  '/blog/deleted-post': '/blog',
  '/contact-us': '/contact',
}
```

3. Save the file - Next.js will auto-reload

## 📊 Monitoring 404 Errors

### In Google Analytics 4:
1. Go to **Reports** → **Engagement** → **Pages and screens**
2. Add a filter for page title containing "404"
3. Check the "Previous page" dimension to see where users came from

### In Google Search Console:
1. Go to **Coverage** or **Page Indexing**
2. Check "Not found (404)" errors
3. Review which URLs are broken

## 🚀 Testing Your 404 Page

1. **Local testing:**
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000/this-page-does-not-exist

2. **Production testing:**
   After deployment, visit: https://caloriecalculator.uk/test-404

3. **Verify noindex tag:**
   - View page source
   - Look for: `<meta name="robots" content="noindex, nofollow">`

## 🔍 SEO Checklist

- ✅ 404 page returns proper 404 HTTP status code
- ✅ Meta robots tag set to "noindex, nofollow"
- ✅ Custom title and description (not indexed but good UX)
- ✅ Clear navigation back to working pages
- ✅ Matches site branding (maintains trust)
- ✅ 301 redirects for known broken URLs

## 📝 Common Redirect Scenarios

```typescript
// Old URL structure
'/calculator.html': '/',

// Moved blog posts
'/blog/2023/old-title': '/blog/new-title',

// Removed pages
'/old-feature': '/',

// Typos in URLs
'/contct': '/contact',
'/claculator': '/',
```

## ⚠️ Important Notes

- **301 redirects** are permanent - use for moved content
- **404 pages** should be used when content is truly gone
- Don't redirect everything to homepage - only redirect when there's a logical destination
- Monitor redirect chains (A→B→C) - keep redirects direct (A→C)
- The 404 page will NOT affect your existing pages' SEO

## 🔄 Deployment

Changes take effect immediately after deployment:
- Vercel: Auto-deploys on git push
- Manual: Run `npm run build && npm start`

No additional configuration needed!

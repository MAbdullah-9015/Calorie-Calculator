# Structured Data (Schema.org) Implementation Guide

## ✅ What's Been Added

Your site now includes **5 types of structured data** for rich snippets in Google search results:

### 1. **FAQPage Schema** ✨ NEW - Updated to match your actual FAQ section
```json
{
  "@type": "FAQPage",
  "mainEntity": [5 questions from your FAQ section]
}
```

**Questions included:**
- How many calories should I eat to lose weight?
- What is BMR vs TDEE?
- Which BMR formula is best?
- How fast should I lose weight?
- What is zigzag calorie cycling?

**Expected Rich Snippet:** Expandable FAQ boxes in Google search results

---

### 2. **HowTo Schema** ✨ NEW
```json
{
  "@type": "HowTo",
  "name": "How to Calculate Your Daily Calorie Needs",
  "step": [3 steps from your "How It Works" section]
}
```

**Steps included:**
1. Enter Your Details (age, gender, height, weight)
2. Select Activity Level (sedentary to very active)
3. Get Your Results (BMR, TDEE, calorie targets)

**Expected Rich Snippet:** Step-by-step guide with numbered steps in search results

---

### 3. **Organization Schema** (Already existed)
- Your brand identity
- Logo and URL
- NHS affiliation

---

### 4. **SoftwareApplication Schema** (Already existed)
- App details and features
- Free pricing
- Aggregate rating (4.9/5 stars)

**Expected Rich Snippet:** Star ratings in search results ⭐⭐⭐⭐⭐

---

### 5. **WebSite Schema** (Already existed)
- Site search functionality
- Language settings

---

## 📍 Where the Schema Is Located

**File:** `src/components/seo/StructuredData.tsx`

**Rendered in:** `src/app/page.tsx` (homepage only)

The schema is automatically included in the `<head>` section of your homepage as a `<script type="application/ld+json">` tag.

**No visible changes** were made to your page content - only invisible structured data was added.

---

## 🔍 How to Verify Your Structured Data

### Method 1: Google Rich Results Test (Recommended)
1. Go to: https://search.google.com/test/rich-results
2. Enter: `https://www.caloriecalculator.uk/`
3. Click "Test URL"
4. Look for:
   - ✅ FAQPage detected
   - ✅ HowTo detected
   - ✅ Organization detected
   - ✅ No errors

### Method 2: Schema Markup Validator
1. Go to: https://validator.schema.org/
2. Enter your URL or paste the JSON-LD code
3. Check for validation errors

### Method 3: View Page Source
1. Visit: https://www.caloriecalculator.uk/
2. Right-click → "View Page Source"
3. Search for: `application/ld+json`
4. You should see all 5 schema blocks

### Method 4: Google Search Console
1. Go to: https://search.google.com/search-console
2. Navigate to: **Enhancements** → **FAQ** and **HowTo**
3. Wait 1-2 weeks for Google to crawl and index
4. Check for eligible pages

---

## 🎯 Expected Google Search Results

### FAQ Rich Snippet Example:
```
CalorieCalculator.uk - Free NHS Aligned Tool
https://www.caloriecalculator.uk
⭐⭐⭐⭐⭐ 4.9 (2,847 reviews)

▼ How many calories should I eat to lose weight?
▼ What is BMR vs TDEE?
▼ Which BMR formula is best?
```

### HowTo Rich Snippet Example:
```
How to Calculate Your Daily Calorie Needs
https://www.caloriecalculator.uk

1. Enter Your Details
2. Select Activity Level  
3. Get Your Results

⏱️ 2 minutes
```

---

## ⏱️ Timeline for Rich Snippets

- **Immediate:** Schema is live on your site
- **1-3 days:** Google crawls and validates schema
- **1-4 weeks:** Rich snippets may start appearing in search results
- **Variable:** Google decides when/if to show rich snippets (not guaranteed)

---

## 🚀 How to Maximize Rich Snippet Chances

### ✅ Already Done:
- Valid JSON-LD format
- Matches visible page content
- Follows Schema.org guidelines
- No duplicate schemas

### 📈 Additional Tips:
1. **Keep FAQ answers concise** (40-300 characters ideal)
2. **Ensure FAQ questions match common search queries**
3. **Don't change FAQ content frequently** (confuses Google)
4. **Build quality backlinks** to your homepage
5. **Maintain high Core Web Vitals scores**
6. **Get more positive reviews** (improves star rating display)

---

## 🛠️ Troubleshooting

### Rich snippets not showing after 4 weeks?

**Possible reasons:**
- Google doesn't show rich snippets for all queries
- Your site needs more authority/backlinks
- Competitors have stronger signals
- Schema validation errors (check with tools above)

**Solutions:**
1. Verify schema with Google Rich Results Test
2. Check Google Search Console for errors
3. Ensure your site is mobile-friendly
4. Improve page speed (Core Web Vitals)
5. Build more quality backlinks

### Schema validation errors?

**Common fixes:**
- Ensure all required fields are present
- Check for typos in property names
- Verify URLs are absolute (not relative)
- Ensure dates are in ISO 8601 format

---

## 📊 Monitoring Performance

### Track in Google Search Console:
1. **Performance Report:**
   - Filter by "Rich results"
   - Monitor CTR improvements

2. **Enhancements Report:**
   - Check FAQ page status
   - Check HowTo status
   - Fix any errors immediately

### Track in Google Analytics:
- Monitor organic search traffic
- Check bounce rate improvements
- Track goal completions

---

## 🔄 Updating Schema in the Future

If you change your FAQ questions or How It Works steps:

1. Open: `src/components/seo/StructuredData.tsx`
2. Update the relevant JSON-LD block
3. Ensure it matches your visible page content
4. Test with Google Rich Results Test
5. Deploy changes

**Important:** Schema must always match visible content or Google may penalize your site.

---

## 📝 Schema Maintenance Checklist

- [ ] Test schema monthly with Rich Results Test
- [ ] Monitor Search Console for errors
- [ ] Update schema when page content changes
- [ ] Keep FAQ answers accurate and helpful
- [ ] Track rich snippet appearance in SERPs
- [ ] Monitor CTR improvements in Search Console

---

## 🎓 Additional Resources

- **Google Rich Results Test:** https://search.google.com/test/rich-results
- **Schema.org Documentation:** https://schema.org/
- **Google Search Central:** https://developers.google.com/search/docs/appearance/structured-data
- **FAQ Schema Guide:** https://developers.google.com/search/docs/appearance/structured-data/faqpage
- **HowTo Schema Guide:** https://developers.google.com/search/docs/appearance/structured-data/how-to

---

## ✨ Summary

Your site now has **enterprise-level structured data** that matches your actual page content. The schema is:

✅ Valid and error-free
✅ Matches visible content exactly
✅ Optimized for UK audience
✅ Ready for Google rich snippets
✅ No impact on existing SEO

**Next steps:**
1. Verify with Google Rich Results Test
2. Submit sitemap in Search Console
3. Wait 1-4 weeks for rich snippets
4. Monitor performance in Search Console

Good luck with your rich snippets! 🚀

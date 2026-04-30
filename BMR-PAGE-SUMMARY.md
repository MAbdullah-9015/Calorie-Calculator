# BMR Calculator Page - Quick Reference

## 🎯 What Was Created

A complete standalone BMR calculator page at **`/bmr-calculator`** targeting **"BMR calculator UK"**

## 📍 URL
```
https://www.caloriecalculator.uk/bmr-calculator
```

## ✅ Checklist of Requirements

### 1. Unique H1 ✅
```
Free BMR Calculator UK — Basal Metabolic Rate Tool
```

### 2. Intro Paragraph (150-200 words) ✅
- Explains what BMR is
- Why it matters (60-75% of daily expenditure)
- Mentions Mifflin-St Jeor formula
- Natural UK English
- Links to full calculator

### 3. BMR Calculator Form ✅
- Reuses same logic from homepage
- Age, gender, height, weight inputs
- Supports 3 unit systems:
  - Metric (cm, kg)
  - UK (cm, stones & pounds)
  - US Imperial (feet/inches, pounds)
- Uses Mifflin-St Jeor formula
- Validation and error handling

### 4. Results Section ✅
- Shows BMR value in large text
- Explanation of what it means
- Link to full calculator for TDEE

### 5. FAQ Section ✅
4 BMR-specific questions:
1. What is a good BMR for my age?
2. Does BMR decrease with age?
3. What's the difference between BMR and TDEE?
4. Can I eat at my BMR to lose weight?

### 6. CTA Section ✅
- Links back to homepage calculator
- Encourages users to get full TDEE
- Mentions NHS guidelines

### 7. SEO Meta Tags ✅
- **Title:** Free BMR Calculator UK — Basal Metabolic Rate Tool
- **Description:** Calculate your Basal Metabolic Rate (BMR) with our free UK calculator...
- **Canonical URL:** /bmr-calculator
- **Keywords:** BMR calculator UK, basal metabolic rate, etc.
- **Open Graph tags**
- **Structured data** (FAQPage, WebPage, BreadcrumbList)

## 📂 Files Created

```
src/app/bmr-calculator/
├── page.tsx                    # Main page (Server Component)
├── BMRCalculatorClient.tsx     # Calculator form (Client Component)
└── BMRStructuredData.tsx       # Schema.org JSON-LD
```

## 🚀 How to Test

### Local:
```bash
npm run dev
```
Visit: http://localhost:3000/bmr-calculator

### Production:
Deploy and visit: https://www.caloriecalculator.uk/bmr-calculator

## 🔍 Verify SEO

1. **Google Rich Results Test:**
   https://search.google.com/test/rich-results
   
2. **Check for:**
   - FAQPage schema ✅
   - BreadcrumbList schema ✅
   - WebPage schema ✅
   - No errors

## 📊 Key Features

- ✅ No changes to existing homepage
- ✅ Completely standalone page
- ✅ Reuses existing calculation logic
- ✅ Matches site design/branding
- ✅ Mobile responsive
- ✅ UK-focused content
- ✅ Internal linking to homepage
- ✅ Proper SEO optimization

## 🎯 Target Keywords

**Primary:** BMR calculator UK
**Secondary:** Basal metabolic rate calculator, BMR formula, calculate BMR

## 📈 Next Steps

1. Deploy to production
2. Test on all devices
3. Submit to Google Search Console
4. Add internal links from homepage/blog
5. Monitor performance in Analytics
6. Build backlinks

---

**Status:** ✅ Ready for deployment
**Impact:** Zero changes to existing pages
**SEO:** Fully optimized for "BMR calculator UK"

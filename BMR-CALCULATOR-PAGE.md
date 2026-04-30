# BMR Calculator Page Documentation

## ✅ What's Been Created

A complete standalone BMR calculator page at `/bmr-calculator` targeting the keyword **"BMR calculator UK"**.

### 📂 Files Created:
```
src/app/bmr-calculator/
├── page.tsx                    # Main page component with SEO metadata
├── BMRCalculatorClient.tsx     # Client-side calculator form & logic
└── BMRStructuredData.tsx       # Schema.org structured data
```

---

## 🎯 SEO Optimization

### Meta Tags:
- **Title:** "Free BMR Calculator UK — Basal Metabolic Rate Tool"
- **Description:** "Calculate your Basal Metabolic Rate (BMR) with our free UK calculator. Discover how many calories your body burns at rest using the Mifflin-St Jeor formula. Supports Stones/Pounds."
- **Canonical URL:** https://www.caloriecalculator.uk/bmr-calculator
- **Keywords:** BMR calculator UK, basal metabolic rate calculator, BMR formula, etc.

### On-Page SEO:
- ✅ Unique H1: "Free BMR Calculator UK — Basal Metabolic Rate Tool"
- ✅ 150-200 word intro explaining BMR in natural UK English
- ✅ Internal link to homepage calculator
- ✅ FAQ section with 4 BMR-specific questions
- ✅ CTA section linking back to full calculator

### Structured Data:
- WebPage schema
- SoftwareApplication schema
- FAQPage schema (4 questions)
- BreadcrumbList schema

---

## 📄 Page Structure

### 1. Hero Section
- Large H1 with target keyword
- Subtitle explaining the tool

### 2. Introduction (150-200 words)
Explains:
- What BMR is (calories burned at rest)
- Why it matters (60-75% of daily expenditure)
- Mifflin-St Jeor formula (most accurate)
- Link to full calculator for TDEE

### 3. BMR Calculator Form
Features:
- Unit system selector (Metric, UK Stones/Lbs, US Imperial)
- Gender selection (Male/Female)
- Age input (15-80 years)
- Height input (adapts to unit system)
- Weight input (adapts to unit system)
- Calculate button
- Results display with explanation

### 4. FAQ Section
Questions:
1. What is a good BMR for my age?
2. Does BMR decrease with age?
3. What's the difference between BMR and TDEE?
4. Can I eat at my BMR to lose weight?

### 5. CTA Section
- Encourages users to use full calculator
- Links to homepage for TDEE and calorie targets
- Mentions NHS guidelines

---

## 🧮 Calculator Features

### Unit Systems Supported:
- **Metric:** cm, kg
- **UK:** cm, stones & pounds
- **US Imperial:** feet & inches, pounds

### Formula Used:
- **Mifflin-St Jeor** (most accurate for general population)
- Same calculation logic as homepage calculator

### Validation:
- Age: 15-80 years
- Height: 100-250 cm (or equivalent)
- Weight: 30-300 kg (or equivalent)
- Clear error messages

### Results Display:
- Large BMR number in kcal/day
- Explanation of what BMR means
- Link to full calculator for TDEE

---

## 🔗 Internal Linking Strategy

### Links TO this page:
Consider adding links from:
- Homepage (in features or FAQ section)
- Blog posts about BMR/metabolism
- Footer navigation

### Links FROM this page:
- Homepage calculator (3 times)
  1. In intro paragraph
  2. In FAQ answer
  3. In CTA section

---

## 📊 Keyword Targeting

### Primary Keyword:
- **BMR calculator UK** (in H1, title, URL)

### Secondary Keywords:
- Basal metabolic rate calculator
- Calculate BMR
- BMR formula
- Mifflin St Jeor calculator
- Calories burned at rest UK
- Resting metabolic rate

### Long-tail Keywords:
- What is a good BMR for my age
- Does BMR decrease with age
- Difference between BMR and TDEE
- Can I eat at my BMR to lose weight

---

## 🚀 How to Access

### Local Development:
```bash
npm run dev
```
Visit: http://localhost:3000/bmr-calculator

### Production:
After deployment: https://www.caloriecalculator.uk/bmr-calculator

---

## ✅ Testing Checklist

- [ ] Page loads without errors
- [ ] Calculator accepts all three unit systems
- [ ] BMR calculation is accurate
- [ ] Validation works (age, height, weight)
- [ ] Results display correctly
- [ ] All links work (to homepage)
- [ ] Mobile responsive
- [ ] Meta tags are correct
- [ ] Structured data validates (Google Rich Results Test)
- [ ] FAQ section displays properly
- [ ] CTA button links to homepage

---

## 🔍 SEO Verification

### 1. Google Rich Results Test
```
https://search.google.com/test/rich-results
```
Enter: https://www.caloriecalculator.uk/bmr-calculator

Should detect:
- ✅ FAQPage
- ✅ BreadcrumbList
- ✅ WebPage

### 2. Check Meta Tags
View page source and verify:
- Title tag
- Meta description
- Canonical URL
- Open Graph tags

### 3. Submit to Google Search Console
- Add URL to sitemap
- Request indexing
- Monitor performance

---

## 📈 Expected Results

### Timeline:
- **Week 1-2:** Google crawls and indexes page
- **Week 2-4:** Page starts appearing in search results
- **Month 2-3:** Rankings improve for target keywords
- **Month 3-6:** Potential for top 10 rankings (with backlinks)

### Success Metrics:
- Organic traffic to /bmr-calculator
- Rankings for "BMR calculator UK"
- Click-through rate from search results
- Conversions to full calculator (homepage)

---

## 🛠️ Maintenance

### Regular Updates:
- Keep FAQ answers current
- Update intro content if NHS guidelines change
- Monitor and fix any broken links
- Add more FAQs based on user questions

### Content Expansion Ideas:
- Add BMR comparison chart by age/gender
- Include BMR vs RMR explanation
- Add calculator for different formulas (Harris-Benedict, Katch-McArdle)
- Create blog posts linking to this page

---

## 🔗 Next Steps

1. **Deploy the page** to production
2. **Test thoroughly** on all devices
3. **Submit to Google Search Console**
4. **Add internal links** from homepage/blog
5. **Build backlinks** from health/fitness sites
6. **Monitor performance** in Google Analytics
7. **Create supporting blog content** (e.g., "What is BMR?", "How to increase BMR")

---

## 📝 Important Notes

- ✅ **No changes to homepage** - This is a completely separate page
- ✅ **Reuses existing logic** - Uses same calculation functions from `lib/utils.ts`
- ✅ **UK-focused** - Natural British English, mentions NHS
- ✅ **Mobile-first** - Responsive design matching site style
- ✅ **SEO-optimized** - Proper meta tags, structured data, internal linking
- ✅ **User-friendly** - Clear instructions, validation, helpful results

---

## 🎓 Additional Resources

- **Mifflin-St Jeor Formula:** https://en.wikipedia.org/wiki/Basal_metabolic_rate
- **NHS Weight Loss Guide:** https://www.nhs.uk/live-well/healthy-weight/
- **Google Search Console:** https://search.google.com/search-console
- **Schema.org FAQPage:** https://schema.org/FAQPage

---

Good luck with your new BMR calculator page! 🚀

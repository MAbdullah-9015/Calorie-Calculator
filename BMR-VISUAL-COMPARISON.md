# BMR Calculator Page - Visual Design Comparison

## 🎨 Design System Alignment

### Hero Section

#### Typography
```
BEFORE: Generic sizing
H1: text-4xl md:text-6xl

AFTER: Wise-inspired display
H1: text-5xl md:text-7xl font-black leading-[0.85]
```

#### Layout
```
BEFORE:
- Dark gradient background
- White/light text
- No badge element

AFTER:
- Clean white canvas (bg-brand-canvas)
- Near-black text (#0e0f0c)
- Badge: "Scientifically validated formula"
- Subtitle in warm-dark (#454745)
```

---

### Button Styles

#### Primary CTA
```css
/* Wise Design System */
background: #9fe870 (Wise Green)
color: #163300 (Dark Green)
border-radius: 9999px (pill)
padding: 5px 16px
hover: scale(1.05)
active: scale(0.95)
```

#### Selection Buttons (Unit System, Gender)
```css
/* Selected State */
background: #9fe870 (Wise Green)
color: #163300 (Dark Green)
transform: scale(1.0)

/* Unselected State */
background: #e8ebe6 (Light Surface)
color: #454745 (Warm Dark)
hover: scale(1.05)
active: scale(0.95)
```

---

### Card Components

#### Calculator Card
```css
border-radius: 30px (rounded-card)
padding: 24px md:32px (p-6 md:p-8)
border: 1px solid rgba(14,15,12,0.12)
box-shadow: 0 0 0 1px rgba(14,15,12,0.12) (ring)
```

#### FAQ Cards
```css
border-radius: 30px (rounded-card)
padding: 24px (p-6)
border: 1px solid rgba(14,15,12,0.12)
```

---

### Results Display

#### BEFORE (Generic)
```css
background: linear-gradient(to-br, #9fe870, #e2f6d5)
border-radius: 8px
padding: 24px
```

#### AFTER (Wise-Inspired)
```css
background: #9fe870 (solid Wise Green)
border-radius: 30px (rounded-card)
padding: 32px (p-8)
```

#### Typography in Results
```
Label: text-sm font-semibold uppercase tracking-wide
BMR Number: font-display text-6xl md:text-7xl font-black leading-[0.85]
Unit: text-xl font-semibold
Description: text-base leading-relaxed
All in: text-brand-dark-green (#163300)
```

---

### Color Usage by Section

#### Hero Section
- Background: `#ffffff` (Canvas)
- Badge: `#e2f6d5` (Light Mint)
- Badge Text: `#163300` (Dark Green)
- Heading: `#0e0f0c` (Near Black)
- Subtitle: `#454745` (Warm Dark)

#### Introduction Section
- Background: `#e8ebe6` (Light Surface)
- Body Text: `#454745` (Warm Dark)
- Strong Text: `#0e0f0c` (Near Black)
- Links: `#163300` (Dark Green)

#### Calculator Section
- Background: `#ffffff` (Canvas)
- Card Background: `#ffffff` (Canvas)
- Selected Buttons: `#9fe870` (Wise Green)
- Button Text: `#163300` (Dark Green)
- Unselected Buttons: `#e8ebe6` (Light Surface)
- Labels: `#454745` (Warm Dark)

#### FAQ Section
- Background: `#e8ebe6` (Light Surface)
- Card Background: `#ffffff` (Canvas)
- Heading: `#0e0f0c` (Near Black)
- Body: `#454745` (Warm Dark)

#### CTA Section
- Background: `#ffffff` (Canvas)
- Icon: `#9fe870` (Wise Green)
- Heading: `#0e0f0c` (Near Black)
- Body: `#454745` (Warm Dark)
- Button: `#9fe870` with `#163300` text

---

### Spacing System

#### Section Padding
```
Standard: py-12 md:py-16 (48px/64px)
Hero/CTA: py-16 md:py-24 (64px/96px)
```

#### Container
```
max-width: 1152px (max-w-6xl)
padding: 16px sm:24px (px-4 sm:px-6)
```

#### Content Width
```
max-width: 768px (max-w-3xl)
margin: 0 auto (mx-auto)
```

#### Form Spacing
```
Between fields: space-y-6 (24px)
Button groups: gap-3 (12px)
Grid columns: gap-3 (12px)
```

---

### Animation Specifications

#### Button Interactions
```css
/* Hover State */
transform: scale(1.05)
transition: all 200ms

/* Active State */
transform: scale(0.95)
transition: all 200ms

/* Focus State */
outline: 2px solid
outline-offset: 2px
```

#### Timing
```
Duration: 200ms (transition-all duration-200)
Easing: ease-out (default)
```

---

### Typography Scale

#### Display (Wise Sans Black 900)
```
Hero H1: 48px/56px → 72px (text-5xl md:text-7xl)
Section H2: 36px/40px → 48px (text-4xl md:text-5xl)
Line Height: 0.85 (leading-[0.85])
Weight: 900 (font-black)
```

#### Body (Inter)
```
Large: 18px/1.44 (text-lg)
Base: 16px/1.5 (text-base)
Small: 14px/1.5 (text-sm)
Weight: 400 (default), 600 (semibold)
```

#### Headings (Inter Semibold)
```
H3 (FAQ): 20px/1.2 (text-xl)
Weight: 700 (font-bold)
```

---

### Border Radius Scale

```
Input: 10px (rounded-input)
Card: 30px (rounded-card)
Large Card: 40px (rounded-card-lg)
Pill: 9999px (rounded-pill)
```

---

### Shadow System

```css
/* Ring Shadow (Only shadow used) */
box-shadow: 0 0 0 1px rgba(14, 15, 12, 0.12)

/* Applied via .card class */
.card {
  @apply shadow-ring;
}
```

---

## 🎯 Design Consistency Checklist

### Typography ✅
- [x] Display headings use font-display
- [x] Weight 900 (font-black) on display
- [x] Line-height 0.85 (leading-[0.85])
- [x] Body text uses Inter
- [x] Proper weight hierarchy

### Colors ✅
- [x] Near-black for primary text
- [x] Warm-dark for secondary text
- [x] Wise Green for CTAs only
- [x] Dark Green for button text
- [x] Light Mint for badges
- [x] Light Surface for alternating sections

### Components ✅
- [x] Pill buttons (9999px)
- [x] 30px card radius
- [x] Ring shadows only
- [x] Scale hover animations
- [x] Proper padding

### Layout ✅
- [x] Consistent section padding
- [x] Max-width containers
- [x] Proper spacing scale
- [x] Responsive breakpoints

### Animations ✅
- [x] Scale(1.05) on hover
- [x] Scale(0.95) on active
- [x] 200ms transitions
- [x] Smooth interactions

---

## 📊 Before/After Summary

| Element | Before | After |
|---------|--------|-------|
| Hero BG | Dark gradient | White canvas |
| H1 Size | text-4xl/6xl | text-5xl/7xl |
| Line Height | 0.9 | 0.85 (tighter) |
| Button Radius | Generic | 9999px (pill) |
| Card Radius | 8px | 30px |
| Hover Effect | Color change | Scale(1.05) |
| Results BG | Gradient | Solid Wise Green |
| Typography | Generic | Wise Sans 900 |
| Shadows | Multiple | Ring only |
| Badge | None | Light Mint pill |

---

## ✨ Key Improvements

1. **Typography:** Ultra-bold display headings with 0.85 line-height
2. **Buttons:** Physical scale animations instead of color changes
3. **Colors:** Wise Green used strategically (not everywhere)
4. **Cards:** Larger 30px radius for modern feel
5. **Spacing:** Consistent 8px-based system
6. **Results:** Bold Wise Green background with dark green text
7. **Badge:** Added "Scientifically validated formula" badge
8. **Consistency:** Matches homepage design perfectly

---

**Result:** The BMR calculator page now perfectly aligns with your Wise-inspired design system while maintaining excellent usability and SEO optimization.

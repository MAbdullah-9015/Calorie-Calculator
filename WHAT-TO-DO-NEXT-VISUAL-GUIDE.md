# "What to Do Next" Section - Visual Guide

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    [Calculate Again Button]                  │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────────────────────────┐
        │     [Border line - gray-100]        │
        └─────────────────────────────────────┘
                              ↓
        ┌─────────────────────────────────────┐
        │      "What to Do Next"              │
        │      (Centered heading)             │
        └─────────────────────────────────────┘
                              ↓
┌──────────────────┬──────────────────┬──────────────────┐
│   Card 1 (Link)  │   Card 2 (Tips)  │   Card 3 (Link)  │
│                  │                  │                  │
│  [Green Icon]    │  [Blue Icon]     │  [Purple Icon]   │
│  BookOpen        │  ClipboardList   │  Scale           │
│                  │                  │                  │
│  Understand      │  Track Your      │  Calculate       │
│  Your Result     │  Calories        │  Your BMR        │
│                  │                  │                  │
│  Learn what...   │  • Use app       │  Discover...     │
│                  │  • Weigh         │                  │
│                  │  • Track 2-4w    │                  │
│                  │                  │                  │
│  [Hover: Scale]  │  [Static]        │  [Hover: Scale]  │
└──────────────────┴──────────────────┴──────────────────┘
                              ↓
        ┌─────────────────────────────────────┐
        │  "Need help? Check our blog..."     │
        │  (Small text with link)             │
        └─────────────────────────────────────┘
```

---

## 🎨 Card Designs

### Card 1: Understand Your Result (Green/Emerald)

```
┌────────────────────────────────────┐
│  ┌──────┐                          │
│  │  📖  │  ← Icon badge (emerald)  │
│  └──────┘                          │
│                                    │
│  Understand Your Result            │
│  (Bold, black)                     │
│                                    │
│  Learn what your calorie numbers   │
│  mean and how to use them          │
│  effectively for your goals.       │
│  (Small, gray)                     │
│                                    │
│  Background: emerald-50 to teal-50 │
│  Border: emerald-100               │
│  Hover: emerald-300 + shadow       │
└────────────────────────────────────┘
```

### Card 2: Track Your Calories (Blue)

```
┌────────────────────────────────────┐
│  ┌──────┐                          │
│  │  📋  │  ← Icon badge (blue)     │
│  └──────┘                          │
│                                    │
│  Track Your Calories               │
│  (Bold, black)                     │
│                                    │
│  Start tracking your daily intake  │
│  to stay on target:                │
│  (Small, gray)                     │
│                                    │
│  • Use a food diary or app         │
│  • Weigh portions for accuracy     │
│  • Track consistently for 2-4 weeks│
│  (Bullet list, small, gray)        │
│                                    │
│  Background: blue-50 to indigo-50  │
│  Border: blue-100                  │
│  No hover (static)                 │
└────────────────────────────────────┘
```

### Card 3: Calculate Your BMR (Purple)

```
┌────────────────────────────────────┐
│  ┌──────┐                          │
│  │  ⚖️  │  ← Icon badge (purple)   │
│  └──────┘                          │
│                                    │
│  Calculate Your BMR                │
│  (Bold, black)                     │
│                                    │
│  Discover your Basal Metabolic     │
│  Rate—the calories your body       │
│  burns at complete rest.           │
│  (Small, gray)                     │
│                                    │
│  Background: purple-50 to pink-50  │
│  Border: purple-100                │
│  Hover: purple-300 + shadow        │
└────────────────────────────────────┘
```

---

## 🎬 Animation Sequence

### Initial State (Hidden)
```
opacity: 0
transform: translateY(16px)  // 4 = 16px
```

### After 300ms Delay
```
Transition starts:
- Duration: 700ms
- Easing: ease-out
```

### Final State (Visible)
```
opacity: 1
transform: translateY(0)
```

### Timeline
```
0ms     → Component mounts (hidden)
300ms   → Animation starts
1000ms  → Animation complete (visible)
```

---

## 🎨 Color Palette

### Card 1 (Green/Emerald)
```css
Background: from-emerald-50 to-teal-50
Border: emerald-100
Border Hover: emerald-300
Icon Background: emerald-500
Icon Color: white
Text Hover: emerald-700
```

### Card 2 (Blue)
```css
Background: from-blue-50 to-indigo-50
Border: blue-100
Icon Background: blue-500
Icon Color: white
Bullet Color: blue-500
```

### Card 3 (Purple)
```css
Background: from-purple-50 to-pink-50
Border: purple-100
Border Hover: purple-300
Icon Background: purple-500
Icon Color: white
Text Hover: purple-700
```

---

## 📏 Spacing & Sizing

### Section
```css
margin-top: 32px (mt-8)
padding-top: 32px (pt-8)
border-top: 2px solid gray-100
```

### Heading
```css
font-size: 20px (text-xl)
font-weight: bold
margin-bottom: 24px (mb-6)
text-align: center
```

### Grid
```css
display: grid
grid-template-columns: 1 (mobile)
grid-template-columns: 3 (md+)
gap: 16px (gap-4)
```

### Cards
```css
padding: 20px (p-5)
border-radius: 12px (rounded-xl)
border-width: 2px
```

### Icon Badges
```css
width: 48px (w-12)
height: 48px (h-12)
border-radius: 9999px (rounded-full)
margin-bottom: 16px (mb-4)
```

### Icons
```css
width: 24px (w-6)
height: 24px (h-6)
```

---

## 🖱️ Interactive States

### Card 1 & 3 (Links)

#### Default
```css
border: 2px solid [color]-100
background: gradient
cursor: pointer
```

#### Hover
```css
border: 2px solid [color]-300
box-shadow: large
icon: scale(1.1)
text: [color]-700
transition: 200ms
```

#### Active
```css
(Standard link behavior)
```

### Card 2 (Static)

#### Default
```css
border: 2px solid blue-100
background: gradient
cursor: default
```

#### No Hover
```css
(No hover effects)
```

---

## 📱 Responsive Behavior

### Mobile (<768px)
```
┌─────────────────┐
│    Card 1       │
├─────────────────┤
│    Card 2       │
├─────────────────┤
│    Card 3       │
└─────────────────┘

- Stacks vertically
- Full width cards
- Same padding
- Same content
```

### Tablet/Desktop (≥768px)
```
┌──────┬──────┬──────┐
│Card 1│Card 2│Card 3│
└──────┴──────┴──────┘

- 3 columns
- Equal width
- Same height
- Aligned tops
```

---

## 🎯 Visual Hierarchy

### 1. Heading
- Largest text (text-xl)
- Bold weight
- Centered
- Black color

### 2. Card Titles
- Bold weight
- Black color
- Prominent

### 3. Card Descriptions
- Small text (text-sm)
- Gray color
- Leading relaxed

### 4. Icons
- Large (48px badge)
- Colored backgrounds
- White icons
- Top of each card

### 5. Footer Text
- Smallest (text-sm)
- Gray color
- Centered
- Link in emerald

---

## ✨ Polish Details

### Transitions
```css
All interactive elements:
- transition-all
- duration-200ms
- ease-out

Section appearance:
- transition-all
- duration-700ms
- ease-out
```

### Shadows
```css
Card hover:
- shadow-lg
- Subtle elevation
```

### Borders
```css
Section top:
- 2px solid
- gray-100

Cards:
- 2px solid
- Color-specific
```

### Gradients
```css
All cards:
- from-[color]-50
- to-[color]-50
- Subtle, not bold
```

---

## 🎨 Design Principles

### Consistency
- Matches existing calculator design
- Same rounded corners
- Same color palette
- Same spacing scale

### Clarity
- Clear card titles
- Descriptive text
- Obvious links
- Actionable tips

### Hierarchy
- Visual weight guides eye
- Icons draw attention
- Colors differentiate cards
- Spacing creates rhythm

### Feedback
- Hover states clear
- Links obvious
- Interactive elements respond
- Smooth animations

---

## 📊 Comparison with Existing Design

### Similarities
✅ Rounded corners (rounded-xl)
✅ Gradient backgrounds
✅ Icon badges
✅ Border styling
✅ Color palette
✅ Typography scale
✅ Spacing system

### Differences
- 3-card grid (new pattern)
- Horizontal layout (vs vertical)
- Mixed static/link cards
- Bullet list in card
- Border-top separator

---

## 🎓 Design Rationale

### Why 3 Cards?
- Balanced layout
- Not overwhelming
- Clear choices
- Fits screen width

### Why These Colors?
- Green: Educational (learn)
- Blue: Practical (track)
- Purple: Related tool (BMR)

### Why This Order?
1. Learn (understand first)
2. Act (track calories)
3. Explore (related tool)

### Why Fade-in?
- Smooth appearance
- Not jarring
- Professional feel
- Draws attention naturally

---

**Visual Design:** ✅ Consistent with site
**Animation:** ✅ Smooth and professional
**Responsive:** ✅ Works on all devices
**Accessibility:** ✅ Semantic HTML, proper contrast

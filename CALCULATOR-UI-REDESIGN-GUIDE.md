# Calculator UI Redesign - Complete Guide

## 🎯 Objective
Redesign all 4 calculators with clean, professional, standard UI including:
- Modern form components
- Professional steppers
- Circular pie charts for results
- Smooth animations
- Consistent design system

---

## ✅ Components Created

### 1. CircularChart.tsx
**Location:** `src/components/ui/CircularChart.tsx`

**Features:**
- Animated circular progress chart
- Displays percentage with label and value
- Customizable size, color, stroke width
- Uses Framer Motion for smooth animations
- Perfect for showing calorie breakdowns

**Usage:**
```tsx
<CircularChart
  percentage={75}
  label="Daily Calories"
  value="2,000 kcal"
  color="#9fe870"
  size={160}
  strokeWidth={12}
/>
```

---

### 2. FormComponents.tsx
**Location:** `src/components/ui/FormComponents.tsx`

**Components:**

#### FormInput
- Clean input with label
- Error handling
- Optional suffix (e.g., "kg", "cm")
- Min/max validation
- Consistent styling

#### FormSelect
- Dropdown with label
- Error handling
- Option descriptions
- Consistent styling

#### FormButtonGroup
- Button group for multiple choice
- 2 or 3 column grid
- Active state with Wise Green
- Hover animations (scale)
- Icons support

**Usage:**
```tsx
<FormInput
  label="Age (years)"
  value={age}
  onChange={setAge}
  error={errors.age}
  min={15}
  max={80}
  suffix="years"
/>

<FormButtonGroup
  label="Gender"
  value={gender}
  onChange={setGender}
  options={[
    { value: 'male', label: 'Male', icon: <span>👨</span> },
    { value: 'female', label: 'Female', icon: <span>👩</span> }
  ]}
/>
```

---

### 3. Stepper.tsx
**Location:** `src/components/ui/Stepper.tsx`

**Features:**
- Clean horizontal stepper
- Icons for each step
- Animated progress line
- Check marks for completed steps
- Active state highlighting
- Responsive design

**Usage:**
```tsx
<Stepper
  steps={[
    { number: 1, label: 'Basic Info', icon: User },
    { number: 2, label: 'Measurements', icon: Ruler },
    { number: 3, label: 'Activity', icon: Activity }
  ]}
  currentStep={2}
  completed={false}
/>
```

---

### 4. ResultCards.tsx
**Location:** `src/components/ui/ResultCards.tsx`

**Components:**

#### ResultCard
- Primary result display
- Icon with colored background
- Title, value, subtitle
- Multiple variants (primary, secondary, success, warning, danger)
- Fade-in animation with delay

#### GoalCard
- Goal-specific result card
- Icon, title, subtitle, value
- Highlighted state for recommended option
- Hover effects
- Staggered animations

**Usage:**
```tsx
<ResultCard
  title="Your TDEE"
  value="2,500 kcal"
  subtitle="Total Daily Energy Expenditure"
  icon={Zap}
  variant="primary"
  delay={0}
/>

<GoalCard
  title="Moderate Weight Loss"
  subtitle="600 kcal deficit"
  value="1,900 kcal"
  icon={TrendingDown}
  iconColor="text-brand-wise-green"
  bgColor="bg-brand-light-mint"
  highlighted={true}
  delay={0.1}
/>
```

---

## 🎨 Design System Compliance

### Colors
- **Primary:** `brand-wise-green` (#9fe870)
- **Text:** `brand-near-black` (#0e0f0c)
- **Secondary:** `brand-warm-dark` (#454745)
- **Surface:** `brand-light-surface` (#e8ebe6)
- **Error:** `brand-danger` (#d03238)

### Typography
- **Labels:** `label` class (semibold, warm-dark)
- **Headings:** `font-bold text-brand-near-black`
- **Body:** `text-brand-warm-dark`
- **Values:** `font-black text-brand-near-black`

### Spacing
- **Form fields:** `space-y-6` (24px)
- **Card padding:** `p-6` or `p-8`
- **Grid gaps:** `gap-3` or `gap-4`

### Animations
- **Duration:** 200-700ms
- **Easing:** ease-out
- **Hover scale:** 1.05
- **Active scale:** 0.95

---

## 📋 Calculator Redesign Checklist

### Homepage Calculator (Calculator.tsx)
- [x] Import new components
- [x] Add Stepper component
- [x] Update Step 1 (Basic Info) with FormButtonGroup and FormInput
- [x] Update Step 2 (Measurements) with FormInput
- [ ] Update Step 3 (Activity) with FormSelect
- [ ] Redesign Results section with ResultCard and GoalCard
- [ ] Add CircularChart for calorie breakdown
- [ ] Update navigation buttons
- [ ] Test all functionality

### BMR Calculator
- [ ] Import new components
- [ ] Add single-step form with FormComponents
- [ ] Redesign results with ResultCard
- [ ] Add CircularChart showing BMR breakdown
- [ ] Update styling to match design system
- [ ] Test functionality

### TDEE Calculator
- [ ] Import new components
- [ ] Add single-step form with FormComponents
- [ ] Redesign results with ResultCard and GoalCard
- [ ] Add CircularChart showing TDEE breakdown
- [ ] Update calorie targets table
- [ ] Test functionality

### Calorie Deficit Calculator
- [ ] Import new components
- [ ] Add form with FormComponents
- [ ] Redesign results with ResultCard
- [ ] Add CircularChart showing deficit visualization
- [ ] Update goal cards
- [ ] Test functionality

---

## 🎯 Results Section Improvements

### Current Issues:
- Plain text results
- No visual hierarchy
- Hard to compare values
- Not engaging

### New Design:

#### Main Result Card
```tsx
<ResultCard
  title="Your Total Daily Energy Expenditure"
  value="2,500 kcal"
  subtitle="Maintenance calories"
  icon={Zap}
  variant="primary"
/>
```

#### Circular Charts Section
```tsx
<div className="grid grid-cols-2 md:grid-cols-3 gap-6">
  <CircularChart
    percentage={40}
    label="BMR"
    value="1,500 kcal"
    color="#9fe870"
  />
  <CircularChart
    percentage={30}
    label="Activity"
    value="750 kcal"
    color="#3e9f8d"
  />
  <CircularChart
    percentage={30}
    label="Thermic Effect"
    value="250 kcal"
    color="#6ea84f"
  />
</div>
```

#### Goal Cards
```tsx
<div className="space-y-3">
  <GoalCard
    title="Moderate Weight Loss"
    subtitle="600 kcal deficit (NHS)"
    value="1,900 kcal"
    icon={TrendingDown}
    iconColor="text-brand-wise-green"
    bgColor="bg-brand-light-mint"
    highlighted={true}
  />
  {/* More goal cards... */}
</div>
```

---

## 🚀 Implementation Steps

### Phase 1: Component Setup ✅
1. ✅ Create CircularChart component
2. ✅ Create FormComponents
3. ✅ Create Stepper component
4. ✅ Create ResultCards components

### Phase 2: Homepage Calculator 🔄
1. ✅ Update imports
2. ✅ Add Stepper
3. ✅ Update Step 1 form
4. ✅ Update Step 2 form
5. ⏳ Update Step 3 form
6. ⏳ Redesign results section
7. ⏳ Add circular charts
8. ⏳ Test and refine

### Phase 3: BMR Calculator ⏳
1. Import components
2. Redesign form
3. Redesign results
4. Add circular chart
5. Test

### Phase 4: TDEE Calculator ⏳
1. Import components
2. Redesign form
3. Redesign results
4. Add circular charts
5. Test

### Phase 5: Calorie Deficit Calculator ⏳
1. Import components
2. Redesign form
3. Redesign results
4. Add circular charts
5. Test

---

## 📱 Responsive Design

### Mobile (<768px)
- Single column layout
- Stacked form fields
- Full-width buttons
- Smaller circular charts (120px)
- Vertical stepper labels

### Tablet (768-1024px)
- 2-column grids where appropriate
- Medium circular charts (140px)
- Comfortable spacing

### Desktop (>1024px)
- 3-column grids for charts
- Large circular charts (160px)
- Optimal spacing
- Side-by-side comparisons

---

## 🎨 Visual Examples

### Form Before:
```
[Old gray input boxes]
[Plain select dropdowns]
[Basic radio buttons]
```

### Form After:
```
┌─────────────────────────────────┐
│ Gender                          │
│ ┌──────────┐ ┌──────────┐      │
│ │ 👨 Male  │ │ 👩 Female│      │
│ │ [Active] │ │          │      │
│ └──────────┘ └──────────┘      │
│                                 │
│ Age (years)                     │
│ ┌─────────────────────────┐    │
│ │ 30              │ years │    │
│ └─────────────────────────┘    │
└─────────────────────────────────┘
```

### Results Before:
```
TDEE: 2500 kcal
BMR: 1500 kcal
Weight Loss: 1900 kcal
```

### Results After:
```
┌─────────────────────────────────┐
│ ⚡ Your TDEE                    │
│ 2,500 kcal                      │
│ Total Daily Energy Expenditure  │
└─────────────────────────────────┘

    ◯ 40%        ◯ 30%        ◯ 30%
    BMR          Activity     Thermic
    1,500 kcal   750 kcal     250 kcal

┌─────────────────────────────────┐
│ ↓ Moderate Weight Loss          │
│ 600 kcal deficit (NHS)          │
│                      1,900 kcal │
│                    [Recommended]│
└─────────────────────────────────┘
```

---

## 🧪 Testing Checklist

### Functionality
- [ ] All form inputs work
- [ ] Validation shows errors
- [ ] Stepper progresses correctly
- [ ] Results calculate accurately
- [ ] Circular charts animate
- [ ] Buttons respond to clicks
- [ ] Unit switching works

### Design
- [ ] Consistent spacing
- [ ] Proper colors
- [ ] Smooth animations
- [ ] Responsive on mobile
- [ ] Readable text
- [ ] Accessible contrast

### Performance
- [ ] Fast load time
- [ ] Smooth animations (60fps)
- [ ] No layout shift
- [ ] Efficient re-renders

---

## 📚 Documentation

### For Developers
- Component props documented
- Usage examples provided
- TypeScript types defined
- Design system followed

### For Users
- Clear labels
- Helpful placeholders
- Error messages
- Visual feedback

---

## 🎯 Success Metrics

### User Experience
- Faster form completion
- Clearer results understanding
- Better engagement
- Lower bounce rate

### Visual Quality
- Professional appearance
- Consistent design
- Modern aesthetics
- Brand alignment

---

## 🔄 Next Steps

1. **Complete Homepage Calculator redesign**
   - Finish Step 3 form
   - Redesign results section
   - Add circular charts
   - Test thoroughly

2. **Redesign BMR Calculator**
   - Apply new components
   - Add circular chart
   - Test

3. **Redesign TDEE Calculator**
   - Apply new components
   - Add circular charts
   - Test

4. **Redesign Calorie Deficit Calculator**
   - Apply new components
   - Add circular charts
   - Test

5. **Final Polish**
   - Cross-browser testing
   - Mobile testing
   - Performance optimization
   - Accessibility audit

---

**Status:** 🔄 In Progress
**Completion:** ~30% (Components created, homepage calculator partially updated)
**Next:** Complete homepage calculator redesign, then move to other calculators

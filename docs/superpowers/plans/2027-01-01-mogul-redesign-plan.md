# Blue Mogul Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform Blue Mogul's website from generic MSP to bold, dark, tech-forward design using Minimal Brutalist structure + Terminal Noir colors.

**Architecture:** CSS custom property-based theming with Tailwind. Dark theme via CSS variables in index.css. Components updated progressively from global (Navbar, Footer) to page-level (Home).

**Tech Stack:** React 18 + Vite + Tailwind CSS + Framer Motion + Lucide React

**Spec:** `docs/superpowers/specs/2027-01-01-mogul-redesign-design.md`

---

## Task 1: Update Tailwind Config & CSS Variables

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `client/src/index.css`

**Interfaces:**
- Produces: New CSS custom properties for dark theme colors

- [ ] **Step 1: Update tailwind.config.ts with new color palette**

Add Terminal Noir colors to the theme:
```typescript
colors: {
  background: "#0a0a0a",
  surface: "#141414",
  border: "#2a2a2a",
  accent: {
    DEFAULT: "#00ff88",
    hover: "#00cc6a",
  },
  // ... existing colors mapped to new scheme
}
```

- [ ] **Step 2: Update index.css with CSS variables for dark theme**

```css
:root {
  --background: 0 0% 4%;      /* #0a0a0a */
  --foreground: 0 0% 96%;     /* #f5f5f5 */
  --surface: 0 0% 8%;         /* #141414 */
  --border: 0 0% 16%;          /* #2a2a2a */
  --accent: 145 100% 50%;     /* #00ff88 */
  --muted: 0 0% 53%;          /* #888888 */
  --primary: 145 100% 50%;    /* #00ff88 */
  --primary-foreground: 0 0% 4%; /* #0a0a0a */
}
```

- [ ] **Step 3: Add body dark mode default in index.css**

```css
body {
  background-color: #0a0a0a;
  color: #f5f5f5;
}
```

- [ ] **Step 4: Verify build passes**

Run: `npm run build` in client directory
Expected: Clean build with new CSS variables

---

## Task 2: Update Navbar Component

**Files:**
- Modify: `client/src/components/layout/Navbar.tsx`

**Interfaces:**
- Consumes: CSS variables from Task 1
- Produces: Dark-themed navbar with green accent CTA

- [ ] **Step 1: Add dark background to scrolled state**

Change scrolled state to dark solid:
```tsx
scrolled
  ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a] py-3"
  : "bg-transparent py-5"
```

- [ ] **Step 2: Update logo styling**

Change shield background to green accent:
```tsx
<div className="p-2 bg-accent rounded-lg text-black group-hover:bg-accent-hover transition-colors">
```

- [ ] **Step 3: Update nav link colors**

- Default text: `#888888` (muted)
- Hover: `#00ff88` (accent)
- Active: `#f5f5f5` with accent underline

- [ ] **Step 4: Update CTA button to accent style**

```tsx
<Button className="bg-accent text-black hover:bg-accent-hover font-semibold shadow-lg shadow-accent/20">
  Client Portal
</Button>
```

- [ ] **Step 5: Verify Navbar renders correctly**

Run dev server, check navbar at top and mobile menu

---

## Task 3: Update Footer Component

**Files:**
- Modify: `client/src/components/layout/Footer.tsx`

**Interfaces:**
- Consumes: CSS variables from Task 1
- Produces: Dark footer with asymmetric brutalist grid

- [ ] **Step 1: Add dark background and border**

```tsx
<footer className="bg-[#0a0a0a] border-t border-[#2a2a2a]">
```

- [ ] **Step 2: Use muted color for secondary text**

```tsx
<span className="text-[#888888]">
```

- [ ] **Step 3: Add accent hover to links**

```tsx
className="text-[#f5f5f5] hover:text-accent transition-colors"
```

---

## Task 4: Redesign Home Page - Hero Section

**Files:**
- Modify: `client/src/pages/Home.tsx`

**Interfaces:**
- Consumes: CSS variables, new color tokens
- Produces: Dark hero with massive typography, terminal-style stats

- [ ] **Step 1: Update hero background**

```tsx
<section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#0a0a0a]">
```

- [ ] **Step 2: Remove background image overlay**

Replace with subtle grid pattern:
```tsx
<div className="absolute inset-0 opacity-5">
  {/* Subtle grid pattern via CSS or SVG */}
</div>
```

- [ ] **Step 3: Update hero text colors**

- Badge: `#00ff88` text on dark background
- H1: `#f5f5f5` (off-white), massive font (60-80px)
- Subtitle: `#888888` (muted gray)
- Change highlight from blue to accent green

- [ ] **Step 4: Update CTA button to accent**

```tsx
<Button className="bg-accent text-black hover:bg-accent-hover text-lg h-14 px-8 font-bold shadow-xl shadow-accent/20">
```

- [ ] **Step 5: Hide or replace decorative image**

For brutalist style, remove the side image or replace with geometric element

- [ ] **Step 6: Test hero section**

Run dev server, verify dark theme and typography

---

## Task 5: Update Stats Section

**Files:**
- Modify: `client/src/pages/Home.tsx` (Stats section)

- [ ] **Step 1: Update stats background**

```tsx
<section className="bg-[#141414] py-12 border-y border-[#2a2a2a]">
```

- [ ] **Step 2: Add terminal-style formatting**

Add monospace font for numbers:
```tsx
<div className="text-4xl font-mono font-bold font-display mb-1">
```

- [ ] **Step 3: Update stat icon color to accent**

```tsx
<stat.icon className="w-8 h-8 mx-auto mb-3 text-accent" />
```

---

## Task 6: Update Services Section

**Files:**
- Modify: `client/src/pages/Home.tsx` (Services section)

- [ ] **Step 1: Update section background**

```tsx
<section className="py-24 bg-[#0a0a0a]">
```

- [ ] **Step 2: Update card styling**

```tsx
<Card className="h-full bg-[#141414] border-[#2a2a2a] hover:border-accent transition-colors group">
```

- [ ] **Step 3: Update icon container**

```tsx
<div className="w-12 h-12 rounded-none bg-accent/10 flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-black transition-colors">
```

- [ ] **Step 4: Update service title and description**

```tsx
<h3 className="text-xl font-bold text-[#f5f5f5] mb-3">
<p className="text-[#888888] leading-relaxed mb-4">
```

---

## Task 7: Update Testimonials Section

**Files:**
- Modify: `client/src/pages/Home.tsx` (Testimonials section)

- [ ] **Step 1: Update section background**

```tsx
<section className="py-24 bg-[#141414]">
```

- [ ] **Step 2: Update testimonial cards**

```tsx
className="bg-[#0a0a0a] p-8 border border-[#2a2a2a]">
```

- [ ] **Step 3: Update text colors**

```tsx
<p className="text-[#f5f5f5] mb-6">  // instead of italic
<div className="font-bold text-[#f5f5f5]">
<div className="text-sm text-[#888888]">
```

---

## Task 8: Update CTA Section

**Files:**
- Modify: `client/src/pages/Home.tsx` (CTA section)

- [ ] **Step 1: Update background**

```tsx
<section className="py-24 bg-accent relative overflow-hidden">
```

- [ ] **Step 2: Update text colors for contrast**

```tsx
<h2 className="text-[#0a0a0a] font-display font-bold">
<p className="text-[#0a0a0a]/80 mb-10">
```

- [ ] **Step 3: Update CTA button to dark**

```tsx
<Button className="h-14 px-8 bg-[#0a0a0a] text-accent hover:bg-[#141414] font-bold text-lg shadow-xl">
```

- [ ] **Step 4: Remove carbon fiber texture overlay**

---

## Task 9: Final Verification & Polish

**Files:**
- Review: All modified files
- Test: Full build and browser verification

- [ ] **Step 1: Run full production build**

Run: `npm run build`
Expected: Clean build with no errors

- [ ] **Step 2: Test in browser**

Start dev server, verify all sections render with dark theme

- [ ] **Step 3: Check mobile responsiveness**

Test navbar mobile menu and responsive layouts

- [ ] **Step 4: Fix any remaining light elements**

Grep for `#3b82f6` (old blue) and `#e2e8f0` (light gray) and replace with accent/dark equivalents

---

## Review Focus

1. **Color consistency** — All sections must use dark palette, no stray light backgrounds
2. **Contrast** — Green accent must be readable against dark backgrounds
3. **Typography** — Massive headings should work on mobile (scaled appropriately)
4. **Accessibility** — Green accent on dark may need careful contrast checks
5. **Motion** — Framer Motion animations should work with new dark color scheme
# "Я, ты, море" Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a single-page travel agency website "Я, ты, море" using a Figma-first hybrid approach.

**Architecture:** Figma design generated via MCP → user review → Next.js 16 App Router implementation using frontend-design skill. Static data via JSON mock files, stub forms with modal confirmation.

**Tech Stack:** Next.js 16, Tailwind CSS, TypeScript, Figma MCP

**Design doc:** `docs/plans/2026-03-09-ya-ty-more-design.md`

---

## Phase 1: Figma Design

### Task 1: Generate full-page Figma design

**Context:** Use `generate_figma_design` MCP tool to create the complete page layout in Figma based on the approved design spec.

**Step 1: Generate design in Figma**

Use `mcp__plugin_figma_figma__generate_figma_design` with a detailed prompt describing all sections:
- Header (top bar + main nav)
- Hero section (full-screen ocean bg, headline, tab form)
- Popular destinations (3 cards)
- Footer

Include references to:
- Color palette: gold #C5A55A, teal #0E8CA4, white #FFFFFF, dark #1A1A2E
- Logo style from `.ai/artefacts/Logo_example.JPG`
- Layout structure from `.ai/artefacts/Header_examle.PNG`
- Reference site style: nadine-tour.ru

**Step 2: Share Figma link with user for review**

Output the Figma file URL and ask user to review and make edits.

**Step 3: Wait for user approval**

User reviews in Figma, makes adjustments. Proceed only after explicit approval.

---

## Phase 2: Project Setup

### Task 2: Initialize Next.js 16 project

**Step 1: Create Next.js project**

Run:
```bash
cd /home/bigmak/VS_code_projects/Zhenya_projects/front_web
npx create-next-app@latest . --typescript --tailwind --eslint --app --turbopack --import-alias "@/*" --use-npm
```

Expected: Next.js 16 project scaffolded with App Router, Tailwind, TypeScript, Turbopack.

**Step 2: Verify project runs**

Run:
```bash
npm run dev
```

Expected: Dev server starts on localhost:3000 without errors.

**Step 3: Initialize git repository**

Run:
```bash
git init
git add .
git commit -m "chore: initialize Next.js 16 project with Tailwind and TypeScript"
```

**Step 4: Configure Tailwind theme with design tokens**

Modify: `tailwind.config.ts`

Add custom colors to theme.extend.colors:
```typescript
colors: {
  gold: '#C5A55A',
  teal: '#0E8CA4',
  dark: '#1A1A2E',
}
```

Add custom font family if needed.

**Step 5: Create mock data file**

Create: `src/data/mock.ts`

```typescript
export const destinations = [
  {
    id: 1,
    name: 'Мальдивы',
    description: 'Райские острова с белоснежными пляжами',
    price: 'от 150 000 ₽',
    image: '/images/maldives.jpg',
  },
  {
    id: 2,
    name: 'Сейшелы',
    description: 'Уединённый отдых среди тропической природы',
    price: 'от 180 000 ₽',
    image: '/images/seychelles.jpg',
  },
  {
    id: 3,
    name: 'Греция',
    description: 'Античная культура и лазурные воды',
    price: 'от 85 000 ₽',
    image: '/images/greece.jpg',
  },
]

export const navLinks = [
  { label: 'О нас', href: '#about' },
  { label: 'Туры', href: '#tours' },
  { label: 'Отели', href: '#hotels' },
  { label: 'Блог', href: '#blog' },
  { label: 'Контакты', href: '#contacts' },
]

export const contacts = {
  phone: '8 (800) XXX-XX-XX',
  email: 'info@ya-ty-more.ru',
  address: 'г. Москва',
  socials: {
    telegram: '#',
    whatsapp: '#',
    instagram: '#',
  },
}
```

**Step 6: Add placeholder images**

Create: `public/images/` directory.

Download or place placeholder ocean/travel photos from freepik.com for:
- `hero-bg.jpg` — морской фон для Hero
- `maldives.jpg` — Мальдивы
- `seychelles.jpg` — Сейшелы
- `greece.jpg` — Греция

Copy logo from `.ai/artefacts/Logo_example.JPG` to `public/images/logo.jpg`.

**Step 7: Commit setup**

```bash
git add .
git commit -m "chore: add Tailwind theme tokens, mock data, and placeholder images"
```

---

## Phase 3: Implementation (from Figma)

### Task 3: Implement Header component

**Files:**
- Create: `src/components/TopBar.tsx`
- Create: `src/components/Header.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Get design context from Figma**

Use `mcp__plugin_figma_figma__get_design_context` for the Header node from the generated Figma file.

**Step 2: Implement TopBar**

Create `src/components/TopBar.tsx` — thin bar with phone, email, social icons.

**Step 3: Implement Header**

Create `src/components/Header.tsx` — logo, nav links, CTA button. Fixed position, transparent bg that becomes white on scroll (useEffect + scroll listener).

**Step 4: Wire into layout**

Modify `src/app/layout.tsx` to include TopBar and Header.

**Step 5: Verify in browser**

Run dev server, check header renders correctly, scroll behavior works.

**Step 6: Commit**

```bash
git add src/components/TopBar.tsx src/components/Header.tsx src/app/layout.tsx
git commit -m "feat: add Header with top bar, navigation, and scroll effect"
```

---

### Task 4: Implement Hero Section

**Files:**
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/TourSearchForm.tsx`
- Create: `src/components/Modal.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Get design context from Figma**

Use `get_design_context` for the Hero section node.

**Step 2: Implement HeroSection**

Full-viewport section with background image, overlay, headline "ВАШЕ ПРИКЛЮЧЕНИЕ НАЧИНАЕТСЯ ЗДЕСЬ", subtitle.

**Step 3: Implement TourSearchForm**

Tabbed form (3 tabs), fields per tab (country, dates, guests, budget), submit button. On submit → open Modal.

**Step 4: Implement Modal**

Reusable modal component. Shows "Заявка принята! Мы свяжемся с вами в ближайшее время." with close button.

**Step 5: Wire into page**

Modify `src/app/page.tsx` to render HeroSection.

**Step 6: Verify in browser**

Check hero renders full-screen, form tabs work, submit shows modal.

**Step 7: Commit**

```bash
git add src/components/HeroSection.tsx src/components/TourSearchForm.tsx src/components/Modal.tsx src/app/page.tsx
git commit -m "feat: add Hero section with tabbed tour search form and modal stub"
```

---

### Task 5: Implement Destinations Section

**Files:**
- Create: `src/components/DestinationCard.tsx`
- Create: `src/components/DestinationsSection.tsx`
- Modify: `src/app/page.tsx`

**Step 1: Get design context from Figma**

Use `get_design_context` for the destinations section node.

**Step 2: Implement DestinationCard**

Card component: image, destination name, description, price badge.

**Step 3: Implement DestinationsSection**

Section with heading + 3 cards grid using mock data.

**Step 4: Wire into page**

Add DestinationsSection to `src/app/page.tsx`.

**Step 5: Verify in browser**

Check cards render with images, responsive layout.

**Step 6: Commit**

```bash
git add src/components/DestinationCard.tsx src/components/DestinationsSection.tsx src/app/page.tsx
git commit -m "feat: add popular destinations section with cards"
```

---

### Task 6: Implement Footer

**Files:**
- Create: `src/components/Footer.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Get design context from Figma**

Use `get_design_context` for the Footer node.

**Step 2: Implement Footer**

Logo, nav links (duplicate), contacts, social icons, copyright.

**Step 3: Wire into layout**

Add Footer to `src/app/layout.tsx`.

**Step 4: Verify in browser**

Check footer renders, links scroll to sections (smooth scroll).

**Step 5: Commit**

```bash
git add src/components/Footer.tsx src/app/layout.tsx
git commit -m "feat: add Footer with contacts and navigation"
```

---

## Phase 4: Polish & Connect

### Task 7: Add smooth scroll and responsive design

**Files:**
- Modify: `src/app/globals.css`
- Modify: various components as needed

**Step 1: Add smooth scroll behavior**

Add `scroll-behavior: smooth` to `html` in globals.css.

**Step 2: Test responsive breakpoints**

Verify all sections work on mobile (375px), tablet (768px), desktop (1280px+).

**Step 3: Fix any responsive issues**

Adjust Tailwind responsive classes as needed.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: add smooth scroll and fix responsive layout"
```

---

### Task 8: Code Connect (Figma ↔ Code)

**Step 1: Map components**

Use `mcp__plugin_figma_figma__add_code_connect_map` to link:
- Header Figma component → `src/components/Header.tsx`
- HeroSection → `src/components/HeroSection.tsx`
- DestinationCard → `src/components/DestinationCard.tsx`
- Footer → `src/components/Footer.tsx`

**Step 2: Verify mappings**

Use `get_code_connect_map` to confirm all mappings are correct.

**Step 3: Commit**

```bash
git add -A
git commit -m "chore: add Figma Code Connect mappings"
```

---

## Task Summary

| # | Task | Phase | Dependencies |
|---|------|-------|-------------|
| 1 | Generate Figma design | Design | None |
| 2 | Initialize Next.js 16 project | Setup | Task 1 approved |
| 3 | Implement Header | Code | Task 2 |
| 4 | Implement Hero Section | Code | Task 2 |
| 5 | Implement Destinations | Code | Task 2 |
| 6 | Implement Footer | Code | Task 2 |
| 7 | Responsive polish | Polish | Tasks 3-6 |
| 8 | Code Connect | Connect | Tasks 3-6 |

# Project Overview
**Preces** is a minimalist, modern reconstruction of the traditional "Prayers of St. Bridget" (The Fifteen Oos) website. It is built using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS 4**.

The application features a "Reels-style" vertical slider experience where each prayer occupies a full viewport height (`100dvh`) and snaps into place during scrolling. The design focuses on elegant typography (using the **Lora** serif font), ample whitespace, and high readability in both light and dark modes.

## Core Technologies
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 (Beta/V4 features like `@theme` and `@variant`)
- **Typography:** Google Fonts via `next/font` (Lora for serif, Inter for sans-serif)

## Architecture
- **`src/data/prayers.ts`**: Contains the English text for the 15 prayers and the conclusion, structured as an array of objects for clean separation of content and UI.
- **`src/app/page.tsx`**: The main entry point that maps through the prayer data and renders them as full-page snapping sections.
- **`src/app/globals.css`**: Configures the Tailwind theme, custom utilities (like `hide-scrollbar`), and automatic dark mode support via system media queries.

# Building and Running
The project uses standard `npm` scripts for development and deployment.

- **Start Development Server:**
  ```bash
  npm run dev
  ```
- **Build for Production:**
  ```bash
  npm run build
  ```
- **Run Production Server:**
  ```bash
  npm start
  ```
- **Linting:**
  ```bash
  npm run lint
  ```

# Development Conventions
- **Minimalist UI:** Maintain a clean, distraction-free aesthetic with high-contrast typography and no unnecessary decorative elements.
- **Full-Page Experience:** Every primary section (Intro, Prayers, Footer) must occupy exactly `100dvh` and use CSS Scroll Snap (`snap-start`, `snap-always`) for a high-quality vertical navigation experience.
- **Dark Mode:** Support is automatic via the `@variant dark (@media (prefers-color-scheme: dark))` directive in `globals.css`. Do not add manual theme switchers unless requested.
- **Responsive Design:** Ensure font sizes and internal scrolling behavior accommodate all screen sizes, particularly long prayers on mobile devices.
- **Component Pattern:** Keep content logic in `src/data` and presentation logic in `src/app` or `src/components`.

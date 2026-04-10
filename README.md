# Preces

**Preces** is a modern, minimalist reconstruction of the traditional "Prayers of St. Bridget" (The Fifteen Oos). This project transforms the classical prayer-book experience into a focused, distraction-free digital format optimized for both mobile and desktop.

## Features

- **"Reels-style" Vertical Slider:** Each prayer occupies a full viewport height (`100dvh`) and snaps into place for a focused, meditative reading experience.
- **Minimalist Aesthetic:** Clean typography using the **Lora** serif font, generous whitespace, and a high-contrast grayscale palette.
- **Automatic Dark Mode:** Seamlessly adapts to your system's light or dark mode preference without any manual configuration.
- **Mobile-First Design:** Optimized for touch and small screens, including internal scrolling for longer prayers and adaptive font sizes.
- **Modern Tech Stack:** Built with **Next.js 15+ (App Router)**, **TypeScript**, and **Tailwind CSS 4**.

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/corneliusventi/preces.git
   cd preces
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/page.tsx`: Main application logic and snappy slider layout.
- `src/data/prayers.ts`: Structured English text for the 15 prayers and conclusion.
- `src/app/globals.css`: Tailwind 4 configuration and custom typography.

## License

This project's code is available under the MIT License. The text of the prayers is public domain.

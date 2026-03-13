# AI-Powered Data Analytics Pitch Deck

This project is a full-screen presentation-style website built with React, TypeScript, Vite, and Tailwind CSS. It is designed for live presentation and verbal narration, with cinematic video backgrounds, keyboard navigation, fullscreen support, and a dark liquid-glass visual system.

## Website Overview

The website presents a 5-slide pitch deck for an AI-powered data analytics concept.

Slides included:

1. Cover Slide
2. Intro Slide
3. Analytics Slide
4. Quote Slide
5. Outro / Contact Slide

## Main Features

- Full-screen presentation experience
- Keyboard navigation for live presenting
- Fullscreen toggle support
- Smooth slide transitions with fade and scale effects
- Auto-hiding presentation controls
- HLS video backgrounds using hls.js
- Lucide icons and custom social SVG icons
- Responsive clamp-based typography
- Percentage-based spacing for screen adaptability
- Dark visual theme with liquid-glass UI styling

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- hls.js
- lucide-react

## Presentation Controls

- Right Arrow / Down Arrow / Space: Next slide
- Left Arrow / Up Arrow: Previous slide
- F: Toggle fullscreen
- Escape: Exit fullscreen

## Project Structure

```text
src/
  components/
    DeckLogo.tsx
    Presentation.tsx
    VideoBackground.tsx
  slides/
    AnalyticsSlide.tsx
    CoverSlide.tsx
    IntroSlide.tsx
    OutroSlide.tsx
    QuoteSlide.tsx
  App.tsx
  index.css
  main.tsx
```

## Run The Website

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Slide Summary

### 1. Cover Slide

Introduces the pitch deck with the title "AI-Powered Data Analytics", subtitle "Unlocking Business Potential", author credit, and year.

### 2. Intro Slide

Explains the rise of AI in data analytics using market growth text, key statistics, and a mini line graph.

### 3. Analytics Slide

Highlights product and business value using five glass-style feature cards.

### 4. Quote Slide

Shows a centered quote by Andrew Ng for emphasis and pacing during the presentation.

### 5. Outro / Contact Slide

Ends the deck with a call to action and contact information.

## Screenshot Template

Use this section as a template for adding screenshots of the website later.

### Example Screenshot Block

```md
## Screenshots

### Cover Slide
![Cover Slide](./screenshots/cover-slide.png)

### Intro Slide
![Intro Slide](./screenshots/intro-slide.png)

### Analytics Slide
![Analytics Slide](./screenshots/analytics-slide.png)

### Quote Slide
![Quote Slide](./screenshots/quote-slide.png)

### Outro Slide
![Outro Slide](./screenshots/outro-slide.png)
```

### Ready-To-Fill Screenshot Section

## Screenshots

### Cover Slide
Add screenshot here:

```md
![Cover Slide](./screenshots/cover-slide.png)
```

### Intro Slide
Add screenshot here:

```md
![Intro Slide](./screenshots/intro-slide.png)
```

### Analytics Slide
Add screenshot here:

```md
![Analytics Slide](./screenshots/analytics-slide.png)
```

### Quote Slide
Add screenshot here:

```md
![Quote Slide](./screenshots/quote-slide.png)
```

### Outro Slide
Add screenshot here:

```md
![Outro Slide](./screenshots/outro-slide.png)
```

## Notes

- If you want to add actual screenshots, create a `screenshots` folder in the project root and place your images there.
- Recommended file names:
  - `cover-slide.png`
  - `intro-slide.png`
  - `analytics-slide.png`
  - `quote-slide.png`
  - `outro-slide.png`

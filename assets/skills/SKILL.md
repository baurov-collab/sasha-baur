# SCROLL ANIMATION PORTFOLIO — SKILL.md
# Based on: Adrien Ninet workflow (Nano Banana + Kling + Claude Code)

## Project Overview
Single-page scroll-driven portfolio for Sasha Baur — Lead AI Specialist & Multimedia Artist at Tavrida.ART.
Stack: Vanilla HTML + CSS + JS. No frameworks. No build tools. Deploy: GitHub Pages.

---

## Core Concept
Video clips play in sync with scroll position.
Each section = one video clip + text overlay.
Scroll down = video progresses. Stop scrolling = video pauses.

---

## Technical Architecture

### Scroll-Driven Video Playback
```js
// Core pattern — DO NOT deviate from this
window.addEventListener('scroll', () => {
  const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  video.currentTime = scrollProgress * video.duration;
});
```

### Section Structure
Each section occupies 100vh minimum.
Video is position: fixed, 100vw × 100vh, object-fit: cover, z-index: 0.
Text content is position: relative, z-index: 10.
Overlay: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6)).

### Scroll Container
```css
body {
  height: 600vh; /* total scroll distance = controls video playback speed */
}
.sticky-container {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}
```

---

## Typography System

### Fonts (load from Google Fonts)
- Display: Barlow Condensed 700/900 — headlines, hero
- Body: DM Sans 300/400 — paragraphs, labels
- Mono: DM Mono — tags, counters, metadata

### Scale
- Hero title: clamp(60px, 12vw, 160px), font-weight: 900, uppercase
- Section title: clamp(40px, 7vw, 100px), font-weight: 700
- Body: 15–16px, line-height: 1.6
- Label/meta: 11px, DM Mono, uppercase, letter-spacing: 0.15em

---

## Color System
```css
:root {
  --bg: #000000;
  --text: #ffffff;
  --accent: #ffffff;
  --muted: rgba(255,255,255,0.5);
  --overlay: rgba(0,0,0,0.5);
}
```

---

## Page Structure (sections in order)

### 1. LOADER
- Full screen black overlay
- "SASHA BAUR" text centered, Barlow Condensed 900
- Fades out after 1.5s, reveals video underneath

### 2. HERO (scroll 0–20%)
Video: hero.mp4 (user-provided, placed in /img/)
- Title: "SASHA BAUR" — massive, full viewport width, top-left
- Subtitle: "Lead AI Specialist & Multimedia Artist"
- Nav: fixed top, SASHA BAUR left + WORK / ABOUT / CONTACT right
- Bottom-left: short bio line
- Bottom-right: PAUSE VIDEO button + AVAILABLE 2026

### 3. WORK INTRO (scroll 20–35%)
- Large text reveal: "SELECTED WORKS"
- Counter: "2024–2026"
- Text clips in from bottom as scroll progresses

### 4. WORK GRID (scroll 35–65%)
- 3-column asymmetric grid
- Images from /img/ folder, numbered J/001, J/002 etc.
- On hover: scale(1.05), title slides up from bottom
- Each item: aspect-ratio 3/4 or 4/3 alternating

### 5. ABOUT (scroll 65–80%)
- Two columns
- Left: large italic statement
  "I work where creative direction ends and artificial intelligence begins."
- Right: 
  Bio: "Lead AI Specialist at Tavrida.ART. 4+ years in design, 3+ years with neural networks."
  Tools: Kling 3.0 · Runway · Midjourney · TouchDesigner · DaVinci Resolve · Blender
  Clients: Tavrida.ART · Dprofile · VK · Sberbank · VSHUK

### 6. CONTACT (scroll 80–100%)
- Dark section, full width
- Headline: "LET'S MAKE SOMETHING UNREASONABLE."
- Sub: "Open for collaborations, commissions, and conversations."
- CTA: baurovaleksandr04@gmail.com — animated underline on hover
- Footer: © 2026 Sasha Baur

---

## Animation Rules

### Scroll-triggered text reveals
```js
// Use IntersectionObserver for non-video sections
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) el.target.classList.add('is-visible');
  });
}, { threshold: 0.15 });
```

```css
.reveal {
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Stagger delays
```css
.reveal:nth-child(1) { transition-delay: 0ms; }
.reveal:nth-child(2) { transition-delay: 120ms; }
.reveal:nth-child(3) { transition-delay: 240ms; }
```

### Custom cursor
```js
// Crosshair cursor with JS lerp
let curX = 0, curY = 0, targetX = 0, targetY = 0;
document.addEventListener('mousemove', e => {
  targetX = e.clientX;
  targetY = e.clientY;
});
function animateCursor() {
  curX += (targetX - curX) * 0.12;
  curY += (targetY - curY) * 0.12;
  cursor.style.transform = `translate(${curX}px, ${curY}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();
```

### Easing — USE ONLY THIS
```css
cubic-bezier(0.16, 1, 0.3, 1)
```

---

## Marquee (between hero and work)
Two rows, opposite directions.
Content: "Lead AI Specialist · Multimedia Artist · Tavrida.ART · Kling 3.0 · Runway Gen-4 · Midjourney · TouchDesigner · DaVinci Resolve ·"
Pure CSS @keyframes, no JS.
Speed: 25s linear infinite.

---

## Floating Images (hero overlay)
6–8 images from /img/ folder appear/disappear randomly over hero video.
- z-index: 5 (above video, below text)
- Width: 150–300px random
- Position: random within hero bounds (10–70% top, 5–65% left)
- Appear: opacity 0→1 over 400ms
- Disappear: opacity 1→0 over 400ms
- Cycle: show for 2–3.5s, gap 0.6–1.8s

---

## Performance Rules
- Videos: preload="metadata", lazy play via IntersectionObserver
- Images: loading="lazy" on all except hero
- No libraries (no GSAP, no ScrollMagic, no jQuery)
- Font display: swap
- Total page weight target: under 10MB

---

## File Structure
```
portfolio-scroll/
├── CLAUDE.md
├── index.html
├── style.css
├── script.js
└── img/
    ├── hero.mp4          ← main scroll video
    └── [all jpg files]   ← work grid + floating images
```

---

## Anti-Patterns — NEVER DO
- No border-radius (except 0)
- No box-shadow
- No gradients except overlays
- No GSAP or heavy libraries
- No lorem ipsum — use real copy from this file
- No placeholder colors except #C8B89A for work items without images
- No inline styles except JS-driven transforms
- No font: Arial, Helvetica, sans-serif in display elements

---

## Deployment
GitHub Pages. No build step. Push and done.
Base URL will be: baurov-collab.github.io or similar.

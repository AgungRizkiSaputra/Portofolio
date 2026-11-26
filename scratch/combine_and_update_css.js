const fs = require('fs');

console.log('=== ASSEMBLING COMPLETE LUXURY STYLE SYSTEM ===');

let css = fs.readFileSync('css/style.css', 'utf8');

// Build the comprehensive Luxury Component Block
const luxurySystemCSS = `
/* ==========================================================================
   FLAGSHIP WORKS GRID & ARCHITECTURAL CARDS
   ========================================================================== */
.studio-work-card {
  background: #111116;
  border: 1px solid #22222a;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.studio-work-card:hover {
  border-color: #2563eb;
  transform: translateY(-4px);
}

.work-mockup-frame {
  background: #09090c;
  border-bottom: 1px solid #22222a;
  padding: 1.25rem;
  position: relative;
  overflow: hidden;
}

.work-screen-strip {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.strip-main {
  width: 100%;
  height: 220px;
  object-fit: cover;
  object-position: top center;
  border-radius: 2px;
  border: 1px solid #22222a;
}

.strip-duo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.strip-duo img {
  width: 100%;
  height: 110px;
  object-fit: cover;
  object-position: top center;
  border-radius: 2px;
  border: 1px solid #22222a;
}

.work-meta-body {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

/* ==========================================================================
   HORIZONTAL FOCUS COVERFLOW SHOWCASE (CINEMATIC DEPTH-OF-FIELD)
   Active Center Card = Highlighted & Sharp • Neighboring Side Cards = Blurred
   ========================================================================== */
.focus-carousel-viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 2.5rem 0 3.5rem;
}

.focus-carousel-track {
  display: flex;
  align-items: center;
  gap: 2rem;
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.focus-carousel-slide {
  flex: 0 0 min(860px, 86vw);
  max-width: 860px;
  background: #111116;
  border: 1px solid #22222a;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: filter 0.5s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s ease,
              box-shadow 0.4s ease;
  user-select: none;
}

/* Inactive Blurred Side Cards */
.focus-carousel-slide:not(.is-active) {
  filter: blur(6px) brightness(0.45);
  opacity: 0.35;
  transform: scale(0.88);
  cursor: pointer;
  pointer-events: auto;
}

.focus-carousel-slide:not(.is-active):hover {
  filter: blur(2.5px) brightness(0.7);
  opacity: 0.65;
  transform: scale(0.91);
}

/* Active Highlighted Center Card */
.focus-carousel-slide.is-active {
  filter: blur(0px) brightness(1);
  opacity: 1;
  transform: scale(1);
  border-color: #ffffff;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85);
  cursor: default;
  z-index: 10;
}

/* Slider Controls & Navigation Buttons */
.slider-arrow-btn {
  width: 44px;
  height: 44px;
  background: #121216;
  border: 1px solid #262632;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.slider-arrow-btn:hover {
  background: #ffffff;
  color: #08080a;
  border-color: #ffffff;
}

.slider-arrow-btn:active {
  transform: scale(0.96);
}

.slider-dot {
  width: 24px;
  height: 3px;
  background: #22222a;
  border: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 0;
  border-radius: 1px;
}

.slider-dot.is-active {
  background: #2563eb;
  width: 48px;
}

.slider-dot:hover:not(.is-active) {
  background: #40404c;
}

/* Micro Audio Frequency Meter */
.micro-audio-meter {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}

.micro-audio-meter span {
  width: 2px;
  background: #2563eb;
  border-radius: 1px;
  animation: audioMeterPulse 1.2s infinite ease-in-out;
}

.micro-audio-meter span:nth-child(1) { height: 30%; animation-delay: 0.1s; }
.micro-audio-meter span:nth-child(2) { height: 75%; animation-delay: 0.3s; }
.micro-audio-meter span:nth-child(3) { height: 100%; animation-delay: 0.2s; }
.micro-audio-meter span:nth-child(4) { height: 50%; animation-delay: 0.4s; }

@keyframes audioMeterPulse {
  0%, 100% { transform: scaleY(0.4); }
  50% { transform: scaleY(1); }
}

/* ==========================================================================
   AVANT-GARDE SCULPTED PHOTO SILHOUETTE & KINETIC MOTION
   Unique Asymmetrical Architectural Silhouette • Kinetic Float
   ========================================================================== */
.sculpted-portrait-stage {
  position: relative;
  width: 100%;
  max-width: 280px;
  margin: 0;
  perspective: 1000px;
}

.sculpted-portrait-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  animation: studioPhotoFloat 7s ease-in-out infinite;
  transform-style: preserve-3d;
  transition: transform 0.25s ease-out;
}

/* Unique Asymmetrical Hexa-Chamfer Contour */
.sculpted-photo-frame {
  position: relative;
  width: 100%;
  height: 100%;
  clip-path: polygon(14% 0%, 100% 0%, 100% 86%, 86% 100%, 0% 100%, 0% 14%);
  background: #111116;
  border: 1px solid #2a2a38;
  overflow: hidden;
}

.sculpted-photo-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: grayscale(100%) contrast(115%);
  transition: filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.sculpted-portrait-stage:hover .sculpted-photo-frame img {
  filter: grayscale(0%) contrast(105%);
  transform: scale(1.05);
}

/* Floating Hairline Accent Wireframe */
.sculpted-wireframe-contour {
  position: absolute;
  inset: -6px;
  clip-path: polygon(14% 0%, 100% 0%, 100% 86%, 86% 100%, 0% 100%, 0% 14%);
  border: 1px solid rgba(37, 99, 235, 0.6);
  pointer-events: none;
  z-index: 10;
  transition: border-color 0.3s ease, inset 0.3s ease;
}

.sculpted-portrait-stage:hover .sculpted-wireframe-contour {
  border-color: #ffffff;
  inset: -9px;
}

@keyframes studioPhotoFloat {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(0.6deg);
  }
}

/* ==========================================================================
   LANGUAGE SWITCHER STUDIO COMPONENT
   ========================================================================== */
.language-switch-studio {
  display: inline-flex;
  align-items: center;
  background-color: #121216;
  border: 1px solid #22222a;
  border-radius: 2px;
  padding: 2px 4px;
}

.lang-btn {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  color: #71717a;
  background: transparent;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-btn:hover {
  color: #ffffff;
}

.lang-btn.active {
  color: #ffffff;
  background-color: #2563eb;
}
`;

// Remove previous occurrences if any
css = css.replace(/\/\* =+\s*FLAGSHIP WORKS GRID & ARCHITECTURAL CARDS[\s\S]*?\.lang-btn\.active\s*\{[\s\S]*?\}\s*/g, '');

// Append cleanly
css += luxurySystemCSS;

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('css/style.css: Luxury system assembled successfully!');

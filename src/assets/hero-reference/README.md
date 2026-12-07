# Hero 3D Reference Drop Zone

Place the owner-provided 3D hero sample/reference (image, video, storyboard, or design link notes) in this folder before finalising the home-page 3D hero.

## How to replace the provisional 3D scene

1. Add your reference file(s) here (for example `hero-reference.png` or `notes.md`).
2. Update `src/components/hero/HeroScene3D.jsx` with the final Three.js scene (keep WebGL context-loss handling and `.dispose()` cleanup intact).
3. Update `src/components/hero/HeroFallback.jsx` so the static reduced-motion / low-power / error fallback stays visually aligned with the final hero.
4. Keep the headline, core proposition, and primary CTA buttons inside `src/components/hero/HeroSection.jsx` in semantic HTML so they never depend on WebGL.

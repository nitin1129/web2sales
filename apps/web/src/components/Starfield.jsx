import React from 'react';

/**
 * Stars that rise from bottom to top behind the dark banners. Drop it as a
 * direct child of a `.page-hero` section. Moved by CSS (see .star in index.css),
 * so it stays smooth and costs next to nothing; pointer events are off.
 *
 * Inline `position: absolute` overrides the `.page-hero > * { position: relative }`
 * rule in index.css so the layer covers the full hero.
 */
// Fixed "random" spread, so every visit looks the same.
const STARS = Array.from({ length: 48 }, (_, i) => {
  const spread = (n) => ((i + 1) * n) % 1;
  const duration = 11 + spread(0.4142) * 13;
  return {
    left: `${(spread(0.618) * 100).toFixed(1)}%`,
    size: 1.5 + spread(0.5698) * 2.5,
    duration,
    // Negative: the sky is already full when the page opens.
    delay: -spread(0.7321) * duration,
    lavender: i % 3 === 0
  };
});

const Starfield = ({ density = 1 }) => (
  <div
    aria-hidden="true"
    style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}
  >
    {STARS.slice(0, Math.round(STARS.length * Math.min(1, density + 0.2))).map((star, i) => (
      <span
        key={i}
        className="star"
        style={{
          left: star.left,
          width: star.size,
          height: star.size,
          animationDuration: `${star.duration}s`,
          animationDelay: `${star.delay}s`,
          backgroundColor: star.lavender ? '#d9cce5' : '#ffffff'
        }}
      />
    ))}
  </div>
);

export default Starfield;

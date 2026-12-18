'use client';

import React from 'react';

const FLAKES = Array.from({ length: 42 }, (_, index) => ({
  left: (index * 37) % 100,
  size: 4 + ((index * 7) % 8),
  duration: 10 + ((index * 13) % 11),
  delay: -((index * 17) % 18),
  drift: -45 + ((index * 29) % 91),
  opacity: 0.35 + ((index * 11) % 50) / 100,
}));

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            '--snow-duration': `${flake.duration}s`,
            '--snow-delay': `${flake.delay}s`,
            '--snow-drift': `${flake.drift}px`,
            '--snow-opacity': flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

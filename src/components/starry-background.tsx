
"use client";

import { useState, useEffect, useMemo } from 'react';

const createStars = (count: number, size: number, speed: number, opacity: number) => {
  return Array.from({ length: count }, (_, i) => {
    const starSize = (Math.random() * 0.5 + 0.5) * size;
    return {
      id: `${size}-${i}`,
      size: starSize,
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${starSize}px`,
        height: `${starSize}px`,
        opacity: Math.random() * 0.5 + 0.5 * opacity,
        animation: `twinkle ${Math.random() * 5 + speed}s linear infinite`,
        animationDelay: `${Math.random() * 2}s`,
      },
    };
  });
};


export default function StarryBackground() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const stars = useMemo(() => {
    if (!isMounted) return [];
    const starLayer1 = createStars(70, 1, 5, 0.6); // Small, slow, dim
    const starLayer2 = createStars(20, 2, 8, 0.8); // Medium, medium speed, brighter
    const starLayer3 = createStars(10, 3, 12, 1.0); // Large, fast, brightest
    return [...starLayer1, ...starLayer2, ...starLayer3];
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none dark:block hidden">
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-background" />
      </div>
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={star.style}
        />
      ))}
    </div>
  );
}

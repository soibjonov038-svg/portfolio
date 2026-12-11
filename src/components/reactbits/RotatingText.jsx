import { useEffect, useState } from 'react';

export function RotatingText({ texts = [], interval = 2800, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!texts.length) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => clearInterval(timer);
  }, [texts.length, interval]);

  if (!texts.length) return null;

  const safeIndex = index % texts.length;
  const activeText = texts[safeIndex];

  return (
    <span key={`${safeIndex}-${activeText}`} className={`animate-word-in inline-block ${className}`}>
      {activeText}
    </span>
  );
}

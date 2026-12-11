import { useEffect, useRef, useState } from 'react';

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const initialTransform =
    direction === 'up'
      ? 'translateY(28px)'
      : direction === 'down'
      ? 'translateY(-28px)'
      : direction === 'left'
      ? 'translateX(28px)'
      : 'translateX(-28px)';

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0,0,0)' : initialTransform,
      }}
    >
      {children}
    </div>
  );
}

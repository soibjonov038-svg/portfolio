import { useEffect, useRef, useState } from 'react';

export function SplitText({
  text,
  className = '',
  delay = 35,
  by = 'words',
  as: Component = 'span',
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

  const tokens = by === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <Component ref={ref} className={`inline-block ${className}`} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            className="inline-block transition-all duration-700 ease-out will-change-transform"
            style={{
              transitionDelay: `${idx * delay}ms`,
              transform: visible ? 'translateY(0)' : 'translateY(110%)',
              opacity: visible ? 1 : 0,
              filter: visible ? 'blur(0px)' : 'blur(4px)',
            }}
          >
            {token}
            {by === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Component>
  );
}

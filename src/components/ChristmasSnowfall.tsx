"use client";
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Snowflake } from 'lucide-react';

const flakes = [
  [3, 15, 22, -5, 16, 25],
  [9, 11, 18, -13, -12, 63],
  [21, 18, 25, -18, 20, 34],
  [32, 12, 20, -3, -16, 76],
  [44, 14, 24, -16, 18, 17],
  [54, 11, 19, -10, -14, 49],
  [64, 17, 27, -22, 22, 80],
  [73, 12, 21, -7, -18, 39],
  [82, 16, 24, -12, 16, 70],
  [88, 11, 20, -17, -14, 21],
  [93, 19, 26, -9, 18, 54],
  [97, 12, 23, -20, -14, 87],
] as const;

export default function ChristmasSnowfall() {
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="snowfall"
      ref={root}
      aria-hidden="true"
      data-motion={inView && visible ? 'running' : 'paused'}
    >
      {flakes.map(([left, size, duration, delay, drift, rest], i) => (
        <span
          className="snow-lane"
          key={left}
          style={
            {
              '--left': `${left}%`,
              '--size': `${size}px`,
              '--duration': `${duration}s`,
              '--delay': `${delay}s`,
              '--drift': `${drift}px`,
              '--rest': `${rest}%`,
              '--opacity': i % 3 === 0 ? 0.24 : 0.14,
              '--color': i % 4 === 0 ? '#f6d186' : '#f1f8f2',
            } as CSSProperties
          }
        >
          <Snowflake strokeWidth={1.4} />
        </span>
      ))}
    </div>
  );
}

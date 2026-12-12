import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

export function AnimatedNumberCounter({
  value,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  duration = 1.15,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString(locale)}
      {suffix}
    </span>
  );
}

export function AnimatedDurationCounter({ durationText, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const match = /^(\d+)D\/(\d+)N$/i.exec(durationText.trim());
  const targetDays = match ? Number(match[1]) : 0;
  const targetNights = match ? Number(match[2]) : 0;

  const [days, setDays] = useState(0);
  const [nights, setNights] = useState(0);

  useEffect(() => {
    if (!isInView || !match) return;
    const c1 = animate(0, targetDays, {
      duration: 0.9,
      ease: 'easeOut',
      onUpdate: (v) => setDays(Math.round(v)),
    });
    const c2 = animate(0, targetNights, {
      duration: 0.9,
      ease: 'easeOut',
      onUpdate: (v) => setNights(Math.round(v)),
    });
    return () => {
      c1.stop();
      c2.stop();
    };
  }, [isInView, targetDays, targetNights]);

  if (!match) {
    return <span className={className}>{durationText}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {days}D/{nights}N
    </span>
  );
}

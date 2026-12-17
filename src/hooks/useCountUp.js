import { useState, useEffect, useRef } from 'react';

export const useCountUp = (endValue, duration = 1200, startValue = 0) => {
  const [value, setValue] = useState(startValue);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const end = Number(endValue) || 0;
    const start = Number(startValue) || 0;

    if (end === start) {
      setValue(end);
      return;
    }

    startTimeRef.current = null;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.round(start + (end - start) * eased);

      setValue(current);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [endValue, duration, startValue]);

  return value;
};
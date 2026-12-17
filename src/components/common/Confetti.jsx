import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#fbbf24', '#ec4899', '#10b981', '#f97316'];

const Confetti = ({ isActive, duration = 2500, pieceCount = 80, onComplete = null }) => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!isActive) {
      setPieces([]);
      return;
    }

    const newPieces = Array.from({ length: pieceCount }).map((_, i) => ({
      id: `${Date.now()}-${i}`,
      x: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 1.6 + Math.random() * 1.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 6 + Math.random() * 8,
      rotation: Math.random() * 360,
      shape: Math.random() > 0.5 ? 'circle' : 'rect',
      drift: (Math.random() - 0.5) * 200,
    }));

    setPieces(newPieces);

    const timer = setTimeout(() => {
      setPieces([]);
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [isActive, duration, pieceCount, onComplete]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1000,
            overflow: 'hidden',
          }}
        >
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                y: -40,
                x: `${p.x}vw`,
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              animate={{
                y: '105vh',
                x: `calc(${p.x}vw + ${p.drift}px)`,
                opacity: [1, 1, 0.8, 0],
                rotate: p.rotation + 720,
                scale: [1, 1.1, 1, 0.9],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.15, 0.6, 0.4, 1],
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: p.size,
                height: p.shape === 'circle' ? p.size : p.size * 1.6,
                borderRadius: p.shape === 'circle' ? '50%' : '2px',
                background: p.color,
                boxShadow: `0 0 10px ${p.color}88`,
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Confetti;
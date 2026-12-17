import { motion } from 'framer-motion';

const Card = ({
  children,
  padding = '24px',
  hover = false,
  glow = null,
  gradient = null,
  border = true,
  onClick = null,
  className = '',
  style = {},
  animate = true,
  ...rest
}) => {
  const glowMap = {
    primary: '0 0 28px rgba(99, 102, 241, 0.28)',
    cyan: '0 0 28px rgba(6, 182, 212, 0.28)',
    gold: '0 0 28px rgba(251, 191, 36, 0.3)',
    pink: '0 0 28px rgba(236, 72, 153, 0.28)',
    green: '0 0 28px rgba(16, 185, 129, 0.28)',
    red: '0 0 28px rgba(239, 68, 68, 0.28)',
  };

  const baseStyle = {
    position: 'relative',
    borderRadius: '20px',
    padding,
    background: gradient || 'rgba(21, 27, 46, 0.72)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    border: border ? '1px solid rgba(148, 163, 184, 0.14)' : 'none',
    boxShadow: glow
      ? `0 8px 32px rgba(0, 0, 0, 0.35), ${glowMap[glow] || glowMap.primary}`
      : '0 8px 32px rgba(0, 0, 0, 0.28)',
    overflow: 'hidden',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
    cursor: onClick ? 'pointer' : 'default',
    ...style,
  };

  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: 'easeOut' },
      }
    : {};

  const hoverProps = hover
    ? {
        whileHover: {
          y: -4,
          borderColor: 'rgba(99, 102, 241, 0.4)',
          boxShadow: glow
            ? `0 16px 48px rgba(0, 0, 0, 0.45), ${glowMap[glow] || glowMap.primary}`
            : '0 16px 48px rgba(0, 0, 0, 0.42), 0 0 28px rgba(99, 102, 241, 0.25)',
        },
        transition: { type: 'spring', stiffness: 320, damping: 24 },
      }
    : {};

  return (
    <motion.div
      onClick={onClick}
      className={className}
      style={baseStyle}
      {...motionProps}
      {...hoverProps}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Card;
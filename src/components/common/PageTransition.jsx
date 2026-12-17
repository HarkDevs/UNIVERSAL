import { motion } from 'framer-motion';

const PageTransition = ({ children, className = '', style = {} }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={{
        width: '100%',
        minHeight: '100%',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
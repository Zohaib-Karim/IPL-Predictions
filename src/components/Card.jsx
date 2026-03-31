import { motion } from 'framer-motion';

export default function Card({ children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className={`glass rounded-3xl p-5 transition-shadow duration-300 hover:shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

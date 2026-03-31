import { AnimatePresence, motion } from 'framer-motion';

export default function Toast({ message, type = 'error', onClose }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          className={`fixed bottom-6 right-6 z-50 rounded-2xl px-5 py-3 text-sm text-white shadow-xl ${
            type === 'error' ? 'bg-rose-500/90' : 'bg-emerald-500/90'
          }`}
          onClick={onClose}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

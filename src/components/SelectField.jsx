import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SelectField({ label, value, onChange, options = [], disabled = false }) {
  return (
    <div className="relative">
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </label>
      <motion.div whileFocus={{ scale: 1.01 }} className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full appearance-none rounded-2xl border border-slate-300/60 bg-white/80 px-4 py-3 text-sm shadow-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/25 dark:border-white/10 dark:bg-white/5"
        >
          <option value="">Select {label}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-slate-500" />
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button id={`acc-btn-${i}`} className="w-full flex items-center justify-between gap-6 py-6 text-left font-display text-lg sm:text-xl font-semibold hover:text-volt transition-colors"
                aria-expanded={isOpen} aria-controls={`acc-panel-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {it.q}
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0"><Plus size={20} aria-hidden="true" /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`acc-panel-${i}`} role="region" aria-labelledby={`acc-btn-${i}`} className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <p className="pb-6 text-mute leading-relaxed max-w-3xl">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

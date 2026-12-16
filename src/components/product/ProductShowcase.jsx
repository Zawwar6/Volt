import { motion } from 'framer-motion';
export default function ProductShowcase({ image, alt, size = 'max-w-[320px]' }) {
  return (
    <div className="relative flex items-center justify-center py-8">
      <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-volt/20 blur-[90px]" aria-hidden="true" />
      <div className="absolute inset-0 m-auto h-56 w-56 rounded-full bg-violet/20 blur-[90px] translate-x-12 translate-y-10" aria-hidden="true" />
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className={`relative w-full ${size}`}>
        <img src={image} alt={alt} className="w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
      </motion.div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
export default function FlavorCard({ flavor, index = 0 }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }} whileHover={{ y: -6 }}
      className="group relative overflow-hidden border border-white/10 bg-card p-6 flex flex-col">
      <div className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 50% 30%, ${flavor.from}, transparent 65%)` }} aria-hidden="true" />
      <Link
        to={`/product/${flavor.id}`}
        aria-label={`View ${flavor.name} product details`}
        className="relative z-10 mx-auto block h-48 w-full"
      >
        <img
          src={flavor.image}
          alt={`VOLT Nano-Mitragynine ${flavor.name} bottle`}
          className="h-full w-full object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.55)]"
        />
      </Link>
      <h3 className="relative mt-6 text-2xl font-bold" style={{ color: flavor.accent }}>{flavor.name}</h3>
      <p className="relative mt-2 text-sm text-mute leading-relaxed">{flavor.text}</p>
    </motion.article>
  );
}

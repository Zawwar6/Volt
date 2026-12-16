import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
const styles = {
  primary: 'bg-volt text-ink hover:shadow-glow',
  ghost: 'border border-white/20 text-snow hover:border-volt hover:text-volt',
};
export default function Button({ to, variant = 'primary', children, className = '', ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`;
  const Comp = to ? motion(Link) : motion.button;
  return <Comp to={to} className={cls} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} {...rest}>{children}</Comp>;
}

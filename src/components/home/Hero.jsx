import { motion } from 'framer-motion';
import Container from '../ui/Container.jsx';
import Button from '../ui/Button.jsx';
import ProductShowcase from '../product/ProductShowcase.jsx';
const lines = ['A DIFFERENT', 'KIND OF', 'FORMULA.'];
export default function Hero() {
  return (
    <section className="relative overflow-hidden -mt-[76px] pt-[76px]">
      <div className="absolute inset-0 grain opacity-60" aria-hidden="true" />
      <Container className="relative grid items-center gap-8 lg:grid-cols-2 min-h-[calc(100vh-110px)] py-16">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-volt text-sm font-medium mb-6">VOLT NANO-MIT</motion.p>
          <h1 className="text-[2.75rem] sm:text-7xl xl:text-8xl font-extrabold leading-[0.95]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-8 max-w-md text-mute leading-relaxed">
            A capsule product from VOLT, listed by the client as nano-mitragynine in a 10-count bottle. Details are supplied information pending verification.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-10 flex flex-wrap gap-4">
            {/* <Button to="/product">Explore product</Button>
            <Button to="/safety" variant="ghost">Safety information</Button> */}
          </motion.div>
        </div>
        <ProductShowcase />
      </Container>
    </section>
  );
}

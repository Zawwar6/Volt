import { motion } from 'framer-motion';
import Container from '../ui/Container.jsx';
import voltImage from '../../assets/images/volt6.jpeg';

const lines = ['A DIFFERENT', 'KIND OF', 'FORMULA.'];

export default function Hero() {
  return (
    <section className="relative overflow-hidden -mt-[72px] pt-[72px]">
      <div className="absolute inset-0 grain opacity-60" aria-hidden="true" />
      <Container className="relative grid min-h-[calc(100svh-72px)] items-center gap-6 py-10 sm:gap-8 sm:py-16 lg:grid-cols-2">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-4 text-sm font-medium text-volt sm:mb-6">NANO-MITRAGYNINE</motion.p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-7xl xl:text-8xl">
            {lines.map((l, i) => (
              <span key={l} className="block">
                <motion.span className="block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-6 max-w-md text-sm leading-relaxed text-mute sm:mt-8 sm:text-base">
            A capsule product from VOLT, listed by the client as nano-mitragynine in a 10-count bottle. Details are supplied information pending verification.
          </motion.p>
        </div>
        <div className="relative flex items-center justify-center py-4 sm:py-8 lg:py-0">
          <div className="absolute h-56 w-56 rounded-full bg-volt/15 blur-[90px] sm:h-72 sm:w-72" aria-hidden="true" />
          <img
            src={voltImage}
            alt="VOLT Nano-Mitragynine Berry bottle"
            className="relative w-full max-w-[260px] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] sm:max-w-[320px] xl:max-w-[380px]"
          />
        </div>
      </Container>
    </section>
  );
}

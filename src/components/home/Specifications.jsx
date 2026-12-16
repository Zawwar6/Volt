import Container from '../ui/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import { specs } from '../../data/productData.js';
export default function Specifications() {
  return (
    <section className="py-24 bg-deep">
      <Container>
        <SectionHeading title="Product specifications" text="Supplied by the client and not independently verified." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {specs.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="bg-card p-6 sm:p-8">
              <p className="text-sm text-mute">{s.label}</p>
              <p className="mt-3 font-display text-2xl sm:text-3xl font-bold text-volt">{s.value}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import Container from '../ui/Container.jsx';
import Reveal from '../common/Reveal.jsx';
export default function BrandPhilosophy() {
  return (
    <section className="py-28 bg-deep relative overflow-hidden">
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-violet/10 blur-[110px]" aria-hidden="true" />
      <Container className="relative">
        <Reveal><blockquote className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] max-w-4xl">Clear design. Plain information. Nothing claimed that has not been verified.</blockquote></Reveal>
        <Reveal delay={0.1}><p className="mt-8 max-w-xl text-mute leading-relaxed">The VOLT identity is built on dark surfaces, sharp type, and one bright signal color. The same restraint applies to the words: we state what was supplied and mark what is still pending.</p></Reveal>
      </Container>
    </section>
  );
}

import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import Reveal from '../components/common/Reveal.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
const principles = [
  { t: 'Dark by default', d: 'Near-black surfaces let the product and one signal color carry the page.' },
  { t: 'Plain language', d: 'Copy states what was supplied and marks what is pending.' },
  { t: 'Restrained motion', d: 'Movement is used to orient, and it respects reduced-motion settings.' },
];
export default function About() {
  useSEO('About', 'About the VOLT brand and its design approach.');
  return (
    <>
      <Container className="py-16 lg:py-24">
        <h1 className="text-4xl sm:text-7xl font-extrabold leading-[0.98] max-w-4xl">VOLT is a brand built on clarity.</h1>
        <p className="mt-8 max-w-xl text-mute leading-relaxed">VOLT presents VOLT NANO-MIT with a focused, minimal identity. This page covers the brand's design approach. Company history, founders, and manufacturing details have not been supplied and are not stated here.</p>
      </Container>
      <section className="bg-deep py-24">
        <Container className="grid gap-px bg-white/10 md:grid-cols-3 border border-white/10">
          {principles.map((p, i) => <Reveal key={p.t} delay={i * 0.08} className="bg-card p-8"><h2 className="text-2xl font-bold text-volt">{p.t}</h2><p className="mt-3 text-sm text-mute leading-relaxed">{p.d}</p></Reveal>)}
        </Container>
      </section>
      <section className="py-24"><Container><ProductGallery /></Container></section>
    </>
  );
}

import Container from '../ui/Container.jsx';
import Reveal from '../common/Reveal.jsx';
import { product } from '../../data/productData.js';
export default function ProductOverview() {
  return (
    <section className="py-24">
      <Container className="grid gap-12 lg:grid-cols-2 items-start">
        <Reveal><h2 className="text-3xl sm:text-5xl font-bold leading-[1.05]">One product. Five listed variants.</h2></Reveal>
        <Reveal delay={0.1}>
          <p className="text-mute leading-relaxed">{product.intro}</p>
          {/* <Button to="/product" variant="ghost" className="mt-8">View product information</Button> */}
        </Reveal>
      </Container>
    </section>
  );
}

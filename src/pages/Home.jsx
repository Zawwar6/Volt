import useSEO from '../hooks/useSEO.js';
import Hero from '../components/home/Hero.jsx';
import ProductOverview from '../components/home/ProductOverview.jsx';
import Specifications from '../components/home/Specifications.jsx';
import FlavorPreview from '../components/home/FlavorPreview.jsx';
import BrandPhilosophy from '../components/home/BrandPhilosophy.jsx';
import SafetyPreview from '../components/home/SafetyPreview.jsx';
import FAQPreview from '../components/home/FAQPreview.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
export default function Home() {
  useSEO('', 'VOLT NANO-MIT product information. Client-supplied details pending verification.');
  return (
    <>
      <Hero />
      {/* <ProductOverview /> */}
      <Specifications />
      <FlavorPreview />
      {/* <BrandPhilosophy /> */}
      <section className="py-24">
      <Container>
      <SectionHeading title="Presentation" text="Placeholder visuals. Final product photography to be supplied." />
      <ProductGallery />
      </Container>
      </section>
      <SafetyPreview /><FAQPreview />
    </>
  );
}

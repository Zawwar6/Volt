import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import ProductShowcase from '../components/product/ProductShowcase.jsx';
import ProductDetails from '../components/product/ProductDetails.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
export default function Product() {
  useSEO('Product', 'VOLT NANO-MIT product information: client-supplied specifications, 10-count packaging, and five listed variants.');
  return (
    <>
      <Container className="grid gap-12 lg:grid-cols-2 py-12 lg:py-20 items-start">
        <div className="lg:sticky lg:top-28"><ProductShowcase size="max-w-[360px]" /></div>
        <ProductDetails />
      </Container>
      <section className="py-24"><Container><SectionHeading title="Packaging presentation" text="Placeholder visuals." /><ProductGallery /></Container></section>
    </>
  );
}

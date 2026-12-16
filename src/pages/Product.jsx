import { Navigate, useParams } from 'react-router-dom';
import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import ProductShowcase from '../components/product/ProductShowcase.jsx';
import ProductDetails from '../components/product/ProductDetails.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { flavors } from '../data/flavorsData.js';

export default function Product() {
  const { flavorId } = useParams();
  const flavor = flavors.find((item) => item.id === flavorId);

  useSEO(
    flavor ? `${flavor.name} | Product` : 'Product',
    flavor
      ? `${flavor.name} variant details for VOLT NANO-MIT.`
      : 'VOLT NANO-MIT product information.'
  );

  if (!flavor) return <Navigate to="/flavors" replace />;

  return (
    <>
      <Container className="grid gap-12 lg:grid-cols-2 py-12 lg:py-20 items-start">
        <div className="lg:sticky lg:top-28">
          <ProductShowcase image={flavor.image} alt={`${flavor.name} VOLT NANO-MIT bottle`} size="max-w-[760px]" />
        </div>
        <ProductDetails flavor={flavor} />
      </Container>
      {/* <section className="py-24"><Container><SectionHeading title="Packaging presentation" text="Placeholder visuals." /><ProductGallery /></Container></section> */}
    </>
  );
}

import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import FlavorGrid from '../components/flavors/FlavorGrid.jsx';
import Disclaimer from '../components/common/Disclaimer.jsx';
export default function Flavors() {
  useSEO('Flavors', 'The five listed VOLT NANO-MIT variants: Original, Lime, Grape, Berry, and Strawberry.');
  return (
    <Container className="py-16 lg:py-24">
      <h1 className="text-4xl sm:text-7xl font-extrabold leading-none">Variants</h1>
      <p className="mt-6 max-w-xl text-mute leading-relaxed">Five variants are listed for VOLT NANO-MIT. Descriptions identify the variant only. They make no claims about taste quality or effects.</p>
      <div className="mt-14"><FlavorGrid /></div>
      <div className="mt-14"><Disclaimer /></div>
    </Container>
  );
}

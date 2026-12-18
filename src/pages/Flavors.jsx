import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import FlavorGrid from '../components/flavors/FlavorGrid.jsx';
import Disclaimer from '../components/common/Disclaimer.jsx';
export default function Flavors() {
  useSEO('Flavors', 'The five listed VOLT NANO-MIT variants: Original, Lime, Grape, Berry, and Strawberry.');
  return (
    <Container className="py-16 lg:py-24">
      <div className="mt-14"><FlavorGrid /></div>
      <div className="mt-14"><Disclaimer /></div>
    </Container>
  );
}

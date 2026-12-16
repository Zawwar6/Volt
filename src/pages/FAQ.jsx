import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import { faqs } from '../data/faqData.js';
export default function FAQ() {
  useSEO('FAQ', 'Frequently asked questions about VOLT NANO-MIT, its supplied specifications, and where to verify information.');
  return (
    <Container className="py-16 lg:py-24 max-w-4xl">
      <h1 className="text-4xl sm:text-7xl font-extrabold leading-none mb-14">FAQ</h1>
      <Accordion items={faqs} />
    </Container>
  );
}

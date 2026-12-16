import Container from '../ui/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import Accordion from '../ui/Accordion.jsx';
import Button from '../ui/Button.jsx';
import { faqs } from '../../data/faqData.js';
export default function FAQPreview() {
  return (
    <section className="py-24 bg-deep">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div><SectionHeading title="Questions" text="Short, factual answers." /><Button to="/faq" variant="ghost">All questions</Button></div>
        <Accordion items={faqs.slice(0, 3)} />
      </Container>
    </section>
  );
}

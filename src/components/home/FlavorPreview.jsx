import Container from '../ui/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import FlavorGrid from '../flavors/FlavorGrid.jsx';
import Button from '../ui/Button.jsx';
export default function FlavorPreview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading title="Five listed variants" text="Each variant has its own packaging color. These are variant descriptions, not claims about taste or effects." />
        <FlavorGrid />
        <div className="mt-10"><Button to="/flavors" variant="ghost">All variants</Button></div>
      </Container>
    </section>
  );
}

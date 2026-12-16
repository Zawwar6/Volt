import { Scale, FileCheck2, UserRoundX } from 'lucide-react';
import Container from '../ui/Container.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../ui/Button.jsx';
const items = [
  { icon: FileCheck2, t: 'Verify before relying', d: 'Composition and safety information must be verified against official documents.' },
  { icon: Scale, t: 'Laws vary', d: 'Legal restrictions differ by jurisdiction and can change.' },
  { icon: UserRoundX, t: 'Adults only', d: 'Product information is not directed at minors. Check the minimum age rules where you live.' },
];
export default function SafetyPreview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading title="Safety and regulatory information" text="This site gives no medical advice and does not state that the product is safe, effective, or legal anywhere." />
        <div className="grid gap-5 md:grid-cols-3">
          {items.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.08} className="border border-white/10 bg-card p-7">
              <I className="text-violet" aria-hidden="true" /><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 text-sm text-mute leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10"><Button to="/safety" variant="ghost">Read full notice</Button></div>
      </Container>
    </section>
  );
}

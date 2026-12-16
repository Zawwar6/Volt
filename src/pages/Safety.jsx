import { FileText, FlaskConical, Landmark } from 'lucide-react';
import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import Disclaimer from '../components/common/Disclaimer.jsx';
import Reveal from '../components/common/Reveal.jsx';
const notices = [
  { t: 'Verification required', d: 'Product composition and safety information must be verified through official documentation before anyone relies on it. The specifications on this site were supplied by the client.' },
  { t: 'No medical advice', d: 'Nothing on this site is medical advice. This site does not state or imply that the product is safe for consumption. Speak with a qualified healthcare professional about any health question.' },
  { t: 'Legal restrictions vary', d: 'Laws and regulations differ by country, state, and local area, and they can change. Confirm the rules that apply to you with official sources.' },
  { t: 'Age notice', d: 'Product information here is not directed at minors. Check the minimum age requirements that apply where you live.' },
];
const docs = [
  { icon: FileText, t: 'Product label and ingredient documentation', s: 'Not yet supplied' },
  { icon: FlaskConical, t: 'Third-party laboratory test reports', s: 'Not yet supplied' },
  { icon: Landmark, t: 'Regulatory and legal review summary', s: 'Pending' },
];
export default function Safety() {
  useSEO('Safety & Regulatory', 'Safety and regulatory notices for VOLT NANO-MIT, with placeholders for verified documentation.');
  return (
    <Container className="py-16 lg:py-24">
      <h1 className="text-4xl sm:text-7xl font-extrabold leading-none">Safety &amp; regulatory</h1>
      <div className="mt-12 max-w-3xl"><Disclaimer link={false} /></div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {notices.map((n, i) => <Reveal key={n.t} delay={i * 0.06} className="border border-white/10 bg-card p-8"><h2 className="text-xl font-bold">{n.t}</h2><p className="mt-3 text-sm text-mute leading-relaxed">{n.d}</p></Reveal>)}
      </div>
      <h2 className="mt-20 text-3xl font-bold">Verified documentation</h2>
      <p className="mt-3 text-mute max-w-xl text-sm">Placeholders only. No test results or certifications are claimed. Documents will be listed once supplied and verified.</p>
      <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {docs.map(({ icon: I, t, s }) => (
          <li key={t} className="flex items-center gap-4 py-5"><I className="text-violet shrink-0" aria-hidden="true" /><span className="flex-1">{t}</span><span className="text-xs border border-white/15 px-3 py-1 text-mute">{s}</span></li>
        ))}
      </ul>
    </Container>
  );
}

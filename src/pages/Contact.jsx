import { Mail, Phone, MapPin } from 'lucide-react';
import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import ContactForm from '../components/ui/ContactForm.jsx';
import { CONTACT } from '../utils/constants.js';
export default function Contact() {
  useSEO('Contact', 'Contact VOLT. Contact details are configurable placeholders.');
  const rows = [[Mail, 'Email', CONTACT.email], [Phone, 'Phone', CONTACT.phone], [MapPin, 'Location', CONTACT.address]];
  return (
    <Container className="py-16 lg:py-24 grid gap-14 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <h1 className="text-4xl sm:text-7xl font-extrabold leading-none">Contact</h1>
        <p className="mt-6 text-mute max-w-sm leading-relaxed">Send a message using the form. Contact details below are placeholders set in <code className="text-snow">src/utils/constants.js</code>.</p>
        <ul className="mt-10 space-y-5">
          {rows.map(([I, l, v]) => <li key={l} className="flex gap-4 text-sm"><I className="text-volt shrink-0" size={18} aria-hidden="true" /><div><p className="text-mute">{l}</p><p>{v}</p></div></li>)}
        </ul>
      </div>
      <div className="border border-white/10 bg-deep p-6 sm:p-10"><ContactForm /></div>
    </Container>
  );
}

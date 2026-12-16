import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOTICE } from '../../utils/constants.js';
export default function Disclaimer({ link = true }) {
  return (
    <aside role="note" className="flex gap-4 border border-violet/40 bg-violet/5 p-5 text-sm text-snow/90 leading-relaxed">
      <ShieldAlert className="shrink-0 text-violet" size={20} aria-hidden="true" />
      <p>{NOTICE} {link && <Link to="/safety" className="underline text-violet">Read safety and regulatory information</Link>}</p>
    </aside>
  );
}

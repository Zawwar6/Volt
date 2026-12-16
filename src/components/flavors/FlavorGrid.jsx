import { flavors } from '../../data/flavorsData.js';
import FlavorCard from './FlavorCard.jsx';
export default function FlavorGrid({ limit }) {
  const list = limit ? flavors.slice(0, limit) : flavors;
  if (!list.length) return <p className="text-mute">No variants listed yet.</p>;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((f, i) => <FlavorCard key={f.id} flavor={f} index={i} />)}</div>;
}

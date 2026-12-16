import { gallery } from '../../data/productData.js';
import { flavors } from '../../data/flavorsData.js';
import Bottle from './Bottle.jsx';
import Reveal from '../common/Reveal.jsx';
export default function ProductGallery() {
  const set = [flavors[0], flavors[2], flavors[4]];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {gallery.map((g, i) => (
        <Reveal key={g.title} delay={i * 0.1}>
          <figure className="relative overflow-hidden border border-white/10 bg-card aspect-[4/5] grain">
            <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 70%, ${set[i].from}33, transparent 65%)` }} aria-hidden="true" />
            <Bottle color={set[i].from} dark={set[i].to} className="absolute inset-x-0 bottom-10 mx-auto h-[72%]" />
            <figcaption className="absolute bottom-0 inset-x-0 p-4 text-sm flex justify-between bg-gradient-to-t from-ink to-transparent">
              <span className="font-medium">{g.title}</span><span className="text-mute text-xs">{g.note}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

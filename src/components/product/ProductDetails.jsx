import { product, specs } from '../../data/productData.js';
import { flavors } from '../../data/flavorsData.js';
import Disclaimer from '../common/Disclaimer.jsx';
export default function ProductDetails({ flavor }) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-volt">{flavor.name} variant</p>
      <h1 className="text-4xl sm:text-6xl font-extrabold leading-none">{product.name}</h1>
      <p className="mt-4 text-lg font-semibold" style={{ color: flavor.accent }}>{flavor.name}</p>
      <p className="mt-2 text-mute leading-relaxed">{flavor.text}</p>
      <p className="mt-6 text-mute leading-relaxed max-w-xl">{product.intro}</p>
      <dl className="mt-10 border-t border-white/10">
        {specs.map((s) => (
          <div key={s.label} className="flex justify-between gap-4 py-4 border-b border-white/10 text-sm">
            <dt className="text-mute">{s.label}</dt><dd className="font-medium text-right">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-violet">Specifications are client-supplied and unverified.</p>
      <div className="mt-10 border border-white/10 bg-card p-6">
        <p className="text-sm text-mute">Listed price</p>
        <p className="font-display text-4xl font-bold mt-1">{product.price}</p>
        <p className="mt-2 text-xs text-violet">Unverified, client-provided pricing. This site has no cart or checkout and does not sell this product.</p>
      </div>
      <div className="mt-10">
        <h2 className="text-xl font-bold">Listed variants</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {flavors.map((f) => <li key={f.id} className="flex items-center gap-2 border border-white/10 px-3 py-1.5 text-sm"><span className="h-2.5 w-2.5 rounded-full" style={{ background: f.accent }} aria-hidden="true" />{f.name}</li>)}
        </ul>
      </div>
      <div className="mt-10"><Disclaimer /></div>
    </div>
  );
}

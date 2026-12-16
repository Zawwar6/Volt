import { useEffect } from 'react';
export default function useSEO(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | VOLT NANO-MIT` : 'VOLT NANO-MIT';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    if (description) meta.setAttribute('content', description);
  }, [title, description]);
}

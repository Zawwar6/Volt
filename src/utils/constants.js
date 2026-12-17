export const SITE = {
  name: 'VOLT',
  product: 'VOLT NANO-MIT',
  year: new Date().getFullYear(),
};

// Configurable placeholders. Replace with verified details before launch.
export const CONTACT = {
  email: '[Contact email: to be supplied]',
  address: '[Business address: to be supplied]',
};

export const NAV_CENTER = [
  { to: '/', label: 'Home' },
  // { to: '/product', label: 'Product' },
  { to: '/flavors', label: 'Flavors' },
  { to: '/about', label: 'About' },
  { href: '/lab-report.pdf', label: 'Lab Report', external: true },
];
export const NAV_INFO = [
  { to: '/safety', label: 'Safety' },
  { to: '/faq', label: 'FAQ' },
];

export const NOTICE =
  'Product information on this site was supplied by the client and has not been independently verified. Nothing here is medical advice, and nothing here states that the product is safe, effective, or legal in any jurisdiction.';

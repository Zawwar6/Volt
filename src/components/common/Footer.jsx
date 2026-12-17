import { Link } from 'react-router-dom';
import { Logo } from './Navbar.jsx';
import Container from '../ui/Container.jsx';
import { NAV_CENTER, NAV_INFO, SITE, NOTICE } from '../../utils/constants.js';
export default function Footer() {
  const links = [...NAV_CENTER, ...NAV_INFO, { to: '/contact', label: 'Contact' }];
  return (
    <footer className="border-t border-white/10 bg-deep mt-24">
      <Container className="py-14 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 text-xs text-mute leading-relaxed max-w-md">{NOTICE}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-snow/70 hover:text-volt transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link key={l.to} to={l.to} className="text-snow/70 hover:text-volt transition-colors">{l.label}</Link>
            )
          )}
        </nav>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-xs text-mute">&copy; {SITE.year} VOLT. All rights reserved.</div>
    </footer>
  );
}

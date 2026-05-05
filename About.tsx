import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Rulebook', href: '#rulebook' },
  { label: 'Help', href: '#helpdesk' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-blur ${
        scrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        background: scrolled ? 'rgba(17,26,30,0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(211,216,220,0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black font-orbitron transition-all duration-300 group-hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #f6c411, #f33538)',
              boxShadow: '0 0 15px rgba(246,196,17,0.4)',
              color: '#111a1e',
            }}
          >
            K
          </div>
          <span
            className="font-orbitron font-bold text-sm tracking-widest hidden sm:block"
            style={{ color: '#f6c411' }}
          >
            KALPAKOSHA<span style={{ color: '#f33538' }}>'26</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 hover:text-yellow-400"
              style={{ color: 'rgba(211,216,220,0.75)' }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background = 'rgba(246,196,17,0.08)';
                (e.target as HTMLElement).style.color = '#f6c411';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background = 'transparent';
                (e.target as HTMLElement).style.color = 'rgba(211,216,220,0.75)';
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#events"
            className="px-5 py-2 rounded-full text-sm font-semibold font-orbitron tracking-wider transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #f6c411, #f33538)',
              color: '#111a1e',
              boxShadow: '0 0 20px rgba(246,196,17,0.35)',
            }}
          >
            REGISTER
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: '#f6c411' }}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden mx-4 mt-2 rounded-xl p-4 glass-card"
          style={{ border: '1px solid rgba(246,196,17,0.2)' }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-yellow-400/10"
              style={{ color: 'rgba(211,216,220,0.85)' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#events"
            className="block mt-2 text-center px-4 py-3 rounded-full text-sm font-bold font-orbitron"
            style={{
              background: 'linear-gradient(135deg, #f6c411, #f33538)',
              color: '#111a1e',
            }}
            onClick={() => setOpen(false)}
          >
            REGISTER NOW
          </a>
        </div>
      )}
    </header>
  );
}

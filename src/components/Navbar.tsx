import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080e1b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-[min(1160px,92%)] items-center justify-between gap-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="font-display shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1685ff]"
        >
          SAM<span className="text-[#1685ff]">TECH</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#c5d0df] transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1685ff]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#order"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#1685ff] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0868d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff] md:inline-flex"
          >
            Order Service
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0c1525] px-[4%] py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#eaf2ff] transition-colors hover:bg-white/5 hover:text-[#63adff]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              onClick={closeMenu}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1685ff] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0868d5]"
            >
              Order Service
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

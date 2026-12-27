import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/siteData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Work', route: 'work' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const isHeroOverlay = currentPage === 'home' && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isHeroOverlay
          ? 'bg-gradient-to-b from-[#222220]/55 to-transparent text-[#F4EFE8] border-b border-transparent'
          : 'bg-[#F4EFE8]/95 backdrop-blur-sm text-[#222220] border-b border-[#D6CCBE]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-[1.45rem] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Teni Varro
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[0.875rem] font-medium tracking-[0.01em]"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.route;
            return (
              <a
                key={item.route}
                href={item.route === 'home' ? '#/' : `#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity ${
                  active ? 'opacity-100' : 'opacity-78 hover:opacity-100'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px transition-transform duration-200 origin-left ${
                    isHeroOverlay ? 'bg-[#F4EFE8]' : 'bg-[#B5603C]'
                  } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[0.8125rem] font-medium tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isHeroOverlay
                ? 'bg-[#F4EFE8] text-[#222220] hover:bg-[#EAE2D7]'
                : 'bg-[#222220] text-[#F4EFE8] hover:bg-[#8D4527]'
            }`}
          >
            Book a consultation
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 -mr-2 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="md:hidden border-t border-[#D6CCBE] bg-[#F4EFE8] text-[#222220] px-5 pt-4 pb-7"
        >
          <ul className="flex flex-col divide-y divide-[#D6CCBE]/70">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.route === 'home' ? '#/' : `#/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between py-3.5 font-serif text-2xl ${
                      active ? 'text-[#8D4527]' : 'text-[#222220]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="font-sans text-xs tracking-[0.06em] text-[#8D4527]">
                        Current
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-6 w-full py-3.5 px-6 bg-[#222220] text-[#F4EFE8] text-sm font-medium tracking-[0.015em] hover:bg-[#8D4527] transition-colors cursor-pointer"
          >
            Book a consultation
          </button>
        </nav>
      )}
    </header>
  );
}

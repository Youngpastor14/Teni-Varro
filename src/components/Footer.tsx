import type { PageRoute } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Work', route: 'work' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Contact', route: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#F4EFE8] text-[#222220] border-t border-[#D6CCBE]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-[2rem] leading-none font-medium tracking-[-0.01em] text-[#222220] inline-block"
            >
              Teni Varro
            </a>
            <p className="text-[0.9375rem] text-[#5B5750] max-w-sm leading-relaxed">
              Rooms that earn their space. Interior design for small homes and studios, working from Lagos and remotely.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.08em] text-[#5B5750] mb-4">
              Pages
            </p>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {FOOTER_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route === 'home' ? '#/' : `#/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[#222220] hover:text-[#8D4527] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-medium tracking-[0.08em] text-[#5B5750]">
              Inquiries
            </p>
            <div className="space-y-1.5 text-[0.9375rem]">
              <p>
                <a
                  href="mailto:hello@tenivarro.com"
                  className="text-[#222220] underline decoration-[#D6CCBE] underline-offset-4 hover:decoration-[#B5603C] hover:text-[#8D4527] transition-colors"
                >
                  hello@tenivarro.com
                </a>
              </p>
              <p className="text-[#5B5750]">Lagos, Nigeria</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-2 inline-flex items-center border-b border-[#222220] pb-0.5 text-sm font-medium text-[#222220] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors cursor-pointer"
            >
              Book a consultation
            </button>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#D6CCBE] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5B5750]">
          <p>Teni Varro Studio</p>
          <p>Copyright {new Date().getFullYear()} Teni Varro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

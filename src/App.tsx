import { useCallback, useEffect, useState } from 'react';
import { type PageRoute, type ProjectSlug } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { WorkPage } from './components/WorkPage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { ContactPage } from './components/ContactPage';

interface RouteState {
  page: PageRoute;
  projectSlug: ProjectSlug | 'all';
}

const VALID_PROJECTS: ProjectSlug[] = ['living-room', 'bedroom', 'studio'];

function parseHash(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!clean || clean === 'home') {
    return { page: 'home', projectSlug: 'all' };
  }
  if (clean.startsWith('work')) {
    const parts = clean.split('/');
    const maybeSlug = parts[1] as ProjectSlug | undefined;
    if (maybeSlug && VALID_PROJECTS.includes(maybeSlug)) {
      return { page: 'work', projectSlug: maybeSlug };
    }
    return { page: 'work', projectSlug: 'all' };
  }
  if (clean === 'about' || clean === 'services' || clean === 'contact') {
    return { page: clean, projectSlug: 'all' };
  }
  return { page: 'home', projectSlug: 'all' };
}

function toHash(page: PageRoute, slug: ProjectSlug | 'all' = 'all'): string {
  if (page === 'home') return '#/';
  if (page === 'work' && slug !== 'all') return `#/work/${slug}`;
  return `#/${page}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));
  const [preselectedService, setPreselectedService] = useState('Spatial Consultation');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, slug: ProjectSlug | 'all' = 'all') => {
    const nextHash = toHash(page, slug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ page, projectSlug: slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenProject = useCallback(
    (slug: ProjectSlug) => {
      navigate('work', slug);
    },
    [navigate]
  );

  const handleSelectSlug = useCallback(
    (slug: ProjectSlug | 'all') => {
      const nextHash = toHash('work', slug);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRoute({ page: 'work', projectSlug: slug });
    },
    []
  );

  const handleBookService = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE8] text-[#222220]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#222220] focus:text-[#F4EFE8] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <Header currentPage={route.page} onNavigate={(page) => navigate(page)} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <HomePage
            key="home"
            onNavigate={(page) => navigate(page)}
            onOpenProject={handleOpenProject}
          />
        )}
        {route.page === 'work' && (
          <WorkPage
            key="work"
            selectedSlug={route.projectSlug}
            onSelectSlug={handleSelectSlug}
            onNavigate={(page) => navigate(page)}
          />
        )}
        {route.page === 'about' && (
          <AboutPage key="about" onNavigate={(page) => navigate(page)} />
        )}
        {route.page === 'services' && (
          <ServicesPage key="services" onBookService={handleBookService} />
        )}
        {route.page === 'contact' && (
          <ContactPage key="contact" preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}

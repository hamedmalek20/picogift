import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, ShoppingBag, Briefcase } from 'lucide-react';
import { categories } from '@/data/catalog';
import { occasions } from '@/data/occasions';
import { site } from '@/data/site';

const mainLinks = [
  { label: site.nav.home, to: '/' },
  { label: site.nav.products, to: '/products', mega: 'products' as const },
  { label: site.nav.occasions, to: '/occasions', mega: 'occasions' as const },
  { label: site.nav.corporate, to: '/corporate' },
  { label: site.nav.magazine, to: '/magazine' },
  { label: site.nav.about, to: '/about' },
  { label: site.nav.contact, to: '/contact' },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0" aria-label={site.name}>
      <span className="w-9 h-9 rounded-xl bg-brand grid place-items-center font-extrabold text-lg shadow-card">P</span>
      <span className="font-extrabold text-lg">{site.name}</span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<'products' | 'occasions' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMega(null);
  }, [navigate]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-card border-fog' : 'bg-cream border-transparent'
      }`}
      onMouseLeave={() => setOpenMega(null)}
    >
      <div className={`container-pg flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'py-2.5' : 'py-4'}`}>
        <Logo />

        <nav className="hidden lg:flex items-center gap-1" aria-label="ناوبری اصلی">
          {mainLinks.map((link) =>
            link.mega ? (
              <div key={link.to} className="relative">
                <button
                  onClick={() => setOpenMega(openMega === link.mega ? null : link.mega!)}
                  onMouseEnter={() => setOpenMega(link.mega!)}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors hover:bg-fog ${
                    openMega === link.mega ? 'bg-fog' : ''
                  }`}
                  aria-expanded={openMega === link.mega}
                >
                  {link.label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${openMega === link.mega ? 'rotate-180' : ''}`} />
                </button>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-colors hover:bg-fog ${isActive ? 'text-ink font-bold' : 'text-ink-light'}`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen((s) => !s)}
            className="p-2.5 rounded-full hover:bg-fog transition-colors"
            aria-label="جستجو"
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
          <Link to={site.orderLinks.personal} className="btn-primary hidden sm:inline-flex !py-2.5 !px-5 text-xs sm:text-sm">
            <ShoppingBag className="w-4 h-4" />
            سفارش آنلاین
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2.5 rounded-full hover:bg-fog transition-colors"
            aria-label="باز کردن منو"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-fog bg-white">
          <form onSubmit={submitSearch} className="container-pg py-3 flex gap-2">
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو در محصولات… مثلاً لیوان"
              className="flex-1 rounded-full border border-fog bg-cream px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <button type="submit" className="btn-primary !py-2.5 !px-6">جستجو</button>
          </form>
        </div>
      )}

      {/* Mega menu */}
      {openMega && (
        <div
          className="absolute top-full inset-x-0 bg-white border-b border-fog shadow-lift"
          onMouseEnter={() => setOpenMega(openMega)}
        >
          <div className="container-pg py-8">
            {openMega === 'products' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/products/${c.slug}`}
                    className="group flex flex-col gap-3"
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-fog">
                      <img
                        src={c.image}
                        alt={c.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-sm font-bold group-hover:text-ink transition-colors">{c.name}</span>
                    <span className="text-xs text-steel leading-6 -mt-2">{c.short}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {occasions.map((o) => (
                  <Link
                    key={o.slug}
                    to={`/occasions/${o.slug}`}
                    className="group rounded-2xl overflow-hidden bg-cream border border-fog hover:border-brand transition-colors"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={o.hero}
                        alt={o.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <span className="block text-sm font-bold">{o.name}</span>
                      <span className="block text-xs text-steel mt-1">{o.tagline}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-lift flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-fog">
              <Logo />
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full hover:bg-fog" aria-label="بستن منو">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1" aria-label="ناوبری موبایل">
              {mainLinks.map((link) =>
                link.mega ? (
                  <MobileGroup key={link.to} label={link.label} mega={link.mega} />
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-brand/20 font-bold' : 'hover:bg-fog'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}
            </nav>
            <div className="p-4 border-t border-fog grid grid-cols-2 gap-3">
              <Link to={site.orderLinks.personal} className="btn-primary !px-3 text-xs">
                <ShoppingBag className="w-4 h-4" /> سفارش شخصی
              </Link>
              <Link to={site.orderLinks.corporate} className="btn-dark !px-3 text-xs">
                <Briefcase className="w-4 h-4" /> سفارش سازمانی
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileGroup({ label, mega }: { label: string; mega: 'products' | 'occasions' }) {
  const [open, setOpen] = useState(false);
  const base = mega === 'products' ? '/products' : '/occasions';
  const items = mega === 'products'
    ? categories.map((c) => ({ label: c.name, to: `${base}/${c.slug}` }))
    : occasions.map((o) => ({ label: o.name, to: `${base}/${o.slug}` }));

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium hover:bg-fog"
        aria-expanded={open}
      >
        {label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="pr-4 space-y-1 mt-1">
          <Link to={base} className="block px-4 py-2.5 rounded-xl text-xs font-bold text-steel hover:bg-fog">
            مشاهده همه {label}
          </Link>
          {items.map((it) => (
            <Link key={it.to} to={it.to} className="block px-4 py-2.5 rounded-xl text-sm hover:bg-fog">
              {it.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

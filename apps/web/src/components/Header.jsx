import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  Gift,
  HeartPulse,
  Info,
  ListChecks,
  Menu,
  MessageSquareQuote,
  Newspaper,
  Video,
  X
} from 'lucide-react';
import BirdLogo from './BirdLogo.jsx';
import NavDropdown, { MenuItem, NAV_ITEM } from './NavDropdown.jsx';
import { WhatsAppUsButton } from './Cta.jsx';
import { GROUPS, SERVICES, groupHref } from '@/data/services.js';
import { ALL_INDUSTRIES } from '@/lib/tracks.js';
import { BOOK_CALL_PATH } from '@/lib/whatsapp.js';
import { useHasVideos } from '@/hooks/use-has-videos.js';

const industriesItems = [
  {
    icon: HeartPulse,
    label: 'Clinic Growth Package',
    description: 'More patients from Google and WhatsApp.',
    to: '/industries/healthcare/clinics',
    badge: 'New',
    highlight: true
  },
  ...ALL_INDUSTRIES.map((i) => ({
    icon: i.icon,
    label: i.label,
    description: `${i.tagline}.`,
    to: i.href
  }))
];

const caseStudies = { icon: Briefcase, label: 'Case studies', description: 'Projects for businesses like yours.', to: '/work' };
const testimonials = { icon: MessageSquareQuote, label: 'Testimonials', description: 'What our clients say.', to: '/work/testimonials' };
const videos = { icon: Video, label: 'Videos', description: 'Walkthroughs and client stories.', to: '/videos' };

const resourcesItems = [
  { icon: Newspaper, label: 'Blog', description: 'Playbooks, teardowns and how-tos.', to: '/blogs' },
  { icon: BookOpen, label: 'Guides', description: 'SEO guides and optimisation tips.', to: '/resources/guides' }
];

const aboutItems = [
  { icon: Info, label: 'About us', description: 'The team behind Web2Sales.', to: '/about' },
  { icon: ListChecks, label: 'How we work', description: 'Six steps, from first call to growth.', to: '/process' },
  { icon: Gift, label: 'Referral program', description: 'Earn ₹2,000 per website project.', to: '/referral-program' }
];

/** Groups on the left; pointing at one shows its services on the right. */
const ServicesMenu = ({ close }) => {
  const [active, setActive] = useState(GROUPS[0].slug);
  const group = GROUPS.find((g) => g.slug === active);
  const timer = useRef(null);
  const showSoon = (slug) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(slug), 120);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="flex w-[45rem]">
      <div className="flex w-56 flex-shrink-0 flex-col gap-1 bg-violet-50/70 p-3">
        {GROUPS.map(({ slug, name, icon: Icon }) => (
          <Link
            key={slug}
            to={groupHref(slug)}
            onClick={close}
            onMouseEnter={() => showSoon(slug)}
            // Heading right means they're on their way to a service: don't switch group under them.
            onMouseMove={(e) => e.movementX > 0 && slug !== active && showSoon(slug)}
            onMouseLeave={() => clearTimeout(timer.current)}
            onFocus={() => setActive(slug)}
            className={`flex h-14 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors ${
              slug === active ? 'bg-white text-primary shadow-sm' : 'text-slate-700'
            }`}
          >
            <Icon className="h-5 w-5 flex-shrink-0" />
            <span className="flex-1">{name}</span>
            <ChevronRight className={`h-4 w-4 transition-opacity ${slug === active ? '' : 'opacity-0'}`} />
          </Link>
        ))}
        <Link
          to="/services"
          onClick={close}
          className="mt-auto flex h-11 items-center gap-1.5 px-3 text-sm font-semibold text-primary hover:underline"
        >
          See all services
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul key={active} className="page-in min-h-[21.75rem] flex-1 space-y-1 p-3">
        {group.services.map((slug) => (
          <li key={slug}>
            <MenuItem
              icon={SERVICES[slug].icon}
              label={SERVICES[slug].name}
              description={SERVICES[slug].promise.split('. ')[0].replace(/\.?$/, '.')}
              to={SERVICES[slug].href}
              onClick={close}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

const MobileAccordion = ({ name, open, onToggle, children }) => (
  <div className="rounded-2xl border border-slate-200/70 bg-white overflow-hidden">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className={`flex w-full items-center justify-between px-4 py-3 text-base font-medium transition ${
        open ? 'text-primary bg-primary/5' : 'text-slate-700'
      }`}
    >
      {name}
      <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
    {open && <ul className="border-t border-slate-200/70 p-2">{children}</ul>}
  </div>
);

const MobileLink = ({ to, label, description, badge }) => (
  <li>
    <Link to={to} className="block rounded-xl px-3 py-2.5 hover:bg-primary/5">
      <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        {label}
        {badge && (
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {badge}
          </span>
        )}
      </span>
      {description && (
        <span className="mt-0.5 block text-xs text-slate-500 leading-snug">{description}</span>
      )}
    </Link>
  </li>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const hasVideos = useHasVideos();
  const workItems = hasVideos ? [caseStudies, testimonials, videos] : [caseStudies, testimonials];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenGroup(null);
  }, [location.pathname, location.search]);

  // While the drawer is open: stop the page scrolling behind it, and hide the
  // floating WhatsApp button (index.css) so it can't cover Book a free call.
  useEffect(() => {
    document.body.toggleAttribute('data-menu-open', isMenuOpen);
    if (!isMenuOpen) return undefined;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => desktop.matches && setIsMenuOpen(false);
    desktop.addEventListener('change', onChange);
    return () => {
      document.body.removeAttribute('data-menu-open');
      desktop.removeEventListener('change', onChange);
    };
  }, [isMenuOpen]);

  const toggleGroup = (name) => setOpenGroup((current) => (current === name ? null : name));
  const pricingActive = location.pathname === '/pricing';

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isMenuOpen
          ? 'bg-white border-b border-slate-200/80'
          : scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_24px_-18px_rgba(15,23,42,0.35)]'
            : 'bg-white/70 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <Link to="/" className="flex items-center gap-3 group" aria-label="GMDS Technologies, home">
            <BirdLogo className="h-11 w-auto transition-transform duration-300 group-hover:scale-105" />
            <span className="hidden whitespace-nowrap sm:inline-block lg:hidden xl:inline-block text-lg font-semibold tracking-tight text-slate-900">
              GMDS Technologies
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center">
            <NavDropdown
              label="Services"
              activePrefix="/services"
              mega
              renderPanel={(close) => <ServicesMenu close={close} />}
            />
            <NavDropdown label="Industries" activePrefix="/industries" items={industriesItems} columns={2} />
            <Link
              to="/pricing"
              aria-current={pricingActive ? 'page' : undefined}
              className={`${NAV_ITEM} ${
                pricingActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
              }`}
            >
              Pricing
            </Link>
            <NavDropdown label="Work" activePrefix="/work" items={workItems} />
            <NavDropdown label="Resources" activePrefix="/resources" items={resourcesItems} />
            <NavDropdown label="About" items={aboutItems} />
          </nav>

          <Link
            to={BOOK_CALL_PATH}
            className="hidden lg:inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            <CalendarClock className="h-4 w-4" />
            Book a free call
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 transition focus:outline-none focus:ring-2 focus:ring-primary/40"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col border-t border-slate-200/80 bg-white">
          <nav aria-label="Main" className="flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-4">
            <p className="px-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Services</p>
            {GROUPS.map((group) => (
              <MobileAccordion
                key={group.slug}
                name={group.name}
                open={openGroup === group.slug}
                onToggle={() => toggleGroup(group.slug)}
              >
                <MobileLink to={groupHref(group.slug)} label={`All ${group.name} services`} />
                {group.services.map((slug) => (
                  <MobileLink
                    key={slug}
                    to={SERVICES[slug].href}
                    label={SERVICES[slug].name}
                    description={SERVICES[slug].promise}
                  />
                ))}
              </MobileAccordion>
            ))}
            <Link to="/services" className="block px-1 py-1 text-sm font-semibold text-primary">
              See all services
            </Link>

            <p className="px-1 pt-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">More</p>
            <Link
              to="/pricing"
              className="block rounded-2xl border border-slate-200/70 px-4 py-3 text-base font-medium text-slate-700"
            >
              Pricing
            </Link>
            {[
              ['Industries', industriesItems],
              ['Work', workItems],
              ['Resources', resourcesItems],
              ['About', aboutItems]
            ].map(([name, items]) => (
              <MobileAccordion key={name} name={name} open={openGroup === name} onToggle={() => toggleGroup(name)}>
                {items.map((item) => (
                  <MobileLink key={item.to} {...item} />
                ))}
              </MobileAccordion>
            ))}
          </nav>

          <div className="flex gap-2 border-t border-slate-200/80 bg-white p-4">
            <Link to={BOOK_CALL_PATH} className="btn-primary flex-1 text-sm">
              <CalendarClock className="mr-2 h-4 w-4" />
              Book a free call
            </Link>
            <WhatsAppUsButton label="WhatsApp" className="btn-secondary px-4 text-sm" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

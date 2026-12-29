import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/** One menu row. Every row in every menu has this same size. */
export const MenuItem = ({ icon: Icon, label, description, to, badge, highlight, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`group/item flex h-16 items-center gap-3 rounded-xl px-3 transition-colors hover:bg-primary/10 ${
      highlight ? 'bg-primary/5 ring-1 ring-primary/25' : ''
    }`}
  >
    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-primary group-hover/item:text-white">
      <Icon className="h-5 w-5" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="flex items-center gap-2">
        <span className="truncate text-sm font-semibold text-slate-900">{label}</span>
        {badge && (
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {badge}
          </span>
        )}
      </span>
      <span className="block truncate text-xs text-slate-600">{description}</span>
    </span>
  </Link>
);

/** Shared by all top-level menu links, so they take equal space. */
export const NAV_ITEM =
  'relative inline-flex h-10 w-[5.9rem] items-center justify-center gap-1 rounded-full text-sm font-medium transition-colors xl:w-[7rem]';

/**
 * Hover/click dropdown for nav. Opens on mouseenter, closes on mouseleave
 * (with a short delay so the cursor can travel to the panel) or on outside
 * click. Closes on route change.
 *
 * `items` shape:
 *   { icon, label, description?, to?, href?, soon?, badge?, highlight? }[]
 *
 * For a full-width panel pass `mega` and `renderPanel(close)` instead of items.
 * `activePrefix` marks the item active for every page under that path.
 */
const NavDropdown = ({
  label,
  items = [],
  columns = 1,
  panelClassName = '',
  mega = false,
  renderPanel,
  activePrefix
}) => {
  // Wide menus sit in the middle of the page, small ones under their heading.
  const wide = mega || columns === 2;
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const wrapperRef = useRef(null);
  const location = useLocation();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Click outside to close
  useEffect(() => {
    if (!open) return undefined;
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 200);
  };

  const isActive =
    (activePrefix && `${location.pathname}/`.startsWith(`${activePrefix}/`)) ||
    items.some((it) => it.to && location.pathname === it.to);

  return (
    <div
      ref={wrapperRef}
      className={wide ? '' : 'relative'}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        // Hover has already opened it for a mouse, so only the keyboard toggles.
        onClick={(e) => setOpen((v) => (e.detail === 0 ? !v : true))}
        aria-expanded={open}
        className={`${NAV_ITEM} ${
          isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
        }`}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <div
            className={`pointer-events-none absolute top-full z-40 flex justify-center ${
              wide ? 'inset-x-0' : 'left-1/2 w-0'
            } ${panelClassName}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="pointer-events-auto flex-shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_30px_70px_-30px_rgba(15,23,42,0.35)] ring-1 ring-primary/5"
            >
              {renderPanel ? renderPanel(() => setOpen(false)) : null}
              {items.length > 0 && (
                <ul className={`grid gap-1 p-3 ${columns === 2 ? 'w-[45rem] grid-cols-2' : 'w-[20.5rem]'}`}>
                  {items.map((item) => (
                    <li key={item.label}>
                      <MenuItem {...item} />
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavDropdown;

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronsUpDown, Search } from 'lucide-react';

/**
 * Accessible type-to-filter select. `search(query)` returns the options to show
 * as `{ name, group }`; group headings appear only while the query is empty.
 */
const SearchableSelect = ({
  id,
  value,
  onChange,
  onBlur,
  search,
  placeholder = 'Select…',
  invalid = false,
  inputRef,
  ariaDescribedBy
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const listRef = useRef(null);
  const innerInputRef = useRef(null);
  const autoId = useId();
  const listboxId = `${id || autoId}-listbox`;

  const options = useMemo(() => search(open ? query : ''), [search, query, open]);

  // Keep the highlighted option in view while arrowing through the list.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-index="${activeIndex}"]`);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setQuery('');
        onBlur?.();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [open, onBlur]);

  const select = (option) => {
    if (!option) return;
    onChange(option.name);
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
    innerInputRef.current?.focus();
    onBlur?.();
  };

  const openList = () => {
    if (open) return;
    setOpen(true);
    setQuery('');
    const selected = options.findIndex((option) => option.name === value);
    setActiveIndex(selected >= 0 ? selected : 0);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        openList();
        return;
      }
      setActiveIndex((i) => {
        if (options.length === 0) return 0;
        const next = e.key === 'ArrowDown' ? i + 1 : i - 1;
        return (next + options.length) % options.length;
      });
    } else if (e.key === 'Enter') {
      if (open) {
        e.preventDefault();
        select(options[activeIndex]);
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setOpen(false);
        setQuery('');
      }
    } else if (e.key === 'Tab') {
      if (open) {
        setOpen(false);
        setQuery('');
      }
      onBlur?.();
    }
  };

  const displayValue = open ? query : value;
  const showGroups = !query.trim();
  let lastGroup = null;

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search
          className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none transition-opacity ${
            open ? 'text-primary opacity-100' : 'text-slate-400 opacity-0'
          }`}
        />
        <input
          id={id}
          ref={(el) => {
            innerInputRef.current = el;
            if (inputRef) inputRef.current = el;
          }}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && options[activeIndex] ? `${listboxId}-${activeIndex}` : undefined
          }
          aria-invalid={invalid}
          aria-describedby={ariaDescribedBy}
          autoComplete="off"
          value={displayValue}
          placeholder={placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            if (!open) setOpen(true);
          }}
          onFocus={openList}
          onClick={openList}
          onKeyDown={onKeyDown}
          className={`flex h-11 w-full rounded-md border bg-white py-2 pr-9 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${
            open ? 'pl-9' : 'pl-3'
          } ${
            invalid
              ? 'border-rose-400 focus:ring-rose-400'
              : 'border-gray-300 focus:ring-primary'
          }`}
        />
        <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
      </div>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          className="absolute z-50 mt-1 max-h-64 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)]"
        >
          {options.length === 0 && (
            <li className="px-3 py-2.5 text-sm text-slate-500">No match for “{query}”</li>
          )}
          {options.map((option, index) => {
            const showHeading = showGroups && option.group && option.group !== lastGroup;
            if (showGroups) lastGroup = option.group;
            const isSelected = option.name === value;
            const isActive = index === activeIndex;
            return (
              <React.Fragment key={option.name}>
                {showHeading && (
                  <li
                    role="presentation"
                    className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400"
                  >
                    {option.group}
                  </li>
                )}
                <li
                  id={`${listboxId}-${index}`}
                  data-index={index}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    select(option);
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition-colors ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-slate-700'
                  }`}
                >
                  <span className="truncate">{option.name}</span>
                  {isSelected && <Check className="h-4 w-4 flex-shrink-0 text-primary" />}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SearchableSelect;

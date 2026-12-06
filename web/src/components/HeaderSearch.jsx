import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useGetAllConsumablesQuery } from 'src/app/services/consumableApiSlice';
import { NO_IMAGE } from 'src/constants';

const MAX_PER_GROUP = 5;

const TEXT = {
  bg: {
    placeholder: 'Търси робот, модел, консуматив...',
    robots: 'Роботи',
    consumables: 'Консумативи',
    noResults: 'Няма намерени резултати',
    loading: 'Зареждане...',
    clear: 'Изчисти',
  },
  en: {
    placeholder: 'Search robot, model, consumable...',
    robots: 'Robots',
    consumables: 'Consumables',
    noResults: 'No results found',
    loading: 'Loading...',
    clear: 'Clear',
  },
};

const normalize = (s) => (s ?? '').toString().toLowerCase().trim();

// Every whitespace-separated term must appear somewhere in the haystack,
// so "roborock s8" matches brand "Roborock" + model "S8 Pro Ultra".
const matches = (haystack, terms) => terms.every((term) => haystack.includes(term));

const HeaderSearch = ({ className = '', onNavigate }) => {
  const navigate = useNavigate();
  const lang = useSelector((state) => state.language.lang);
  const text = TEXT[lang] ?? TEXT.bg;

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  // Don't fetch the full lists on every page until the user engages with search.
  const [engaged, setEngaged] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const { data: robots, isLoading: robotsLoading } = useGetAllRobotsQuery(undefined, { skip: !engaged });
  const { data: consumables, isLoading: consumablesLoading } = useGetAllConsumablesQuery(undefined, {
    skip: !engaged,
  });

  const robotIndex = useMemo(
    () =>
      (robots ?? []).map((r) => ({
        item: r,
        haystack: normalize(`${r.brand ?? ''} ${r.model ?? ''}`),
      })),
    [robots]
  );

  const consumableIndex = useMemo(
    () =>
      (consumables ?? []).map((c) => ({
        item: c,
        haystack: normalize(`${c.title ?? ''} ${(c.robots ?? []).map((r) => r.model).join(' ')}`),
      })),
    [consumables]
  );

  const terms = useMemo(() => normalize(query).split(/\s+/).filter(Boolean), [query]);

  const results = useMemo(() => {
    if (!terms.length) return { robots: [], consumables: [], flat: [] };
    const robotHits = robotIndex
      .filter((e) => matches(e.haystack, terms))
      .slice(0, MAX_PER_GROUP)
      .map(({ item }) => ({
        key: `r-${item.id}`,
        path: `/robots/${item.id}`,
        title: item.model,
        // Most models already start with the brand ("Roborock S8"); don't repeat it.
        subtitle: normalize(item.model).includes(normalize(item.brand)) ? '' : item.brand,
        image: item.image,
      }));
    const consumableHits = consumableIndex
      .filter((e) => matches(e.haystack, terms))
      .slice(0, MAX_PER_GROUP)
      .map(({ item }) => ({
        key: `c-${item.id}`,
        path: `/consumables/${item.id}`,
        title: item.title,
        subtitle: item.promoPrice || item.price ? `${item.promoPrice || item.price} EUR` : '',
        image: item.images?.[0],
      }));
    return { robots: robotHits, consumables: consumableHits, flat: [...robotHits, ...consumableHits] };
  }, [terms, robotIndex, consumableIndex]);

  useEffect(() => setActiveIndex(-1), [query]);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const goTo = (result) => {
    navigate(result.path);
    setQuery('');
    setOpen(false);
    inputRef.current?.blur();
    onNavigate?.();
  };

  const handleKeyDown = (e) => {
    const count = results.flat.length;
    if (e.key === 'ArrowDown' && count) {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => (i + 1) % count);
    } else if (e.key === 'ArrowUp' && count) {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? count - 1 : i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results.flat[activeIndex] ?? results.flat[0];
      if (target) goTo(target);
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const loading = robotsLoading || consumablesLoading;
  const showDropdown = open && terms.length > 0;

  const renderGroup = (label, items, offset) =>
    items.length > 0 && (
      <div className="header-search-group" role="group" aria-label={label}>
        <div className="header-search-group-label">{label}</div>
        {items.map((r, i) => {
          const index = offset + i;
          return (
            <button
              type="button"
              key={r.key}
              id={`header-search-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className={`header-search-item ${index === activeIndex ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => goTo(r)}
            >
              <img src={r.image || NO_IMAGE} alt="" loading="lazy" />
              <span className="header-search-item-text">
                <span className="header-search-item-title">{r.title}</span>
                {r.subtitle && <span className="header-search-item-subtitle">{r.subtitle}</span>}
              </span>
            </button>
          );
        })}
      </div>
    );

  return (
    <div className={`header-search ${className}`} ref={wrapperRef}>
      <i className="fa-solid fa-magnifying-glass header-search-icon" aria-hidden="true"></i>
      <input
        ref={inputRef}
        type="search"
        className="header-search-input"
        placeholder={text.placeholder}
        aria-label={text.placeholder}
        role="combobox"
        aria-expanded={showDropdown}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `header-search-option-${activeIndex}` : undefined}
        value={query}
        onFocus={() => {
          setEngaged(true);
          setOpen(true);
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={handleKeyDown}
      />
      {showDropdown && (
        <div className="header-search-dropdown" role="listbox">
          {loading && !results.flat.length ? (
            <div className="header-search-empty">{text.loading}</div>
          ) : results.flat.length === 0 ? (
            <div className="header-search-empty">{text.noResults}</div>
          ) : (
            <>
              {renderGroup(text.robots, results.robots, 0)}
              {renderGroup(text.consumables, results.consumables, results.robots.length)}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HeaderSearch;

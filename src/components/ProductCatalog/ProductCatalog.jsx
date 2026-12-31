
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiChevronDown,
  FiDownload,
  FiMinus,
  FiPlus,
  FiSearch,
  FiSliders,
  FiX,
} from "react-icons/fi";
import "./ProductCatalog.css";

const PAGE_SIZE = 5;
const LOAD_DELAY = 800;

function Toggle({ open }) {
  return (
    <span className="pcat__tg" aria-hidden="true">
      {open ? <FiMinus /> : <FiPlus />}
    </span>
  );
}

function Acc({ title, className = "", children }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`pcat__acc ${className} ${open ? "is-open" : ""}`}
    >
      <button
        type="button"
        className="pcat__acc-btn"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{title}</span>
        <FiChevronDown aria-hidden="true" />
      </button>

      <div className="pcat__acc-body">{children}</div>
    </div>
  );
}

const flip = (list, value) =>
  list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];

function FilterContent({
  chemistry,
  brands,
  chem,
  brand,
  open,
  toggle,
  toggleChemistry,
  onChemChange,
  onBrandChange,
}) {
  return (
    <>
      <div className="pcat__block">
        <button
          type="button"
          className="pcat__block-btn"
          aria-expanded={open.chemistry}
          onClick={toggleChemistry}
        >
          <span>Chemistry</span>
          <Toggle open={open.chemistry} />
        </button>

        {open.chemistry && (
          <div className="pcat__block-body">
            {chemistry.map((group) => (
              <div key={group.id} className="pcat__group">
                <button
                  type="button"
                  className="pcat__group-btn"
                  aria-expanded={!!open[group.id]}
                  onClick={() => toggle(group.id)}
                >
                  <span>{group.label}</span>
                  <Toggle open={open[group.id]} />
                </button>

                {open[group.id] && (
                  <ul className="pcat__opts">
                    {group.items.map((name) => (
                      <li key={name}>
                        <label className="pcat__opt">
                          <input
                            type="checkbox"
                            checked={chem.includes(name)}
                            onChange={() => onChemChange(name)}
                          />

                          <span
                            className="pcat__box"
                            aria-hidden="true"
                          />

                          <span className="pcat__opt-text">
                            {name}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pcat__block">
        <button
          type="button"
          className="pcat__block-btn"
          aria-expanded={open.brand}
          onClick={() => toggle("brand")}
        >
          <span>Brand / Product Family</span>
          <Toggle open={open.brand} />
        </button>

        {open.brand && (
          <div className="pcat__block-body">
            <ul className="pcat__opts">
              {brands.map((name) => (
                <li key={name}>
                  <label className="pcat__opt">
                    <input
                      type="checkbox"
                      checked={brand.includes(name)}
                      onChange={() => onBrandChange(name)}
                    />

                    <span
                      className="pcat__box"
                      aria-hidden="true"
                    />

                    <span className="pcat__opt-text">
                      {name}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default function ProductCatalog({ data }) {
  const { chemistry, brands, products } = data;

  const [query, setQuery] = useState("");
  const [chem, setChem] = useState([]);
  const [brand, setBrand] = useState([]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const timer = useRef(null);
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const filterButtonRef = useRef(null);

  const [open, setOpen] = useState(() => ({
    chemistry: true,
    brand: false,
    ...Object.fromEntries(
      chemistry.map((g) => [g.id, g.open !== false])
    ),
  }));

  const [mobileOpen, setMobileOpen] = useState(() => ({
    chemistry: true,
    brand: false,
    ...Object.fromEntries(
      chemistry.map((g) => [g.id, false])
    ),
  }));

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1024px)");

    const handleResize = () => {
      if (!media.matches) {
        setDrawerOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      closeRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex="0"]'
        )
      ).filter((element) => element.getClientRects().length);

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (!drawerRef.current.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);

      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [drawerOpen]);

  const toggle = (key) => {
    setOpen((o) => ({
      ...o,
      [key]: !o[key],
    }));
  };

  const toggleMobile = (key) => {
    setMobileOpen((o) => ({
      ...o,
      [key]: !o[key],
    }));
  };

  const toggleChemistry = () => {
    setOpen((o) => {
      const next = !o.chemistry;

      return next
        ? {
            ...o,
            chemistry: true,
            ...Object.fromEntries(
              chemistry.map((g) => [g.id, true])
            ),
          }
        : {
            ...o,
            chemistry: false,
          };
    });
  };

  const reset = () => {
    clearTimeout(timer.current);
    setLoading(false);
    setVisible(PAGE_SIZE);
  };

  const clearFilters = () => {
    setChem([]);
    setBrand([]);
    reset();
  };

  const changeChemistry = (name) => {
    setChem((c) => flip(c, name));
    reset();
  };

  const changeBrand = (name) => {
    setBrand((b) => flip(b, name));
    reset();
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();

    return products.filter((p) => {
      if (chem.length && !chem.includes(p.chemistry)) {
        return false;
      }

      if (brand.length && !brand.includes(p.brand)) {
        return false;
      }

      if (!q) return true;

      return [
        p.code,
        p.brand,
        p.chemistry,
        p.applications,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [products, query, chem, brand]);

  const shown = list.slice(0, visible);
  const remaining = list.length - shown.length;
  const next = Math.min(PAGE_SIZE, remaining);

  const filterCount = chem.length + brand.length;
  const hasFilter = filterCount > 0;

  const loadMore = () => {
    if (loading) return;

    setLoading(true);

    timer.current = setTimeout(() => {
      setVisible((v) => v + PAGE_SIZE);
      setLoading(false);
    }, LOAD_DELAY);
  };

  const filterProps = {
    chemistry,
    brands,
    chem,
    brand,
    onChemChange: changeChemistry,
    onBrandChange: changeBrand,
  };

  return (
    <section className="pcat">
      <div className="container">
        <div className="pcat__panel" data-reveal="up">
          <aside className="pcat__side">
            <div className="pcat__side-head">
              <h2 className="pcat__side-title">
                Filters
              </h2>

              {hasFilter && (
                <button
                  type="button"
                  className="pcat__clear"
                  onClick={clearFilters}
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterContent
              {...filterProps}
              open={open}
              toggle={toggle}
              toggleChemistry={toggleChemistry}
            />
          </aside>

          <div className="pcat__main">
            <div className="pcat__bar">
              <p className="pcat__count" aria-live="polite">
                Showing {shown.length} of {list.length} products
              </p>

              <label className="pcat__search">
                <input
                  type="search"
                  placeholder="Search products"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    reset();
                  }}
                  aria-label="Search products"
                />

                <FiSearch aria-hidden="true" />
              </label>

              <button
                ref={filterButtonRef}
                type="button"
                className={`pcat__filter-btn ${
                  hasFilter ? "has-filter" : ""
                }`}
                aria-haspopup="dialog"
                aria-expanded={drawerOpen}
                aria-controls="pcat-filter-drawer"
                onClick={() => setDrawerOpen(true)}
              >
                <FiSliders aria-hidden="true" />

                <span>Filters</span>

                {hasFilter && (
                  <span className="pcat__filter-count">
                    {filterCount}
                  </span>
                )}
              </button>
            </div>

            {list.length ? (
              <ul className="pcat__list">
                {shown.map((p, i) => (
                  <li
                    key={p.id}
                    className="pcat__card"
                    style={{
                      animationDelay: `${
                        (i % PAGE_SIZE) * 70
                      }ms`,
                    }}
                  >
                    <div className="pcat__card-head">
                      <h3 className="pcat__code">
                        {p.code}
                      </h3>

                      {p.tds && (
                        <a
                          className="pcat__tds"
                          href={p.tds}
                          target="_blank"
                          rel="noreferrer"
                          download
                        >
                          <FiDownload aria-hidden="true" />
                          Technical Data Sheet
                        </a>
                      )}
                    </div>

                    <div className="pcat__card-body">
                      <div className="pcat__info">
                        <p className="pcat__label">
                          Chemistry
                        </p>

                        <p className="pcat__value">
                          {p.chemistry}
                        </p>

                        <Acc
                          title="Applications"
                          className="pcat__acc--gap"
                        >
                          <p className="pcat__value">
                            {p.applications}
                          </p>
                        </Acc>
                      </div>

                      <div className="pcat__specs">
                        <Acc title="Specifications">
                          <dl className="pcat__spec-list">
                            {p.specs.map((s) => (
                              <div
                                key={s.label}
                                className="pcat__spec"
                              >
                                <dt>{s.label}</dt>
                                <dd>{s.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </Acc>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pcat__empty">
                No products match your filters.
              </p>
            )}

            {remaining > 0 && (
              <div className="pcat__more">
                <button
                  type="button"
                  className="pcat__more-btn"
                  onClick={loadMore}
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="pcat__spin"
                        aria-hidden="true"
                      />

                      Loading...
                    </>
                  ) : (
                    <>
                      Load {next} More Products
                      <FiChevronDown aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <div
            className={`pcat__drawer-layer ${
              drawerOpen ? "is-open" : ""
            }`}
            aria-hidden={!drawerOpen}
            inert={drawerOpen ? undefined : ""}
            data-lenis-prevent
          >
            <div
              className="pcat__drawer-overlay"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />

            <aside
              ref={drawerRef}
              id="pcat-filter-drawer"
              className="pcat__drawer"
              role="dialog"
              aria-modal={drawerOpen ? true : undefined}
              aria-labelledby="pcat-drawer-title"
            >
              <div className="pcat__drawer-head">
                <div className="pcat__drawer-title-row">
                  <h2
                    id="pcat-drawer-title"
                    className="pcat__drawer-title"
                  >
                    Filters
                  </h2>

                  <button
                    ref={closeRef}
                    type="button"
                    className="pcat__drawer-close"
                    aria-label="Close filters"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <FiX aria-hidden="true" />
                  </button>
                </div>

                <div className="pcat__drawer-meta">
                  <p className="pcat__drawer-selected">
                    {filterCount}{" "}
                    {filterCount === 1
                      ? "filter selected"
                      : "filters selected"}
                  </p>

                  {hasFilter && (
                    <button
                      type="button"
                      className="pcat__clear"
                      onClick={clearFilters}
                    >
                      Clear all
                    </button>
                  )}
                </div>
              </div>

              <div
                className="pcat__drawer-body"
                data-lenis-prevent
              >
                <FilterContent
                  {...filterProps}
                  open={mobileOpen}
                  toggle={toggleMobile}
                  toggleChemistry={() =>
                    toggleMobile("chemistry")
                  }
                />
              </div>

              <div className="pcat__drawer-footer">
                <button
                  type="button"
                  className="pcat__drawer-apply"
                  onClick={() => setDrawerOpen(false)}
                >
                  Show {list.length}{" "}
                  {list.length === 1
                    ? "Product"
                    : "Products"}
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { FiChevronDown, FiDownload, FiMinus, FiPlus, FiSearch } from "react-icons/fi";
import "./ProductCatalog.css";

const PAGE_SIZE = 5;     // shuru me aur har "Load more" par kitne products
const LOAD_DELAY = 800;  // ms: "Loading..." kitni der dikhe

/* laal gola: open = minus, band = plus */
function Toggle({ open }) {
  return <span className="pcat__tg" aria-hidden="true">{open ? <FiMinus /> : <FiPlus />}</span>;
}

/* card ke andar ka section: desktop par hamesha khula, mobile par dropdown */
function Acc({ title, className = "", children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pcat__acc ${className} ${open ? "is-open" : ""}`}>
      <button type="button" className="pcat__acc-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <FiChevronDown aria-hidden="true" />
      </button>
      <div className="pcat__acc-body">{children}</div>
    </div>
  );
}

/* checkbox list me se value jodna / hatana */
const flip = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export default function ProductCatalog({ data }) {
  const { chemistry, brands, products } = data;
  const [query, setQuery] = useState("");
  const [chem, setChem] = useState([]);
  const [brand, setBrand] = useState([]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  const [open, setOpen] = useState(() => ({
    chemistry: true,
    brand: false,
    ...Object.fromEntries(chemistry.map((g) => [g.id, g.open !== false])),
  }));

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = (key) => setOpen((o) => ({ ...o, [key]: !o[key] }));

  /* Chemistry kholne par uske saare groups bhi khul jayein */
  const toggleChemistry = () =>
    setOpen((o) => {
      const next = !o.chemistry;
      return next
        ? { ...o, chemistry: true, ...Object.fromEntries(chemistry.map((g) => [g.id, true])) }
        : { ...o, chemistry: false };
    });

  /* filter / search badalne par list wapas pehle 5 se shuru */
  const reset = () => {
    clearTimeout(timer.current);
    setLoading(false);
    setVisible(PAGE_SIZE);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (chem.length && !chem.includes(p.chemistry)) return false;
      if (brand.length && !brand.includes(p.brand)) return false;
      if (!q) return true;
      return [p.code, p.brand, p.chemistry, p.applications].join(" ").toLowerCase().includes(q);
    });
  }, [products, query, chem, brand]);

  const shown = list.slice(0, visible);
  const remaining = list.length - shown.length;
  const next = Math.min(PAGE_SIZE, remaining);
  const hasFilter = chem.length > 0 || brand.length > 0;

  /* Load more: pehle loading circle + text, phir agle products */
  const loadMore = () => {
    if (loading) return;
    setLoading(true);
    timer.current = setTimeout(() => {
      setVisible((v) => v + PAGE_SIZE);
      setLoading(false);
    }, LOAD_DELAY);
  };

  return (
    <section className="pcat">
      <div className="container">
        <div className="pcat__panel" data-reveal="up">
          {/* left: filters */}
          <aside className="pcat__side">
            <div className="pcat__side-head">
              <h2 className="pcat__side-title">Filters</h2>
              {hasFilter && (
                <button type="button" className="pcat__clear" onClick={() => { setChem([]); setBrand([]); reset(); }}>
                  Clear all
                </button>
              )}
            </div>

            {/* Chemistry */}
            <div className="pcat__block">
              <button type="button" className="pcat__block-btn" aria-expanded={open.chemistry} onClick={toggleChemistry}>
                <span>Chemistry</span>
                <Toggle open={open.chemistry} />
              </button>
              {open.chemistry && (
                <div className="pcat__block-body">
                  {chemistry.map((group) => (
                    <div key={group.id} className="pcat__group">
                      <button type="button" className="pcat__group-btn" aria-expanded={open[group.id]} onClick={() => toggle(group.id)}>
                        <span>{group.label}</span>
                        <Toggle open={open[group.id]} />
                      </button>
                      {open[group.id] && (
                        <ul className="pcat__opts">
                          {group.items.map((name) => (
                            <li key={name}>
                              <label className="pcat__opt">
                                <input type="checkbox" checked={chem.includes(name)} onChange={() => { setChem((c) => flip(c, name)); reset(); }} />
                                <span className="pcat__box" aria-hidden="true" />
                                <span className="pcat__opt-text">{name}</span>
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

            {/* Brand / Product Family */}
            <div className="pcat__block">
              <button type="button" className="pcat__block-btn" aria-expanded={open.brand} onClick={() => toggle("brand")}>
                <span>Brand / Product Family</span>
                <Toggle open={open.brand} />
              </button>
              {open.brand && (
                <div className="pcat__block-body">
                  <ul className="pcat__opts">
                    {brands.map((name) => (
                      <li key={name}>
                        <label className="pcat__opt">
                          <input type="checkbox" checked={brand.includes(name)} onChange={() => { setBrand((b) => flip(b, name)); reset(); }} />
                          <span className="pcat__box" aria-hidden="true" />
                          <span className="pcat__opt-text">{name}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          {/* right: products */}
          <div className="pcat__main">
            <div className="pcat__bar">
              <p className="pcat__count">Showing {shown.length} of {list.length} products</p>
              <label className="pcat__search">
                <input
                  type="search"
                  placeholder="Search products"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); reset(); }}
                  aria-label="Search products"
                />
                <FiSearch aria-hidden="true" />
              </label>
            </div>

            {list.length ? (
              <ul className="pcat__list">
                {shown.map((p, i) => (
                  <li key={p.id} className="pcat__card" style={{ animationDelay: `${(i % PAGE_SIZE) * 70}ms` }}>
                    <div className="pcat__card-head">
                      <h3 className="pcat__code">{p.code}</h3>
                      {p.tds && (
                        <a className="pcat__tds" href={p.tds} target="_blank" rel="noreferrer" download>
                          <FiDownload aria-hidden="true" />
                          Technical Data Sheet
                        </a>
                      )}
                    </div>
                    <div className="pcat__card-body">
                      <div className="pcat__info">
                        <p className="pcat__label">Chemistry</p>
                        <p className="pcat__value">{p.chemistry}</p>
                        <Acc title="Applications" className="pcat__acc--gap">
                          <p className="pcat__value">{p.applications}</p>
                        </Acc>
                      </div>
                      <div className="pcat__specs">
                        <Acc title="Specifications">
                          <dl className="pcat__spec-list">
                            {p.specs.map((s) => (
                              <div key={s.label} className="pcat__spec">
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
              <p className="pcat__empty">No products match your filters.</p>
            )}

            {remaining > 0 && (
              <div className="pcat__more">
                <button type="button" className="pcat__more-btn" onClick={loadMore} disabled={loading} aria-busy={loading}>
                  {loading ? (
                    <>
                      <span className="pcat__spin" aria-hidden="true" />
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
    </section>
  );
}
import { useEffect, useRef, useState } from "react";
import { FaRegFilePdf } from "react-icons/fa";
import { FiChevronDown, FiChevronRight, FiDownload } from "react-icons/fi";
import "./InvestorReports.css";

const LOAD_DELAY = 800; // ms: "Loading..." kitni der dikhe

/* chhota dropdown (Financial Year aur mobile ki Categories): bahar click ya Escape par band */
function Dropdown({ label, options, value, onChange, className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`irp__dd ${className} ${open ? "is-open" : ""}`} ref={ref}>
      <button type="button" className="irp__dd-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{label}</span>
        <FiChevronDown aria-hidden="true" />
      </button>
      <ul className="irp__dd-menu" role="listbox" data-lenis-prevent>
        {options.map((opt) => (
          <li key={opt.id} role="option" aria-selected={opt.id === value}>
            <button
              type="button"
              className={opt.id === value ? "is-selected" : ""}
              onClick={() => { onChange(opt.id); setOpen(false); }}
            >
              {opt.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function InvestorReports({ data }) {
  const { title, text, categories, pageSize, step } = data;
  const [activeId, setActiveId] = useState(categories[0].id);
  const [year, setYear] = useState("all");
  const [visible, setVisible] = useState(pageSize);
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const cat = categories.find((c) => c.id === activeId);
  const list = cat.items.filter((item) => year === "all" || item.year === year);
  const shown = list.slice(0, visible);
  const remaining = list.length - shown.length;
  const next = Math.min(step, remaining);

  const years = cat.yearFilter ? [...new Set(cat.items.map((item) => item.year))] : [];
  const yearOptions = [{ id: "all", label: "All Years" }, ...years.map((y) => ({ id: y, label: y }))];

  const reset = () => {
    clearTimeout(timer.current);
    setLoading(false);
    setVisible(pageSize);
  };
  const pickCategory = (id) => {
    if (id === activeId) return;
    reset();
    setActiveId(id);
    setYear("all");
  };
  const pickYear = (id) => {
    reset();
    setYear(id);
  };

  /* Load more: pehle loading circle + text, phir agle reports */
  const loadMore = () => {
    if (loading) return;
    setLoading(true);
    timer.current = setTimeout(() => {
      setVisible((v) => v + step);
      setLoading(false);
    }, LOAD_DELAY);
  };

  return (
    <section className="irp">
      <div className="container">
        <header className="irp__head" data-reveal="up">
          <h2 className="irp__title">{title}</h2>
          <p className="irp__text">{text}</p>
        </header>

        <div className="irp__panel" data-reveal="up" data-delay="0.1">
          {/* left: categories */}
          <aside className="irp__side">
            <h3 className="irp__side-title">Categories</h3>

            {/* mobile / tablet: categories dropdown me */}
            <div className="irp__cats-dd">
              <Dropdown
                className="irp__dd--cats"
                label={cat.label}
                options={categories.map((c) => ({ id: c.id, label: c.label }))}
                value={activeId}
                onChange={pickCategory}
              />
            </div>

            {/* desktop: left list */}
            <ul className="irp__cats" data-lenis-prevent>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={`irp__cat ${c.id === activeId ? "is-active" : ""}`}
                    aria-current={c.id === activeId}
                    onClick={() => pickCategory(c.id)}
                  >
                    <span>{c.label}</span>
                    <FiChevronRight className="irp__cat-arrow" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* right: reports */}
          <div className="irp__main">
            <div className="irp__bar">
              <p className="irp__count">
                {list.length ? `Showing ${shown.length} of ${list.length} Reports` : "No reports available"}
              </p>
              {cat.yearFilter && (
                <Dropdown
                  label={year === "all" ? "Financial Year" : year}
                  options={yearOptions}
                  value={year}
                  onChange={pickYear}
                />
              )}
            </div>

            {list.length ? (
              <ul className="irp__grid" key={`${activeId}-${year}`}>
                {shown.map((item, i) => (
                  <li key={item.id} className="irp__card" style={{ animationDelay: `${(i % step) * 70}ms` }}>
                    <span className="irp__file"><FaRegFilePdf aria-hidden="true" /></span>
                    <div className="irp__info">
                      <h4 className="irp__name">{item.title}</h4>
                      <a className="irp__dl" href={item.file} target="_blank" rel="noreferrer" download>
                        <FiDownload aria-hidden="true" />
                        Download
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="irp__empty">Reports for this category will be available soon.</p>
            )}

            {remaining > 0 && (
              <div className="irp__more">
                <button type="button" className="irp__more-btn" onClick={loadMore} disabled={loading} aria-busy={loading}>
                  {loading ? (
                    <>
                      <span className="irp__spin" aria-hidden="true" />
                      Loading...
                    </>
                  ) : (
                    <>
                      Load {next} More Reports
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
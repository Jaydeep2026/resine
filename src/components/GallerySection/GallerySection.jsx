import LazyImage from "../LazyImage/LazyImage";

import { useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import PillTabs from "../PillTabs/PillTabs";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./GallerySection.css";

const COUNTS = {
  desktop: 3,
  tablet: 2,
  mobile: 1,
};

export default function GallerySection({ data }) {
  const { title, text, tabs } = data;

  const visible = useVisibleCount(COUNTS);

  const [activeId, setActiveId] = useState(tabs[0].id);
  const [pageIndex, setPageIndex] = useState(0);

  const tab = tabs.find(
    (item) => item.id === activeId
  );

  const pages = Math.max(
    1,
    Math.ceil(tab.items.length / visible)
  );

  const page = Math.min(pageIndex, pages - 1);

  const go = (step) => {
    setPageIndex(
      Math.min(pages - 1, Math.max(0, page + step))
    );
  };

  const swipe = useSwipe(go);

  const changeTab = (id) => {
    setActiveId(id);
    setPageIndex(0);
  };

  return (
    <section className="gl">
      <div className="container">
        <header
          className="gl__head"
          data-reveal="up"
        >
          <h2 className="gl__title">{title}</h2>
          <p className="gl__text">{text}</p>
        </header>

        <div
          className="gl__tabs"
          data-reveal="up"
          data-delay="0.1"
        >
          <PillTabs
            tabs={tabs}
            value={activeId}
            onChange={changeTab}
          />
        </div>

        <div
          className="gl__body"
          data-reveal="up"
          data-delay="0.2"
        >
          <div
            className="gl__stage"
            key={tab.id}
          >
            <div
              className="gl__viewport"
              style={{
                "--p": page,
                "--n": visible,
              }}
              {...swipe}
            >
              <ul className="gl__track">
                {tab.items.map((item) => (
                  <li
                    className="gl__item"
                    key={item.image}
                  >
                    <figure className="gl__card">
                      <LazyImage
                        className="gl__img"
                        src={item.image}
                        alt={item.title}
                      />

                      <figcaption className="gl__caption">
                        <strong className="gl__name">
                          {item.title}
                        </strong>

                        {item.year && (
                          <span className="gl__year">
                            {item.year}
                          </span>
                        )}
                      </figcaption>

                      <span
                        className="gl__notch"
                        aria-hidden="true"
                      />
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="gl__controls">
            <CarouselControls
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              canPrev={page > 0}
              canNext={page < pages - 1}
            >
              {page + 1}/{pages}
            </CarouselControls>
          </div>
        </div>
      </div>
    </section>
  );
}

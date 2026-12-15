import { useLayoutEffect, useRef, useState } from "react";
import "./PillTabs.css";

export default function PillTabs({ tabs, value, onChange, className = "" }) {
  const buttons = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const update = () => {
      const button = buttons.current[value];
      if (button) setIndicator({ left: button.offsetLeft, width: button.offsetWidth });
    };

    update();
    window.addEventListener("resize", update);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);

    return () => window.removeEventListener("resize", update);
  }, [value]);

  return (
    <div className={`pilltabs ${className}`} role="tablist">
      <span
        className="pilltabs__indicator"
        style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
      />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={(node) => {
            buttons.current[tab.id] = node;
          }}
          type="button"
          role="tab"
          aria-selected={tab.id === value}
          className={`pilltabs__tab ${tab.id === value ? "is-active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
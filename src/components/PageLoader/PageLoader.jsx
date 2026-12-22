import LazyImage from "../LazyImage/LazyImage";
import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import "./PageLoader.css";

const LOGO = "/images/loader-logo.png";
const FIRST_MIN = 1500;
const ROUTE_MIN = 500;
const FIRST_MAX = 6000;
const FIRST_EXIT = 1100;
const ROUTE_EXIT = 450;

function LoaderAnimation({ isFirst, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("show");

  useEffect(() => {
    let frame;
    let exitTimer;
    let removeTimer;
    let cancelled = false;
    let finishing = false;
    let ready = !isFirst;
    let current = 0;
    let loadHandler;

    const start = performance.now();
    const minTime = isFirst ? FIRST_MIN : ROUTE_MIN;
    const exitDuration = isFirst ? FIRST_EXIT : ROUTE_EXIT;
    const holdDuration = isFirst ? 180 : 80;

    if (isFirst) {
      const pageLoaded =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise((resolve) => {
              loadHandler = resolve;

              window.addEventListener("load", loadHandler, {
                once: true,
              });
            });

      const fontsReady =
        document.fonts?.ready ?? Promise.resolve();

      Promise.allSettled([pageLoaded, fontsReady]).then(() => {
        if (!cancelled) {
          ready = true;
        }
      });
    }

    const animate = (now) => {
      if (cancelled) return;

      const elapsed = now - start;

      if (
        (ready && elapsed >= minTime) ||
        elapsed >= FIRST_MAX
      ) {
        finishing = true;
      }

      const speed = isFirst ? 650 : 100;
      const smoothing = isFirst ? 0.085 : 0.25;

      const target = finishing
        ? 100
        : Math.min(
            92,
            92 * (1 - Math.exp(-elapsed / speed))
          );

      current += (target - current) * smoothing;

      if (finishing && current >= 99.7) {
        setProgress(100);

        exitTimer = setTimeout(() => {
          if (cancelled) return;

          setPhase("hide");

          removeTimer = setTimeout(() => {
            if (!cancelled) {
              onComplete();
            }
          }, exitDuration);
        }, holdDuration);

        return;
      }

      setProgress(current);
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelled = true;

      cancelAnimationFrame(frame);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);

      if (loadHandler) {
        window.removeEventListener("load", loadHandler);
      }
    };
  }, [isFirst, onComplete]);

  return (
    <div
      className={`rplLoader ${
        !isFirst ? "rplLoader--route" : ""
      } ${phase === "hide" ? "is-hidden" : ""}`}
      role="status"
      aria-label="Loading page"
    >
      <div className="rplLoader__inner">
        <div className="rplLoader__logo">
          <LazyImage
            className="rplLoader__base"
            src={LOGO}
            alt=""
            aria-hidden="true"
            loading="eager"
          />

          <LazyImage
            className="rplLoader__fill"
            src={LOGO}
            alt="Resins & Plastics Ltd."
            loading="eager"
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
            }}
          />
        </div>

        <div
          className="rplLoader__track"
          aria-hidden="true"
        >
          <span
            className="rplLoader__bar"
            style={{
              transform: `scaleX(${progress / 100})`,
            }}
          />
        </div>

        <p
          className="rplLoader__pct"
          aria-hidden="true"
        >
          {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
}

export default function PageLoader() {
  const { pathname, key } = useLocation();

  const navigationKey = `${pathname}-${key}`;
  const initialKey = useRef(navigationKey);
  const firstCompleted = useRef(false);

  const [completedKey, setCompletedKey] = useState(null);

  const isFirst =
    !firstCompleted.current &&
    navigationKey === initialKey.current;

  const handleComplete = useCallback(() => {
    firstCompleted.current = true;
    setCompletedKey(navigationKey);
  }, [navigationKey]);

  if (completedKey === navigationKey) return null;

  return (
    <LoaderAnimation
      key={navigationKey}
      isFirst={isFirst}
      onComplete={handleComplete}
    />
  );
}
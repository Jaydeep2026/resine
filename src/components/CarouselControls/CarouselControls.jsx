import ArrowIcon from "../Icons/ArrowIcon";
import "./CarouselControls.css";

export default function CarouselControls({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  children,
}) {
  return (
    <div className="cc">
      <button
        type="button"
        className="cc__arrow"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous"
      >
        <ArrowIcon direction="left" />
      </button>
      <div className="cc__center">{children}</div>
      <button
        type="button"
        className="cc__arrow"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next"
      >
        <ArrowIcon direction="right" />
      </button>
    </div>
  );
}
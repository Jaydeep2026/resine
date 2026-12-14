import { useRef } from "react";

export default function useSwipe(onSwipe, threshold = 40) {
  const startX = useRef(null);

  return {
    onTouchStart: (event) => {
      startX.current = event.touches[0].clientX;
    },
    onTouchEnd: (event) => {
      if (startX.current === null) return;
      const distance = event.changedTouches[0].clientX - startX.current;
      if (Math.abs(distance) > threshold) onSwipe(distance < 0 ? 1 : -1);
      startX.current = null;
    },
  };
}
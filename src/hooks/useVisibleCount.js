import { useEffect, useState } from "react";

const readCount = (counts) => {
  const width = window.innerWidth;
  if (width >= 1025) return counts.desktop;
  if (width >= 641) return counts.tablet;
  return counts.mobile;
};

export default function useVisibleCount(counts) {
  const [count, setCount] = useState(() => readCount(counts));

  useEffect(() => {
    const onResize = () => setCount(readCount(counts));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [counts.desktop, counts.tablet, counts.mobile]);

  return count;
}

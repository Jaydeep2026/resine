import { useEffect, useState } from "react";

const STEP = 0.5;
const MAX_ZOOM = 4;

const readZoom = () => {
  const viewport = window.visualViewport;
  if (!viewport || viewport.scale <= 1.05) return 1;
  return Math.min(MAX_ZOOM, Math.ceil(viewport.scale / STEP) * STEP);
};

export default function usePinchZoom() {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return undefined;

    let timer = 0;

    const onChange = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setZoom(readZoom()), 250);
    };

    viewport.addEventListener("resize", onChange);

    return () => {
      clearTimeout(timer);
      viewport.removeEventListener("resize", onChange);
    };
  }, []);

  return zoom;
}
import { useEffect, useRef } from "react";

export default function LazyImage({
  src,
  alt = "",
  priority = false,
  fade = true,
  loading = priority ? "eager" : "lazy",
  decoding = priority ? "auto" : "async",
  fetchPriority = priority ? "high" : "auto",
  onLoad,
  onError,
  ...props
}) {
  const imgRef = useRef(null);
  const animatedSrc = useRef(null);
  const animationRef = useRef(null);

  function reveal(img) {
    const url = img.currentSrc || img.src;
    if (!fade || !img.complete || !img.naturalWidth || animatedSrc.current === url) return;
    animatedSrc.current = url;
    animationRef.current?.cancel();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !img.animate) return;
    try {
      animationRef.current = img.animate(
        [{ filter: "opacity(0)" }, { filter: "opacity(1)" }],
        { duration: 800, easing: "cubic-bezier(0.4, 0, 0.2, 1)", composite: "add" }
      );
    } catch {
      // Keep the image visible if additive animation is unsupported.
    }
  }

  useEffect(() => {
    const img = imgRef.current;
    if (img) reveal(img);
  }, [src, props.srcSet, fade]);

  useEffect(() => () => {
    animationRef.current?.cancel();
    animatedSrc.current = null;
  }, []);

  return (
    <img
      {...props}
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onLoad={(event) => {
        reveal(event.currentTarget);
        onLoad?.(event);
      }}
      onError={(event) => {
        animationRef.current?.cancel();
        animatedSrc.current = null;
        onError?.(event);
      }}
    />
  );
}

import { useEffect, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import usePinchZoom from "../../hooks/usePinchZoom";
import "./PdfViewer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const MAX_PIXEL_RATIO = 3;
const MAX_CANVAS_PIXELS = 16000000;

function PdfPage({ doc, number, ratio, zoom }) {
  const pageRef = useRef(null);
  const canvasRef = useRef(null);
  const taskRef = useRef(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);
  const [aspect, setAspect] = useState(ratio);
  const [ready, setReady] = useState(false);

  const boost = visible ? zoom : 1;

  useEffect(() => {
    const element = pageRef.current;
    if (!element) return undefined;

    const nearObserver = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: "1000px 0px",
    });
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "150px 0px",
    });

    nearObserver.observe(element);
    visibleObserver.observe(element);

    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = pageRef.current;
    if (!element) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!near || !width || !canvas) return undefined;

    let cancelled = false;

    const render = async () => {
      const previous = taskRef.current;
      if (previous) {
        previous.cancel();
        await previous.promise.catch(() => undefined);
      }
      if (cancelled) return;

      const page = await doc.getPage(number);
      if (cancelled) return;

      const base = page.getViewport({ scale: 1 });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const wanted = (width / base.width) * pixelRatio * boost;
      const limit = Math.sqrt(MAX_CANVAS_PIXELS / (base.width * base.height));
      const viewport = page.getViewport({ scale: Math.min(wanted, limit) });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      setAspect(base.width / base.height);

      const task = page.render({ canvasContext: canvas.getContext("2d"), viewport });
      taskRef.current = task;

      try {
        await task.promise;
        if (!cancelled) setReady(true);
      } catch (error) {
        if (error && error.name !== "RenderingCancelledException") console.error(error);
      }
    };

    render();

    return () => {
      cancelled = true;
      if (taskRef.current) taskRef.current.cancel();
    };
  }, [doc, number, near, width, boost]);

  useEffect(() => {
    if (near) return;
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
    setReady(false);
  }, [near]);

  return (
    <div
      ref={pageRef}
      className={`pv__page ${ready ? "is-ready" : ""}`}
      style={{ aspectRatio: aspect }}
    >
      <canvas ref={canvasRef} className="pv__canvas" aria-label={`Page ${number}`} />
    </div>
  );
}

export default function PdfViewer({ url }) {
  const zoom = usePinchZoom();
  const [state, setState] = useState({ status: "loading", doc: null, pages: 0, ratio: 0.707 });

  useEffect(() => {
    let cancelled = false;
    const loading = pdfjs.getDocument({ url, verbosity: pdfjs.VerbosityLevel.ERRORS });

    setState({ status: "loading", doc: null, pages: 0, ratio: 0.707 });

    loading.promise
      .then(async (doc) => {
        const first = await doc.getPage(1);
        const viewport = first.getViewport({ scale: 1 });
        if (cancelled) return;
        setState({
          status: "ready",
          doc,
          pages: doc.numPages,
          ratio: viewport.width / viewport.height,
        });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", doc: null, pages: 0, ratio: 0.707 });
      });

    return () => {
      cancelled = true;
      loading.destroy();
    };
  }, [url]);

  if (state.status === "error") {
    return (
      <p className="pv__status" role="alert">
        The report could not be displayed.{" "}
        <a href={url} target="_blank" rel="noreferrer">
          Open the PDF
        </a>
      </p>
    );
  }

  if (state.status === "loading") {
    return (
      <div className="pv" aria-busy="true">
        <div className="pv__page" style={{ aspectRatio: state.ratio }} />
      </div>
    );
  }

  return (
    <div className="pv">
      {Array.from({ length: state.pages }, (_, index) => (
        <PdfPage
          key={index}
          doc={state.doc}
          number={index + 1}
          ratio={state.ratio}
          zoom={zoom}
        />
      ))}
    </div>
  );
}
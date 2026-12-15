import { useEffect } from "react";

const SELECTOR = "[data-reveal]";
const ROOT_MARGIN = "0px 0px -8% 0px";

export default function useScrollReveal(dependency) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const intersection =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-revealed");
                intersection.unobserve(entry.target);
              });
            },
            { threshold: 0, rootMargin: ROOT_MARGIN }
          );

    const setDelay = (element) => {
      const parent = element.parentElement;

      if (parent && parent.dataset.revealGroup) {
        const step = parseFloat(parent.dataset.revealGroup) || 0.1;
        const siblings = Array.from(parent.children).filter((child) =>
          child.hasAttribute("data-reveal")
        );
        element.style.setProperty("--rd", `${siblings.indexOf(element) * step}s`);
      }

      if (element.dataset.delay) element.style.setProperty("--rd", `${element.dataset.delay}s`);
    };

    const register = (element) => {
      if (!element.dataset.revealReady) {
        element.dataset.revealReady = "true";
        setDelay(element);
      }

      if (element.classList.contains("is-revealed")) return;

      if (reduceMotion || !intersection) element.classList.add("is-revealed");
      else intersection.observe(element);
    };

    const scan = (root) => {
      if (root.matches && root.matches(SELECTOR)) register(root);
      root.querySelectorAll(SELECTOR).forEach(register);
    };

    scan(document.body);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) scan(node);
        });
      });
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      if (intersection) intersection.disconnect();
    };
  }, [dependency]);
}
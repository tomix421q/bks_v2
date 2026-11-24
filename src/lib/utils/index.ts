import type { Action } from "svelte/action";

export const viewport: Action<HTMLElement, undefined, { onenterViewport: () => void }> = (node) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.dispatchEvent(new CustomEvent('enterViewport'));
          observer.unobserve(node); 
        }
      });
    },
    { threshold: 0.5 } 
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    }
  };
};
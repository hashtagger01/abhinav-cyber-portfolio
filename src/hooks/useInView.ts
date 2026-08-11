"use client";

import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement>({
  threshold = 0.2,
  rootMargin = "0px 0px -10% 0px",
  root = null,
}: IntersectionObserverInit = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold, rootMargin, root });

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, root]);

  return { ref, inView };
}

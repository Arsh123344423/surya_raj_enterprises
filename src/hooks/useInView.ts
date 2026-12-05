"use client";

import { useEffect, useRef, useState } from "react";

const callbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        }
      },
      { threshold: 0.15 }
    );
  }
  return sharedObserver;
}

export function useInView<T extends HTMLElement = HTMLElement>(
  options?: { fallback?: boolean }
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If already in view, nothing to observe
    if (isInView) return;

    const observer = getSharedObserver();
    if (!observer) {
      setIsInView(true);
      return;
    }

    callbacks.set(el, () => setIsInView(true));
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [isInView]);

  return [ref, isInView];
}

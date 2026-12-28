import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

function isNearViewport(element: HTMLElement) {
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  const rect = element.getBoundingClientRect();
  if (rect.top < viewHeight * 1.05 && rect.bottom > -40) return true;
  const top = element.offsetTop;
  return top < window.scrollY + viewHeight * 1.05;
}

export function ScrollReveal({ children, className = "", delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [flat, setFlat] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    if (element.offsetHeight > (window.innerHeight || 800) * 1.15) {
      setFlat(true);
    }

    if (isNearViewport(element)) {
      setVisible(true);
      return;
    }

    const reveal = () => setVisible(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: [0, 0.05, 0.12], rootMargin: "80px 0px 80px 0px" },
    );
    observer.observe(element);

    const onScrollOrResize = () => {
      if (isNearViewport(element)) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
      }
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    const fallback = window.setTimeout(() => {
      if (isNearViewport(element)) reveal();
    }, 450);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const style: CSSProperties | undefined = delayMs
    ? { transitionDelay: visible ? `${delayMs}ms` : "0ms" }
    : undefined;

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${flat ? "is-flat" : ""} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}

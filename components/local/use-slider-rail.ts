import { useEffect, useRef, useState } from "react";

export function useSliderRail(slideCount: number, railKey?: string) {
  const railRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ canPrevious: false, canNext: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateEdges = () => {
      const canPrevious = rail.scrollLeft > 1;
      const canNext = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setEdges((current) =>
        current.canPrevious === canPrevious && current.canNext === canNext
          ? current
          : { canPrevious, canNext },
      );
    };

    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    for (const slide of rail.children) observer.observe(slide);
    rail.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateEdges);
    };
  }, [slideCount, railKey]);

  const scroll = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left: direction * rail.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return { railRef, scroll, ...edges };
}

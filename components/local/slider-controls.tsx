import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type SliderControlsProps = {
  canPrevious: boolean;
  canNext: boolean;
  previousLabel: string;
  nextLabel: string;
  onMove: (direction: -1 | 1) => void;
  className: string;
  sideFrom?: "md" | "lg";
  children?: ReactNode;
};

export function SliderControls({
  canPrevious,
  canNext,
  previousLabel,
  nextLabel,
  onMove,
  className,
  sideFrom = "md",
  children,
}: SliderControlsProps) {
  const buttonClass = `site-icon-control pointer-events-auto border border-brand-gold-line bg-white text-brand-gold-ink shadow-sm enabled:cursor-pointer enabled:hover:border-brand-gold-ink enabled:hover:bg-brand-gold-ink enabled:hover:text-white disabled:border-[#e1dbcf] disabled:bg-[#f4f1ea] disabled:text-[#857a66] disabled:shadow-none ${sideFrom === "lg" ? "lg:disabled:invisible" : "md:disabled:invisible"}`;

  return (
    <div className={`pointer-events-none flex items-center justify-center gap-(--site-control-gap) ${sideFrom === "lg" ? "lg:justify-between" : "md:justify-between"} ${className}`}>
      <button type="button" aria-label={previousLabel} disabled={!canPrevious} onClick={() => onMove(-1)} className={buttonClass}>
        <ChevronLeft aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.8} />
      </button>
      {children}
      <button type="button" aria-label={nextLabel} disabled={!canNext} onClick={() => onMove(1)} className={buttonClass}>
        <ChevronRight aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.8} />
      </button>
    </div>
  );
}

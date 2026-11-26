"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef } from "react";

const preferences = [
  {
    label: "Pakistan · PKR",
    name: "Country and currency",
    detail: "Delivery is available in Pakistan. Prices and checkout use Pakistani rupees (PKR).",
  },
  {
    label: "English",
    name: "Language",
    detail: "The storefront and checkout are available in English.",
  },
];

export function StorePreferences({ mobile = false }: { mobile?: boolean }) {
  const group = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsidePress = (event: PointerEvent) => {
      const root = rootRef.current;
      if (event.target instanceof Node && !root?.contains(event.target)) {
        root?.querySelector("details[open]")?.removeAttribute("open");
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  return (
    <div
      ref={rootRef}
      className={mobile ? "relative grid grid-cols-[1.25fr_0.75fr]" : "hidden items-center gap-3 sm:flex"}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const opened = rootRef.current?.querySelector("details[open]");
        if (!opened) return;
        event.stopPropagation();
        opened.removeAttribute("open");
        opened.querySelector("summary")?.focus();
      }}
    >
      {preferences.map(({ label, name, detail }) => (
        <details key={name} name={group} className={mobile ? "group border-r border-[#e5e2dc]" : "group relative"}>
          <summary
            aria-label={`${name}: ${label}`}
            className={`flex cursor-pointer list-none items-center gap-1.5 whitespace-nowrap leading-none outline-offset-[-2px] hover:text-brand-gold-ink focus-visible:outline-2 focus-visible:outline-brand-gold-ink [&::-webkit-details-marker]:hidden ${mobile ? "h-full min-h-11 justify-center px-2" : "min-h-8 px-1"}`}
          >
            {label}
            <ChevronDown aria-hidden="true" className="size-3 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" strokeWidth={1.6} />
          </summary>
          <div className={`absolute top-full z-30 rounded-lg border border-brand-gold-line bg-white p-3 text-left font-paragraph text-sm leading-relaxed tracking-normal text-[#4d4a44] shadow-lg ${mobile ? "inset-x-0" : "left-0 w-64"}`}>
            <p className="font-heading font-medium text-[#302a23]">{name}</p>
            <p className="mt-1">{detail}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

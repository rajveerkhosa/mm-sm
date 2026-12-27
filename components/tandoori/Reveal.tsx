"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Stagger within a group, in ms. Keep small — this should feel like settling, not choreography. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Reveals its children once, the first time they scroll into view.
 *
 * Hand-rolled on IntersectionObserver rather than pulling in an animation
 * library for one effect. The hidden state lives in CSS (`.t-reveal` in
 * globals.css), not in React state, which is what keeps three awkward cases
 * correct:
 *  - No hydration flicker: the server already renders the hidden state, so
 *    content never paints visible and then snaps away.
 *  - No JS: a <noscript> rule in the subsite layout reveals everything.
 *  - Reduced motion: a media query reveals everything with no transition, so
 *    this component never has to branch on it.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already past it on load (deep link, restored scroll) — show immediately.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("t-reveal--in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn("t-reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

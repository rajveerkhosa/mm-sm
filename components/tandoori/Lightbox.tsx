"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type LightboxShot = {
  /** Full web path, e.g. /tandoori-nights/images/dishes/butter-chicken.jpg */
  src: string;
  /** Shown under the image and used as the alt text. */
  caption: string;
};

/**
 * Click-to-enlarge for the food photography.
 *
 * Written by hand rather than pulled from a package because the accessible
 * parts are the whole job and most lightbox libraries get them wrong:
 *
 *  - Focus moves into the dialog on open and returns to the thumbnail that
 *    opened it on close, so keyboard users don't get dumped at the top.
 *  - Tab is trapped inside while open; Escape closes; arrows move between
 *    images.
 *  - Background scroll is locked, with the scrollbar's width replaced as
 *    padding so the page doesn't jump sideways.
 *  - The backdrop is a plain div, not a button, so screen readers don't
 *    announce a giant unlabelled control; Escape and the close button are the
 *    documented ways out.
 */
export function Lightbox({
  shots,
  index,
  onClose,
  onNavigate,
}: {
  shots: LightboxShot[];
  /** Index of the open shot, or null when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  const open = index !== null;
  const shot = open ? shots[index] : null;

  const go = useCallback(
    (delta: number) => {
      if (index === null || shots.length === 0) return;
      onNavigate((index + delta + shots.length) % shots.length);
    },
    [index, shots.length, onNavigate],
  );

  // Remember what had focus, move it into the dialog, restore it on close.
  useEffect(() => {
    if (!open) return;
    restoreTo.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => restoreTo.current?.focus?.();
  }, [open]);

  // Lock background scroll without letting the page shift as the scrollbar goes.
  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
    };
  }, [open]);

  // Keyboard: Escape out, arrows between, Tab trapped inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  if (!open || !shot) return null;

  const many = shots.length > 1;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm motion-safe:animate-[fadeUp_200ms_ease-out] sm:p-8"
    >
      {/* Click-away. Inert to assistive tech; Escape and the button are the
          announced exits. */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {many && (
        <>
          <NavButton side="left" onClick={() => go(-1)} />
          <NavButton side="right" onClick={() => go(1)} />
        </>
      )}

      <figure className="relative z-[1] flex max-h-full w-full max-w-5xl flex-col items-center gap-4">
        <div className="relative max-h-[78vh] w-full">
          <Image
            // Keyed so React swaps the element between shots instead of
            // reusing one <img>, which would flash the previous photograph
            // scaled to the new one's box.
            key={shot.src}
            src={shot.src}
            alt={shot.caption}
            width={1600}
            height={1600}
            sizes="(min-width: 1024px) 60vw, 92vw"
            quality={88}
            className="mx-auto max-h-[78vh] w-auto rounded-lg object-contain"
            priority
          />
        </div>
        <figcaption className="text-center text-sm text-white/80">
          {shot.caption}
          {many && (
            <span className="ml-3 text-white/45">
              {index + 1} / {shots.length}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 ${
        side === "left" ? "left-2 sm:left-6" : "right-2 sm:right-6"
      }`}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}

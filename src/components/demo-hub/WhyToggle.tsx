"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { demoNotes } from "@/lib/demo/notes";

interface WhyToggleProps {
  slug?: string;
}

export function WhyToggle({ slug }: WhyToggleProps) {
  const pathname = usePathname();
  const resolvedSlug = slug ?? pathname?.split("/").filter(Boolean)[1] ?? "";
  const notes = demoNotes[resolvedSlug] ?? [];
  const [active, setActive] = useState(false);
  const [openNote, setOpenNote] = useState<number | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const measure = () => {
      if (!overlayRef.current) return;
      overlayRef.current.style.height = `${Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      )}px`;
    };

    const frame = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(document.body);
    observer?.observe(document.documentElement);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenNote(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  if (notes.length === 0) return null;

  const activeNote = openNote !== null ? notes[openNote] ?? null : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActive((current) => !current);
          setOpenNote(null);
        }}
        aria-pressed={active}
        className="fixed bottom-4 left-4 z-[60] inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-full border border-[#0A1C4D]/15 bg-white px-4 py-2 text-sm font-semibold text-[#0A1C4D] shadow-lg transition-colors hover:bg-[#FFF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] focus-visible:ring-offset-2">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-[#F58220]"
        />
        {active ? "Sembunyikan catatan" : "Kenapa begini?"}
      </button>

      {active &&
        createPortal(
          <div
            ref={overlayRef}
            role="group"
            aria-label="Catatan keputusan desain"
            className="pointer-events-none absolute inset-x-0 top-0 z-[55]">
            {notes.map((note, index) => (
              <button
                key={note.label}
                type="button"
                onClick={() =>
                  setOpenNote((current) => (current === index ? null : index))
                }
                aria-expanded={openNote === index}
                aria-label={`Catatan ${index + 1}: ${note.label}`}
                title={note.label}
                style={{ left: `${note.x}%`, top: `${note.y}%` }}
                className="pointer-events-auto absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full border-2 border-white bg-[#F58220] text-xs font-bold text-[#0A1C4D] shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1C4D] focus-visible:ring-offset-2">
                {index + 1}
              </button>
            ))}
          </div>,
          document.body
        )}

      {activeNote &&
        createPortal(
          <aside
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-4 right-4 z-[65] rounded-xl border border-border bg-white p-5 text-left shadow-xl sm:left-auto sm:right-4 sm:w-96">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#A8530F]">
                  Catatan {(openNote ?? 0) + 1}
                </p>
                <h3 className="mt-1 text-base font-bold text-foreground">
                  {activeNote.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenNote(null)}
                aria-label="Tutup catatan"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lg leading-none text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]">
                ×
              </button>
            </div>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">
              {activeNote.why}
            </p>
          </aside>,
          document.body
        )}
    </>
  );
}

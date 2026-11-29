"use client";

import ActionIcon from "@/frontend/components/ActionIcon";
import { X } from "lucide-react";
import useDialog from "@/frontend/lib/useDialog";

export default function DetailModal({ open, onClose, eyebrow, title, children, size = "default" }) {
  const dialogRef = useDialog(open, onClose);

  if (!open) return null;

  return (
    <div
      className="glass-scrim fixed inset-0 z-[100] flex items-end justify-center overscroll-contain bg-black/60 p-2 [padding-bottom:max(.5rem,env(safe-area-inset-bottom))] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        ref={dialogRef}
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        className={`glass-dialog detail-sheet min-w-0 w-full overflow-y-auto overscroll-contain rounded-[1.5rem] [-webkit-overflow-scrolling:touch] ${
          size === "wide" ? "max-w-6xl" : "max-w-xl"
        }`}
      >
        <div className="detail-sheet-header flex items-start justify-between gap-3 border-b border-line/60 px-4 py-4 sm:gap-6 sm:px-8 sm:py-5">
          <div className="min-w-0">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id="detail-modal-title" className="mt-1 break-words font-display text-xl font-semibold leading-snug text-ink sm:text-3xl">
              {title}
            </h2>
          </div>
          <button
            type="button"
            data-dialog-close
            onClick={onClose}
            aria-label="Tutup detail"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-emerald/40 hover:text-emerald-deep"
          >
            <ActionIcon icon={X} />
          </button>
        </div>
        <div className="min-w-0 break-words p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

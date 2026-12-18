"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ProjectLightboxProps {
  src: string;
  alt: string;
  title: string;
  onClose: () => void;
}

export function ProjectLightbox({ src, alt, title, onClose }: ProjectLightboxProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} preview`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#12110f]/90 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-[#f2ede4]/14 bg-elevated shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f2ede4]/10 px-5 py-3">
          <span className="text-sm font-medium text-ink">{title}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2ede4]/15 text-ink-secondary transition-colors hover:border-[#f2ede4]/35 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-auto bg-[#151412] p-2">
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[78vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}

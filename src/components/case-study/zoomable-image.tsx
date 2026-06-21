"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Expand, X } from "lucide-react";

type ZoomableImageProps = {
  src: string;
  alt: string;
  sizes: string;
  wrapperClassName?: string;
  frameClassName?: string;
  imageClassName?: string;
  backgroundClassName?: string;
  ctaLabel?: string;
};

export function ZoomableImage({
  src,
  alt,
  sizes,
  wrapperClassName = "",
  frameClassName = "",
  imageClassName = "object-contain",
  backgroundClassName = "bg-white",
  ctaLabel = "Click to view",
}: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`group block w-full border border-border text-left ${backgroundClassName} ${wrapperClassName}`}
        aria-label={`Zoom ${alt}`}
      >
        <div className={`relative flex items-center justify-center overflow-hidden ${backgroundClassName} ${frameClassName}`}>
          <Image
            src={src}
            alt={alt}
            width={1400}
            height={2000}
            unoptimized
            className={`h-auto w-full transition-transform duration-300 group-hover:scale-[1.015] ${imageClassName}`}
            sizes={sizes}
          />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-black/10 bg-white px-4 py-3">
          <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            Vertical diagram preview
          </span>
          <span className="inline-flex items-center gap-2 border border-black/10 bg-neutral-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-700 shadow-sm">
            <Expand className="h-3.5 w-3.5" />
            {ctaLabel}
          </span>
        </div>
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#111]/82 p-4 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/45 text-white transition-colors hover:bg-black/65"
            aria-label="Close zoomed image"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative h-[92vh] w-full max-w-5xl overflow-hidden border border-white/20 bg-white shadow-[0_32px_80px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

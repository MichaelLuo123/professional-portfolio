"use client";

import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export function Screenshots({
  title,
  images,
  thumbnail = false,
}: {
  title: string;
  images: Screenshot[];
  thumbnail?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const image = images[index];

  function change(step: number) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  return (
    <>
      <button
        type="button"
        aria-label={`View ${title} ${images.length === 1 ? "screenshot" : "screenshots"}`}
        aria-haspopup="dialog"
        className={thumbnail ? "project-preview" : "text-link"}
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        {thumbnail ? (
          <>
            <span className="relative block h-full w-full">
              <Image
                fill
                unoptimized
                loading="eager"
                src={images[0].src}
                alt={images[0].alt}
                className="object-contain"
              />
            </span>
            <Expand
              size={15}
              aria-hidden="true"
              className="absolute bottom-2 right-2 rounded-md bg-background/95 p-1.5 box-content shadow-sm ring-1 ring-border"
            />
          </>
        ) : (
          <>
            <ImageIcon size={16} aria-hidden="true" /> Screenshot
          </>
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={`${title} screenshot viewer`}
        className="m-auto w-[min(50rem,94vw)] rounded-2xl border bg-background p-4 text-foreground shadow-xl backdrop:bg-black/60 sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const box = event.currentTarget.getBoundingClientRect();
            const { clientX: x, clientY: y } = event;
            if (x < box.left || x > box.right || y < box.top || y > box.bottom)
              dialog.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") change(-1);
          if (event.key === "ArrowRight") change(1);
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <strong className="text-lg tracking-tight">{title}</strong>
          <button
            type="button"
            aria-label="Close screenshot"
            className="viewer-button"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <figure aria-live="polite" aria-atomic="true">
          <Image
            key={image.src}
            src={image.src}
            width={image.width}
            height={image.height}
            loading="eager"
            unoptimized
            alt={image.alt}
            className="h-auto max-h-[56dvh] w-full rounded-lg object-contain"
          />
          <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {image.caption}
          </figcaption>
        </figure>
        {images.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-4 text-sm tabular-nums">
            <button
              type="button"
              className="viewer-button"
              aria-label="Previous screenshot"
              onClick={() => change(-1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            {index + 1} of {images.length}
            <button
              type="button"
              className="viewer-button"
              aria-label="Next screenshot"
              onClick={() => change(1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

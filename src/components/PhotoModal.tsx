"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { DecodedOriginal, DecodedPhoto } from "@/components/DecodedPhoto";
import type { Photo } from "@/data/gallery";
import { cn } from "@/lib/utils";

type PhotoModalProps = {
  photo: Photo | null;
  photos: Photo[];
  onClose: () => void;
  onSelect: (photo: Photo) => void;
  onPrevious: () => void;
  onNext: () => void;
};

const iconButton = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/65 text-salt transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sand";

export function PhotoModal({ photo, photos, onClose, onSelect, onPrevious, onNext }: PhotoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const activeThumbnail = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number }>();
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);
  const isOpen = photo !== null;
  const activeIndex = photos.findIndex((item) => item.id === photo?.id);
  const canNavigate = photos.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    setFullscreenAvailable(document.fullscreenEnabled);
    return () => dialog.close();
  }, [isOpen]);

  useEffect(() => {
    const strip = thumbnailsRef.current;
    const thumbnail = activeThumbnail.current;
    if (!strip || !thumbnail) return;

    const left = thumbnail.offsetLeft;
    const right = left + thumbnail.offsetWidth;
    strip.scrollLeft = Math.min(left, Math.max(strip.scrollLeft, right - strip.clientWidth));
  }, [activeIndex]);

  const startSwipe = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined;
  };

  const endSwipe = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = undefined;
    if (!start || !canNavigate) return;

    const touch = event.changedTouches[0];
    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y) * 1.5) return;

    if (x < 0) onNext();
    else onPrevious();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo?.title}
      className="photo-viewer fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-black p-0 text-salt backdrop:bg-black"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (!canNavigate) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          onPrevious();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          onNext();
        }
      }}
    >
      {photo && (
        <div className="grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto_auto]">
          <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-5">
            <p className="min-w-0 truncate font-display text-xl">{photo.title}</p>
            <div className="flex shrink-0 gap-2">
              {fullscreenAvailable && (
                <button
                  type="button"
                  onClick={() => void frameRef.current?.requestFullscreen().catch(() => {})}
                  className={iconButton}
                  aria-label="Voir en plein écran"
                >
                  <Expand size={18} />
                </button>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className={iconButton}
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="relative min-h-0">
            <div
              ref={frameRef}
              onTouchStart={startSwipe}
              onTouchEnd={endSwipe}
              onTouchCancel={() => { touchStart.current = undefined; }}
              className="grid h-full w-full touch-pan-y touch-pinch-zoom grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center bg-black sm:px-16"
            >
              <DecodedOriginal
                key={photo.id}
                src={photo.image}
                alt={photo.title}
                className="h-full min-h-0 w-full object-contain"
              />
            </div>
            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={onPrevious}
                  className={cn(iconButton, "absolute left-3 top-1/2 hidden -translate-y-1/2 sm:grid")}
                  aria-label="Photo précédente"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className={cn(iconButton, "absolute right-3 top-1/2 hidden -translate-y-1/2 sm:grid")}
                  aria-label="Photo suivante"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div aria-live="polite" aria-atomic="true" className="max-h-[25dvh] overflow-y-auto px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 text-center sm:px-6">
            {photo.caption && (
              <p className="mx-auto mb-1 max-w-[65ch] whitespace-pre-line break-words text-base leading-snug text-salt">
                {photo.caption}
              </p>
            )}
            <p className="break-words text-sm text-salt/75">Fotografía de {photo.photographer}</p>
          </div>

          {canNavigate && (
            <div className="border-t border-white/10 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-5">
              <div className="mx-auto flex max-w-6xl items-center gap-2">
                <button
                  type="button"
                  onClick={onPrevious}
                  className={cn(iconButton, "sm:hidden")}
                  aria-label="Photo précédente"
                >
                  <ChevronLeft size={22} />
                </button>
                <div ref={thumbnailsRef} className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto px-0.5 py-1">
                  {photos.map((item, index) => {
                    const active = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        ref={active ? activeThumbnail : undefined}
                        type="button"
                        onClick={() => onSelect(item)}
                        className={cn(
                          "relative h-12 w-16 shrink-0 overflow-hidden border bg-white/5 transition focus-visible:outline focus-visible:outline-sand sm:h-16 sm:w-24",
                          active ? "border-sand" : "border-white/10 opacity-65 hover:opacity-100"
                        )}
                        aria-label={item.title}
                        aria-current={active || undefined}
                      >
                        <DecodedPhoto
                          src={item.thumbnailImage ?? item.image}
                          alt=""
                          fill
                          unoptimized={Boolean(item.thumbnailImage)}
                          sizes="(min-width: 640px) 96px, 64px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
                <p className="hidden shrink-0 pl-2 text-sm tabular-nums text-salt/75 sm:block">
                  {activeIndex + 1} / {photos.length}
                </p>
                <button
                  type="button"
                  onClick={onNext}
                  className={cn(iconButton, "sm:hidden")}
                  aria-label="Photo suivante"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

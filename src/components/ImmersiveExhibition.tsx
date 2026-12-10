"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { Photo } from "@/data/gallery";
import { PhotoModal } from "@/components/PhotoModal";
import { publicAsset } from "@/lib/public-asset";
import { cn } from "@/lib/utils";
import styles from "./ImmersiveExhibition.module.css";

type Phase = "intro" | "transition" | "exhibition";

export function ImmersiveExhibition({ photos: exhibitionPhotos, cover }: { photos: Photo[]; cover: string }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [modalPhoto, setModalPhoto] = useState<Photo | null>(null);
  const reduceMotion = useReducedMotion();
  const returnFocus = useRef(false);

  useEffect(() => {
    if (phase !== "transition") return;
    const timer = window.setTimeout(() => setPhase("exhibition"), 2400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const modalIndex = modalPhoto ? exhibitionPhotos.indexOf(modalPhoto) : -1;
  const changePhoto = (direction: number) => {
    if (modalIndex < 0) return;
    setModalPhoto(exhibitionPhotos[(modalIndex + direction + exhibitionPhotos.length) % exhibitionPhotos.length]);
  };

  return (
    <main className={cn("bg-night", styles.home)}>
      <AnimatePresence initial={false} mode="wait">
        {phase === "intro" && (
          <motion.section
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <IntroScreen
              cover={cover}
              onEnter={() => setPhase(reduceMotion ? "exhibition" : "transition")}
              restoreFocus={returnFocus.current}
            />
          </motion.section>
        )}
        {phase === "transition" && (
          <motion.section
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <TransitionScreen photos={exhibitionPhotos.slice(0, 5)} />
          </motion.section>
        )}
        {phase === "exhibition" && (
          <motion.section
            key="exhibition"
            id="exposicion"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
            className={styles.exhibition}
          >
            <ExhibitionWall
              photos={exhibitionPhotos}
              onOpen={setModalPhoto}
              onExit={() => {
                returnFocus.current = true;
                setPhase("intro");
              }}
            />
            <PhotoModal
              photo={modalPhoto}
              photos={exhibitionPhotos}
              onClose={() => setModalPhoto(null)}
              onSelect={setModalPhoto}
              onPrevious={() => changePhoto(-1)}
              onNext={() => changePhoto(1)}
            />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

function IntroScreen({ cover, onEnter, restoreFocus }: { cover: string; onEnter: () => void; restoreFocus: boolean }) {
  const enterButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!restoreFocus) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    enterButton.current?.focus({ preventScroll: true });
  }, [restoreFocus]);

  return (
    <div className={styles.cover}>
      <Image
        src={cover}
        alt=""
        fill
        priority
        unoptimized
        sizes="(max-aspect-ratio: 64/25) 256dvh, 100vw"
        className={styles.coverPhoto}
      />
      <div className={styles.coverShade} />

      <div className={styles.logo}>
        <Image
          src={publicAsset("/photos/file_00000000c3f4720ea2cea09dc87876b7.png")}
          alt="ATOQ Expediciones"
          width={1536}
          height={1024}
          sizes="(max-width: 640px) 135px, 195px"
          priority
        />
      </div>

      <div className={styles.coverContent}>
        <h1 className={cn("font-display", styles.coverTitle)}>
          Museo <em>del Desierto</em>
        </h1>
        <p className={styles.coverDescription}>
          Una exposición fotográfica sobre el desierto de Atacama y nuestra manera de mirarlo.
        </p>
        <button ref={enterButton} type="button" onClick={onEnter} className={styles.enter}>
          Entrar a la exposición
        </button>
      </div>

      <nav className={styles.coverLinks} aria-label="Sobre el museo">
        <Link href="/acerca">Acerca</Link>
        <a href="https://www.instagram.com/atoq_expediciones/" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </nav>
    </div>
  );
}

function TransitionScreen({ photos }: { photos: Photo[] }) {
  return (
    <div className={cn(styles.transition, "relative flex items-center justify-center overflow-hidden bg-black text-salt")}>
      <div className="absolute inset-0 opacity-70" aria-hidden="true">
        <div className="photo-drift flex h-full w-max items-center gap-4 px-4">
          {[...photos, ...photos].map((photo, index) => (
            <div
              key={`${photo.id}-${index}`}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-sm border border-white/10 bg-white/5",
                index % 2 === 0 ? "h-[70%] w-[76vw] sm:w-[52vw]" : "mb-12 h-[47%] w-[52vw] sm:w-[34vw]"
              )}
            >
              <Image
                src={photo.galleryImage ?? photo.image}
                alt=""
                fill
                unoptimized={Boolean(photo.galleryImage)}
                sizes="(min-width: 640px) 52vw, 76vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/70" />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <p className="font-display text-4xl leading-tight sm:text-7xl">Adéntrate en el desierto de Atacama.</p>
        <p className="mt-4 text-base text-sand sm:text-xl">Región de Antofagasta.</p>
      </div>
    </div>
  );
}

function ExhibitionWall({
  photos,
  onOpen,
  onExit
}: {
  photos: Photo[];
  onOpen: (photo: Photo) => void;
  onExit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    const element = wall.current;
    if (!element) return;
    const measure = () => setWidth(element.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, []);

  const gap = width < 560 ? 8 : 12;
  const targetHeight = width < 560 ? width / 1.55 : Math.min(340, width / 3.6);
  const rows = width ? arrangeRows(photos, width, gap, targetHeight) : [];

  return (
    <>
      <header className={styles.exhibitionHeader}>
        <h2 ref={heading} tabIndex={-1} className="font-display">Museo del Desierto</h2>
        <button
          type="button"
          onClick={onExit}
          className={styles.exit}
          aria-label="Volver al inicio"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <div ref={wall} className={styles.wall} style={{ gap }}>
        {rows.map((row, rowIndex) => {
          const ratios = row.map((photo) => photo.aspectRatio ?? 4 / 3);
          const totalRatio = ratios.reduce((total, ratio) => total + ratio, 0);
          const availableWidth = width - gap * (row.length - 1);
          const height = Math.min(availableWidth / totalRatio, targetHeight * 1.6);

          return (
            <div
              key={row[0].id}
              className={styles.photoRow}
              style={{ gap, height, gridTemplateColumns: ratios.map((ratio) => `${ratio}fr`).join(" ") }}
            >
              {row.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpen(photo)}
                  className={styles.photoTile}
                >
                  <Image
                    src={photo.galleryImage ?? photo.image}
                    alt={photo.title}
                    fill
                    unoptimized={Boolean(photo.galleryImage)}
                    loading={rowIndex < 2 ? "eager" : "lazy"}
                    sizes={`${Math.ceil(availableWidth * ratios[index] / totalRatio)}px`}
                  />
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}

function arrangeRows(photos: Photo[], width: number, gap: number, targetHeight: number) {
  const rows: Photo[][] = [];
  let row: Photo[] = [];
  let rowRatio = 0;

  for (const photo of photos) {
    const ratio = photo.aspectRatio ?? 4 / 3;
    const currentHeight = (width - gap * (row.length - 1)) / rowRatio;
    const nextHeight = (width - gap * row.length) / (rowRatio + ratio);

    if (row.length && Math.abs(currentHeight - targetHeight) < Math.abs(nextHeight - targetHeight)) {
      rows.push(row);
      row = [];
      rowRatio = 0;
    }

    row.push(photo);
    rowRatio += ratio;
  }

  if (row.length) rows.push(row);
  return rows;
}

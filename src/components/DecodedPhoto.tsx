"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type SyntheticEvent } from "react";

function useDecodedPhoto(src: string, onDecoded?: () => void) {
  const [decodedSource, setDecodedSource] = useState<string>();

  const onLoad = ({ currentTarget: image }: SyntheticEvent<HTMLImageElement>) => {
    const loadedSource = image.currentSrc;
    const decoded = typeof image.decode === "function" ? image.decode() : Promise.resolve();
    void decoded.then(() => {
      if (!image.isConnected || image.currentSrc !== loadedSource || !image.complete || !image.naturalWidth) return;
      setDecodedSource(src);
      onDecoded?.();
    }, () => {});
  };

  return { ready: decodedSource === src, onLoad };
}

type DecodedPhotoProps = Omit<ImageProps, "src" | "onLoad"> & { src: string; onDecoded?: () => void };

export function DecodedPhoto({ src, alt, style, onDecoded, ...props }: DecodedPhotoProps) {
  const { ready, onLoad } = useDecodedPhoto(src, onDecoded);

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      onLoad={onLoad}
      style={{ ...style, visibility: ready ? style?.visibility : "hidden" }}
    />
  );
}

export function DecodedOriginal({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const { ready, onLoad } = useDecodedPhoto(src);

  return (
    // The viewer uses the original file and its existing in-flow sizing.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      decoding="async"
      className={className}
      onLoad={onLoad}
      style={{ visibility: ready ? undefined : "hidden" }}
    />
  );
}

"use client";

// biome-ignore lint/style/noRestrictedImports: <allow next/image only in this component>
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface Props extends Omit<ImageProps, "alt"> {
  alt: string;
  fallbackSrc?: string;
}

export function NextImage({ src, fallbackSrc, ...props }: Props) {
  const [useFallbackSrc, setUseFallbackSrc] = useState(false);

  if (!src && !fallbackSrc) {
    return null;
  }

  return (
    <Image
      onError={fallbackSrc ? () => setUseFallbackSrc(true) : undefined}
      {...props}
      src={src && !useFallbackSrc ? src : (fallbackSrc ?? "")}
      alt={props.alt}
    />
  );
}

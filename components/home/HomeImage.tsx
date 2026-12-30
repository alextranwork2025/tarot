"use client";

import Image from "next/image";
import { useState } from "react";

type HomeImageProps = {
  source?: string | null;
  fallback: string;
  alt: string;
  fallbackAlt: string;
  sizes: string;
  markIllustration?: boolean;
  className?: string;
  captionClassName?: string;
};

function supportedSource(source?: string | null) {
  if (!source) return false;
  if (source.startsWith("/") && !source.startsWith("//")) return true;
  try {
    const url = new URL(source);
    return url.protocol === "https:" &&
      url.hostname === "sbvtfkkvijgpzpktmfnh.supabase.co" &&
      /^\/storage\/v1\/object\/public\/(blog-images|service-images)\//.test(url.pathname);
  } catch {
    return false;
  }
}

export function HomeImage({ source, fallback, alt, fallbackAlt, sizes, markIllustration, className, captionClassName }: HomeImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const useOriginal = Boolean(source && supportedSource(source) && failedSource !== source);
  const src = useOriginal ? source! : fallback;

  return (
    <>
      <Image
        src={src}
        alt={useOriginal ? alt : fallbackAlt}
        fill
        sizes={sizes}
        className={className}
        unoptimized={src.startsWith("/stone-images/") || src.startsWith("/blog-images/")}
        onError={() => { if (useOriginal) setFailedSource(src); }}
      />
      {!useOriginal && markIllustration ? <span className={captionClassName}>Ảnh minh họa</span> : null}
    </>
  );
}

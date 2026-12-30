import Image from "next/image";

type StoneImageProps = {
  src: string | null;
  alt: string;
  priority?: boolean;
  sizes?: string;
  square?: boolean;
  /** Drops the rounded frame. Admin pages keep the default. */
  flush?: boolean;
};

export function StoneImage({ src, alt, priority = false, sizes = "(min-width: 1024px) 30vw, 100vw", square = false, flush = false }: StoneImageProps) {
  const supported = Boolean(src && (src.startsWith("/") || src.includes(".supabase.co/")));
  const ratio = square ? "aspect-square" : "aspect-[4/3]";
  const frame = flush ? "" : "rounded-lg border border-gilded/40";
  if (!src || !supported) return <div className={`grid ${ratio} place-items-center ${frame} bg-card-deep/70 px-5 text-center text-sm text-stone-mist`}>Ảnh đang được cập nhật</div>;
  return <div className={`relative ${ratio} overflow-hidden ${frame} bg-card-deep`}><Image src={src} alt={alt} fill priority={priority} sizes={sizes} unoptimized={src.startsWith("/stone-images/")} className="object-cover" /></div>;
}

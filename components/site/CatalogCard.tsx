import Link from "next/link";
import type { ReactNode } from "react";

import { StoneImage } from "@/components/stones/StoneImage";

type CatalogCardProps = {
  href: string;
  image: string | null;
  title: string;
  tags?: string[];
  children: ReactNode;
};

/** Card shared by the bracelet, stone jar and stone lists. */
export function CatalogCard({ href, image, title, tags = [], children }: CatalogCardProps) {
  return (
    <article className="flex min-w-0 flex-col border border-[#554634] bg-[#191314] transition-colors hover:border-antique-gold">
      <Link href={href} aria-label={`Xem chi tiết ${title}`}>
        <StoneImage src={image} alt={title} flush />
      </Link>
      <div className="flex flex-1 flex-col px-5 pb-4 pt-4">
        {tags.length ? (
          <ul className="mb-3 flex flex-wrap gap-2">
            {tags.map((tag) => <li key={tag} className="rounded-[3px] border border-antique-gold/40 px-2 py-0.5 text-xs text-antique-gold">{tag}</li>)}
          </ul>
        ) : null}
        <h2 className="font-serif text-[1.8rem] font-semibold leading-tight text-ivory">
          <Link href={href} className="hover:text-antique-gold">{title}</Link>
        </h2>
        {children}
      </div>
    </article>
  );
}

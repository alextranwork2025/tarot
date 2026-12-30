import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CatalogCard } from "@/components/site/CatalogCard";
import styles from "@/components/site/site.module.css";
import type { StoneSummary } from "@/types/stones";

export function StoneCard({ stone }: { stone: StoneSummary }) {
  const href = `/da-phong-thuy/${stone.slug}`;
  return (
    <CatalogCard href={href} image={stone.featured_image} title={stone.name} tags={stone.elements.slice(0, 3).map((item) => `Mệnh ${item}`)}>
      <p className="mt-2 text-sm leading-7 text-stone-mist">{stone.short_description ?? "Thông tin đang được cập nhật."}</p>
      <Link href={href} className={`${styles.textLink} mt-auto self-start pt-3`}>Khám phá <ArrowRight size={15} aria-hidden="true" /></Link>
    </CatalogCard>
  );
}

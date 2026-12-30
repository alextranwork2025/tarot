import { ArrowRight, MessageCircleMore } from "lucide-react";
import Link from "next/link";

import { CatalogCard } from "@/components/site/CatalogCard";
import styles from "@/components/site/site.module.css";
import { buildStoneJarContactHref } from "@/lib/stones/contact";
import type { StoneJarSummary } from "@/types/stones";

export function StoneJarCard({ jar }: { jar: StoneJarSummary }) {
  const href = `/lo-da-phong-thuy/${jar.slug}`;
  return (
    <CatalogCard href={href} image={jar.featured_image} title={jar.name}>
      <p className="mt-2 text-sm leading-7 text-stone-mist">{jar.short_description ?? "Thông tin đang được cập nhật."}</p>
      <p className="mb-3 mt-2 font-semibold text-antique-gold">{jar.price == null ? jar.price_label : `${jar.price.toLocaleString("vi-VN")}đ`}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <a href={buildStoneJarContactHref(jar.name, href)} target="_blank" rel="noreferrer" className={styles.primaryButton}><MessageCircleMore size={16} aria-hidden="true" />Liên hệ tư vấn</a>
        <Link href={href} className={styles.textLink}>Xem chi tiết <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </CatalogCard>
  );
}

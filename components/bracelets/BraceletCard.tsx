import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CatalogCard } from "@/components/site/CatalogCard";
import styles from "@/components/site/site.module.css";
import { braceletAvailabilityLabels } from "@/lib/validations/bracelets";
import type { BraceletSummary } from "@/types/bracelets";

const priceText = (price: number | null) => price == null ? "Liên hệ tư vấn" : `${price.toLocaleString("vi-VN")}đ`;

export function BraceletCard({ bracelet }: { bracelet: BraceletSummary }) {
  const href = `/vong-tay-phong-thuy/${bracelet.slug}`;
  return (
    <CatalogCard href={href} image={bracelet.featured_image} title={bracelet.name}>
      <dl className="mt-3 grid gap-1.5 text-sm text-stone-mist">
        <div className="flex justify-between gap-4"><dt>Loại đá</dt><dd className="text-right text-ivory">{bracelet.stones.map((stone) => stone.name).join(", ") || "Đang cập nhật"}</dd></div>
        <div className="flex justify-between gap-4"><dt>Kích thước hạt</dt><dd className="text-right text-ivory">{bracelet.bead_sizes_mm.map((size) => `${size} mm`).join(", ")}</dd></div>
        <div className="flex justify-between gap-4"><dt>Tình trạng</dt><dd className="text-right text-ivory">{braceletAvailabilityLabels[bracelet.availability]}</dd></div>
      </dl>
      <div className="mt-auto flex items-center justify-between gap-4 pt-4">
        <p className="font-semibold text-antique-gold">{priceText(bracelet.price)}</p>
        <Link href={href} className={styles.textLink}>Xem chi tiết <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </CatalogCard>
  );
}

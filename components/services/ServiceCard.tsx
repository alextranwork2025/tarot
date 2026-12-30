import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { ServiceImage } from "@/components/services/ServiceImage";
import { ServiceSelectButton } from "@/components/services/ServiceSelectButton";
import styles from "@/components/site/site.module.css";
import type { PublicService } from "@/lib/queries/services";

function formatPrice(price: number) {
  return price === 0 ? "Giá đang cập nhật" : `${price.toLocaleString("vi-VN")}đ`;
}

export function ServiceCard({ service }: { service: PublicService }) {
  const href = `/dich-vu/${service.slug}`;
  const benefits = service.benefits?.split(/\r?\n/).map((item) => item.trim()).filter(Boolean).slice(0, 3) ?? [];
  const formats = service.delivery_modes.map((mode) => mode === "online" ? "Online" : "Trực tiếp").join(" · ");
  return (
    <article className="relative flex min-w-0 flex-col border border-[#554634] bg-[#191314] transition-colors hover:border-antique-gold">
      {service.is_featured ? <span className="absolute right-3 top-3 z-10 rounded-[3px] border border-antique-gold/60 bg-obsidian/90 px-2 py-0.5 text-xs text-antique-gold">Phổ biến</span> : null}
      <Link href={href} aria-label={`Xem chi tiết ${service.name}`}>
        <ServiceImage src={service.cover_image_url} alt={service.name} sizes="(min-width: 1024px) 30vw, 100vw" flush />
      </Link>
      <div className="flex flex-1 flex-col gap-3 px-5 py-4">
        <h3 className="font-serif text-[1.8rem] font-semibold leading-tight text-ivory"><Link href={href} className="hover:text-antique-gold">{service.name}</Link></h3>
        <p className="text-sm text-antique-gold">{service.duration_minutes} phút · {formats} · {formatPrice(service.price)}</p>
        <p className="text-sm leading-6 text-stone-mist">{service.short_description ?? service.description ?? "Thông tin chi tiết đang được cập nhật."}</p>
        {service.suitable_for ? <p className="text-sm leading-6 text-stone-mist"><span className="text-ivory">Phù hợp:</span> {service.suitable_for}</p> : null}
        {benefits.length ? <ul className="grid gap-2 text-sm text-stone-mist">{benefits.map((benefit) => <li key={benefit} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-antique-gold" size={15} aria-hidden="true" /><span>{benefit}</span></li>)}</ul> : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          <ServiceSelectButton serviceId={service.id} />
          <Link href={href} className={styles.textLink}>Xem chi tiết <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}

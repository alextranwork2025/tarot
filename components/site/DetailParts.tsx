import Link from "next/link";
import type { ReactNode } from "react";

export const detailTitleClass = "font-serif text-4xl font-semibold leading-tight text-[#decaad] md:text-5xl";

export function Breadcrumb({ href, label, current }: { href: string; label: string; current: string }) {
  return (
    <nav className="flex flex-wrap gap-2 text-sm text-stone-mist" aria-label="Breadcrumb">
      <Link href={href} className="text-antique-gold hover:underline">{label}</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function DetailSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="border-t border-[#554634] py-7 first:border-t-0 first:pt-0">
      {title ? <h2 className="mb-3 font-serif text-3xl font-semibold text-[#dec9ad]">{title}</h2> : null}
      {children}
    </section>
  );
}

export function TextSection({ title, value }: { title: string; value: string | null }) {
  if (!value) return null;
  return (
    <DetailSection title={title}>
      <p className="whitespace-pre-line leading-8 text-stone-mist">{value}</p>
    </DetailSection>
  );
}

export function DetailAside({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="h-fit border border-[#554634] bg-[#191314] p-5 lg:sticky lg:top-24">
      <h2 className="font-serif text-2xl font-semibold text-ivory">{title}</h2>
      {children}
    </aside>
  );
}

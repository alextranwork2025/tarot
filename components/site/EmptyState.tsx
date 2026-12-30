import { ArrowRight } from "lucide-react";
import Link from "next/link";

import styles from "./site.module.css";

export function EmptyState({ title, description, href, linkLabel }: { title: string; description: string; href: string; linkLabel: string }) {
  return (
    <section className="mt-8 border border-[#554634] bg-[#191314] px-6 py-10 text-center">
      <h2 className="font-serif text-3xl font-semibold text-ivory">{title}</h2>
      <p className="mt-2 text-sm text-stone-mist">{description}</p>
      <Link href={href} className={`${styles.textLink} mt-3`}>{linkLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
    </section>
  );
}

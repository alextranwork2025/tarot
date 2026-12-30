import { ArrowRight } from "lucide-react";
import Link from "next/link";

import styles from "./site.module.css";

export function RuleHeading({ title, href, linkLabel = "Xem tất cả" }: {
  title: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <h2>{title}</h2>
      <span className={styles.rule} aria-hidden="true" />
      {href ? <Link className={styles.sectionLink} href={href}>{linkLabel}<ArrowRight size={15} aria-hidden="true" /></Link> : null}
    </div>
  );
}

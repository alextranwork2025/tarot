import Link from "next/link";

import styles from "./site.module.css";

export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (page: number) => string }) {
  if (page <= 1 && page >= pages) return null;
  return (
    <nav className="mt-8 flex justify-between" aria-label="Phân trang">
      {page > 1 ? <Link href={hrefFor(page - 1)} className={styles.textLink}>← Trang trước</Link> : <span />}
      {page < pages ? <Link href={hrefFor(page + 1)} className={styles.textLink}>Trang sau →</Link> : <span />}
    </nav>
  );
}

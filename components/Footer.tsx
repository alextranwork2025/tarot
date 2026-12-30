import Link from "next/link";
import { Suspense } from "react";

import styles from "@/components/site/site.module.css";
import { navigationItems } from "@/data/navigation";
import { getContactSettings } from "@/lib/queries/bracelets";

function safeContactUrl(url: string | null | undefined) {
  if (!url) return null;
  try { return new URL(url).protocol === "https:" ? url : null; }
  catch { return null; }
}

async function ContactLinks() {
  const settings = await getContactSettings().catch(() => null);
  const links = [{ label: "Zalo", href: safeContactUrl(settings?.zalo_url) }, { label: "Facebook", href: safeContactUrl(settings?.facebook_url) }].filter((link): link is { label: string; href: string } => Boolean(link.href));
  return links.length ? (
    <nav className={styles.footerNav} aria-label="Liên hệ Huyền Cảnh">
      {links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
    </nav>
  ) : null;
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <Link className={styles.footerBrand} href="/">Huyền Cảnh</Link>
          <nav aria-label="Điều hướng chân trang" className={styles.footerNav}>
            {navigationItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <Suspense fallback={null}><ContactLinks /></Suspense>
        </div>
        <div className={styles.footerBottom}>
          <p>Tarot phục vụ mục đích chiêm nghiệm và tham khảo, không thay thế tư vấn chuyên môn.</p>
          <p>© {new Date().getFullYear()} Huyền Cảnh.</p>
        </div>
      </div>
    </footer>
  );
}

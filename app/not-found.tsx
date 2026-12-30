import Link from "next/link";

import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";

export const metadata = { title: "Không tìm thấy trang | Huyền Cảnh" };

export default function NotFound() {
  return (
    <SiteShell>
      <main className="grid place-items-center px-5 py-24 text-center">
        <section className="max-w-xl">
          <p className="text-sm text-antique-gold">404</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ivory">Không tìm thấy trang</h1>
          <p className="mt-5 text-stone-mist">Nội dung này không tồn tại hoặc chưa được xuất bản.</p>
          <Link href="/" className={`${styles.primaryButton} mt-7`}>Về trang chủ</Link>
        </section>
      </main>
    </SiteShell>
  );
}

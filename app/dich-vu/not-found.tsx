import Link from "next/link";

import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";

export default function ServiceNotFound() {
  return (
    <SiteShell>
      <main className="grid place-items-center px-5 py-24 text-center">
        <section className="max-w-xl">
          <p className="text-sm text-antique-gold">404</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ivory">Không tìm thấy dịch vụ</h1>
          <p className="mt-5 text-stone-mist">Dịch vụ này chưa được xuất bản, đang tạm ẩn hoặc không còn tồn tại.</p>
          <Link href="/dich-vu" className={`${styles.primaryButton} mt-7`}>Xem danh sách dịch vụ</Link>
        </section>
      </main>
    </SiteShell>
  );
}

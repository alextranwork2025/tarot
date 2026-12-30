"use client";

import { useEffect } from "react";

import styles from "@/components/site/site.module.css";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.page}>
      <main className="grid place-items-center px-5 text-center">
        <div className="max-w-lg">
          <p className="text-sm text-antique-gold">Có lỗi xảy ra</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ivory">Trang chưa thể hiển thị</h1>
          <p className="mt-4 text-stone-mist">Vui lòng thử lại sau ít phút.</p>
          <button type="button" onClick={() => retry()} className={`${styles.primaryButton} mt-7`}>Thử lại</button>
        </div>
      </main>
    </div>
  );
}

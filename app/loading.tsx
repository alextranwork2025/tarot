import styles from "@/components/site/site.module.css";

export default function Loading() {
  return (
    <div className={styles.page}>
      <main className="grid place-items-center px-5 text-center" aria-busy="true">
        <p className="font-serif text-3xl text-ivory" role="status">Đang tải nội dung…</p>
      </main>
    </div>
  );
}

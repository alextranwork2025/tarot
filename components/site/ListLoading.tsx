import { SiteShell } from "./SiteShell";

export function ListLoading() {
  return (
    <SiteShell>
      <main className="px-4 py-12 md:px-8" aria-busy="true">
        <p className="sr-only" role="status">Đang tải nội dung…</p>
        <div className="mx-auto max-w-[1280px]" aria-hidden="true">
          <div className="h-14 w-full max-w-md animate-pulse bg-gilded/20" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => <div key={item} className="h-96 animate-pulse border border-gilded/30 bg-card-deep/70" />)}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

import type { Metadata } from "next";

import { BraceletCard } from "@/components/bracelets/BraceletCard";
import { EmptyState } from "@/components/site/EmptyState";
import { PageIntro } from "@/components/site/PageIntro";
import { Pagination } from "@/components/site/Pagination";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { getBraceletFilterOptions, getPublishedBracelets } from "@/lib/queries/bracelets";

export const metadata: Metadata = {
  title: "Vòng tay phong thủy | Huyền Cảnh",
  description: "Xem các mẫu vòng tay phong thủy, loại đá, kích thước hạt và nhắn tư vấn riêng với Huyền Cảnh.",
};

type Props = { searchParams: Promise<{ q?: string; stoneId?: string; beadSize?: string; page?: string }> };

function pageHref(params: Awaited<Props["searchParams"]>, page: number) {
  const query = new URLSearchParams(Object.entries({ ...params, page: String(page) }).filter(([, value]) => value) as [string, string][]);
  return `/vong-tay-phong-thuy?${query}`;
}

export default async function BraceletsPage({ searchParams }: Props) {
  const params = await searchParams;
  const [filters, result] = await Promise.all([
    getBraceletFilterOptions(),
    getPublishedBracelets({ q: params.q, stoneId: params.stoneId, beadSize: params.beadSize, page: Number(params.page) || 1 }),
  ]);
  const pages = Math.max(1, Math.ceil(result.count / result.pageSize));
  const filtered = Boolean(params.q || params.stoneId || params.beadSize);

  return (
    <SiteShell>
      <main>
        <PageIntro title="Vòng tay phong thủy" description="Các mẫu vòng tay được giới thiệu để bạn xem chất liệu, kích thước và ý nghĩa biểu tượng trước khi nhắn Huyền Cảnh tư vấn." image="/images/home-v2/bracelets.webp" />
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-6 md:px-8">
          {result.count > 0 || filtered ? (
            <form className="grid gap-3 md:grid-cols-[1fr_220px_180px_auto]">
              <input name="q" defaultValue={params.q} placeholder="Tìm theo tên vòng tay" aria-label="Tìm theo tên vòng tay" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory" />
              <select name="stoneId" defaultValue={params.stoneId ?? ""} aria-label="Loại đá" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory">
                <option value="">Tất cả loại đá</option>
                {filters.stones.map((stone) => <option key={stone.id} value={stone.id}>{stone.name}</option>)}
              </select>
              <select name="beadSize" defaultValue={params.beadSize ?? ""} aria-label="Cỡ hạt" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory">
                <option value="">Mọi cỡ hạt</option>
                {filters.beadSizes.map((size) => <option key={size} value={String(size)}>{size} mm</option>)}
              </select>
              <button className={`${styles.primaryButton} justify-center`}>Lọc</button>
            </form>
          ) : null}

          {result.bracelets.length ? (
            <div className="mt-7 grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
              {result.bracelets.map((bracelet) => <BraceletCard key={bracelet.id} bracelet={bracelet} />)}
            </div>
          ) : filtered ? (
            <EmptyState title="Không tìm thấy vòng tay phù hợp" description="Hãy thử điều kiện khác hoặc xem toàn bộ danh mục." href="/vong-tay-phong-thuy" linkLabel="Xem tất cả" />
          ) : (
            <EmptyState title="Danh mục đang được cập nhật" description="Huyền Cảnh sẽ sớm giới thiệu vòng tay tại đây." href="/da-phong-thuy" linkLabel="Tìm hiểu về các loại đá" />
          )}
          <Pagination page={result.page} pages={pages} hrefFor={(page) => pageHref(params, page)} />
        </div>
      </main>
    </SiteShell>
  );
}

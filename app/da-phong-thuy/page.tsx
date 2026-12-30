import type { Metadata } from "next";

import { StoneCard } from "@/components/stones/StoneCard";
import { EmptyState } from "@/components/site/EmptyState";
import { PageIntro } from "@/components/site/PageIntro";
import { Pagination } from "@/components/site/Pagination";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { getPublishedStones } from "@/lib/queries/stones";

export const metadata: Metadata = { title: "Đá phong thủy | Huyền Cảnh", description: "Khám phá ý nghĩa, công dụng, mệnh và cung hoàng đạo phù hợp với từng loại đá phong thủy." };

type Props = { searchParams: Promise<{ q?: string; element?: string; color?: string; benefit?: string; page?: string }> };

function pageHref(params: Awaited<Props["searchParams"]>, page: number) {
  const query = new URLSearchParams(Object.entries({ ...params, page: String(page) }).filter(([, value]) => value) as [string, string][]);
  return `/da-phong-thuy?${query}`;
}

export default async function StonesPage({ searchParams }: Props) {
  const params = await searchParams;
  const result = await getPublishedStones({ q: params.q, element: params.element, color: params.color, benefit: params.benefit, page: Number(params.page) || 1 });
  const pages = Math.max(1, Math.ceil(result.count / result.pageSize));
  const filtered = Boolean(params.q || params.element || params.color || params.benefit);

  return (
    <SiteShell>
      <main>
        <PageIntro title="Đá phong thủy" description="Tìm loại đá đồng điệu với mệnh, sắc màu và điều bạn đang muốn nuôi dưỡng." image="/images/home-v2/jars.webp" />
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-6 md:px-8">
          {result.count > 0 || filtered ? (
            <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
              <input name="q" defaultValue={params.q} placeholder="Tìm theo tên đá" aria-label="Tìm theo tên đá" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory" />
              <input name="element" defaultValue={params.element} placeholder="Mệnh phù hợp" aria-label="Mệnh phù hợp" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory" />
              <input name="color" defaultValue={params.color} placeholder="Màu sắc" aria-label="Màu sắc" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory" />
              <input name="benefit" defaultValue={params.benefit} placeholder="Công dụng" aria-label="Công dụng" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory" />
              <button className={`${styles.primaryButton} justify-center`}>Tìm đá</button>
            </form>
          ) : null}

          {result.stones.length ? (
            <div className="mt-7 grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
              {result.stones.map((stone) => <StoneCard key={stone.id} stone={stone} />)}
            </div>
          ) : filtered ? (
            <EmptyState title="Không tìm thấy loại đá phù hợp" description="Hãy thử điều kiện khác hoặc xem toàn bộ danh mục." href="/da-phong-thuy" linkLabel="Xem tất cả" />
          ) : (
            <EmptyState title="Danh mục đang được cập nhật" description="Huyền Cảnh sẽ sớm giới thiệu loại đá tại đây." href="/blog" linkLabel="Đọc bài viết" />
          )}
          <Pagination page={result.page} pages={pages} hrefFor={(page) => pageHref(params, page)} />
        </div>
      </main>
    </SiteShell>
  );
}

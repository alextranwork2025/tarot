import type { Metadata } from "next";

import { StoneJarCard } from "@/components/stones/StoneJarCard";
import { EmptyState } from "@/components/site/EmptyState";
import { PageIntro } from "@/components/site/PageIntro";
import { Pagination } from "@/components/site/Pagination";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { getPublishedStoneJars } from "@/lib/queries/stones";

export const metadata: Metadata = { title: "Lọ đá phong thủy | Huyền Cảnh", description: "Khám phá các lọ đá phong thủy được phối hợp theo ý nghĩa, nguồn năng lượng và không gian sử dụng." };

type Props = { searchParams: Promise<{ q?: string; page?: string }> };

function pageHref(params: Awaited<Props["searchParams"]>, page: number) {
  const query = new URLSearchParams(Object.entries({ ...params, page: String(page) }).filter(([, value]) => value) as [string, string][]);
  return `/lo-da-phong-thuy?${query}`;
}

export default async function StoneJarsPage({ searchParams }: Props) {
  const params = await searchParams;
  const result = await getPublishedStoneJars({ q: params.q, page: Number(params.page) || 1 });
  const pages = Math.max(1, Math.ceil(result.count / result.pageSize));
  const filtered = Boolean(params.q);

  return (
    <SiteShell>
      <main>
        <PageIntro title="Lọ đá phong thủy" description="Những tổ hợp khoáng vật dành cho bàn làm việc, không gian sống và món quà mang ý nghĩa riêng." image="/images/home-v2/jars.webp" />
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-6 md:px-8">
          {result.count > 0 || filtered ? (
            <form className="flex max-w-xl gap-3">
              <input name="q" defaultValue={params.q} placeholder="Tìm lọ đá" aria-label="Tìm lọ đá" className="min-h-11 min-w-0 rounded-[3px] border border-[#554634] bg-obsidian px-3 text-ivory flex-1" />
              <button className={styles.primaryButton}>Tìm kiếm</button>
            </form>
          ) : null}

          {result.jars.length ? (
            <div className="mt-7 grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
              {result.jars.map((jar) => <StoneJarCard key={jar.id} jar={jar} />)}
            </div>
          ) : filtered ? (
            <EmptyState title="Không tìm thấy lọ đá phù hợp" description="Hãy thử điều kiện khác hoặc xem toàn bộ danh mục." href="/lo-da-phong-thuy" linkLabel="Xem tất cả" />
          ) : (
            <EmptyState title="Danh mục đang được cập nhật" description="Huyền Cảnh sẽ sớm giới thiệu lọ đá tại đây." href="/da-phong-thuy" linkLabel="Tìm hiểu về các loại đá" />
          )}
          <Pagination page={result.page} pages={pages} hrefFor={(page) => pageHref(params, page)} />
        </div>
      </main>
    </SiteShell>
  );
}

import Link from "next/link";

import { BlogCard } from "@/components/blog/BlogCard";
import { PageIntro } from "@/components/site/PageIntro";
import { SiteShell } from "@/components/site/SiteShell";
import { getPublishedBlogPosts } from "@/lib/queries/blog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog Tarot | Huyền Cảnh",
  description: "Các bài viết chia sẻ về Tarot, biểu tượng và hành trình nội tâm từ Huyền Cảnh.",
};

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const result = await getPublishedBlogPosts({ page: params.page ? Number(params.page) : 1, pageSize: 9 });
  const totalPages = Math.max(1, Math.ceil(result.count / result.pageSize));

  return (
    <SiteShell>
      <main>
        <PageIntro title="Blog Tarot" description="Những ghi chú chậm rãi về lá bài, biểu tượng và cách Tarot mở ra cuộc đối thoại với chính mình." image="/images/home-v2/hero.webp" />
        <section className="mx-auto max-w-[1280px] px-4 pb-16 md:px-8">
          {result.posts.length === 0 ? (
            <div className="mt-12 rounded-lg border border-gilded/40 bg-card-deep/75 p-8 text-stone-mist">
              Chưa có bài viết nào được xuất bản.
            </div>
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {result.posts.map((post) => <BlogCard key={post.id} post={post} />)}
            </div>
          )}
          <nav className="mt-10 flex items-center justify-between text-sm">
            {result.page > 1 ? <Link className="text-antique-gold" href={`/blog?page=${result.page - 1}`}>← Trang trước</Link> : <span />}
            {result.page < totalPages ? <Link className="text-antique-gold" href={`/blog?page=${result.page + 1}`}>Trang sau →</Link> : <span />}
          </nav>
        </section>
      </main>
    </SiteShell>
  );
}

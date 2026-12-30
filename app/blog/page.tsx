import { BlogCard } from "@/components/blog/BlogCard";
import { EmptyState } from "@/components/site/EmptyState";
import { PageIntro } from "@/components/site/PageIntro";
import { Pagination } from "@/components/site/Pagination";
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
        <section className="mx-auto max-w-[1280px] px-4 pb-14 md:px-8">
          {result.posts.length ? (
            <div className="mt-8 grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
              {result.posts.map((post) => <BlogCard key={post.id} post={post} />)}
            </div>
          ) : (
            <EmptyState title="Bài viết đang được cập nhật" description="Trong lúc chờ, bạn có thể đọc về các loại đá." href="/da-phong-thuy" linkLabel="Kiến thức về đá" />
          )}
          <Pagination page={result.page} pages={totalPages} hrefFor={(page) => `/blog?page=${page}`} />
        </section>
      </main>
    </SiteShell>
  );
}

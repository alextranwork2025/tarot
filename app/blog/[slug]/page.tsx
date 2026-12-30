import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogImage } from "@/components/blog/BlogImage";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { Breadcrumb, detailTitleClass } from "@/components/site/DetailParts";
import { SiteShell } from "@/components/site/SiteShell";
import { formatPublishedDate } from "@/lib/blog/date";
import { getBlogPostBySlug } from "@/lib/queries/blog";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  const title = `${post.title} | Huyền Cảnh`;
  const description = post.excerpt ?? "Bài viết Tarot từ Huyền Cảnh.";
  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      images: post.cover_image_url ? [{ url: post.cover_image_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <main>
        <article className="mx-auto max-w-[820px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/blog" label="Blog Tarot" current={post.title} />
          <header className="mt-7 border-l border-antique-gold pl-6">
            <h1 className={detailTitleClass}>{post.title}</h1>
            <p className="mt-3 text-sm text-stone-mist">
              {[post.published_at ? formatPublishedDate(post.published_at) : null, post.profiles?.full_name].filter(Boolean).join(" · ")}
            </p>
          </header>
          {post.excerpt ? <p className="mt-6 text-lg leading-8 text-ivory">{post.excerpt}</p> : null}
          {post.cover_image_url ? <div className="mt-7"><BlogImage src={post.cover_image_url} alt={post.title} priority flush /></div> : null}
          <div className="mt-8"><MarkdownContent content={post.content} /></div>
        </article>
      </main>
    </SiteShell>
  );
}

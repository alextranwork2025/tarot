import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BlogImage } from "@/components/blog/BlogImage";
import styles from "@/components/site/site.module.css";
import { formatPublishedDate } from "@/lib/blog/date";
import type { BlogPostSummary } from "@/types/blog";

export function BlogCard({ post }: { post: BlogPostSummary }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="flex min-w-0 flex-col border border-[#554634] bg-[#191314] transition-colors hover:border-antique-gold">
      <Link href={href} aria-label={`Đọc bài ${post.title}`}>
        <BlogImage src={post.cover_image_url} alt={post.title} flush />
      </Link>
      <div className="flex flex-1 flex-col px-5 py-4">
        {post.published_at ? <p className="text-xs text-stone-mist">{formatPublishedDate(post.published_at)}</p> : null}
        <h2 className="mt-1 font-serif text-[1.7rem] font-semibold leading-tight text-ivory [overflow-wrap:anywhere]"><Link href={href} className="hover:text-antique-gold">{post.title}</Link></h2>
        {post.excerpt ? <p className="mt-2 line-clamp-3 text-sm leading-7 text-stone-mist">{post.excerpt}</p> : null}
        <Link href={href} className={`${styles.textLink} mt-auto self-start pt-2`}>Đọc thêm <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

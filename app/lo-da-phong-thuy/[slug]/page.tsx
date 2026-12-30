import type { Metadata } from "next";
import { MessageCircleMore } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumb, DetailAside, DetailSection, detailTitleClass, TextSection } from "@/components/site/DetailParts";
import { RuleHeading } from "@/components/site/RuleHeading";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { StoneImage } from "@/components/stones/StoneImage";
import { StoneJarCard } from "@/components/stones/StoneJarCard";
import { getPublishedStoneJarBySlug, getRelatedStoneJars } from "@/lib/queries/stones";
import { buildStoneJarContactHref } from "@/lib/stones/contact";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huyen-canh.local";
const absoluteImageUrl = (url: string | null) => url ? new URL(url, `${baseUrl}/`).toString() : undefined;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const jar = await getPublishedStoneJarBySlug(slug);
  if (!jar) return { title: "Không tìm thấy lọ đá", robots: { index: false } };
  const title = jar.seo_title || jar.name; const description = jar.seo_description || jar.short_description || "Lọ đá phong thủy tại Huyền Cảnh."; const url = `${baseUrl}/lo-da-phong-thuy/${jar.slug}`;
  const image = absoluteImageUrl(jar.featured_image);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: image ? [{ url: image, alt: jar.name }] : undefined } };
}

export default async function StoneJarDetailPage({ params }: Props) {
  const { slug } = await params; const jar = await getPublishedStoneJarBySlug(slug); if (!jar) notFound(); const related = await getRelatedStoneJars(jar); const images = [...new Set([jar.featured_image, ...jar.gallery].filter((url): url is string => Boolean(url)))]; const contactHref = buildStoneJarContactHref(jar.name, `/lo-da-phong-thuy/${jar.slug}`, jar.contact_message);
  const productJsonLd = { "@context": "https://schema.org", "@type": "Product", name: jar.name, description: jar.short_description ?? undefined, image: images.map((image) => absoluteImageUrl(image)), offers: jar.price == null ? undefined : { "@type": "Offer", price: jar.price, priceCurrency: "VND", url: `${baseUrl}/lo-da-phong-thuy/${jar.slug}` } };

  return (
    <SiteShell>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/lo-da-phong-thuy" label="Lọ đá phong thủy" current={jar.name} />
          <section className="grid gap-8 py-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
            <StoneImage src={jar.featured_image} alt={jar.name} priority square flush />
            <div className="border-l border-antique-gold pl-6">
              <h1 className={detailTitleClass}>{jar.name}</h1>
              {jar.short_description ? <p className="mt-4 text-lg leading-8 text-stone-mist">{jar.short_description}</p> : null}
              <p className="mt-4 text-2xl font-semibold text-antique-gold">{jar.price == null ? jar.price_label : `${jar.price.toLocaleString("vi-VN")}đ`}</p>
              <a href={contactHref} target="_blank" rel="noreferrer" className={`${styles.primaryButton} mt-5`}><MessageCircleMore size={18} aria-hidden="true" />Liên hệ tư vấn</a>
            </div>
          </section>
          {images.length > 1 ? (
            <section className="mb-9">
              <RuleHeading title="Thư viện ảnh" />
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {images.map((url, index) => <StoneImage key={url} src={url} alt={`${jar.name} - ảnh ${index + 1}`} square flush />)}
              </div>
            </section>
          ) : null}
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              {jar.content ? <DetailSection><MarkdownContent content={jar.content} /></DetailSection> : null}
              <TextSection title="Ý nghĩa và nguồn năng lượng" value={jar.meaning} />
              <TextSection title="Cách sử dụng và vị trí đặt" value={jar.usage} />
            </div>
            <DetailAside title="Tư vấn riêng">
              <p className="mt-3 text-sm leading-7 text-stone-mist">Trao đổi với Huyền Cảnh để chọn lọ đá phù hợp với không gian và mong muốn của bạn.</p>
              <a href={contactHref} target="_blank" rel="noreferrer" className={`${styles.primaryButton} mt-4 w-full justify-center`}><MessageCircleMore size={17} aria-hidden="true" />Liên hệ tư vấn</a>
            </DetailAside>
          </div>
          {jar.items.length ? (
            <section className="mt-8">
              <RuleHeading title="Các loại đá trong lọ" />
              <div className="grid gap-[1.1rem] md:grid-cols-2">
                {jar.items.map((item) => (
                  <article key={item.id} className="grid grid-cols-[104px_1fr] gap-4 border border-[#554634] bg-[#191314]">
                    <StoneImage src={item.stone.featured_image} alt={item.stone.name} square flush sizes="120px" />
                    <div className="min-w-0 py-3 pr-4">
                      <h3><Link href={`/da-phong-thuy/${item.stone.slug}`} className="font-serif text-2xl font-semibold text-ivory hover:text-antique-gold">{item.stone.name}</Link></h3>
                      {item.quantity ? <p className="text-xs text-antique-gold">{item.quantity}</p> : null}
                      {item.description ? <p className="mt-2 text-sm leading-6 text-stone-mist">{item.description}</p> : null}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
          {related.length ? (
            <section className="mt-8">
              <RuleHeading title="Lọ đá liên quan" />
              <div className="grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => <StoneJarCard key={item.id} jar={item} />)}
              </div>
            </section>
          ) : null}
        </div>
      </main>
    </SiteShell>
  );
}

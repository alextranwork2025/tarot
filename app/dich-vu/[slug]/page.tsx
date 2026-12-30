import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumb, DetailAside, DetailSection, detailTitleClass, TextSection } from "@/components/site/DetailParts";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ServiceImage } from "@/components/services/ServiceImage";
import { getPublishedServiceBySlug } from "@/lib/queries/services";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huyen-canh.local";

type Props = {
  params: Promise<{ slug: string }>;
};

function formatPrice(price: number) {
  return price === 0 ? "Giá đang cập nhật" : `${price.toLocaleString("vi-VN")}đ`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);

  if (!service) {
    return {
      title: "Không tìm thấy dịch vụ | Huyền Cảnh",
      robots: { index: false, follow: false },
    };
  }

  const title = service.seo_title || service.name;
  const description = service.seo_description || service.short_description || service.description || "Dịch vụ Tarot tại Huyền Cảnh.";
  const url = `${baseUrl}/dich-vu/${service.slug}`;
  const images = service.cover_image_url ? [{ url: service.cover_image_url, alt: service.name }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: service.cover_image_url ? [service.cover_image_url] : undefined,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.short_description ?? service.description ?? undefined,
    image: service.cover_image_url ?? undefined,
    provider: {
      "@type": "Organization",
      name: "Huyền Cảnh",
      url: baseUrl,
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
      url: `${baseUrl}/dat-lich?service=${service.id}`,
    },
  };
  const faqJsonLd = service.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  const bookingHref = `/dat-lich?service=${service.id}`;

  return (
    <SiteShell>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        {faqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} /> : null}
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/dich-vu" label="Dịch vụ" current={service.name} />

          <section className="grid gap-8 py-8 lg:grid-cols-[0.9fr_1fr] lg:items-center">
            <ServiceImage src={service.cover_image_url} alt={service.name} priority flush />
            <div className="border-l border-antique-gold pl-6">
              <h1 className={detailTitleClass}>{service.name}</h1>
              <p className="mt-4 text-lg leading-8 text-stone-mist">
                {service.short_description ?? service.description ?? "Thông tin chi tiết đang được cập nhật."}
              </p>
              <p className="mt-4 text-xl font-semibold text-antique-gold">{service.duration_minutes} phút · {formatPrice(service.price)}</p>
              <Link href={bookingHref} className={`${styles.primaryButton} mt-5`}><CalendarDays size={18} aria-hidden="true" />Đặt lịch ngay</Link>
            </div>
          </section>

          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              {service.content ? <DetailSection title="Giới thiệu"><MarkdownContent content={service.content} /></DetailSection> : null}
              <TextSection title="Đối tượng phù hợp" value={service.suitable_for} />
              <TextSection title="Lợi ích nhận được" value={service.benefits} />
              <TextSection title="Quy trình buổi xem bài" value={service.process} />
              <TextSection title="Những điều cần chuẩn bị" value={service.preparation_notes} />

              {service.testimonials.length ? (
                <DetailSection title="Đánh giá khách hàng">
                  <div className="grid gap-[1.1rem] md:grid-cols-2">
                    {service.testimonials.map((item) => (
                      <blockquote key={`${item.customer_name}-${item.content}`} className="border border-[#554634] bg-[#191314] p-5">
                        <p className="text-sm text-antique-gold">{item.rating}/5</p>
                        <p className="mt-2 leading-7 text-stone-mist">{item.content}</p>
                        <footer className="mt-3 text-sm text-ivory">{item.customer_name}</footer>
                      </blockquote>
                    ))}
                  </div>
                </DetailSection>
              ) : null}

              {service.faq.length ? <DetailSection title="Câu hỏi thường gặp"><ServiceFaq items={service.faq} /></DetailSection> : null}
            </div>

            <DetailAside title="Thời lượng và giá">
              <dl className="mt-4 grid gap-4 text-sm text-stone-mist">
                <div><dt className="text-antique-gold">Thời lượng</dt><dd>{service.duration_minutes} phút</dd></div>
                <div><dt className="text-antique-gold">Giá</dt><dd>{formatPrice(service.price)}</dd></div>
              </dl>
              <Link href={bookingHref} className={`${styles.primaryButton} mt-5 w-full justify-center`}><CalendarDays size={17} aria-hidden="true" />Đặt lịch ngay</Link>
            </DetailAside>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

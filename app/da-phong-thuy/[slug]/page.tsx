import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, DetailAside, DetailSection, detailTitleClass, TextSection } from "@/components/site/DetailParts";
import { RuleHeading } from "@/components/site/RuleHeading";
import { SiteShell } from "@/components/site/SiteShell";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { StoneImage } from "@/components/stones/StoneImage";
import { StoneJarCard } from "@/components/stones/StoneJarCard";
import { getPublishedStoneBySlug } from "@/lib/queries/stones";
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huyen-canh.local";
const absoluteImageUrl = (url: string | null) => url ? new URL(url, `${baseUrl}/`).toString() : undefined;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const stone = await getPublishedStoneBySlug(slug); if (!stone) return { title: "Không tìm thấy loại đá", robots: { index: false } }; const title = stone.seo_title || stone.name; const description = stone.seo_description || stone.short_description || "Đá phong thủy tại Huyền Cảnh."; const url = `${baseUrl}/da-phong-thuy/${stone.slug}`; const image = absoluteImageUrl(stone.featured_image); return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article", images: image ? [{ url: image, alt: stone.name }] : undefined } }; }
export default async function StoneDetailPage({ params }: Props) { const { slug } = await params; const stone = await getPublishedStoneBySlug(slug); if (!stone) notFound(); const images = [...new Set([stone.featured_image, ...stone.gallery].filter((url): url is string => Boolean(url)))];

  return (
    <SiteShell>
      <main>
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/da-phong-thuy" label="Đá phong thủy" current={stone.name} />
          <section className="grid gap-8 py-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
            <StoneImage src={stone.featured_image} alt={stone.name} priority square flush />
            <div className="border-l border-antique-gold pl-6">
              <h1 className={detailTitleClass}>{stone.name}</h1>
              {stone.short_description ? <p className="mt-4 text-lg leading-8 text-stone-mist">{stone.short_description}</p> : null}
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {stone.elements.map((item) => <li key={item} className="rounded-[3px] border border-antique-gold/40 px-3 py-1 text-antique-gold">Mệnh {item}</li>)}
                {stone.colors.map((item) => <li key={item} className="rounded-[3px] border border-[#554634] px-3 py-1 text-stone-mist">{item}</li>)}
              </ul>
            </div>
          </section>
          {images.length > 1 ? (
            <section className="mb-9">
              <RuleHeading title="Thư viện ảnh" />
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {images.map((url, index) => <StoneImage key={url} src={url} alt={`${stone.name} - ảnh ${index + 1}`} square flush />)}
              </div>
            </section>
          ) : null}
          <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              {stone.content ? <DetailSection><MarkdownContent content={stone.content} /></DetailSection> : null}
              <TextSection title="Công dụng và ý nghĩa" value={stone.benefits} />
              <TextSection title="Đối tượng phù hợp" value={stone.suitable_for} />
              <TextSection title="Nguồn gốc" value={stone.origin} />
            </div>
            <DetailAside title="Tương hợp">
              <dl className="mt-4 grid gap-4 text-sm text-stone-mist">
                <div><dt className="text-antique-gold">Mệnh</dt><dd>{stone.elements.join(", ") || "Đang cập nhật"}</dd></div>
                <div><dt className="text-antique-gold">Cung hoàng đạo</dt><dd>{stone.zodiac_signs.join(", ") || "Đang cập nhật"}</dd></div>
              </dl>
            </DetailAside>
          </div>
          {stone.jars.length ? (
            <section className="mt-8">
              <RuleHeading title={`Lọ đá có ${stone.name}`} />
              <div className="grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
                {stone.jars.map((item) => <StoneJarCard key={item.id} jar={item} />)}
              </div>
            </section>
          ) : null}
        </div>
      </main>
    </SiteShell>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Suspense } from "react";

import { Header } from "@/components/Header";
import { HomeImage } from "@/components/home/HomeImage";
import { navigationItems } from "@/data/navigation";
import { getActiveServices } from "@/lib/queries/services";
import { getPublishedStoneJars } from "@/lib/queries/stones";
import { getContactSettings, getPublishedBracelets } from "@/lib/queries/bracelets";
import { getLatestPublishedBlogPosts } from "@/lib/queries/blog";
import styles from "./home.module.css";

const images = {
  hero: "/images/home-v2/hero.webp",
  jars: "/images/home-v2/jars.webp",
  bracelets: "/images/home-v2/bracelets.webp",
  about: "/images/home-v2/about.webp",
} as const;

function SectionHeading({ title, href, linkLabel = "Xem tất cả" }: {
  title: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <h2>{title}</h2>
      <span className={styles.rule} aria-hidden="true" />
      {href ? <Link className={styles.sectionLink} href={href}>{linkLabel}<ArrowRight size={15} aria-hidden="true" /></Link> : null}
    </div>
  );
}

function SectionLoading({ title }: { title: string }) {
  return (
    <section className={styles.section} aria-busy="true">
      <SectionHeading title={title} />
      <p className={styles.emptyText}>Đang tải nội dung…</p>
    </section>
  );
}

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <Image src={images.hero} alt="" fill preload sizes="100vw" className={styles.heroImage} />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <h1>Tarot &amp; <br />hành trình nội tâm</h1>
          <p>Lắng nghe, chiêm nghiệm và khám phá bản thân.</p>
          <Link className={styles.primaryButton} href="#readings">Khám phá dịch vụ <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

async function Services() {
  const services = await getActiveServices().catch(() => []);
  const visibleServices = services.slice(0, 3);
  return (
    <section id="readings" className={styles.section}>
      <SectionHeading title="Dịch vụ Tarot" href="/dich-vu" />
      {visibleServices.length ? (
        <div className={styles.serviceGrid}>
          {visibleServices.map((service) => (
            <article className={styles.card} key={service.id}>
              <Link href={`/dich-vu/${service.slug}`} className={styles.mediaLink} aria-label={`Xem chi tiết ${service.name}`}>
                <div className={styles.serviceMedia}>
                  <HomeImage source={service.cover_image_url} fallback={images.about} alt={service.name}
                    fallbackAlt="Hình minh họa không gian trải bài Tarot" sizes="(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw"
                    className={styles.image} markIllustration captionClassName={styles.imageCaption} />
                </div>
              </Link>
              <div className={styles.cardBody}>
                <h3><Link href={`/dich-vu/${service.slug}`}>{service.name}</Link></h3>
                <p className={styles.cardMeta}>{service.duration_minutes} phút · {service.price > 0 ? `${service.price.toLocaleString("vi-VN")}₫` : "Giá đang cập nhật"}</p>
                <Link className={styles.textLink} href={`/dich-vu/${service.slug}`}>Xem chi tiết <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.emptyService}>
          <div className={styles.emptyServiceImage}>
            <Image src={images.about} alt="" fill className={styles.image} sizes="(min-width: 768px) 30vw, 100vw" />
          </div>
          <div className={styles.emptyServiceBody}>
            <h3>Dịch vụ đang được cập nhật</h3>
            <p>Hiện chưa có gói trải bài khả dụng để đặt lịch.</p>
            <Link className={styles.textLink} href="/dich-vu">Tìm hiểu về trải bài Tarot <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      )}
    </section>
  );
}

type FeaturedProduct = {
  name: string;
  slug: string;
  featured_image: string | null;
  price: number | null;
  price_label?: string | null;
};

function ProductCategory({ title, href, photo, product }: {
  title: string; href: string; photo: string; product?: FeaturedProduct;
}) {
  const productPrice = product?.price == null ? product?.price_label : `${product.price.toLocaleString("vi-VN")}₫`;
  return (
    <article className={styles.card}>
      <Link href={href} className={styles.categoryLink} aria-label={`Khám phá ${title}`}>
        <div className={styles.productMedia}>
          <HomeImage source={product?.featured_image} fallback={photo} alt={product?.name ?? title}
            fallbackAlt={`Hình minh họa danh mục ${title.toLowerCase()}`}
            sizes="(min-width: 760px) 50vw, 100vw"
            className={styles.image} markIllustration captionClassName={styles.imageCaption} />
        </div>
        <div className={styles.categoryTitle}><h3>{title}</h3><ArrowRight size={19} aria-hidden="true" /></div>
      </Link>
      {product ? (
        <div className={styles.featuredProduct}>
          <Link href={`${href}/${product.slug}`}>{product.name}</Link>
          <span>{productPrice || "Liên hệ tư vấn"}</span>
        </div>
      ) : <p className={styles.categoryStatus}>Danh mục đang được cập nhật.</p>}
    </article>
  );
}

async function Products() {
  const [jars, bracelets] = await Promise.all([
    getPublishedStoneJars({ pageSize: 1 }),
    getPublishedBracelets({ pageSize: 1 }),
  ]);
  return (
    <section id="products" className={styles.section}>
      <SectionHeading title="Sản phẩm nổi bật" />
      <div className={styles.productGrid}>
        <ProductCategory title="Lọ đá phong thủy" href="/lo-da-phong-thuy" photo={images.jars} product={jars.jars[0]} />
        <ProductCategory title="Vòng tay phong thủy" href="/vong-tay-phong-thuy" photo={images.bracelets} product={bracelets.bracelets[0]} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionHeading title="Về Huyền Cảnh" />
      <div className={styles.aboutGrid}>
        <div className={styles.aboutMedia}>
          <Image src={images.about} alt="Hình minh họa buổi trải bài Tarot trong không gian riêng tư" fill className={styles.image} sizes="(min-width: 768px) 58vw, 100vw" />
        </div>
        <div className={styles.aboutCopy}>
          <p>Lắng nghe chân thành.<br />Tôn trọng sự riêng tư.<br />Không phán xét.</p>
          <Link className={styles.textLink} href="/gioi-thieu">Tìm hiểu thêm <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

async function Blog() {
  const posts = await getLatestPublishedBlogPosts(2);
  return (
    <section id="blog" className={styles.section}>
      <SectionHeading title="Góc chia sẻ" href="/blog" />
      <div className={styles.blogGrid}>
        {posts.length ? posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className={styles.blogItem}>
            <div className={styles.blogMedia}>
              <HomeImage source={post.cover_image_url} fallback={images.hero} alt={post.title}
                fallbackAlt="Hình minh họa Tarot" sizes="(min-width: 768px) 22vw, 35vw" className={styles.image} />
            </div>
            <div className={styles.blogCopy}><h3>{post.title}</h3>{post.published_at && <span>{new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(post.published_at))}</span>}</div>
          </Link>
        )) : (
          <>
            <Link className={styles.blogItem} href="/blog">
              <div className={styles.blogMedia}><Image src={images.hero} alt="" fill className={styles.image} sizes="(min-width: 768px) 22vw, 35vw" /></div>
              <div className={styles.blogCopy}><h3>Kiến thức Tarot</h3></div>
            </Link>
            <Link className={styles.blogItem} href="/da-phong-thuy">
              <div className={styles.blogMedia}><Image src={images.jars} alt="" fill className={styles.image} sizes="(min-width: 768px) 22vw, 35vw" /></div>
              <div className={styles.blogCopy}><h3>Kiến thức về đá</h3></div>
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

function safeContactUrl(url: string | null | undefined) {
  if (!url) return null;
  try { return new URL(url).protocol === "https:" ? url : null; }
  catch { return null; }
}

async function ContactLinks() {
  const settings = await getContactSettings().catch(() => null);
  const links = [{ label: "Zalo", href: safeContactUrl(settings?.zalo_url) }, { label: "Facebook", href: safeContactUrl(settings?.facebook_url) }].filter((link): link is { label: string; href: string } => Boolean(link.href));
  return links.length ? (
    <nav className={styles.footerNav} aria-label="Liên hệ Huyền Cảnh">
      {links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
    </nav>
  ) : null;
}

function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <Link className={styles.footerBrand} href="/">Huyền Cảnh</Link>
          <nav aria-label="Điều hướng chân trang" className={styles.footerNav}>
            {navigationItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <Suspense fallback={null}><ContactLinks /></Suspense>
        </div>
        <div className={styles.footerBottom}>
          <p>Tarot phục vụ mục đích chiêm nghiệm và tham khảo, không thay thế tư vấn chuyên môn.</p>
          <p>© {new Date().getFullYear()} Huyền Cảnh.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <div className={styles.content}>
          <Suspense fallback={<SectionLoading title="Dịch vụ Tarot" />}><Services /></Suspense>
          <Suspense fallback={<SectionLoading title="Sản phẩm nổi bật" />}><Products /></Suspense>
          <About />
          <Suspense fallback={<SectionLoading title="Góc chia sẻ" />}><Blog /></Suspense>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}

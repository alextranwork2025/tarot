import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { ScrollToTopOnMount } from "@/components/ScrollToTopOnMount";
import { PageIntro } from "@/components/site/PageIntro";
import { RuleHeading } from "@/components/site/RuleHeading";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import {
  brandValues,
  formationParagraphs,
  operatingPrinciples,
  readerProfiles,
  tarotPhilosophyPoints,
  type ReaderProfile,
} from "@/data/about";

export const metadata: Metadata = {
  title: "Giới thiệu Huyền Cảnh | Câu chuyện và triết lý Tarot",
  description:
    "Tìm hiểu câu chuyện, triết lý Tarot, giá trị và nguyên tắc hoạt động của Huyền Cảnh.",
  openGraph: {
    title: "Giới thiệu Huyền Cảnh",
    description:
      "Một không gian Tarot dành cho sự lắng nghe, chiêm nghiệm và khám phá bản thân.",
    type: "website",
    locale: "vi_VN",
    siteName: "Huyền Cảnh",
  },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <ScrollToTopOnMount />
      <main>
        <PageIntro title="Câu chuyện của Huyền Cảnh" description="Một không gian Tarot dành cho sự lắng nghe, chiêm nghiệm và khám phá bản thân, nơi mỗi câu chuyện được đón nhận bằng sự tôn trọng và không phán xét." image="/images/home-v2/about.webp" />
        <div className="mx-auto grid max-w-[1280px] gap-11 px-4 pb-14 pt-9 md:px-8">
          <section>
            <RuleHeading title="Hành trình hình thành" />
            <div className="grid gap-6 lg:grid-cols-3">
              {formationParagraphs.map((paragraph) => <p key={paragraph} className="border-l border-antique-gold pl-4 leading-8 text-stone-mist">{paragraph}</p>)}
            </div>
          </section>

          <section>
            <RuleHeading title="Triết lý Tarot" />
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src="/images/home-v2/hero.webp" alt="Hình minh họa các lá bài Tarot" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="font-serif text-3xl leading-tight text-ivory">Tarot là một tấm gương, không phải lời phán quyết.</p>
                <ul className="mt-5 grid gap-3">
                  {tarotPhilosophyPoints.map((point) => (
                    <li key={point} className="flex gap-3 leading-7 text-stone-mist"><Check size={18} className="mt-1 shrink-0 text-antique-gold" aria-hidden="true" />{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {readerProfiles.length ? (
            <section>
              <RuleHeading title="Người đồng hành cùng bạn" />
              <div className="grid gap-8">{readerProfiles.map((profile) => <ReaderProfileArticle key={profile.name} profile={profile} />)}</div>
            </section>
          ) : null}

          <section>
            <RuleHeading title="Giá trị gìn giữ" />
            <div className="grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
              {brandValues.map(({ title, description, icon: Icon }) => (
                <article key={title} className="border border-[#554634] bg-[#191314] p-5">
                  <Icon size={21} strokeWidth={1.5} className="text-antique-gold" aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-stone-mist">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <RuleHeading title="Nguyên tắc hoạt động" />
            <ol className="border-t border-[#3c3027]">
              {operatingPrinciples.map((principle, index) => (
                <li key={principle} className="grid grid-cols-[2.5rem_1fr] items-baseline border-b border-[#3c3027] py-3 leading-7 text-stone-mist">
                  <span className="font-serif text-2xl text-antique-gold" aria-hidden="true">{index + 1}</span>{principle}
                </li>
              ))}
            </ol>
          </section>

          <section className="text-center">
            <p className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-[#decaad] md:text-4xl">Huyền Cảnh không nói trước tương lai, mà giúp bạn nhìn rõ hiện tại.</p>
            <Link href="/blog" className={`${styles.primaryButton} mt-6`}>Đọc bài viết về Tarot <ArrowRight size={17} aria-hidden="true" /></Link>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}

function ReaderProfileArticle({ profile }: { profile: ReaderProfile }) {
  return (
    <article className="grid gap-8 md:grid-cols-[260px_1fr]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#191314]">
        <Image src={profile.image} alt={profile.imageAlt} fill sizes="(min-width: 768px) 260px, 100vw" className="object-cover" />
      </div>
      <div className="grid content-start gap-4 leading-8 text-stone-mist">
        <div>
          <h3 className="font-serif text-3xl font-semibold text-ivory">{profile.name}</h3>
          <p className="text-sm text-antique-gold">{profile.role}</p>
        </div>
        <p>{profile.story}</p>
        <p>{profile.style}</p>
        <ul className="flex flex-wrap gap-2 text-sm">{profile.topics.map((topic) => <li key={topic} className="rounded-[3px] border border-[#554634] px-3 py-1">{topic}</li>)}</ul>
        <blockquote className="border-l border-antique-gold pl-4 font-serif text-2xl text-ivory">“{profile.quote}”</blockquote>
      </div>
    </article>
  );
}

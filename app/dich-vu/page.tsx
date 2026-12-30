import type { Metadata } from "next";
import { CalendarDays, CircleHelp, Compass, Eye, HeartHandshake, MessageCircleMore, Sparkles } from "lucide-react";

import { BookingForm } from "@/components/booking/BookingForm";
import { EmptyState } from "@/components/site/EmptyState";
import { PageIntro } from "@/components/site/PageIntro";
import { RuleHeading } from "@/components/site/RuleHeading";
import { SiteShell } from "@/components/site/SiteShell";
import styles from "@/components/site/site.module.css";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { getCustomerAccess } from "@/lib/auth/customer";
import { getActiveServices } from "@/lib/queries/services";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://huyen-canh.local";
const title = "Dịch vụ trải bài Tarot | Huyền Cảnh";
const description = "Khám phá các dịch vụ trải bài Tarot tại Huyền Cảnh, lựa chọn hình thức phù hợp và đặt lịch để lắng nghe những thông điệp dành cho bạn.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/dich-vu` },
  openGraph: { title, description, url: `${baseUrl}/dich-vu`, type: "website", images: [{ url: `${baseUrl}/images/home-v2/about.webp`, alt: "Không gian trải bài Tarot tại Huyền Cảnh" }] },
  twitter: { card: "summary_large_image", title, description, images: [`${baseUrl}/images/home-v2/about.webp`] },
};

const moments = [
  { icon: Compass, text: "Bạn đang đứng trước một lựa chọn nhưng chưa biết nên bắt đầu từ đâu." },
  { icon: CircleHelp, text: "Bạn cảm thấy mất phương hướng trong công việc hoặc cuộc sống." },
  { icon: HeartHandshake, text: "Bạn muốn hiểu rõ hơn về cảm xúc và mối quan hệ hiện tại." },
  { icon: Sparkles, text: "Bạn đang lặp lại một vấn đề nhưng chưa nhận ra nguyên nhân." },
  { icon: Eye, text: "Bạn cần một góc nhìn khác để đánh giá tình huống." },
  { icon: MessageCircleMore, text: "Bạn muốn dành thời gian lắng nghe và kết nối với chính mình." },
];

const reasons = [
  ["Lắng nghe không phán xét", "Mỗi câu chuyện đều được đón nhận bằng sự tôn trọng."],
  ["Thông điệp dễ hiểu", "Nội dung trải bài được diễn giải rõ ràng, không tạo cảm giác mơ hồ hoặc sợ hãi."],
  ["Tập trung vào người xem", "Buổi trải bài đi theo câu hỏi và hoàn cảnh thực tế của từng khách hàng."],
  ["Tôn trọng quyền lựa chọn", "Tarot đưa ra góc nhìn, quyết định cuối cùng vẫn thuộc về bạn."],
  ["Bảo mật riêng tư", "Thông tin và nội dung trao đổi của khách hàng được giữ kín."],
  ["Đồng hành sau trải bài", "Bạn nhận được phần tổng kết hoặc gợi ý cần ghi nhớ nếu gói dịch vụ có hỗ trợ."],
] as const;

const processSteps = [
  ["Chọn dịch vụ", "Chọn gói trải bài phù hợp với vấn đề bạn đang quan tâm."],
  ["Chọn lịch hẹn", "Chọn ngày, giờ và hình thức xem bài thuận tiện."],
  ["Xác nhận lịch", "Huyền Cảnh tiếp nhận thông tin và liên hệ xác nhận với bạn."],
  ["Tham gia buổi trải bài", "Chuẩn bị câu hỏi và tham gia đúng thời gian đã xác nhận."],
] as const;

const faqItems = [
  { question: "Tôi cần chuẩn bị gì trước khi xem Tarot?", answer: "Hãy xác định vấn đề bạn đang quan tâm và chuẩn bị một vài câu hỏi cụ thể. Bạn không cần cung cấp những thông tin khiến mình cảm thấy không thoải mái." },
  { question: "Tôi nên đặt bao nhiêu câu hỏi?", answer: "Số lượng câu hỏi phụ thuộc vào thời lượng và gói dịch vụ. Bạn nên ưu tiên những câu hỏi quan trọng nhất." },
  { question: "Một buổi trải bài kéo dài bao lâu?", answer: "Thời lượng được hiển thị cụ thể trong từng dịch vụ và có thể thay đổi tùy theo nội dung trao đổi." },
  { question: "Tôi có thể xem bài online không?", answer: "Có. Bạn có thể lựa chọn hình thức online nếu dịch vụ hỗ trợ." },
  { question: "Tôi có thể thay đổi hoặc hủy lịch không?", answer: "Bạn có thể liên hệ với Huyền Cảnh để được hỗ trợ thay đổi hoặc hủy lịch theo chính sách hiện hành." },
  { question: "Nội dung buổi trải bài có được bảo mật không?", answer: "Thông tin cá nhân và nội dung trao đổi trong buổi trải bài được tôn trọng và bảo mật." },
  { question: "Tarot có dự đoán chính xác tương lai không?", answer: "Tarot mang tính tham khảo và gợi mở góc nhìn. Tarot không đưa ra kết quả chắc chắn và không quyết định thay cho bạn." },
];

export default async function ServicesPage() {
  const [services, customerAccess] = await Promise.all([getActiveServices(), getCustomerAccess()]);
  const customer = customerAccess.ok ? { fullName: customerAccess.customer.full_name, phone: customerAccess.customer.phone, email: customerAccess.customer.email ?? "" } : null;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@type": "Service", name: service.name, description: service.short_description ?? service.description ?? undefined, url: `${baseUrl}/dich-vu/${service.slug}`, provider: { "@type": "Organization", name: "Huyền Cảnh" } },
    })),
  };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };

  return (
    <SiteShell>
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <PageIntro title="Dịch vụ Tarot" description="Tarot giúp bạn nhìn rõ hơn điều đang diễn ra, hiểu cảm xúc của mình và lựa chọn hướng đi phù hợp." image="/images/home-v2/about.webp">
          <a href="#booking-form" className={`${styles.primaryButton} mt-6`}><CalendarDays size={17} aria-hidden="true" />Đặt lịch trải bài</a>
        </PageIntro>

        <div className="mx-auto grid max-w-[1280px] gap-11 px-4 pb-14 pt-9 md:px-8">
          <section id="services">
            <RuleHeading title="Các gói trải bài" />
            {services.length ? (
              <div className="grid gap-[1.1rem] md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => <ServiceCard key={service.id} service={service} />)}
              </div>
            ) : (
              <EmptyState title="Dịch vụ đang được cập nhật" description="Hiện chưa có gói trải bài khả dụng để đặt lịch." href="/gioi-thieu" linkLabel="Tìm hiểu về Huyền Cảnh" />
            )}
          </section>

          <section>
            <RuleHeading title="Khi nào nên trải bài?" />
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {moments.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 border-b border-[#3c3027] py-4 text-sm leading-7 text-stone-mist">
                  <Icon className="mt-1 shrink-0 text-antique-gold" size={19} aria-hidden="true" />{text}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <RuleHeading title="Vì sao lựa chọn Huyền Cảnh?" />
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map(([reasonTitle, text]) => (
                <article key={reasonTitle} className="border-l border-antique-gold pl-4">
                  <h3 className="font-serif text-2xl font-semibold text-ivory">{reasonTitle}</h3>
                  <p className="mt-1 text-sm leading-7 text-stone-mist">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-stone-mist">Tarot mang tính chất tham khảo và định hướng, không thay thế tư vấn y tế, pháp lý, tài chính hoặc chuyên môn.</p>
          </section>

          <section>
            <RuleHeading title="Quy trình trải bài" />
            <ol className="grid gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map(([stepTitle, text], index) => (
                <li key={stepTitle} className="border border-[#554634] bg-[#191314] p-5">
                  <span className="font-serif text-3xl text-antique-gold" aria-hidden="true">{index + 1}</span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory">{stepTitle}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-mist">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <RuleHeading title="Đặt lịch trải bài" />
            <p className="mb-6 text-sm text-stone-mist">Chọn lịch còn trống và để lại thông tin. Bạn không cần đăng nhập để gửi yêu cầu.</p>
            <BookingForm services={services} customer={customer} />
          </section>

          <section>
            <RuleHeading title="Câu hỏi thường gặp" />
            <ServiceFaq items={faqItems} />
          </section>
        </div>
      </main>
    </SiteShell>
  );
}

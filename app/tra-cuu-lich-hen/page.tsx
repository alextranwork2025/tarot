import { LookupForm } from "@/components/booking/LookupForm";
import { PageIntro } from "@/components/site/PageIntro";
import { SiteShell } from "@/components/site/SiteShell";

export const metadata = {
  title: "Tra cứu lịch hẹn | Huyền Cảnh",
  description: "Tra cứu hoặc gửi yêu cầu hủy lịch hẹn Tarot bằng mã đặt lịch và số điện thoại.",
};

export default function LookupPage() {
  return (
    <SiteShell>
      <main>
        <PageIntro title="Lịch hẹn của bạn" description="Nhập mã đặt lịch và số điện thoại để xem hoặc gửi yêu cầu hủy lịch hẹn." image="/images/home-v2/hero.webp" />
        <div className="mx-auto max-w-[1280px] px-4 pb-14 md:px-8">
          <div className="mt-7">
            <LookupForm />
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

import { BookingForm } from "@/components/booking/BookingForm";
import { PageIntro } from "@/components/site/PageIntro";
import { SiteShell } from "@/components/site/SiteShell";
import { getCustomerAccess } from "@/lib/auth/customer";
import { getActiveServices } from "@/lib/queries/services";

export const metadata = {
  title: "Đặt lịch Tarot | Huyền Cảnh",
  description: "Đặt lịch đọc Tarot tại Huyền Cảnh.",
};

type Props = {
  searchParams: Promise<{ service?: string }>;
};

export default async function BookingPage({ searchParams }: Props) {
  const params = await searchParams;
  const [services, customerAccess] = await Promise.all([getActiveServices(), getCustomerAccess()]);
  const initialServiceId = services.some((service) => service.id === params.service) ? params.service : undefined;

  return (
    <SiteShell>
      <main>
        <PageIntro title="Chọn một khoảng lặng" description="Gửi yêu cầu đặt lịch đọc Tarot. Thông tin sẽ được xác nhận trước khi phiên đọc diễn ra." image="/images/home-v2/about.webp" />
        <div className="mx-auto max-w-[1280px] px-4 pb-16 md:px-8">
          <div className="mt-12">
            <BookingForm
              services={services}
              initialServiceId={initialServiceId}
              customer={customerAccess.ok ? { fullName: customerAccess.customer.full_name, phone: customerAccess.customer.phone, email: customerAccess.customer.email ?? "" } : null}
            />
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

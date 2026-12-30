import { Breadcrumb, detailTitleClass } from "@/components/site/DetailParts";
import { SiteShell } from "@/components/site/SiteShell";
import { requireCustomer } from "@/lib/auth/customer";
import { appointmentStatusLabels } from "@/lib/booking/status";
import { formatAdminAppointmentRange } from "@/lib/queries/admin";
import { getCustomerAppointmentDetail } from "@/lib/queries/customer";

export const dynamic = "force-dynamic";

export default async function CustomerAppointmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const customer = await requireCustomer();
  const { id } = await params;
  const appointment = await getCustomerAppointmentDetail(customer.id, id);

  const price = appointment.services?.price;
  const rows = [
    ["Dịch vụ", appointment.services?.name ?? "Dịch vụ"],
    ["Thời gian", formatAdminAppointmentRange(appointment)],
    ["Trạng thái", appointmentStatusLabels[appointment.status]],
    ["Thời lượng", appointment.services ? `${appointment.services.duration_minutes} phút` : "Đang cập nhật"],
    ["Giá", price ? `${price.toLocaleString("vi-VN")}đ` : "Đang cập nhật"],
    ["Lời nhắn của bạn", appointment.customer_message ?? "Không có"],
  ];

  return (
    <SiteShell>
      <main>
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/khach-hang" label="Tài khoản" current={appointment.booking_code} />
          <div className="max-w-2xl">
            <h1 className={`${detailTitleClass} mt-6`}>Lịch hẹn {appointment.booking_code}</h1>
            <dl className="mt-6 border border-[#554634] bg-[#191314] px-5 py-2 md:px-7">
              {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-[#3c3027] py-3 last:border-b-0 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm text-antique-gold">{label}</dt>
                  <dd className="min-w-0 whitespace-pre-line text-ivory [overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

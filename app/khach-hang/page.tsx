import Link from "next/link";

import { detailTitleClass } from "@/components/site/DetailParts";
import { EmptyState } from "@/components/site/EmptyState";
import { RuleHeading } from "@/components/site/RuleHeading";
import { SiteShell } from "@/components/site/SiteShell";
import { customerSignOutAction } from "@/lib/actions/customer/account";
import { requireCustomer } from "@/lib/auth/customer";
import { appointmentStatusLabels } from "@/lib/booking/status";
import { maskPhone } from "@/lib/format/privacy";
import { formatAdminAppointmentDate } from "@/lib/queries/admin";
import { getCustomerAppointments } from "@/lib/queries/customer";

export const dynamic = "force-dynamic";

const linkClass = "inline-flex min-h-10 items-center rounded-[3px] border border-[#554634] px-4 text-sm text-stone-mist hover:border-antique-gold hover:text-antique-gold";

export default async function CustomerDashboardPage() {
  const customer = await requireCustomer();
  const appointments = await getCustomerAppointments(customer.id);

  return (
    <SiteShell>
      <main>
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="border-l border-antique-gold pl-6">
              <h1 className={detailTitleClass}>Xin chào {customer.full_name}</h1>
              <p className="mt-2 text-sm text-stone-mist">Số điện thoại: {maskPhone(customer.phone)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/khach-hang/ho-so" className={linkClass}>Hồ sơ</Link>
              <Link href="/khach-hang/doi-mat-khau" className={linkClass}>Đổi mật khẩu</Link>
              <form action={customerSignOutAction}>
                <button className={linkClass}>Đăng xuất</button>
              </form>
            </div>
          </div>
          <section className="mt-10">
            <RuleHeading title="Lịch hẹn của bạn" />
            {appointments.length === 0 ? (
              <EmptyState title="Bạn chưa có lịch hẹn nào" description="Chọn một dịch vụ và khung giờ phù hợp để bắt đầu." href="/dat-lich" linkLabel="Đặt lịch" />
            ) : (
              <ul className="grid gap-3">
                {appointments.map((appointment) => (
                  <li key={appointment.id}>
                    <Link href={`/khach-hang/lich-hen/${appointment.id}`} className="grid gap-x-6 gap-y-1 border border-[#554634] bg-[#191314] px-5 py-4 text-sm text-stone-mist transition-colors hover:border-antique-gold md:grid-cols-[1fr_auto_9rem] md:items-center">
                      <span className="min-w-0">
                        <span className="block font-serif text-2xl font-semibold text-ivory">{appointment.services?.name ?? "Dịch vụ"}</span>
                        <span>Mã: {appointment.booking_code}</span>
                      </span>
                      <span>{formatAdminAppointmentDate(appointment)}</span>
                      <span className="text-antique-gold md:text-right">{appointmentStatusLabels[appointment.status]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </SiteShell>
  );
}

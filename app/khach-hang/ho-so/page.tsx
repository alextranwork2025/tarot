import { Breadcrumb, detailTitleClass } from "@/components/site/DetailParts";
import { SiteShell } from "@/components/site/SiteShell";
import { CustomerProfileForm } from "@/components/customer/CustomerForms";
import { requireCustomer } from "@/lib/auth/customer";
import { maskPhone } from "@/lib/format/privacy";

export const dynamic = "force-dynamic";

export default async function CustomerProfilePage() {
  const customer = await requireCustomer();

  return (
    <SiteShell>
      <main>
        <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-8">
          <Breadcrumb href="/khach-hang" label="Tài khoản" current="Hồ sơ" />
          <div className="max-w-2xl">
            <h1 className={`${detailTitleClass} mt-6`}>Hồ sơ cá nhân</h1>
            <p className="mb-6 mt-2 text-sm text-stone-mist">Số điện thoại đăng nhập: {maskPhone(customer.phone)}</p>
            <CustomerProfileForm customer={customer} />
          </div>
        </div>
      </main>
    </SiteShell>
  );
}

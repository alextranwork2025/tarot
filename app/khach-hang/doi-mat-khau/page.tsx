import { SiteShell } from "@/components/site/SiteShell";
import { CustomerChangePasswordForm } from "@/components/customer/CustomerForms";
import { requireCustomerAllowPasswordChange } from "@/lib/auth/customer";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ required?: string }>;
};

export default async function CustomerChangePasswordPage({ searchParams }: Props) {
  await requireCustomerAllowPasswordChange();
  const params = await searchParams;

  return (
    <SiteShell>
      <main className="grid place-items-center px-4 py-14 md:py-20">
        <CustomerChangePasswordForm required={params.required === "1"} />
      </main>
    </SiteShell>
  );
}

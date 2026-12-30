import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  updateUser: vi.fn(),
  signInWithPassword: vi.fn(),
  signOut: vi.fn(),
  updateCustomer: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
}));
vi.mock("@/lib/auth/admin", () => ({ requireAdminProfile: vi.fn() }));
vi.mock("@/lib/auth/customer", () => ({
  requireCustomer: vi.fn(),
  requireCustomerAllowPasswordChange: async () => ({ id: "c1" }),
}));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ auth: { getUser: mocks.getUser, updateUser: mocks.updateUser } }),
}));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({
    from: () => ({ update: (value: unknown) => ({ eq: async () => mocks.updateCustomer(value) }) }),
  }),
}));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ auth: { signInWithPassword: mocks.signInWithPassword, signOut: mocks.signOut } }),
}));

import { customerChangePasswordAction } from "@/lib/actions/customer/account";

function submit(currentPassword: string, newPassword = "mat-khau-moi", confirmPassword = newPassword) {
  const formData = new FormData();
  formData.set("currentPassword", currentPassword);
  formData.set("newPassword", newPassword);
  formData.set("confirmPassword", confirmPassword);
  return customerChangePasswordAction({ ok: false, message: "" }, formData);
}

describe("customer change password", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: { id: "u1", phone: "84900000000" } } });
    mocks.signInWithPassword.mockResolvedValue({ error: null });
    mocks.updateUser.mockResolvedValue({ error: null });
  });

  it("changes the password when the current one is correct", async () => {
    await expect(submit("mat-khau-cu")).rejects.toThrow("redirect:/khach-hang");
    expect(mocks.signInWithPassword).toHaveBeenCalledWith({ phone: "+84900000000", password: "mat-khau-cu" });
    expect(mocks.signOut).toHaveBeenCalledWith({ scope: "local" });
    expect(mocks.updateUser).toHaveBeenCalledWith({ password: "mat-khau-moi", current_password: "mat-khau-cu" });
    expect(mocks.updateCustomer).toHaveBeenCalledWith({ must_change_password: false });
  });

  it.each([
    ["invalid_credentials", "Mật khẩu hiện tại không đúng."],
    ["over_request_rate_limit", "Chưa thể kiểm tra mật khẩu hiện tại. Vui lòng thử lại sau."],
  ])("keeps the password when sign-in fails with %s", async (code, message) => {
    mocks.signInWithPassword.mockResolvedValue({ error: { code } });
    await expect(submit("sai-mat-khau")).resolves.toEqual({ ok: false, message });
    expect(mocks.updateUser).not.toHaveBeenCalled();
    expect(mocks.updateCustomer).not.toHaveBeenCalled();
  });

  it.each([
    ["", "mat-khau-moi", "Vui lòng nhập mật khẩu hiện tại."],
    ["mat-khau-cu", "mat-khau-cu", "Mật khẩu mới phải khác mật khẩu hiện tại."],
    ["mat-khau-cu", "12345678", "Không được tiếp tục dùng mật khẩu mặc định."],
  ])("rejects invalid input before contacting Supabase (%s, %s)", async (current, next, message) => {
    await expect(submit(current, next)).resolves.toEqual({ ok: false, message });
    expect(mocks.signInWithPassword).not.toHaveBeenCalled();
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });
});

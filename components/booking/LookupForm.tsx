"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import styles from "@/components/site/site.module.css";
import {
  lookupAppointmentAction,
  requestCancelAppointmentAction,
  type ActionState,
} from "@/lib/actions/booking";

const initialState: ActionState = { ok: false, message: "" };

function LookupButton({ children }: { children: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${styles.primaryButton} justify-center disabled:opacity-60`}
    >
      {pending ? "Đang xử lý..." : children}
    </button>
  );
}

export function LookupForm() {
  const [lookupState, lookupAction] = useActionState(lookupAppointmentAction, initialState);
  const [cancelState, cancelAction] = useActionState(requestCancelAppointmentAction, initialState);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form action={lookupAction} className="border border-[#554634] bg-[#191314] p-5 md:p-6">
        <h2 className="font-serif text-2xl font-semibold text-ivory">Tra cứu lịch hẹn</h2>
        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm text-stone-mist">Mã đặt lịch
            <input name="bookingCode" required className="min-h-12 rounded-[3px] border border-[#554634] bg-obsidian px-4 text-ivory focus:outline-none focus:ring-2 focus:ring-antique-gold" />
          </label>
          <label className="grid gap-2 text-sm text-stone-mist">Số điện thoại
            <input name="phone" required inputMode="tel" className="min-h-12 rounded-[3px] border border-[#554634] bg-obsidian px-4 text-ivory focus:outline-none focus:ring-2 focus:ring-antique-gold" />
          </label>
          <LookupButton>Tra cứu</LookupButton>
          {lookupState.message ? <p role="status" className={lookupState.ok ? "text-antique-gold" : "text-red-200"}>{lookupState.message}</p> : null}
        </div>
      </form>

      <form action={cancelAction} className="border border-[#554634] bg-[#191314] p-5 md:p-6">
        <h2 className="font-serif text-2xl font-semibold text-ivory">Gửi yêu cầu hủy</h2>
        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm text-stone-mist">Mã đặt lịch
            <input name="bookingCode" required className="min-h-12 rounded-[3px] border border-[#554634] bg-obsidian px-4 text-ivory focus:outline-none focus:ring-2 focus:ring-antique-gold" />
          </label>
          <label className="grid gap-2 text-sm text-stone-mist">Số điện thoại
            <input name="phone" required inputMode="tel" className="min-h-12 rounded-[3px] border border-[#554634] bg-obsidian px-4 text-ivory focus:outline-none focus:ring-2 focus:ring-antique-gold" />
          </label>
          <label className="grid gap-2 text-sm text-stone-mist">Lý do tùy chọn
            <textarea name="reason" rows={3} className="rounded-[3px] border border-[#554634] bg-obsidian px-4 py-3 text-ivory focus:outline-none focus:ring-2 focus:ring-antique-gold" />
          </label>
          <LookupButton>Gửi yêu cầu hủy</LookupButton>
          {cancelState.message ? <p role="status" className={cancelState.ok ? "text-antique-gold" : "text-red-200"}>{cancelState.message}</p> : null}
        </div>
      </form>
    </div>
  );
}

"use client";

import { CalendarDays } from "lucide-react";

import styles from "@/components/site/site.module.css";
import { BOOKING_SERVICE_SELECTED_EVENT } from "@/lib/booking/events";

export function ServiceSelectButton({ serviceId }: { serviceId: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(BOOKING_SERVICE_SELECTED_EVENT, { detail: serviceId }));
        document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={styles.primaryButton}
    >
      <CalendarDays size={16} aria-hidden="true" />
      Chọn dịch vụ
    </button>
  );
}

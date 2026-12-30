const formatter = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export function formatPublishedDate(value: string) {
  return formatter.format(new Date(value));
}

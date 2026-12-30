import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

import styles from "./site.module.css";

/** Frame for every customer-facing page. Admin pages do not use it and keep the tokens in globals.css. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";

import styles from "./site.module.css";

export function PageIntro({ title, description, image, children }: { title: string; description: string; image: string; children?: ReactNode }) {
  return (
    <section className={styles.intro}>
      <Image src={image} alt="" fill preload sizes="100vw" className={styles.introImage} />
      <div className={styles.introShade} aria-hidden="true" />
      <div className={styles.introInner}>
        <div className={styles.introCopy}>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

import styles from "./site.module.css";

export function PageIntro({ title, description, image }: { title: string; description: string; image: string }) {
  return (
    <section className={styles.intro}>
      <Image src={image} alt="" fill preload sizes="100vw" className={styles.introImage} />
      <div className={styles.introShade} aria-hidden="true" />
      <div className={styles.introInner}>
        <div className={styles.introCopy}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}

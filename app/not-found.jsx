import Image from "next/image";
import styles from "./not-found.module.css"


export const metadata = {
  title: "GYM Website | Page Not Found",
  description: "The page you are looking for does not exist.",
};
export default function NotFound() {
  return (
    <section className={styles.hero}>
      <div className={styles.Bg}>
        <div className={styles.overlay}></div>

        <Image
          src="https://images.pexels.com/photos/4793196/pexels-photo-4793196.jpeg?w=1280&h=720&fit=crop&auto=format"
          alt="Gallery"
          fill
          loading="lazy"
          className="bgImage"
        />
      </div>

      <div className={styles.container}>
        <div className={styles.heroText}>
          <h2>This Page Not Found</h2>
        </div>
        <a href="/" className={styles.Btn}>
          Home Page
        </a>
      </div>
    </section>
  );
}

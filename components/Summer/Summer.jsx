"use client";

import Image from "next/image";
import styles from "./Summer.module.css";
import Button from "../Global/Button/Button";
import Heading from "../Global/Heading/Heading";

export default function Summer() {
  return (
    <section className={styles.summer}>
      <div className={styles.Bg}>
        <div className={styles.overlay}></div>

        <Image
          src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?w=1280&h=720&fit=crop&auto=format"
          alt="Gallery"
          fill
          className={styles.bgImage}
        />
      </div>

      <Heading title="A BIG OFFER FOR THIS SUMMER" />
      <Button />
    </section>
  );
}

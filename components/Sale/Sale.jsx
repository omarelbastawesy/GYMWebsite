"use client";

import Image from "next/image";
import styles from "./Sale.module.css";
import Container from "../Global/container/Container";
import Button from "../Global/Button/Button";

const Sale = () => {
  return (
    <section className={styles.saleSection}>
      {/* Background Image */}
      <div className={styles.bg}>
        <Image
          src="https://cdn.pixabay.com/photo/2017/01/16/15/28/boxer-1984344_1280.jpg"
          alt="Sale Background"
          fill
          priority
          className={styles.bgImage}
        />
      </div>

      <Container>
        <div className={styles.wrapper}>
          <h3>
            A BIG OFFER FOR <br /> THIS SUMMER
          </h3>

          <h2>50% Off</h2>

          <p>
            There are many variations of passages of lorem Ipsum available but
            the majority have suffered alteration.
          </p>

          <Button />
        </div>
      </Container>
    </section>
  );
};

export default Sale;

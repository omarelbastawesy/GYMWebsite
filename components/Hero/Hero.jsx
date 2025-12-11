"use client"; // ضروري للـ client-side behavior

import Image from "next/image";
import Container from "../Global/container/Container";
import dynamic from "next/dynamic";
import styles from "./Hero.module.css";

// Lazy load Button component
const Button = dynamic(() => import("../Global/Button/Button"), {
  ssr: false,
  loading: () => <p>Loading Button...</p>,
});

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.Bg}>
        <div className={styles.overlay}></div>
        <Image
          src="https://cdn.pixabay.com/photo/2018/02/26/13/12/the-darkness-3183028_1280.jpg"
          alt="Gallery"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>
      <Container>
        <div className={styles.card}>
          <div className={styles.heroText}>
            <h2>BUILD UP YOUR</h2>
            <h1>BODY SHAPE</h1>
            <span>Build Your Body and Fitness with Professional Touch</span>
          </div>
          <Button className="heroButton" />
        </div>
      </Container>
    </section>
  );
};

export default Hero;

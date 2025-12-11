"use client";

import Container from "../../components/Global/container/Container";
import dynamic from "next/dynamic";
import styles from "./pricing.module.css";
const PriceCard = dynamic(() => import("../../components/Pricing/Pricing"), {
  ssr: false,
  loading: () => <p>Loading More...</p>,
});


export default function Pricing() {
  return (
    <div className={styles.pricingPage}>
      <Container>
        {/* Background */}
        <div className={styles.Bg}>
          <div className={styles.overlay}></div>
          <img
            src="https://images.pexels.com/photos/13018368/pexels-photo-13018368.jpeg?w=1280&h=720&fit=crop&auto=format"
            alt="Gallery"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </div>

        {/* HERO */}
        <section className={styles.pricingHeader}>
        
        </section>

        {/* Price Cards */}
        <PriceCard top="15vh" />
      </Container>
    </div>
  );
}

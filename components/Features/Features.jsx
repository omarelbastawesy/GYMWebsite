"use client";

import Image from "next/image";
import styles from "./Features.module.css";
import Container from "../Global/container/Container";
import Heading from "../Global/Heading/Heading";

// Importing SVG icons
import Features1 from "../../public/images/features1.svg";
import Features2 from "../../public/images/features2.svg";
import Features3 from "../../public/images/features3.svg";
import Features4 from "../../public/images/features4.svg";

const FeatureCard = ({ img, title, info }) => {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        <Image src={img} alt={title} width={60} height={60} />
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.info}>{info}</p>
    </div>
  );
};

const Features = () => {
  return (
    <section className={styles.features}>
      <Container>
        <Heading
          title="OUR FEATURES"
          info="There are many variations of passages of lorem Ipsum available, but the majority have suffered alteration."
        />

        <div className={styles.featureWrapper}>
          <FeatureCard
            img={Features1}
            title="Weightlifting"
            info="There are many variations of passages of lorem Ipsum available."
          />

          <FeatureCard
            img={Features2}
            title="Specific Muscles"
            info="There are many variations of passages of lorem Ipsum available."
          />

          <FeatureCard
            img={Features3}
            title="Flex Your Muscles"
            info="There are many variations of passages of lorem Ipsum available."
          />

          <FeatureCard
            img={Features4}
            title="Cardio Exercises"
            info="There are many variations of passages of lorem Ipsum available."
          />
        </div>
      </Container>
    </section>
  );
};

export default Features;

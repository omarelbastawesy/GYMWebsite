"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Pricing.module.css";

import Container from "../Global/container/Container";
import Heading from "../Global/Heading/Heading";

import PriceData from "../../public/data/Pricing.json";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDumbbell, faCrown, faFire } from "@fortawesome/free-solid-svg-icons";

const icons = [
  <FontAwesomeIcon className={styles.planIcon} icon={faDumbbell} />,
  <FontAwesomeIcon
    className={`${styles.planIcon} ${styles.featuredIcon}`}
    icon={faFire}
    size="2x"
  />,
  <FontAwesomeIcon className={styles.planIcon} icon={faCrown} size="2x" />,
];

// ------- Price Card Component (Merged) -------
export const PriceCard = () => {
  return (
    <div className={styles.pricingGrid}>
      {PriceData.map((plan, index) => {
        const isFeatured = plan.Name === "Pro";

        return (
          <div
            key={plan.Id}
            className={`${styles.planCard} ${
              isFeatured ? styles.featuredPlan : ""
            }`}
          >
            {isFeatured && (
              <div className={styles.popularTag}>Most Popular</div>
            )}

            {icons[index]}

            <h3>{plan.Name}</h3>

            <p className={styles.price}>
              ${plan.Cost}
              <span>/{plan.Type}</span>
            </p>

            <ul className={styles.features}>
              {plan.Advantages.map((adv, i) => (
                <li key={i}>✔ {adv}</li>
              ))}

              {plan.Disadvantages.map((dis, i) => (
                <li key={i} className={styles.disabled}>
                  ✖ {dis}
                </li>
              ))}
            </ul>

            <Link
              href={plan.to}
              className={isFeatured ? styles.btnFeatured : styles.btnSelect}
            >
              Get Started
            </Link>
          </div>
        );
      })}
    </div>
  );
};

// ------- Main Pricing Component -------
const Pricing = () => {
  return (
    <section className={styles.pricingSection}>
      {/* Background Image */}

      <Container>
        <Heading
          title="OUR PRICING"
          info="There are many variations of passages of lorem Ipsum available, but the majority have suffered alteration."
        />

        <PriceCard />
      </Container>
    </section>
  );
};

export default Pricing;

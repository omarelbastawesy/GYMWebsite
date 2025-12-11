"use client";

import Image from "next/image";
import styles from "./JoinUs.module.css";
import Button from "../Global/Button/Button";

const JoinUs = () => {
  return (
    <section className={styles.joinUs}>
      <div className={styles.float}>
        {/* For Women */}
        <div className={styles.wrap}>
          <Image
            src="https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?w=1280&h=720&fit=crop&auto=format"
            alt="For Women"
            fill
            sizes="50vw"
            className={styles.image}
          />
          <div className={styles.imgBox}>
            <div className={styles.infoBox}>
              <h3 className={styles.title}>FOR WOMEN</h3>
              <p className={styles.info}>
                There are many variations of passages of lorem Ipsum available,
                but the majority have suffered alteration.
              </p>
              <Button className={styles.button} />
            </div>
          </div>
        </div>

        {/* For Guys */}
        <div className={styles.wrap}>
          <Image
            src="https://images.pexels.com/photos/4720794/pexels-photo-4720794.jpeg?w=1280&h=720&fit=crop&auto=format"
            alt="For Guys"
            fill
            sizes="50vw"
            className={styles.image}
          />
          <div className={styles.imgBox}>
            <div className={styles.infoBox}>
              <h3 className={styles.title}>FOR GUYS</h3>
              <p className={styles.info}>
                There are many variations of passages of lorem Ipsum available,
                but the majority have suffered alteration.
              </p>
              <Button className={styles.button} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;

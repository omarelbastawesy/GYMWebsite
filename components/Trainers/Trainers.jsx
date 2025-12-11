"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Trainers.module.css";
import TrainerData from "../../public/data/Trainers.json";

// Font Awesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

export default function Trainers() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    setImages(TrainerData);
  }, []);

  return (
    <section className={styles.trainers}>
      <div className={styles.Bg}>
        <div className={styles.overlay} />
        <Image
          src="https://cdn.pixabay.com/photo/2018/02/26/13/12/the-darkness-3183028_1280.jpg"
          alt="Gallery"
          fill
          className={styles.bgImage}
        />
      </div>

      <div className={styles.heading}>
        <h2>OUR TRAINERS</h2>
        <p>
          There are many variations of passages of lorem Ipsum available, but
          the majority have suffered alteration.
        </p>
      </div>

      <div className={styles.container}>
        {images.map((data) => (
          <TrainerCard
            key={data.Id}
            trainerImg={data.Image}
            trainerName={data.Name}
            trainerType={data.Trainer}
            Soc={data.Social}
            // Example: if you want the card to link to an internal trainer page:
            // profileHref={`/trainers/${data.Id}`}
          />
        ))}
      </div>
    </section>
  );
}

/* TrainerCard inside same file */
function TrainerCard({ trainerName, trainerType, trainerImg, Soc, profileHref }) {
  // If profileHref is provided, the card becomes a link to an internal page.
  const CardInner = (
    <>
      <div
        className={styles.trainerBgImage}
        style={{ backgroundImage: `url(${trainerImg})` }}
      >
        <div className={styles.social}>
          {/* External links should remain <a> */}
          {Soc?.fa && (
            <a href={Soc.fa} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebookF} className={styles.icon} />
            </a>
          )}
          {Soc?.x && (
            <a href={Soc.x} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faTwitter} className={styles.icon}  />
            </a>
          )}
          {Soc?.ins && (
            <a href={Soc.ins} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} className={styles.icon} />
            </a>
          )}
        </div>
      </div>

      <h3 className={styles.name}>{trainerName}</h3>
      <span className={styles.type}>{trainerType}</span>
    </>
  );

  // If you want the whole card clickable (internal), use Link.
  if (profileHref) {
    return (
      <div className={styles.trainerCard}>
        <Link href={profileHref} className={styles.cardLink}>
          {CardInner}
        </Link>
      </div>
    );
  }

  // Default: plain card with external social anchors
  return <div className={styles.trainerCard}>{CardInner}</div>;
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Gallery.module.css";
import galleryImages from "../../public/data/Gallery.json";
import Container from "../Global/container/Container";

const Gallery = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    setImages(galleryImages);
  }, []);

  return (
    <Container>
      <h1 className={styles.h1}>GALLERY</h1>
      <div className={styles.galleryWrapper}>
        <div className={styles.galleryGrid}>
          {images.slice(0, 8).map((img) => (
            <div className={styles.galleryItem} key={img.id}>
              <Image
                src={img.url}
                alt="Gallery"
                fill
                className={styles.galleryImg}
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={false} // lazy loading by default
              />
            </div>
          ))}
        </div>

        <Link href="/gallery" className={styles.moreBtn}>
          More ...
        </Link>
      </div>
    </Container>
  );
};

export default Gallery;

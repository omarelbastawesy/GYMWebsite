"use client";

import { useState, useEffect } from "react";
import Container from "../../components/Global/container/Container";
import galleryImages from "../../public/data/Gallery.json";
import Image from "next/image";
import styles from "./gallery.module.css";

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(10); // First 10 images
  const [images, setImages] = useState([]);

  useEffect(() => {
    setImages(galleryImages);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5); // Load 5 more each time
  };

  return (
    <div className={styles.galleryPage}>
      <Container>
        {/* Background */}
        <div className={styles.Bg}>
          <div className={styles.overlay}></div>
          <div className={styles.bgImageWrapper}>
            <Image
              src="https://images.pexels.com/photos/8610501/pexels-photo-8610501.jpeg?w=1280&h=720&fit=crop&auto=format"
              alt="Gallery"
              fill
              style={{ objectFit: "cover" }}
              priority={false}
            />
          </div>
        </div>

        {/* Title */}
        <h1 className={styles.galleryTitle}>Fitness Gallery</h1>

        {/* Grid */}
        <div className={styles.galleryGrid}>
          {images.slice(0, visibleCount).map((img) => (
            <div className={styles.galleryItem} key={img.id}>
              <Image
                src={img.url}
                alt="Gallery"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < images.length && (
          <button className={styles.loadMoreBtn} onClick={handleLoadMore}>
            Load More
          </button>
        )}
      </Container>
    </div>
  );
}

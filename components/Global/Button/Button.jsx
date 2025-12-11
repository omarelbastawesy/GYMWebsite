"use client";
import Link from "next/link";
import styles from "./Button.module.css";

export default function Button() {
  return (
    <Link href="/contact" className={styles.button}>
      Join Us
    </Link>
  );
}

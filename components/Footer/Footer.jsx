"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "../Global/Button/Button";
import Container from "../Global/container/Container";
import styles from "./Footer.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faXTwitter,
  faInstagram,
  faPinterestP,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

// ------------------------------
// FooterCard Component (Merged)
// ------------------------------

function FooterCard({ cardHeading, children }) {
  return (
    <div className={styles.footerCard}>
      <h3>{cardHeading}</h3>
      {children}
    </div>
  );
}

// ------------------------------
// Main Footer Component
// ------------------------------

export default function Footer() {
  const pathname = usePathname();

  const isAboutPage = pathname === "/about";
  const isGalleryPage = pathname === "/gallery";
  const isContactPage = pathname === "/contact";

  return (
    <footer
      className={styles.footer}
      style={{
        position: "relative",
      }}
    >
      <Container>
      <div className={styles.cards}>
        {/* ------------ Card 1 ------------ */}
        <FooterCard cardHeading="Gym">
          <div className={styles.firstCard}>
            <div className={styles.info}>
              <p>5th flora, 700/D kings road, green lane New York-1782</p>

              <Link href="#" target="blanck">
                +10 367 826 2567
              </Link> <br/>
              <Link href="#" target="blanck">
                contact@carpenter.com
              </Link>
            </div>

            <div className={styles.social}>
              <Link href="#" target="blanck">
                {" "}
                <FontAwesomeIcon icon={faFacebookF} />
              </Link>
              <Link href="#" target="blanck">
                {" "}
                <FontAwesomeIcon icon={faXTwitter} />
              </Link>
              <Link href="#" target="blanck">
                {" "}
                <FontAwesomeIcon icon={faInstagram} />
              </Link>
              <Link href="#" target="blanck">
                {" "}
                <FontAwesomeIcon icon={faPinterestP} />
              </Link>
              <Link href="#" target="blanck">
                {" "}
                <FontAwesomeIcon icon={faYoutube} />
              </Link>
            </div>
          </div>
        </FooterCard>

        {/* ------------ Card 2 ------------ */}
        <FooterCard cardHeading="Useful Links">
          <div className={styles.usefulLinks}>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </FooterCard>

        {/* ------------ Card 3 ------------ */}
        <FooterCard cardHeading="Subscribe">
          <div className={styles.subscribe}>
            <div className={styles.input}>
              <input type="text" placeholder="Enter your Email" />
              <Button />
            </div>
            <p>
              Esteem spirit temper too say adieus who direct esteem esteems
              luckily.
            </p>
          </div>
        </FooterCard>
      </div></Container>

      <div className={styles.copyright}>
        <p>© 2025 Fitness Website. All rights reserved.</p>
      </div>
    </footer>
  );
}

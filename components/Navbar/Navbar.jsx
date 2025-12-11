"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "../Global/Button/Button";
import styles from "./Navbar.module.css";
import GymLogo from "../../public/images/GymLogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  const menuRef = useRef(null);
  const iconRef = useRef(null);

  // Close when clicking outside menu BUT NOT the burger icon
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        iconRef.current &&
        !iconRef.current.contains(event.target)
      ) {
        setOpenMenu(false);
      }
    };

    if (openMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.logo}
          onClick={() => setOpenMenu(false)}
        >
          <Image src={GymLogo} alt="Logo" priority />
        </Link>

        {/* MENU */}
        <div
          ref={menuRef}
          className={`${styles.menu} ${openMenu ? styles.open : ""}`}
        >
          <Link
            className={styles.menuItem}
            href="/"
            onClick={() => setOpenMenu(false)}
          >
            Home
          </Link>
          <Link
            className={styles.menuItem}
            href="/about"
            onClick={() => setOpenMenu(false)}
          >
            About
          </Link>
          <Link
            className={styles.menuItem}
            href="/pricing"
            onClick={() => setOpenMenu(false)}
          >
            Pricing
          </Link>
          <Link
            className={styles.menuItem}
            href="/gallery"
            onClick={() => setOpenMenu(false)}
          >
            Gallery
          </Link>
          <Link
            className={styles.menuItem}
            href="/contact"
            onClick={() => setOpenMenu(false)}
          >
            Contact
          </Link>

          {!isContactPage && <Button />}
        </div>

        {/* BURGER ICON */}
        <FontAwesomeIcon
          ref={iconRef}
          onClick={() => setOpenMenu((prev) => !prev)}
          className={styles.burgerMenu}
          icon={openMenu ? faTimes : faBars}
          size="2x"
          width={"2rem"}
          height={"2rem"}
        />
      </div>
    </nav>
  );
}

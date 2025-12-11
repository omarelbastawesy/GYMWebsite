"use client";

import { useState } from "react";
import Container from "../../components/Global/container/Container";
import Image from "next/image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import styles from "./contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className={styles.contactPage}>
      <Container>
        {/* Background */}
        <div className={styles.Bg}>
          <div className={styles.overlay}></div>
          <Image
            src="https://images.pexels.com/photos/4853268/pexels-photo-4853268.jpeg?w=1280&h=720&fit=crop&auto=format"
            alt="Gallery"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

<div className={styles.flex}>
        {/* Header */}
        <div className={styles.contactHeader}>
          <h1>Contact Us</h1>
          <p>We are here to help you reach your fitness goals!</p>
        </div>

        {/* Cards */}
        <div className={styles.contactContainer}>
          <div className={`${styles.card} ${styles.contactInfo}`}>
            <h2>Contact Info</h2>
            <p>
              <FontAwesomeIcon icon={faLocationDot} /> 123 Fitness Street, Gym
              City
            </p>
            <p>
              <FontAwesomeIcon icon={faPhone} /> +1 234 567 890
            </p>
            <p>
              <FontAwesomeIcon icon={faEnvelope} /> contact@fitnesswebsite.com
            </p>
          </div>

          <div className={`${styles.card} ${styles.contactForm}`}>
            <h2>Send a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
                <label>Name</label>
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
                <label>Email</label>
              </div>

              <div className={styles.inputGroup}>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                />
                <label>Message</label>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className={styles.mapSection}>
          <iframe
            title="Gym Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019872679291!2d-122.41941518468153!3d37.77492927975926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085817c0c7b9a9f%3A0x6a3f1c8de8c72d23!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1698957041234!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
        </div>
      </Container>
    </div>
  );
}

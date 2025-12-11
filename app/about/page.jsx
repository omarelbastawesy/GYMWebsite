import Image from "next/image";
import styles from "./about.module.css";
import Container from "../../components/Global/container/Container";

export const metadata = {
  title: " GYM Website | About Us",
  description: "Learn more about FitLife Performance Center and our mission.",
};

// =========================
// CLIENT COMPONENT INSIDE PAGE
// =========================

function AboutClient() {
  "use client";

  return (
    <div className={styles.wrapper}>
      {/* BACKGROUND */}
      <div className={styles.bg}>
        <div className={styles.bgOverlay}></div>

        <Image
          src="https://images.pexels.com/photos/8610501/pexels-photo-8610501.jpeg?w=1280&h=720&fit=crop&auto=format"
          alt="Background"
          fill
          className={styles.bgImage}
          loading="lazy"
        />
      </div>

      <Container>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.text}>
            <h1 className={styles.heroTitle}>
              Building Stronger <span>Futures</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Empowering individuals through science-based training, expert
              coaching, and a supportive community.
            </p>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className={styles.aboutSection}>
          <div className={styles.aboutLeft}>
            <h2>Who We Are</h2>
            <p>
              At <strong>FitLife Performance Center</strong>, our vision is to
              transform lives through structured fitness programs, personalized
              training, and advanced tracking tools.
            </p>
            <p>
              For over a decade, we've helped thousands achieve their goals —
              whether it's muscle building, fat loss, or elite performance.
            </p>
            <p>
              Our certified trainers and world-class environment ensure
              consistent progress for every member.
            </p>
          </div>

          <div className={styles.aboutRight}>
            <Image
              src="https://images.pexels.com/photos/6046979/pexels-photo-6046979.png?w=1208&h=720&fit=crop&auto=format"
              width={600}
              height={420}
              alt="Fitness Trainer"
              className={styles.aboutImg}
              loading="lazy"
            />
          </div>
        </section>
      </Container>

      {/* STATS SECTION */}
      <section className={styles.stats}>
        <Container >
          <div className={styles.container}>
          {[
            { number: "12+", label: "Years of Excellence" },
            { number: "10,000+", label: "Success Stories" },
            { number: "60+", label: "Elite Trainers" },
            { number: "50+", label: "Fitness Programs" },
          ].map((item, idx) => (
            <div key={idx} className={styles.statCard}>
              <h3>{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}
          </div>
        </Container>
      </section>
      <Container>
        {/* VALUES SECTION */}
        <section className={styles.values}>
          <h2>Our Core Values</h2>

          <div className={styles.valuesGrid}>
            {[
              {
                title: "Discipline",
                text: "We build strong habits and long-term commitment.",
              },
              {
                title: "Strength",
                text: "Physical and mental fitness go hand-in-hand.",
              },
              {
                title: "Growth",
                text: "Every member evolves at their own pace.",
              },
              {
                title: "Community",
                text: "A supportive and motivating environment.",
              },
            ].map((value, idx) => (
              <div key={idx} className={styles.valueBox}>
                <h4>{value.title}</h4>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

// =========================
// SERVER COMPONENT RETURNS CLIENT COMPONENT
// =========================

export default function AboutPage() {
  return <AboutClient />;
}

import styles from "./Heading.module.css";

export default function Heading({ title, info }) {
  return (
    <div className={styles.heading}>
      <h2>{title}</h2>
      <p>{info}</p>
    </div>
  );
}

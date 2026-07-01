import styles from "./TextPanel.module.css";

export default function TextPanel({ step, currentIndex, total }) {
  return (
    <div className={styles.panel}>
      <div className={styles.content}>
        <p className={styles.counter}>{currentIndex + 1} / {total}</p>
        <h2 className={styles.title}>{step.title}</h2>
        <p className={styles.description}>{step.description}</p>
      </div>
    </div>
  );
}

import styles from "./CompletionScreen.module.css";

export default function CompletionScreen({ onRestart }) {
  return (
    <div className={styles.screen}>
      <div className={styles.content}>
        <div className={styles.icon}>🎉</div>
        <h2 className={styles.title}>You're Ready to Play!</h2>
        <p className={styles.text}>
          You've completed the Slingo tutorial. You now know everything you need to start playing.
        </p>
        <button className={styles.cta}>Play Now</button>
        <button className={styles.restart} onClick={onRestart}>
          Restart Tutorial
        </button>
      </div>
    </div>
  );
}

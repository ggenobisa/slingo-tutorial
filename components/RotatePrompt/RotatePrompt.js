import styles from "./RotatePrompt.module.css";

export default function RotatePrompt() {
  return (
    <div className={styles.overlay}>
      <div className={styles.icon}>
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="8" width="28" height="48" rx="4" stroke="white" strokeWidth="3"/>
          <path d="M8 40 C8 40 12 56 32 56 C52 56 56 40 56 40" stroke="#e8003d" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <polygon points="52,34 62,40 52,46" fill="#e8003d"/>
        </svg>
      </div>
      <p className={styles.text}>Please rotate your device to landscape mode</p>
    </div>
  );
}

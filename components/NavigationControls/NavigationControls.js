import styles from "./NavigationControls.module.css";

export default function NavigationControls({ onPrev, onNext, onTogglePlay, isPlaying, isFirst, isLast }) {
  return (
    <div className={styles.controls}>
      <button className={styles.btn} onClick={onPrev} disabled={isFirst} aria-label="Previous">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <button className={styles.btnPlay} onClick={onTogglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? (
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="white"/>
            <rect x="14" y="5" width="4" height="14" rx="1" fill="white"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none">
            <polygon points="6,4 20,12 6,20" fill="white"/>
          </svg>
        )}
      </button>

      <button className={styles.btnNext} onClick={onNext} disabled={isLast} aria-label="Next">
        <span>NEXT</span>
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

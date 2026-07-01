import styles from "./ChapterMenu.module.css";

export default function ChapterMenu({ steps, currentIndex, onSelect, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.menu} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <span className={styles.heading}>All Steps</span>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>
        <ul className={styles.list}>
          {steps.map((step, index) => (
            <li key={step.id}>
              <button
                className={`${styles.item} ${index === currentIndex ? styles.active : ""}`}
                onClick={() => { onSelect(index); onClose(); }}
              >
                <span className={styles.num}>{index + 1}</span>
                <span className={styles.label}>{step.title}</span>
                {index === currentIndex && <span className={styles.dot} />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

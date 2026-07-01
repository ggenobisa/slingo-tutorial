import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import TextPanel from "../TextPanel/TextPanel";
import NavigationControls from "../NavigationControls/NavigationControls";
import ProgressBar from "../ProgressBar/ProgressBar";
import CompletionScreen from "../CompletionScreen/CompletionScreen";
import styles from "./TutorialLayout.module.css";

const VideoPlayer = dynamic(() => import("../VideoPlayer/VideoPlayer"), { ssr: false });

const STORAGE_KEY = "slingo_tutorial_step";

export default function TutorialLayout({ steps }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [fade, setFade] = useState(true);

  // Restore saved progress
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const index = parseInt(saved, 10);
      if (index >= 0 && index < steps.length) setCurrentIndex(index);
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, currentIndex);
  }, [currentIndex]);

  function navigateTo(index) {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsPlaying(true);
      setCompleted(false);
      setFade(true);
    }, 200);
  }

  function goNext() {
    if (currentIndex < steps.length - 1) {
      navigateTo(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  }

  function goPrev() {
    if (currentIndex > 0) navigateTo(currentIndex - 1);
  }

  function handleRestart() {
    navigateTo(0);
  }

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === " ") { e.preventDefault(); setIsPlaying((p) => !p); }
  }, [currentIndex]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const step = steps[currentIndex];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {completed ? (
          <CompletionScreen onRestart={handleRestart} />
        ) : (
          <>
            <div className={`${styles.videoArea} ${fade ? styles.fadeIn : styles.fadeOut}`}>
              <VideoPlayer
                key={step.videoId}
                videoId={step.videoId}
                loop={step.loop}
                isPlaying={isPlaying}
                onPlayingChange={setIsPlaying}
              />
            </div>

            <div className={styles.sidebar}>
              <ProgressBar currentIndex={currentIndex} total={steps.length} />
              <TextPanel step={step} currentIndex={currentIndex} total={steps.length} />
              <NavigationControls
                onPrev={goPrev}
                onNext={goNext}
                onTogglePlay={() => setIsPlaying((p) => !p)}
                isPlaying={isPlaying}
                isFirst={currentIndex === 0}
                isLast={false}
              />
            </div>
          </>
        )}
      </div>

    </div>
  );
}

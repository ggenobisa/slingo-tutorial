import { useState, useRef, useEffect } from "react";
import styles from "./VideoPlayer.module.css";

export default function VideoPlayer({ videoId, loop, isPlaying, onPlayingChange }) {
  const [loaded, setLoaded] = useState(true);
  const [muted, setMuted] = useState(true);
  const iframeRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    setMuted(true);
    onPlayingChange(true);
    setTimeout(() => setLoaded(true), 50);
  }, [videoId]);

  useEffect(() => {
    if (!loaded || !iframeRef.current) return;
    const command = isPlaying ? "playVideo" : "pauseVideo";
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "*"
    );
  }, [isPlaying, loaded]);

  useEffect(() => {
    if (!loaded || !iframeRef.current) return;
    const command = muted ? "mute" : "unMute";
    iframeRef.current.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "*"
    );
  }, [muted, loaded]);

  const embedSrc =
    `https://www.youtube.com/embed/${videoId}` +
    `?autoplay=1&mute=1&enablejsapi=1&controls=0&rel=0&modestbranding=1` +
    (loop ? `&loop=1&playlist=${videoId}` : "");

  return (
    <div className={styles.wrapper}>
      {loaded && (
        <iframe
          ref={iframeRef}
          className={styles.iframe}
          src={embedSrc}
          title="Tutorial video"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      )}
      <button
        className={styles.muteBtn}
        onClick={() => setMuted((prev) => !prev)}
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="white"/>
            <line x1="23" y1="9" x2="17" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="17" y1="9" x2="23" y2="15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="white"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

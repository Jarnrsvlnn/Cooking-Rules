
import { useState, useEffect } from "react";
import "./Boot.css";

const LOADING_MS = 4000;
const COMPLETE_MS = 2000;
const LEAVE_MS = 800;

export default function Boot({
  onDone,
  audioContext,
  bootStartedAt
}) {
  const [completed, setCompleted] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let audioSource = null;

    async function playBootSound() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}audio/cat.mp3`);

        if (!response.ok) {
          throw new Error("Could not load cat.mp3");
        }

        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer =
          await audioContext.decodeAudioData(arrayBuffer);

        if (cancelled) return;

        audioSource = audioContext.createBufferSource();
        audioSource.buffer = audioBuffer;
        audioSource.connect(audioContext.destination);

        const elapsed =
          (performance.now() - bootStartedAt) / 1000;

        const delay = Math.max(0, LOADING_MS / 1000 - elapsed);

        audioSource.start(audioContext.currentTime + delay);

      } catch (error) {
        console.error("Boot audio error:", error);
      }
    }

    playBootSound();

    const timers = [
      setTimeout(() => {
        setCompleted(true);
      }, LOADING_MS),

      setTimeout(() => {
        setLeaving(true);
      }, LOADING_MS + COMPLETE_MS),

      setTimeout(() => {
        onDone();
      }, LOADING_MS + COMPLETE_MS + LEAVE_MS)
    ];

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);

      if (audioSource) {
        try {
          audioSource.stop();
        } catch {}
      }
    };
  }, [audioContext, bootStartedAt, onDone]);

  return (
    <section className={leaving ? "booting leaving" : "booting"}>
      <img
        src={
            completed
                ? `${import.meta.env.BASE_URL}img/loadingdone.png`
                : `${import.meta.env.BASE_URL}img/loading.png`
        }
        alt="loading"
      />
    </section>
  );
}

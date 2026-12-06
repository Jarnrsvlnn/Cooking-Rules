
import { useState } from "react";
import Start from "./components/Start/Start.jsx";
import Boot from "./components/Boot/Boot.jsx";
import Desktop from "./components/Desktop/Desktop.jsx";
import ClickSound from "./components/ClickSound.jsx";
import Monitor from "./components/Monitor/Monitor.jsx";

export default function App() {
  const [stage, setStage] = useState("start");
  const [audioContext, setAudioContext] = useState(null);
  const [bootStartedAt, setBootStartedAt] = useState(0);

  function handleStart() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    const context = new AudioContextClass();

    context.resume();

    setAudioContext(context);
    setBootStartedAt(performance.now());
    setStage("boot");
  }

  return (
    <Monitor>
      <ClickSound />

      <Desktop booted={stage === "desktop"} />

      {stage === "start" && (
        <Start onStart={handleStart} />
      )}

      {stage === "boot" && (
        <Boot
          audioContext={audioContext}
          bootStartedAt={bootStartedAt}
          onDone={() => setStage("desktop")}
        />
      )}
    </Monitor>
  );
}

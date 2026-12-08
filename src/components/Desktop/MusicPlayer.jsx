import { useState, useRef, useEffect } from "react";

const tracks = [
  `${import.meta.env.BASE_URL}audio/0.mp3`,
  `${import.meta.env.BASE_URL}audio/1.mp3`,
  `${import.meta.env.BASE_URL}audio/2.mp3`,
  `${import.meta.env.BASE_URL}audio/3.mp3`,
  `${import.meta.env.BASE_URL}audio/4.mp3`
];

export default function MusicPlayer({ autoPlay }) {
  const audioRef = useRef(null);          // access to the <audio> element
  const [index, setIndex] = useState(0);  // which song is selected
  const [playing, setPlaying] = useState(false);

  // when autp play == true then play music
  useEffect(() => {
    if (autoPlay) setPlaying(true);
  }, [autoPlay]);

  
  useEffect(() => {
    const audio = audioRef.current;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, index]);

  function next() {
    setIndex((i) => (i + 1) % tracks.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + tracks.length) % tracks.length);
  }

  return (
    <div className="player">
      <audio ref={audioRef} src={tracks[index]} onEnded={next} />

      <img className="ctl" src={`${import.meta.env.BASE_URL}img/song-prev.png`} alt="previous" onClick={prev} />
      <img
        className="ctl"
        src={
            playing
                ? `${import.meta.env.BASE_URL}img/song-on.gif`
                : `${import.meta.env.BASE_URL}img/song1.png`
        }
        alt="play or pause"
        onClick={() => setPlaying(!playing)}
      />
      <img className="ctl" src={`${import.meta.env.BASE_URL}img/song-next.png`} alt="next" onClick={next} />
    </div>
  );
}
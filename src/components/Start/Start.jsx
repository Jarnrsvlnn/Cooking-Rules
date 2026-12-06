import "./Start.css";

export default function Start({ onStart }) {
  return (
    <section className="start">
      <button className="start-btn" onClick={onStart}>
        PRESS TO START
      </button>
    </section>
  );
}
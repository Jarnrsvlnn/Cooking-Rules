import { useEffect } from "react";

export default function ClickSound() {
  useEffect(() => {
    const clickSound = new Audio(`${import.meta.env.BASE_URL}audio/mouse.mp3`);
    clickSound.preload = "auto";
    clickSound.volume = 0.4;

    function handleClick(event) {
      // Ignore right-clicks kasi why tf would u use it
      if (event.button !== 0) return;

      // Don't play for disabled buttons
      if (event.target.closest(":disabled")) return;

      clickSound.currentTime = 0;
      clickSound.play().catch((error) => {
        console.error("Click sound error:", error);
      });
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}

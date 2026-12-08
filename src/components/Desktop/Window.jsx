import { useState, useRef } from "react";
import "./Window.css";

// Props:
//   title    text in the title bar
//   opened   true = visible
//   zIndex   stacking order (bigger = on top)
//   onFocus  called when the window is clicked
//   onClose  called by the red close button
//   children whatever goes inside the window
export default function Window({ title, opened, zIndex, onFocus, onClose, children }) {
  const [maximized, setMaximized] = useState(false);
  // pos = where the user dragged the window to; null means "use the CSS default spot"
  const [pos, setPos] = useState(null);
  // useRef gives us direct access to the real HTML element
  const boxRef = useRef(null);

  // Runs when the mouse presses down on the title bar
  function startDrag(e) {
    if (maximized || e.target.closest(".buttons")) return;

    const box = boxRef.current;
    const parent = box.offsetParent;

    const boxRect = box.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();

    const offsetX = e.clientX - boxRect.left;
    const offsetY = e.clientY - boxRect.top;

    function onMove(ev) {
      setPos({
        x: ev.clientX - parentRect.left - offsetX,
        y: Math.max(0, ev.clientY - parentRect.top - offsetY),
      });
    }

    function onUp() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  // Closing also un-maximizes, so the window reopens at normal size
  function handleClose() {
    setMaximized(false);
    onClose();
  }

  // Build the CSS class list: "window opened maximized"
  let className = "window";
  if (opened) className += " opened";
  if (maximized) className += " maximized";

  const style = {};
  if (opened) style.zIndex = zIndex;
  if (pos && !maximized) {
    style.left = pos.x;
    style.top = pos.y;
  }

  return (
    <section ref={boxRef} className={className} style={style} onPointerDown={onFocus}>
      <header className="window-header" onPointerDown={startDrag}>
        <section className="buttons">
          {/* !maximized flips true to false and back */}
          <span className="maximize" onClick={() => setMaximized(!maximized)}>
            <img src={`${import.meta.env.BASE_URL}img/maximize.png`} alt="maximize" />
          </span>
          <span className="close" onClick={handleClose}>
            <img src={`${import.meta.env.BASE_URL}img/close.png`} alt="close" />
          </span>
        </section>
        <span className="window-name">{title}</span>
      </header>

      <section className="window-content">{children}</section>
    </section>
  );
}
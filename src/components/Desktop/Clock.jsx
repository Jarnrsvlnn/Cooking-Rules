import { useState, useEffect } from "react";
/* knuha ko lang sa random shit */

const two = (n) => String(n).padStart(2, "0");

export default function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="current-date">
      <span className="time">
        {two(now.getHours())}:{two(now.getMinutes())}
      </span>
      <span className="date">
        {two(now.getDate())}/{two(now.getMonth() + 1)}/{now.getFullYear()}
      </span>
    </section>
  );
}
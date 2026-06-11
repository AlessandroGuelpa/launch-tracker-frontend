import { useEffect, useState } from "react";

function diffParts(target) {
  const ms = Math.max(0, new Date(target) - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown({ date }) {
  const [t, setT] = useState(() => diffParts(date));

  useEffect(() => {
    setT(diffParts(date));
    const id = setInterval(() => setT(diffParts(date)), 1000);
    return () => clearInterval(id);
  }, [date]);

  const pad = (n) => String(n).padStart(2, "0");
  const units = [
    [t.days, "days"],
    [t.hours, "hours"],
    [t.minutes, "min"],
    [t.seconds, "sec"],
  ];

  return (
    <div className="countdown" role="timer">
      {units.map(([value, label]) => (
        <div key={label} className="count-unit">
          <div className="count-tile">
            <span className="count-digit">{pad(value)}</span>
          </div>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
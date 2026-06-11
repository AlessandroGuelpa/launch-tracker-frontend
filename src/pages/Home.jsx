import { useEffect, useState } from "react";
import api from "../api/client";
import LaunchCard from "../components/LaunchCard";
import Countdown from "../components/Countdown";

export default function Home() {
  const [next, setNext] = useState(null);
  const [upcoming, setUpcoming] = useState([]);
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    let cancelled = false;

    api.get("/launches/upcoming", { params: { limit: 6 } }).then((res) => {
      if (cancelled) return;
      const list = res.data.data;
      setNext(list[0] ?? null);
      setUpcoming(list.slice(1));
    });

    api.get("/launches/latest").then((res) => {
      if (!cancelled) setLatest(res.data.data);
    });

    return () => { cancelled = true; };
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <p className="section-label">mission control</p>
        <h1 className="hero-title">Every launch.<br />One dashboard.</h1>
        <p className="hero-sub">
          Global orbital launches, synced from Launch Library 2 and served by a Rails API.
        </p>
      </section>

      {next && (
        <section className="card next-launch">
          <div className="next-launch-head">
            <p className="section-label">t-minus — next launch</p>
            <h2 className="next-launch-name">{next.name}</h2>
            <p className="next-launch-meta mono">
              {[next.provider, next.rocket, next.pad].filter(Boolean).join(" · ")}
            </p>
          </div>
          <Countdown date={next.date_utc} />
        </section>
      )}

      {latest && (
        <section className="section">
          <p className="section-label">latest launch</p>
          <LaunchCard launch={latest} />
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="section">
          <p className="section-label">upcoming</p>
          <div className="stack">
            {upcoming.map((l) => <LaunchCard key={l.id} launch={l} />)}
          </div>
        </section>
      )}
    </main>
  );
}
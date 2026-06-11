// src/pages/Stats.jsx
import { useEffect, useState } from "react";
import api from "../api/client";
import StatsChart from "../components/StatsChart";
import useCountUp from "../hooks/useCountUp";

function StatCard({ label, value, suffix = "", decimals = 0 }) {
  const n = useCountUp(value ?? 0);
  return (
    <div className="card stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">
        {value == null ? "—" : n.toFixed(decimals) + suffix}
      </span>
    </div>
  );
}

export default function Stats() {
  const [perYear, setPerYear] = useState(null);
  const [rate, setRate] = useState(null);
  const [streak, setStreak] = useState(null);
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api.get("/stats/launches_per_year").then((r) => !cancelled && setPerYear(r.data.data));
    api.get("/stats/success_rate").then((r) => !cancelled && setRate(r.data.data));
    api.get("/stats/streak").then((r) => !cancelled && setStreak(r.data.data));
    api.get("/stats/providers").then((r) => !cancelled && setProviders(r.data.data));
    return () => { cancelled = true; };
  }, []);

  const maxProv = providers ? Math.max(...Object.values(providers)) : 1;

  return (
    <main className="page">
      <section className="page-head">
        <div>
          <p className="section-label">telemetry</p>
          <h1 className="page-title">Statistics</h1>
        </div>
      </section>

      <div className="stat-grid">
        <StatCard label="Success rate" value={rate?.overall.rate} suffix="%" decimals={1} />
        <StatCard label="Tracked launches" value={rate?.overall.total} />
        <StatCard label="Success streak" value={streak?.current_success_streak} />
        <StatCard label="Failures" value={rate?.overall.failures} />
      </div>

      {perYear && (
        <section className="section">
          <p className="section-label">launches per year</p>
          <StatsChart data={perYear} />
        </section>
      )}

      {providers && (
        <section className="section">
          <p className="section-label">by provider</p>
          <div className="card provider-list">
            {Object.entries(providers).slice(0, 8).map(([name, count]) => (
              <div key={name} className="provider-row">
                <span className="provider-name" title={name}>{name}</span>
                <div className="provider-bar-track">
                  <div
                    className="provider-bar"
                    style={{ width: `${(count / maxProv) * 100}%` }}
                  />
                </div>
                <span className="provider-count mono">{count}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
import { useEffect, useState } from "react";
import api from "../api/client";
import LaunchCard from "../components/LaunchCard";
import useDebounce from "../hooks/useDebounce";

export default function Launches() {
  const [launches, setLaunches] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, total_pages: 1, total_count: 0 });
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [provider, setProvider] = useState("");
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const q = useDebounce(query, 400);

  useEffect(() => {
    api.get("/stats/providers")
      .then((res) => setProviders(Object.keys(res.data.data).slice(0, 6)))
      .catch(() => {});
  }, []);

  useEffect(() => { setPage(1); }, [q, provider]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = { page, per_page: 12 };
    if (q) params.q = q;
    if (provider) params.provider = provider;

    api.get("/launches", { params })
      .then((res) => {
        if (cancelled) return;
        setLaunches(res.data.data);
        setMeta(res.data.meta);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLaunches([]);
        setLoading(false);
        setError(
          err.response
            ? `API error ${err.response.status} — check the Rails logs.`
            : "API unreachable — is rails s running on port 3000?"
        );
      });

    return () => { cancelled = true; };
  }, [page, q, provider]);

  return (
    <main className="page">
      <section className="page-head">
        <div>
          <p className="section-label">database</p>
          <h1 className="page-title">All launches</h1>
        </div>
        <input
          className="input"
          type="search"
          placeholder="Search name or provider…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>

      <div className="chip-row">
        {providers.map((p) => (
          <button
            key={p}
            className={`chip ${provider === p ? "active" : ""}`}
            onClick={() => setProvider(provider === p ? "" : p)}
            title={p}
          >
            {p}
          </button>
        ))}
      </div>

      <p className="result-count mono">{meta.total_count} results</p>

      {error && <div className="card empty">{error}</div>}

      <div className={`stack ${loading ? "is-loading" : ""}`}>
        {launches.map((l) => <LaunchCard key={l.id} launch={l} />)}
        {!loading && !error && launches.length === 0 && (
          <div className="card empty">No launches match — adjust the search.</div>
        )}
      </div>

      <div className="pagination">
        <button
          className="btn"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
        >
          ← Prev
        </button>
        <span className="page-indicator mono">
          {meta.current_page} / {Math.max(meta.total_pages, 1)}
        </span>
        <button
          className="btn"
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= meta.total_pages}
        >
          Next →
        </button>
      </div>
    </main>
  );
}
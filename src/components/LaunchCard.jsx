const STATUS = {
  true: { label: "SUCCESS", className: "success" },
  false: { label: "FAILURE", className: "failure" },
  null: { label: "UPCOMING", className: "upcoming" },
};

export default function LaunchCard({ launch }) {
  const status = STATUS[String(launch.success)] ?? STATUS.null;
  const d = new Date(launch.date_utc);
  const dateStr = d.toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
  });
  const timeStr = d.toLocaleTimeString("en-GB", {
    hour: "2-digit", minute: "2-digit", timeZone: "UTC",
  });

  return (
    <article className={`launch-card ${status.className}`}>
      <div className="launch-rail" aria-hidden="true" />
      <div className="launch-main">
        <h3 className="launch-name">{launch.name}</h3>
        <p className="launch-meta">
          <span>{dateStr}</span>
          <span className="dot">·</span>
          <span>{timeStr} UTC</span>
          {launch.rocket && (
            <>
              <span className="dot">·</span>
              <span>{launch.rocket}</span>
            </>
          )}
          {launch.pad && (
            <>
              <span className="dot">·</span>
              <span>{launch.pad}</span>
            </>
          )}
        </p>
      </div>
      <div className="launch-side">
        {launch.provider && <span className="chip chip-static">{launch.provider}</span>}
        <span className={`badge ${status.className}`}>{status.label}</span>
      </div>
    </article>
  );
}
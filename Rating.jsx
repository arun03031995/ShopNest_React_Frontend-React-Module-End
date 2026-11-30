export default function Rating({ rate = 0, count }) {
  const pct = Math.max(0, Math.min(100, (rate / 5) * 100));
  return (
    <div className="rating" title={`${rate} out of 5`}>
      <span className="stars" style={{ '--pct': `${pct}%` }} aria-hidden="true">★★★★★</span>
      <span className="muted">
        {rate.toFixed(1)}
        {count != null && ` (${count})`}
      </span>
    </div>
  );
}

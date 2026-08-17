export default function Stars({ rating, reviews }) {
  return (
    <div className="stars" title={`${rating} out of 5`}>
      <span className="stars-row">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={i <= Math.round(rating) ? "on" : ""}>★</span>
        ))}
      </span>
      <span className="stars-meta">
        {rating}
        {reviews != null && ` (${reviews})`}
      </span>
    </div>
  );
}
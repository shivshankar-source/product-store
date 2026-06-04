export default function StarRating({ rate, count }) {
  // Convert rating to nearest whole number
  const filledStars = Math.round(rate);

  
  const starNumbers = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1.5">

    
      <div
        className="flex gap-0.5"
        aria-label={`${rate} out of 5 stars`}
      >
        {starNumbers.map((star) => (
          <svg
            key={star}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill={star <= filledStars ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            className={
              star <= filledStars
                ? "text-accent"
                : "text-ink-700/30"
            }
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      
      <span className="text-xs font-mono text-ink-600/70">
        {rate}
        <span className="text-ink-600/40"> ({count})</span>
      </span>

    </div>
  );
}
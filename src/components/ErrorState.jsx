
export default function ErrorState({
  message,
  onRetry,
}) {
  return (
    <div
      className="
        flex flex-col
        items-center
        justify-center
        py-24
        gap-6
      "
    >
  
      <div
        className="
          w-16 h-16
          border-2 border-accent
          flex items-center justify-center
          text-accent
        "
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4m0 4h.01" />
        </svg>
      </div>

      
      <div className="text-center">
        <h2 className="font-display text-2xl text-ink-900 mb-1">
          Something went wrong
        </h2>

        <p className="text-sm text-ink-600/70 font-mono max-w-sm">
          {message || "Failed to load products"}
        </p>
      </div>

    
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div
      className="
        bg-cream-50
        border-2 border-ink-900/20
        shadow-card
        animate-pulse
      "
    >
      
      <div
        className="
          h-52
          bg-cream-200
          border-b-2 border-ink-900/10
        "
      />

      
      <div className="p-4 flex flex-col gap-3">

        <div className="h-3 bg-cream-200 rounded w-4/5" />

        <div className="h-3 bg-cream-200 rounded w-3/5" />

        <div className="h-4 bg-cream-200 rounded w-1/3 mt-2" />

      </div>
    </div>
  );
}

export default function LoadingSkeleton({
  count = 10,
}) {
  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        2xl:grid-cols-5
        gap-5
      "
    >
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
import { useDispatch } from "react-redux";
import { setPage } from "../redux/slices/filtersSlice";


export default function Pagination({ currentPage, total }) {
  const dispatch = useDispatch();


  if (total <= 1) return null;

  
  const getPages = () => {
    
    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "…", total];
    }

    
    if (currentPage >= total - 3) {
      return [
        1,
        "…",
        total - 4,
        total - 3,
        total - 2,
        total - 1,
        total,
      ];
    }

    // Middle pages
    return [
      1,
      "…",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "…",
      total,
    ];
  };

  const pages = getPages();

  const goToPreviousPage = () => {
    dispatch(setPage(currentPage - 1));
  };

  const goToNextPage = () => {
    dispatch(setPage(currentPage + 1));
  };

  const goToPage = (pageNumber) => {
    dispatch(setPage(pageNumber));
  };

  return (
    <nav
      className="flex items-center justify-center gap-1.5"
      aria-label="Pagination"
    >
  
      <button
        onClick={goToPreviousPage}
        disabled={currentPage === 1}
        className="btn-outline px-3 py-2 disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      
      {pages.map((page, index) =>
        page === "…" ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2 text-ink-600/50 font-mono text-sm select-none"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => goToPage(page)}
            aria-current={
              page === currentPage ? "page" : undefined
            }
            className={`w-9 h-9 font-mono text-sm border-2 transition-all duration-150
              ${
                page === currentPage
                  ? "bg-ink-900 text-cream-50 border-ink-900 shadow-card-sm"
                  : "bg-transparent text-ink-700 border-ink-700/30 hover:border-ink-900 hover:text-ink-900"
              }`}
          >
            {page}
          </button>
        )
      )}

      
      <button
        onClick={goToNextPage}
        disabled={currentPage === total}
        className="btn-outline px-3 py-2 disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </nav>
  );
}
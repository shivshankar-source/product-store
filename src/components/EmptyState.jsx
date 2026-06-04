import { useDispatch } from "react-redux";

import {
  setSearch,
  setCategory,
  setSortBy,
} from "../redux/slices/filtersSlice";

export default function EmptyState() {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(setSearch(""));
    dispatch(setCategory("all"));
    dispatch(setSortBy("default"));
  };

  return (
    <div
      className="
        flex flex-col
        items-center
        justify-center
        py-24
        gap-5
      "
    >
  
      <div
        className="
          font-display
          text-7xl
          text-ink-900/10
          select-none
        "
      >
        ∅
      </div>

      
      <div className="text-center">
        <h2 className="font-display text-2xl text-ink-900 mb-1">
          No products found
        </h2>

        <p className="text-sm text-ink-600/70 font-mono">
          Try adjusting your search or filters
        </p>
      </div>

      
      <button
        onClick={handleReset}
        className="btn-outline"
      >
        Clear all filters
      </button>
    </div>
  );
}
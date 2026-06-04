import { useDispatch, useSelector } from "react-redux";

import { setCategory } from "../redux/slices/filtersSlice";
import { capitalize } from "../utils/productHelpers";


export default function CategoryFilter({
  categories,
}) {
  const dispatch = useDispatch();

  const activeCategory = useSelector(
    (state) => state.filters.category
  );

  // Add "all" option at the beginning
  const categoryOptions = ["all", ...categories];

  const handleCategoryChange = (category) => {
    dispatch(setCategory(category));
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">

      {/* Label */}
      <span
        className="
          text-xs
          font-mono
          text-ink-600/60
          uppercase
          tracking-widest
          shrink-0
        "
      >
        Filter:
      </span>

      {/* Category Buttons */}
      {categoryOptions.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryChange(category)}
          aria-pressed={activeCategory === category}
          className={`text-xs font-mono px-3 py-1.5 border-2 uppercase tracking-wider transition-all duration-150
            ${
              activeCategory === category
                ? "bg-ink-900 text-cream-50 border-ink-900"
                : "bg-transparent text-ink-700 border-ink-700/40 hover:border-ink-900 hover:text-ink-900"
            }`}
        >
          {category === "all"
            ? "All"
            : capitalize(category)}
        </button>
      ))}
    </div>
  );
}
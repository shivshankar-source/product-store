import { useDispatch, useSelector } from "react-redux";
import { setSortBy } from "../redux/slices/filtersSlice"
const OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
];


export default function SortControl() {
  const dispatch = useDispatch();

  const sortBy = useSelector(
    (state) => state.filters.sortBy
  );

  const handleSortChange = (event) => {
    dispatch(setSortBy(event.target.value));
  };

  return (
    <div className="flex items-center gap-2 shrink-0">

      
      <span className="text-xs font-mono text-ink-600/60 uppercase tracking-widest">
        Sort:
      </span>

      
      <div className="relative">
        <select
          value={sortBy}
          onChange={handleSortChange}
          className="input-base py-1.5 pr-8 appearance-none cursor-pointer text-xs font-mono uppercase tracking-wide"
          aria-label="Sort products"
        >
          {OPTIONS.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-700">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>

    </div>
  );
}
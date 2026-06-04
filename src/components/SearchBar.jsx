import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setSearch } from "../redux/slices/filtersSlice";
import { useDebounce } from "../hooks/useDebounce";


export default function SearchBar() {
  const dispatch = useDispatch();

  
  const reduxSearch = useSelector(
    (state) => state.filters.search
  );

  
  const [localValue, setLocalValue] = useState(reduxSearch);

  
  const debouncedValue = useDebounce(localValue, 300);

  useEffect(() => {
    dispatch(setSearch(debouncedValue));
  }, [debouncedValue, dispatch]);

  useEffect(() => {
    setLocalValue(reduxSearch);
  }, [reduxSearch]);

  const handleInputChange = (event) => {
    setLocalValue(event.target.value);
  };

  const clearSearch = () => {
    setLocalValue("");
  };

  return (
    <div className="relative flex-1 min-w-0">

      
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-600/50 pointer-events-none">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </span>

    
      <input
        type="text"
        value={localValue}
        onChange={handleInputChange}
        placeholder="Search products..."
        className="input-base w-full pl-10 pr-10"
        aria-label="Search products"
      />

      
      {localValue && (
        <button
          onClick={clearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-600/50 hover:text-accent transition-colors"
          aria-label="Clear search"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}

    </div>
  );
}
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { setFiltersFromUrl } from "../redux/slices/filtersSlice";

export function useUrlFilters() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const { search, category, sortBy, page } = useSelector(
    (state) => state.filters
  );


  useEffect(() => {
    dispatch(
      setFiltersFromUrl({
        search: searchParams.get("search") || "",
        category: searchParams.get("category") || "all",
        sortBy: searchParams.get("sort") || "default",
        page: Number(searchParams.get("page")) || 1,
      })
    );
  }, []);

  
  useEffect(() => {
    const params = {};

    if (search) params.search = search;
    if (category !== "all") params.category = category;
    if (sortBy !== "default") params.sort = sortBy;
    if (page > 1) params.page = page;

    setSearchParams(params, { replace: true });
  }, [search, category, sortBy, page, setSearchParams]);
}
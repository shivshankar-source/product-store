import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/slices/productsSlice";
import { useUrlFilters } from "../hooks/useUrlFilters";
import {
  selectFilteredProducts,
  paginate,
  totalPages,
  PRODUCTS_PER_PAGE,
} from "../utils/productHelpers";

import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortControl from "../components/SortControl";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function ProductListing() {
  const dispatch = useDispatch();
  const { items, categories, status, error } = useSelector((s) => s.products);
  const filters = useSelector((s) => s.filters);

  // Sync URL ↔ Redux
  useUrlFilters();

  // Fetch products once (cache prevents re-fetching)
  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const filtered = selectFilteredProducts(items, filters);
  const pages = totalPages(filtered.length);
  const paginated = paginate(filtered, filters.page);

  return (
    <div className="min-h-screen">
  
      <header className="sticky top-0 z-20 bg-cream-100/90 backdrop-blur border-b-2 border-ink-900">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink-900 leading-tight">
                The Shop
              </h1>
              <p className="text-xs font-mono text-ink-600/50 uppercase tracking-widest mt-0.5">
                {status === "succeeded" ? `${filtered.length} products` : "Loading…"}
              </p>
            </div>
            <SearchBar />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {categories.length > 0 && <CategoryFilter categories={categories} />}
            <SortControl />
          </div>
        </div>
      </header>


      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8">
        {status === "loading" && <LoadingSkeleton count={PRODUCTS_PER_PAGE} />}

        {status === "failed" && (
          <ErrorState
            message={error}
            onRetry={() => dispatch(fetchProducts())}
          />
        )}

        {status === "succeeded" && filtered.length === 0 && <EmptyState />}

        {status === "succeeded" && filtered.length > 0 && (
          <>
            <ProductList products={paginated} />
            <div className="mt-10">
              <Pagination currentPage={filters.page} total={pages} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

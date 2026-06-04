import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, clearSelectedProduct } from "../redux/slices/productsSlice";
import StarRating from "../components/StarRating";
import ErrorState from "../components/ErrorState";
import { formatPrice, capitalize } from "../utils/productHelpers";

function DetailSkeleton() {
  return (
    <div className="animate-pulse max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="h-4 bg-cream-200 rounded w-24 mb-10" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="h-96 bg-cream-200 border-2 border-ink-900/10" />
        <div className="flex flex-col gap-4">
          <div className="h-3 bg-cream-200 rounded w-1/4" />
          <div className="h-6 bg-cream-200 rounded w-full" />
          <div className="h-6 bg-cream-200 rounded w-4/5" />
          <div className="h-4 bg-cream-200 rounded w-1/3 mt-2" />
          <div className="h-8 bg-cream-200 rounded w-1/4 mt-2" />
          <div className="h-24 bg-cream-200 rounded mt-4" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct: product, detailStatus, error } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => dispatch(clearSelectedProduct());
  }, [id, dispatch]);

  if (detailStatus === "loading" || detailStatus === "idle") return <DetailSkeleton />;
  if (detailStatus === "failed") {
    return (
      <ErrorState message={error} onRetry={() => dispatch(fetchProductById(id))} />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Nav bar */}
      <header className="sticky top-0 z-20 bg-cream-100/90 backdrop-blur border-b-2 border-ink-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-body text-ink-700 hover:text-accent transition-colors group"
          >
            <svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="group-hover:-translate-x-0.5 transition-transform"
            >
              <path d="m19 12H5m7-7-7 7 7 7" />
            </svg>
            Back to Shop
          </button>
          <span className="text-xs font-mono text-ink-600/50 uppercase tracking-widest">
            Product Detail
          </span>
        </div>
      </header>

      {/* Content */}
      {product && (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {/* Image */}
            <div className="bg-cream-50 border-2 border-ink-900 shadow-card flex items-center justify-center p-10 h-80 md:h-auto">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-72 md:max-h-96 max-w-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-5">
              <div>
                <span className="tag text-ink-600 border-ink-600/30 text-[10px] mb-3 inline-block">
                  {capitalize(product.category)}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink-900 leading-tight">
                  {product.title}
                </h1>
              </div>

              <StarRating rate={product.rating.rate} count={product.rating.count} />

              <div className="font-display text-4xl font-bold text-ink-900">
                {formatPrice(product.price)}
              </div>

              <div className="border-t-2 border-ink-900/10 pt-5">
                <h2 className="text-xs font-mono uppercase tracking-widest text-ink-600/60 mb-2">
                  Description
                </h2>
                <p className="text-sm font-body text-ink-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 border-t-2 border-ink-900/10 pt-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-ink-600/60 mb-1">
                    Rating
                  </p>
                  <p className="font-display text-xl font-semibold">{product.rating.rate} / 5</p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-ink-600/60 mb-1">
                    Reviews
                  </p>
                  <p className="font-display text-xl font-semibold">{product.rating.count}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button className="btn-primary flex-1 py-3 text-center">
                  Add to Cart
                </button>
                <button className="btn-outline px-4 py-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

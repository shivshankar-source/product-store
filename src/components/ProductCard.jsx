import { useNavigate } from "react-router-dom";

import StarRating from "./StarRating";
import { formatPrice, capitalize } from "../utils/productHelpers";


export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article
      onClick={handleNavigate}
      onKeyDown={(event) =>
        event.key === "Enter" && handleNavigate()
      }
      className="
        group
        bg-cream-50
        border-2 border-ink-900
        shadow-card
        cursor-pointer
        hover:shadow-card-hover
        hover:-translate-y-0.5
        hover:-translate-x-0.5
        transition-all duration-200
        flex flex-col
      "
      role="button"
      tabIndex={0}
      aria-label={product.title}
    >
      
      <div
        className="
          relative
          h-52
          bg-cream-200
          border-b-2 border-ink-900
          overflow-hidden
          flex items-center justify-center
          p-6
        "
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="
            max-h-full
            max-w-full
            object-contain
            group-hover:scale-105
            transition-transform duration-300
          "
        />

        
        <span
          className="
            tag
            absolute top-3 left-3
            bg-cream-50
            text-ink-700
            border-ink-700/30
            text-[10px]
          "
        >
          {capitalize(product.category)}
        </span>
      </div>

    
      <div className="flex flex-col gap-3 p-4 flex-1">

      
        <h3
          className="
            font-body
            font-medium
            text-sm
            text-ink-900
            line-clamp-2
            leading-snug
          "
        >
          {product.title}
        </h3>

        
        <StarRating
          rate={product.rating.rate}
          count={product.rating.count}
        />

      
        <div className="mt-auto flex items-center justify-between">

          <span className="font-display font-semibold text-lg text-ink-900">
            {formatPrice(product.price)}
          </span>

          <span
            className="
              text-xs
              font-mono
              text-accent
              border border-accent
              px-2 py-0.5
              opacity-0
              group-hover:opacity-100
              transition-opacity
            "
          >
            View →
          </span>

        </div>
      </div>
    </article>
  );
}
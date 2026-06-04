export const PRODUCTS_PER_PAGE = 10;

// Memoized filtering + sorting + pagination logic (used as a selector)
export function selectFilteredProducts(products, { search, category, sortBy }) {
  let result = [...products];

  if (category && category !== "all") {
    result = result.filter((p) => p.category === category);
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter((p) => p.title.toLowerCase().includes(q));
  }

  if (sortBy === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

export function paginate(items, page) {
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  return items.slice(start, start + PRODUCTS_PER_PAGE);
}

export function totalPages(count) {
  return Math.ceil(count / PRODUCTS_PER_PAGE);
}

export function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

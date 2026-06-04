const BASE_URL = "https://fakestoreapi.com";

// Simple in-memory cache so we don't hammer the API on every filter change
const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) return cache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  cache.set(url, data);
  return data;
}

export const productApi = {
  getAll: () => fetchWithCache(`${BASE_URL}/products`),
  getById: (id) => fetchWithCache(`${BASE_URL}/products/${id}`),
  getCategories: () => fetchWithCache(`${BASE_URL}/products/categories`),
};

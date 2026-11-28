const BASE = 'https://dummyjson.com';
export const LIMIT = 12;

async function get(path, signal) {
  const res = await fetch(BASE + path, { signal });
  if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`);
  return res.json();
}

// Catatan: API tidak bisa kombinasi search + kategori, jadi search diprioritaskan.
export function getProducts({ q, category, sort, page }, signal) {
  const params = new URLSearchParams({ limit: LIMIT, skip: (page - 1) * LIMIT });
  if (sort) {
    const [by, order] = sort.split('-');
    params.set('sortBy', by);
    params.set('order', order);
  }
  let path = '/products';
  if (q) {
    path = '/products/search';
    params.set('q', q);
  } else if (category) {
    path = `/products/category/${category}`;
  }
  return get(`${path}?${params}`, signal);
}

export const getProduct = (id, signal) => get(`/products/${id}`, signal);
export const getCategories = (signal) => get('/products/category-list', signal);
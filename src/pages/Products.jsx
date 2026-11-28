import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories, LIMIT } from '../services/productService.js';
import useFetch from '../hooks/useFetch.js';
import useDebounce from '../hooks/useDebounce.js';
import SearchBar from '../components/SearchBar.jsx';
import SelectField from '../components/SelectField.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Pagination from '../components/Pagination.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

const SORTS = [
  { value: 'title-asc', label: 'Nama A–Z' },
  { value: 'price-asc', label: 'Harga termurah' },
  { value: 'price-desc', label: 'Harga termahal' },
  { value: 'rating-desc', label: 'Rating tertinggi' },
];

export default function Products() {
  const [params, setParams] = useSearchParams(); // URL state
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || '';
  const page = Number(params.get('page')) || 1;

  const [text, setText] = useState(q); // local state untuk input
  const debounced = useDebounce(text);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };

  useEffect(() => {
    if (debounced !== q) update({ q: debounced, page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const { data, loading, error } = useFetch(
    (signal) => getProducts({ q, category, sort, page }, signal),
    [q, category, sort, page]
  );
  const { data: cats } = useFetch((signal) => getCategories(signal), []);

  const categoryOptions = (cats || []).map((c) => ({ value: c, label: c }));
  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  const changeCategory = (v) => {
    setText('');
    update({ category: v, q: '', page: 1 });
  };

  return (
    <>
      <h1>Produk</h1>
      <div className="toolbar">
        <SearchBar value={text} onChange={setText} />
        <SelectField
          value={category}
          onChange={changeCategory}
          options={categoryOptions}
          placeholder="Semua kategori"
        />
        <SelectField
          value={sort}
          onChange={(v) => update({ sort: v, page: 1 })}
          options={SORTS}
          placeholder="Urutkan"
        />
      </div>

      {q && category && <p className="muted">Catatan: pencarian mengabaikan filter kategori.</p>}

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && data?.products.length === 0 && (
        <EmptyState text="Produk tidak ditemukan." />
      )}
      {!loading && !error && data?.products.length > 0 && (
        <>
          <div className="grid">
            {data.products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={(n) => update({ page: n })} />
        </>
      )}
    </>
  );
}
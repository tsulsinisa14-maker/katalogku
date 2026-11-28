import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts, getCategories } from '../services/productService.js';
import useFetch from '../hooks/useFetch.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Home() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState(''); // form state

  const { data, loading, error } = useFetch(
    (signal) => getProducts({ sort: 'rating-desc', page: 1 }, signal),
    []
  );
  const { data: cats } = useFetch((signal) => getCategories(signal), []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/produk?q=${encodeURIComponent(q)}` : '/produk');
  };

  return (
    <>
      <section className="hero">
        <span className="pill">Belanja lebih mudah</span>
        <h1>Temukan produk <span className="grad">favoritmu</span> di KatalogKu</h1>
        <p>Cari, filter, urutkan, dan simpan produk yang kamu suka dalam satu tempat.</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Cari produk, misalnya: laptop"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button className="btn primary" type="submit">Cari</button>
        </form>
        <div className="stats">
          <div className="stat"><strong>{data ? data.total : '…'}</strong><span>Produk</span></div>
          <div className="stat"><strong>{cats ? cats.length : '…'}</strong><span>Kategori</span></div>
          <div className="stat"><strong>{favorites.length}</strong><span>Favoritmu</span></div>
        </div>
      </section>

      <div className="section-head"><h2>Kategori</h2></div>
      <div className="chips">
        {(cats || []).slice(0, 10).map((c) => (
          <Link key={c} className="chip" to={`/produk?category=${c}`}>
            {c.replace(/-/g, ' ')}
          </Link>
        ))}
      </div>

      <div className="section-head">
        <h2>Produk Terpopuler</h2>
        <Link to="/produk?sort=rating-desc">Lihat semua →</Link>
      </div>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {data && (
        <div className="grid">
          {data.products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {favorites.length > 0 && (
        <>
          <div className="section-head"><h2>Favoritmu</h2></div>
          <div className="grid">
            {favorites.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
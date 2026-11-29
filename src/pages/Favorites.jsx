import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <>
      <section className="notes-hero">
        <h1>Favorit Saya</h1>
        <p>{favorites.length} produk tersimpan</p>
      </section>

      {favorites.length === 0 ? (
        <section className="empty-guide">
          <h2>Belum ada produk favorit</h2>
          <p>Klik ikon hati di kartu produk untuk menyimpannya di sini.</p>
          <Link className="btn primary" to="/produk">
            Lihat Produk <Icon name="arrow-right" size={16} />
          </Link>
        </section>
      ) : (
        <div className="grid">
          {favorites.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
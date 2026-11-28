import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';
import Icon from './Icon.jsx';

export default function ProductCard({ product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(product.id);

  return (
    <div className="card">
      <Link to={`/produk/${product.id}`} className="card-img">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 5 && (
          <span className="tag">-{Math.round(product.discountPercentage)}%</span>
        )}
      </Link>
      <button
        className={fav ? 'fav active' : 'fav'}
        onClick={() => toggleFavorite(product)}
        aria-label="Tambah ke favorit"
      >
        <Icon name="heart" size={18} fill={fav} />
      </button>
      <div className="card-body">
        {product.category && <span className="cat">{product.category.replace(/-/g, ' ')}</span>}
        <Link to={`/produk/${product.id}`}><h3>{product.title}</h3></Link>
        <div className="row">
          <strong className="price">${product.price}</strong>
          {product.rating && (
            <span className="rating"><Icon name="star" size={13} fill /> {product.rating}</span>
          )}
        </div>
      </div>
    </div>
  );
}
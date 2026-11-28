import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../services/productService.js';
import useFetch from '../hooks/useFetch.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useNotes } from '../context/NotesContext.jsx';
import NoteForm from '../components/NoteForm.jsx';
import NoteCard from '../components/NoteCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Icon from '../components/Icon.jsx';

export default function ProductDetail() {
  const { id } = useParams(); // dynamic route
  const { data: p, loading, error } = useFetch((signal) => getProduct(id, signal), [id]);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { notes, removeNote } = useNotes();
  const [highlight, setHighlight] = useState(false); // local state

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const productNotes = notes.filter((n) => n.productId === p.id);
  const fav = isFavorite(p.id);

  const goToNotes = () => {
    document.getElementById('catatan-produk')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlight(true);
    setTimeout(() => setHighlight(false), 1600);
  };

  return (
    <>
      <Link to="/produk" className="back"><Icon name="arrow-left" size={16} /> Kembali ke produk</Link>
      <div className="detail">
        <img src={p.thumbnail} alt={p.title} />
        <div>
          <h1>{p.title}</h1>
          <p className="muted">{p.brand} · {p.category} · <Icon name="star" size={13} fill /> {p.rating}</p>
          <h2>${p.price}</h2>
          <p>{p.description}</p>
          <p>Stok: {p.stock} · {p.availabilityStatus}</p>

          <div className="detail-actions">
            <button className="btn primary" onClick={() => toggleFavorite(p)}>
              <Icon name="heart" size={16} fill={fav} /> {fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
            </button>
            <button className="btn" onClick={goToNotes}>
              <Icon name="edit" size={16} /> Tulis catatan{productNotes.length > 0 ? ` (${productNotes.length})` : ''}
            </button>
          </div>

          <button className="note-hint" onClick={goToNotes}>
            <Icon name="note" size={22} />
            <span>
              <strong>
                {productNotes.length > 0
                  ? `Kamu punya ${productNotes.length} catatan untuk produk ini`
                  : 'Mau mencatat produk ini?'}
              </strong>
              Simpan rencanamu (ingin dibeli, bandingkan, atau ide hadiah) di formulir catatan di bawah halaman.
            </span>
          </button>
        </div>
      </div>

      <section className={highlight ? 'note-section pulse' : 'note-section'} id="catatan-produk">
        <h3><Icon name="note" size={20} /> Catatan pribadimu untuk produk ini</h3>
        <p className="muted">Hanya tersimpan di browsermu. Semua catatan bisa dilihat di menu Catatan.</p>
        <NoteForm product={p} />
        {productNotes.length > 0 && (
          <div className="notes-list">
            {productNotes.map((n) => (
              <NoteCard key={n.id} note={n} onDelete={removeNote} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
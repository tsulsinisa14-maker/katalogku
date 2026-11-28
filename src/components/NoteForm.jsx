import { useState } from 'react';
import { LABELS, useNotes } from '../context/NotesContext.jsx';
import Icon from './Icon.jsx';

export default function NoteForm({ product }) {
  const { addNote } = useNotes();
  const [form, setForm] = useState({ note: '', label: 0 }); // form state
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = form.note.trim();
    if (!text) return setError('Catatan wajib diisi.');
    if (text.length < 10) return setError('Catatan minimal 10 karakter.');
    addNote({
      productId: product.id,
      productTitle: product.title,
      thumbnail: product.thumbnail,
      price: product.price,
      label: form.label,
      note: text,
    });
    setForm({ note: '', label: 0 });
    setError('');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="label-picker">
        {LABELS.map((l, i) => (
          <button
            type="button"
            key={l.text}
            className={form.label === i ? `label-btn on l${i}` : 'label-btn'}
            onClick={() => setForm({ ...form, label: i })}
          >
            <Icon name={l.icon} size={15} /> {l.text}
          </button>
        ))}
      </div>
      <textarea
        className={error ? 'input invalid' : 'input'}
        rows="3"
        maxLength="200"
        placeholder="Contoh: Tunggu diskon akhir bulan, bandingkan dengan merek lain..."
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />
      <div className="row">
        {error ? (
          <small className="err"><Icon name="alert" size={14} /> {error}</small>
        ) : (
          <small className="counter">{form.note.length}/200</small>
        )}
        <button className="btn primary" type="submit">Simpan Catatan</button>
      </div>
    </form>
  );
}
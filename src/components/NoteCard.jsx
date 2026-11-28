import { Link } from 'react-router-dom';
import { LABELS } from '../context/NotesContext.jsx';
import Icon from './Icon.jsx';

const formatDate = (ms) =>
  new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

export default function NoteCard({ note, onDelete }) {
  const idx = LABELS[note.label] ? note.label : 0;
  const l = LABELS[idx];
  const tag = (
    <span className={`note-tag l${idx}`}><Icon name={l.icon} size={13} /> {l.text}</span>
  );

  return (
    <article className={`note-card l${idx}`}>
      {note.productId ? (
        <Link to={`/produk/${note.productId}`} className="nc-media">
          <img src={note.thumbnail} alt={note.productTitle} />
          {tag}
        </Link>
      ) : (
        <div className="nc-media plain">{tag}</div>
      )}

      <div className="nc-body">
        <h4>{note.productTitle || note.title}</h4>
        {note.price && <span className="nc-price">${note.price}</span>}
        <p className="nc-text">{note.note}</p>
        <div className="row">
          <small className="muted"><Icon name="calendar" size={13} /> {formatDate(note.id)}</small>
          <button className="note-del" onClick={() => onDelete(note.id)} aria-label="Hapus catatan">
            <Icon name="trash" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
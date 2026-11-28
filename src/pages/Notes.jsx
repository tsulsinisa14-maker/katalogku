import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LABELS, useNotes } from '../context/NotesContext.jsx';
import NoteCard from '../components/NoteCard.jsx';
import Icon from '../components/Icon.jsx';

const STEPS = [
  { icon: 'bag', title: 'Pilih produk', text: 'Buka menu Produk dan klik salah satu.' },
  { icon: 'edit', title: 'Tulis catatan', text: 'Isi catatan di halaman detail produk.' },
  { icon: 'note', title: 'Lihat di sini', text: 'Semua catatan terkumpul di halaman ini.' },
];

export default function Notes() {
  const { notes, removeNote } = useNotes();
  const [filter, setFilter] = useState(-1); // local state: -1 = semua

  const countOf = (i) => notes.filter((n) => (n.label ?? 0) === i).length;
  const shown = filter === -1 ? notes : notes.filter((n) => (n.label ?? 0) === filter);

  return (
    <>
      <section className="notes-hero">
        <h1>Catatan Saya</h1>
        <p>{notes.length} catatan tersimpan</p>
      </section>

      {notes.length === 0 ? (
        <section className="empty-guide">
          <h2>Belum ada catatan</h2>
          <p>Mulai dengan 3 langkah:</p>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <div className="step-icon"><Icon name={s.icon} size={24} /></div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <Link className="btn primary" to="/produk">
            Pilih Produk <Icon name="arrow-right" size={16} />
          </Link>
        </section>
      ) : (
        <>
          <div className="chips filter-row">
            <button className={filter === -1 ? 'chip on' : 'chip'} onClick={() => setFilter(-1)}>
              Semua ({notes.length})
            </button>
            {LABELS.map((l, i) => (
              <button key={l.text} className={filter === i ? 'chip on' : 'chip'} onClick={() => setFilter(i)}>
                <Icon name={l.icon} size={15} /> {l.text} ({countOf(i)})
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <div className="state">Tidak ada catatan dengan label ini.</div>
          ) : (
            <div className="notes-list">
              {shown.map((n) => (
                <NoteCard key={n.id} note={n} onDelete={removeNote} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
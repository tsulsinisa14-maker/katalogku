import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

export const LABELS = [
  { icon: 'cart', text: 'Ingin dibeli' },
  { icon: 'columns', text: 'Bandingkan' },
  { icon: 'gift', text: 'Ide hadiah' },
];

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage('notes', []);

  const addNote = (note) => setNotes((prev) => [{ id: Date.now(), ...note }, ...prev]);
  const removeNote = (id) => setNotes((prev) => prev.filter((n) => n.id !== id));

  return (
    <NotesContext.Provider value={{ notes, addNote, removeNote }}>
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = () => useContext(NotesContext);
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext.jsx';
import Icon from './Icon.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false); // local state
  const { favorites } = useFavorites();
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="logo" onClick={close}>
          <Icon name="bag" size={22} /> KatalogKu
        </NavLink>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <nav className={open ? 'links open' : 'links'}>
          <NavLink to="/" end onClick={close}>Beranda</NavLink>
          <NavLink to="/produk" onClick={close}>Produk</NavLink>
          <NavLink to="/catatan" onClick={close}>Catatan</NavLink>
          <NavLink to="/favorit" className="badge" onClick={close} aria-label="Lihat favorit">
            <Icon name="heart" size={14} fill /> {favorites.length}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
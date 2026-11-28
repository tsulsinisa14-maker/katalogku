import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Icon from '../components/Icon.jsx';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <p className="footer-brand"><Icon name="bag" size={18} /> KatalogKu</p>
        <p className="footer-author">
          Dibuat oleh <strong>Tsulsi Khoirunisa</strong> · 1247050119
        </p>
        <p className="footer-note">Tugas Pertemuan 8 · Data: DummyJSON</p>
      </footer>
    </>
  );
}
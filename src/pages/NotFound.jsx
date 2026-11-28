import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="state">
      <h1>404</h1>
      <p>Halaman tidak ditemukan.</p>
      <Link to="/">Ke beranda</Link>
    </div>
  );
}
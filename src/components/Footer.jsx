import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white text-center py-3 mt-4">
      <p>Talento Tech Store 2025</p>
      <br/>
      <Link to={`/admin/`} className="text-decoration-none text-dark">Administracion</Link>
    </footer>
  );
}
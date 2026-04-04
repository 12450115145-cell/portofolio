import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Portfolio from './Portfolio'; // Pindahkan kode portofolio lamamu ke sini
import MovieList from './MovieList';
import MovieDetail from './MovieDetail';

function App() {
  return (
    <BrowserRouter>
      {/* Menu Navigasi Simple */}
      <nav style={{ padding: '15px', background: '#1e293b', display: 'flex', gap: '20px', borderBottom: '1px solid #334155' }}>
        <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>Profil</Link>
        <Link to="/movies" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>Daftar Film</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/movies" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
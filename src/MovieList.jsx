import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState(''); // Menyimpan teks yang diketik user
  const API_KEY = "db450b42bc541d29eacee3541d8f51f7";

  // Fungsi untuk memanggil daftar film awal (Discover Indonesia)
  const fetchDefaultMovies = () => {
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&region=ID&with_original_language=id`)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  };

  // Dipanggil otomatis saat halaman pertama kali dibuka
  useEffect(() => {
    fetchDefaultMovies();
  }, []);

  // Fungsi yang jalan saat tombol "Cari" ditekan
  const handleSearch = (e) => {
    e.preventDefault(); // Mencegah halaman refresh saat submit
    
    // Kalau kotak pencarian kosong, kembalikan ke daftar film awal
    if (query.trim() === '') {
      fetchDefaultMovies();
      return;
    }

    // Menggunakan endpoint /search
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  };

  return (
    <div style={{ padding: '20px', color: 'white', background: '#0f172a', minHeight: '100vh' }}>
      
      {/* Bagian Pencarian */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '15px' }}>Cari Film</h2>
        <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Ketik judul film..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)} // Mengubah state query saat diketik
            style={{ padding: '10px 15px', width: '300px', borderRadius: '5px', border: 'none', outline: 'none' }}
          />
          <button type="submit" style={{ padding: '10px 20px', background: '#00d2ff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
            Cari
          </button>
        </form>
      </div>

      {/* Bagian Daftar Film */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px' }}>
        {movies.map(movie => (
          <div key={movie.id} style={{ textAlign: 'center' }}>
            <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img 
                src={movie.poster_path 
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                  : 'https://via.placeholder.com/500x750?text=No+Poster'} 
                alt={movie.title} 
                style={{ width: '100%', height: '225px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
              />
              <p style={{ fontSize: '14px', marginTop: '10px', fontWeight: 'bold' }}>{movie.title}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
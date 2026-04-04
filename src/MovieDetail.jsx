import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams(); // Mengambil ID film dari URL
  const [movie, setMovie] = useState(null);
  const API_KEY = "db450b42bc541d29eacee3541d8f51f7";

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p style={{ color: 'white' }}>Memuat...</p>;

  return (
    <div style={{ padding: '40px', color: 'white', background: '#0f172a', minHeight: '100vh' }}>
      <Link to="/movies" style={{ color: '#00d2ff' }}>← Kembali ke Daftar</Link>
      <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>
        <img 
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
          alt={movie.title} 
          style={{ width: '300px', borderRadius: '15px' }}
        />
        <div>
          <h1>{movie.title}</h1>
          <p><strong>Rating:</strong> {movie.vote_average}</p>
          <p style={{ maxWidth: '600px', lineHeight: '1.6' }}>{movie.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
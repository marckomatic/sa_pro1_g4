import React from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import MovieCard from '../components/MovieCard';
import { Container, Row, Col } from 'react-bootstrap';

// Mock data de ejemplo
const favoriteMovies = [
  { id: 1, title: "Película 1", image: "/images/movie1.jpg", synopsis: "Sinopsis breve 1" },
  { id: 2, title: "Película 2", image: "/images/movie2.jpg", synopsis: "Sinopsis breve 2" },
  { id: 3, title: "Película 3", image: "/images/movie3.jpg", synopsis: "Sinopsis breve 3" },
];

const watchLaterMovies = [
  { id: 4, title: "Película 4", image: "/images/movie4.jpg", synopsis: "Sinopsis breve 4" },
  { id: 5, title: "Película 5", image: "/images/movie5.jpg", synopsis: "Sinopsis breve 5" },
  { id: 6, title: "Película 6", image: "/images/movie6.jpg", synopsis: "Sinopsis breve 6" },
];

function Favorites() {
  return (
    <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, padding: '2rem' }}>
        {/* Mis Favoritos */}
        <h3>Mis Favoritos</h3>
        <div style={{ display: 'flex', overflowX: 'auto', gap: '0.5rem', padding: '1rem 0' }}>
          {favoriteMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Ver luego */}
        <h3>Ver luego</h3>
        <div style={{ display: 'flex', overflowX: 'auto', gap: '0.5rem', padding: '1rem 0' }}>
          {watchLaterMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </Container>
      <Footer />
    </div>
  );
}

export default Favorites;
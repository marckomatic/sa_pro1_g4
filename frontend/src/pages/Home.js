import React from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import MovieCarousel from '../components/Carousel';

// Mock data de ejemplo
const movies = [
  { id: 1, title: "Película 1", image: "/images/movie1.jpg", synopsis: "Sinopsis breve de película 1" },
  { id: 2, title: "Película 2", image: "/images/movie2.jpg", synopsis: "Sinopsis breve de película 2" },
  { id: 3, title: "Película 3", image: "/images/movie3.jpg", synopsis: "Sinopsis breve de película 3" },
  { id: 4, title: "Película 4", image: "/images/movie4.jpg", synopsis: "Sinopsis breve de película 4" },
  { id: 5, title: "Película 5", image: "/images/movie5.jpg", synopsis: "Sinopsis breve de película 5" },
];

function Home() {
  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />

      <div style={{ flex: 1, padding: '1rem' }}>
        <MovieCarousel title="Vistos recientemente" movies={movies} />
        <MovieCarousel title="Más populares" movies={movies} />
        <MovieCarousel title="Recientemente agregados" movies={movies} />
        <MovieCarousel title="Top 15" movies={movies} />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
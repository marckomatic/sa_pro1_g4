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
      {/* Navbar */}
      <NavegadorPrincipal />

      {/* Contenido principal */}
      <div style={{ flex: 1, padding: '1rem' }}>
        {/* Carrusel de “Vistos recientemente” */}
        <MovieCarousel title="Vistos recientemente" movies={movies} />

        {/* Carrusel de “Más populares” */}
        <MovieCarousel title="Más populares" movies={movies} />

        {/* Carrusel de “Recientemente agregados” */}
        <MovieCarousel title="Recientemente agregados" movies={movies} />

        {/* Carrusel de “Top 15” */}
        <MovieCarousel title="Top 15" movies={movies} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
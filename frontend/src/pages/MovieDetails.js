import React from 'react';
import { useParams } from 'react-router-dom';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';

// Mock data de ejemplo
const movies = [
  {
    id: 1,
    title: "Película 1",
    image: "/images/movie1.jpg",
    synopsis: "Sinopsis completa de la película 1",
    studio: "Estudio A",
    duration: "120 min",
    rating: "PG-13",
    categories: ["Acción", "Aventura"]
  },
  {
    id: 2,
    title: "Película 2",
    image: "/images/movie2.jpg",
    synopsis: "Sinopsis completa de la película 2",
    studio: "Estudio B",
    duration: "95 min",
    rating: "PG",
    categories: ["Comedia"]
  },
];

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh' }}>
        <NavegadorPrincipal />
        <Container className="text-center" style={{ padding: '2rem' }}>
          <h2>Página no encontrada</h2>
          <p>La película que buscas no existe.</p>
        </Container>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, padding: '2rem' }}>
        <Row>
          {/* Imagen de la película */}
          <Col md={4}>
            <img src={movie.image} alt={movie.title} style={{ width: '100%', borderRadius: '10px' }} />
          </Col>

          {/* Información de la película */}
          <Col md={8}>
            <h2>{movie.title}</h2>
            <p>{movie.synopsis}</p>
            <p><strong>Estudio:</strong> {movie.studio}</p>
            <p><strong>Duración:</strong> {movie.duration}</p>
            <p><strong>Clasificación:</strong> {movie.rating}</p>
            <p>
              <strong>Categorías:</strong>{" "}
              {movie.categories.map((cat, idx) => (
                <Badge key={idx} bg="secondary" style={{ marginRight: '0.5rem' }}>
                  {cat}
                </Badge>
              ))}
            </p>

            <div style={{ marginTop: '1rem' }}>
              <Button variant="primary" style={{ marginRight: '1rem' }}>Agregar a Favoritos</Button>
              <Button variant="outline-light">Ver luego</Button>
            </div>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default MovieDetails;
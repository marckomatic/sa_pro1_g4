import React, { useEffect, useState, useContext } from 'react';
import { data, useParams } from 'react-router-dom';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

function MovieDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:30000/backend/content-service/contents/${id}`)
      .then(res => res.json())
      .then(data => {
        setMovie(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id])

  if (loading) {
    return (
      <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh' }}>
        <NavegadorPrincipal />
        <Container className="text-center" style={{ padding: '2rem' }}>
          <h2>Cargando...</h2>
        </Container>
        <Footer />
      </div>
    );
  }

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
          <Col md={4}>
            <img src={movie.media?.find(m => m.type === 'poster')?.url} alt={movie.title} style={{ width: '100%', borderRadius: '10px' }} />
          </Col>
          <Col md={8}>
            <h2>{movie.title}</h2>
            <p>{movie.synopsis}</p>
            <p><strong>Duración:</strong> {movie.duration_minutes} min</p>
            <p><strong>Clasificación:</strong> {movie.classification}</p>
            <p>
              <strong>Categorías:</strong>{" "}
              {movie.genres?.map((cat, idx) => (
                <Badge key={idx} bg="secondary" style={{ marginRight: '0.5rem' }}>
                  {cat.name}
                </Badge>
              ))}
            </p>
            <div style={{ marginTop: '1rem' }}>
              <Button variant="primary" style={{ marginRight: '1rem' }}
                onClick={() => {
                  // POST a /profiles/{profileId}/favorites
                  if (!user) return;
                  fetch(`http://localhost:30000/backend/content-service/profiles/${user.profileId}/favorites`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ content_id: movie.id })
                  });
                }}
              >
                Agregar a Favoritos
              </Button>

              <Button variant="outline-light"
                onClick={() => {
                  // POST a /profiles/{profileId}/watch-later
                  if (!user) return;
                  fetch(`http://localhost:30000/backend/content-service/profiles/${user.profileId}/watch-later`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ content_id: movie.id })
                  });
                }}
              >
                Ver luego
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default MovieDetails;
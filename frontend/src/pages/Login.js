import React, { useState } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación simple
    if (!emailOrUsername || !password) {
      setError('Por favor completa todos los campos.');
      return;
    }
    setError('');
    // Aquí iría la lógica para conectarse con el backend
    console.log('Login con:', emailOrUsername, password);
    navigate('/'); // Redirige al home tras login exitoso
  };

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Row>
          <Col>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '1rem' }}>Iniciar Sesión</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} style={{ color: 'white' }}>
              <Form.Group className="mb-3" controlId="formEmailUsername">
                <Form.Label>Correo electrónico o Usuario</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Ingresa tu correo o usuario" 
                  value={emailOrUsername} 
                  onChange={(e) => setEmailOrUsername(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Contraseña" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Button variant="primary" type="submit" style={{ width: '100%' }}>
                Iniciar Sesión
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default Login;
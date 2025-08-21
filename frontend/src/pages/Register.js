import React, { useState } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación simple
    const { name, surname, email, username, password } = formData;
    if (!name || !surname || !email || !username || !password) {
      setError('Por favor completa todos los campos.');
      return;
    }
    setError('');
    // Aquí iría la lógica para conectarse con el backend
    console.log('Registro con:', formData);
    navigate('/login'); // Redirige al login tras registro exitoso
  };

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Row>
          <Col>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '1rem' }}>Registrarse</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} style={{ color: 'white' }}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Nombre</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Ingresa tu nombre" 
                  name="name"
                  value={formData.name} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formSurname">
                <Form.Label>Apellido</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Ingresa tu apellido" 
                  name="surname"
                  value={formData.surname} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="Ingresa tu correo" 
                  name="email"
                  value={formData.email} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formUsername">
                <Form.Label>Usuario</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Nombre de usuario" 
                  name="username"
                  value={formData.username} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Contraseña" 
                  name="password"
                  value={formData.password} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Button variant="success" type="submit" style={{ width: '100%' }}>
                Registrarse
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default Register;
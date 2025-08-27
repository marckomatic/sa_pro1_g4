import React, { useContext, useState } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const { login } = useContext(AuthContext);
  const { setProfileId } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError("Por favor completa todos los campos");
      setSuccess("");
      return;
    }

    try {
      const response = await fetch('http://localhost:4001/api/auth/login', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if(!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Error al iniciar sesion');
      }

      const data = await response.json();
      login(
        {
          id: data.user.id,
          email: data.user.email,
          first_name: data.user.name,
          last_name: data.user.lastname,
          avatar_url: data.user.avatar_url
        }, 
        data.accessToken
      )

      const profileRes = await fetch(`http://localhost:4002/api/users/${data.user.id}/profiles`, {
        headers: {
          'Authorization': `Bearer ${data.accessToken}`
        }
      })

      const profiles = await profileRes.json();

      if (profiles.length === 0) {
        const res = await fetch(`http://localhost:4002/api/users/${data.user.id}/profiles`, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.accessToken}`
          },
          body: JSON.stringify({ name: "Mi perfil" })
        });
        const profileData = await res.json();
        setProfileId(profileData.id);
      } else {
        // tomar primer perfil por defecto
        setProfileId(profiles[0].id);
      }

      navigate('/')

      console.log(data);
      console.log("tokens guardados: ", data);

      setTimeout(() => {
        navigate('/');
      }, 1000)

    } catch (error) {
      setError(error.message);
      setSuccess('');
    }
  };

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Row>
          <Col>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '1rem' }}>Iniciar Sesión</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit} style={{ color: 'white' }}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Ingresa tu correo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
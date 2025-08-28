import React, { useState } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    department: '',
    city: '',
    address: '',
    birthdate: '',
    sex: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { first_name, last_name, email, phone, department, city, address, birthdate, sex, password } = formData;

    // validacion de campos vacios
    if (!first_name || !last_name || !email || !phone || !department || !city || !address || !birthdate || !sex || !password) {
      setError("Por favor completa todos los campos");
      setSuccess("")
      return;
    }

    // validacion de longitud de contraseña
    if(password.length < 12) {
      setError("La contraseña debe tener al menos 12 caracteres");
      setSuccess("");
      return;
    }

    try {
      const response = await fetch('http://localhost:4001/api/auth/register', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          avatar_url: 'https://randomuser.me/api/portraits/lego/2.jpg',
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Error al registrar usuario');
      }

      setSuccess('Usuario registrado exitosamente');
      console.log(response);
      setError('');

      setTimeout(() => {
        navigate('/login');
      }, 1500);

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
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '1rem' }}>Registrarse</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit} style={{ color: 'white' }}>
              {[
                { label: 'Nombre', name: 'first_name' },
                { label: 'Apellido', name: 'last_name' },
                { label: 'Correo electrónico', name: 'email', type: 'email' },
                { label: 'Teléfono', name: 'phone' },
                { label: 'Departamento', name: 'department' },
                { label: 'Ciudad', name: 'city' },
                { label: 'Dirección', name: 'address' },
                { label: 'Fecha de nacimiento', name: 'birthdate', type: 'date' },
                { label: 'Sexo', name: 'sex' },
              ].map(({ label, name, type = 'text' }) => (
                <Form.Group className="mb-3" key={name} controlId={`form${name}`}>
                  <Form.Label>{label}</Form.Label>
                  <Form.Control
                    type={type}
                    placeholder={label}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                </Form.Group>
              ))}

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Contraseña (mínimo 12 caracteres)"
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
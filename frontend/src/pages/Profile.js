import React, { useState } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import ProfileCard from '../components/ProfileCard';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

// Mock data de ejemplo
const userProfiles = [
  { id: 1, name: "Juan", image: "/images/profile1.jpg" },
  { id: 2, name: "Ana", image: "/images/profile2.jpg" },
];

function Profile() {
  const [profiles, setProfiles] = useState(userProfiles);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleProfileSelect = (profile) => {
    setSelectedProfile(profile);
    setFormData({
      name: profile.name,
      email: 'ejemplo@correo.com',
      phone: '12345678',
      address: 'Ciudad, Departamento'
    });
    setError('');
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!formData.name || !formData.email) {
      setError('Nombre y correo son obligatorios.');
      return;
    }
    setError('');
    // Aquí iría la lógica para guardar cambios en backend
    alert('Cambios guardados correctamente!');
  };

  return (
    <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, padding: '2rem' }}>
        <h2>Perfiles de Usuario</h2>
        <Row className="mb-4">
          {profiles.map(profile => (
            <Col key={profile.id} xs={6} md={3}>
              <div onClick={() => handleProfileSelect(profile)}>
                <ProfileCard profile={profile} />
              </div>
            </Col>
          ))}
        </Row>

        {selectedProfile && (
          <div>
            <h3>Editar Perfil: {selectedProfile.name}</h3>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Teléfono</Form.Label>
                <Form.Control 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Dirección</Form.Label>
                <Form.Control 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange}
                />
              </Form.Group>

              <Button variant="primary" onClick={handleSave}>Guardar cambios</Button>
            </Form>
          </div>
        )}
      </Container>
      <Footer />
    </div>
  );
}

export default Profile;
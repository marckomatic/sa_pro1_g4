import React, { useState, useEffect, useContext } from 'react';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import ProfileCard from '../components/ProfileCard';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import profile1 from '../assets/usuario.png';
import profile2 from '../assets/perfil.png';
import profile3 from '../assets/netflix.png';
import profile4 from '../assets/dead-pool.png';
import profile5 from '../assets/hombre.png';

const avatarList = [profile1, profile2, profile3, profile4, profile5];

function Profile() {
  const { user, profileId, setProfileId } = useContext(AuthContext);
  const [profiles, setProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '' });
  const [newProfileName, setNewProfileName] = useState('');

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await fetch(`http://localhost:4002/api/users/${user.id}/profiles`);
        if (!res.ok) throw new Error('Error al obtener perfiles');
        const data = await res.json();
        setProfiles(data);
      } catch (error) {
        setError(error.message);
      }
    };
    if (user) fetchProfiles();
  }, [user]);

  const handleProfileSelect = (profile) => {
    setSelectedProfile(profile);
    setFormData({
      name: profile.name,
      email: user.email,
      phone: user.phone || '',
      address: user.address || '',
    });
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!formData.name) {
      setError('El nombre es obligatorio');
      return;
    }
    setError('');

    try {
      const res = await fetch(`http://localhost:4002/api/profiles/${selectedProfile.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name }),
      });
      if (!res.ok) throw new Error('Error al actualizar perfil');
      const updated = await res.json();

      setProfiles(profiles.map((p) => (p.id === updated.id ? { ...p, name: updated.name } : p)));
      alert('Perfil actualizado correctamente');
    } catch (error) {
      setError(error.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Seguro que quieres eliminar este perfil?')) return;
    try {
      const res = await fetch(`http://localhost:4002/api/profiles/${selectedProfile.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Error al eliminar perfil');
      setProfiles(profiles.filter((p) => p.id !== selectedProfile.id));
      setSelectedProfile(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleCreateProfile = async () => {
    if (!newProfileName) {
      setError('El nombre del perfil es obligatorio');
      return;
    }
    if (profiles.length >= 5) {
      setError('Máximo 5 perfiles por usuario');
      return;
    }
    setError('');

    const randomAvatar = avatarList[Math.floor(Math.random() * avatarList.length)];

    try {
      const res = await fetch(`http://localhost:4002/api/users/${user.id}/profiles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProfileName, image: randomAvatar }),
      });
      if (!res.ok) throw new Error('Error al crear perfil');
      const created = await res.json();

      // Agregar perfil con la imagen correcta
      const newProfile = { id: created.id, name: created.name, image: randomAvatar };

      setProfiles([...profiles, newProfile]);
      setProfileId(newProfile.id);
      setSelectedProfile(newProfile);
      setNewProfileName('');
      setError('');
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, padding: '2rem' }}>
        <h2>Perfiles de Usuario</h2>
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Lista de perfiles */}
        <Row className="mb-4">
          {profiles.map((profile) => (
            <Col key={profile.id} xs={6} md={3}>
              <div onClick={() => handleProfileSelect(profile)}>
                <ProfileCard profile={profile} />
              </div>
            </Col>
          ))}
        </Row>

        {/* Crear nuevo perfil */}
        {profiles.length < 5 && (
          <Form className="mb-4">
            <Form.Group className="mb-3" style={{ maxWidth: '300px' }}>
              <Form.Label>Nuevo perfil</Form.Label>
              <Form.Control
                type="text"
                placeholder="Nombre del perfil"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
              />
            </Form.Group>
            <Button variant="success" onClick={handleCreateProfile}>
              Agregar Perfil
            </Button>
          </Form>
        )}

        {/* Editar perfil seleccionado */}
        {selectedProfile && (
          <div>
            <h3>Editar Perfil: {selectedProfile.name}</h3>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control type="email" name="email" value={formData.email} disabled />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Teléfono</Form.Label>
                <Form.Control type="text" name="phone" value={formData.phone} disabled />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Dirección</Form.Label>
                <Form.Control type="text" name="address" value={formData.address} disabled />
              </Form.Group>

              <Button variant="primary" onClick={handleSave} style={{ marginRight: '1rem' }}>
                Guardar cambios
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Eliminar Perfil
              </Button>
            </Form>
          </div>
        )}
      </Container>
      <Footer />
    </div>
  );
}

export default Profile;
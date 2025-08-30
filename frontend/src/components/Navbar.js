import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, useNavigate } from 'react-router-dom';
import Logotipo from '../assets/netflix.png';

function NavegadorPrincipal() {
    const navigate = useNavigate();
    const { user, logout, profileId, setProfileId } = useContext(AuthContext);
    const [profiles, setProfiles] = useState([]);
    const [activeProfile, setActiveProfile] = useState(null);

    // Obtener perfiles cada vez que cambia el usuario
    useEffect(() => {
        const fetchProfiles = async () => {
            if (!user) return;
            try {
                const res = await fetch(`http://localhost:30000/backend/user-service/api/users/${user.id}/profiles`);
                if (!res.ok) throw new Error('Error al obtener perfiles');
                const data = await res.json();
                setProfiles(data);

                // Si no hay perfil activo, selecciona el primero
                if (!profileId && data.length > 0) setProfileId(data[0].id);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProfiles();
    }, [user, profileId, setProfileId]);

    // Actualizar perfil activo cuando cambia profileId o profiles
    useEffect(() => {
        if (profiles.length === 0) return;
        const p = profileId ? profiles.find(p => p.id === profileId) : profiles[0];
        setActiveProfile(p);
        if (!profileId && p) setProfileId(p.id);
    }, [profileId, profiles, setProfileId]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    <img src={Logotipo} alt="logo" style={{ height: '30px', marginRight: '0.5rem' }} />
                    hapinflix
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <Nav.Link as={Link} to="/favorites">Mis favoritos</Nav.Link>

                        {user && user.email === 'admin@example.com' && (
                            <>
                                <Nav.Link as={Link} to="/bulk-upload/genres" style={{ color: 'lightgreen' }}>
                                    Cargar Géneros
                                </Nav.Link>
                                <Nav.Link as={Link} to="/bulk-upload/contents" style={{ color: 'lightgreen' }}>
                                    Cargar Películas
                                </Nav.Link>
                            </>
                        )}

                        <NavDropdown title="Categorías" id="basic-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/category/action">Acción</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/category/comedy">Comedia</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/category/drama">Drama</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/category/all">Todas</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>

                    <Nav>
                        {!user ? (
                            <>
                                <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
                                <Nav.Link as={Link} to="/register">Registrarse</Nav.Link>
                            </>
                        ) : (
                            <>
                                {activeProfile ? (
                                    <NavDropdown
                                        title={
                                            <span style={{ display: 'flex', alignItems: 'center' }}>
                                                <img
                                                    src={activeProfile.image || '/assets/usuario.png'}
                                                    alt={activeProfile.name}
                                                    style={{ width: 30, height: 30, borderRadius: '50%', marginRight: '0.5rem' }}
                                                />
                                                {activeProfile.name}
                                            </span>
                                        }
                                        id="profile-dropdown"
                                        align="end"
                                    >
                                        {profiles.map(p => (
                                            <NavDropdown.Item key={p.id} onClick={() => setProfileId(p.id)}>
                                                {p.name}
                                            </NavDropdown.Item>
                                        ))}
                                        <NavDropdown.Divider />
                                        <NavDropdown.Item as={Link} to="/profile">Administrar perfiles</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to='/subscriptions'>Mis suscripciones</NavDropdown.Item>
                                        <NavDropdown.Item onClick={handleLogout}>Cerrar sesión</NavDropdown.Item>
                                    </NavDropdown>
                                ) : (
                                    <Nav.Link disabled>{user.first_name}</Nav.Link>
                                )}
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavegadorPrincipal;
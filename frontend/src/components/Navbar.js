import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'
import { Link } from 'react-router-dom'
import Logotipo from '../assets/netflix.png'

function NavegadorPrincipal () {
    return(
        <Navbar bg='dark' variant='dark' expand='lg'>
            <Container>
                <Navbar.Brand as={Link} to='/'><img src={Logotipo}/>hapinflix</Navbar.Brand>
                <Navbar.Toggle aria-controls='basic-navbar-nav' />
                <Navbar.Collapse id='basic-navbar-nav'>
                    <Nav className='me-auto'>
                        <Nav.Link as={Link} to='/'>Inicio</Nav.Link>
                        <Nav.Link as={Link} to='/favorites'>Mis favoritos</Nav.Link>
                        <NavDropdown title='Categorias' id='basic-nav-dropdown'>
                            <NavDropdown.Item as={Link} to='/category/action'>Accion</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to='/category/comedy'>Comedia</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to='/category/drama'>Drama</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to='/category/all'>Todas</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>

                    {/* Seccion login / perfil */}
                    <Nav>
                        <Nav.Link as={Link} to='/login'>Iniciar sesion</Nav.Link>
                        <Nav.Link as={Link} to='/register'>Registrarse</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>        
    )
}

export default NavegadorPrincipal;
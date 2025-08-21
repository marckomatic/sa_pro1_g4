import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import { Link } from 'react-router-dom'

function FooterPagina() {
    return(
        <footer style={{ background: '#212529', color: 'white', padding: '2rem 0', marginTop: 'auto' }}>
            <Container>
                <Row>
                    {/* Seccion de enlaces */}
                    <Col md={4}>
                        <h5>Enlaces</h5>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li><Link to='/' style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link></li>
                            <li><Link to='/favorites' style={{ color: 'white', textDecoration: 'none' }}>Mis favoritos</Link></li>
                            <li><Link to='/profile' style={{ color: 'white', textDecoration: 'none' }}>Mi perfil</Link></li>
                        </ul>
                    </Col>
                    {/* Seccion de ayuda o contacto */}
                    <Col md={4}>
                        <h5>Ayuda</h5>
                        <p>Email: soporte@chapinflix.com</p>
                        <p>Telefono: +502 1234 5678</p>
                    </Col>

                    { /* Redes sociales */ }
                    <Col md={4}>
                        <h5>Siguenos</h5>
                        <p>
                            <a href='https://github.com/marckomatic/ProyectoSA-B-4' target='_blank' rel='noopener noreferrer' style={{ color: 'white', marginRight: '1rem' }}>Github</a>
                        </p>
                    </Col>
                </Row>
                <Row className='mt-3'>
                    <Col className='text-center'>
                        <p>© 2025 Chapinflix. Todos los derechos reservados.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}

export default FooterPagina;
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
    return(
        <Card style={{ width: '12rem', margin: '0.5rem' }}>
            {/* Imagen de portada */}
            <Card.Img
                variant='top'
                src={movie.poster_url} // antes era movie.image
                alt={movie.title}
                style={{ height: '10rem', objectFit: 'cover' }}
            />
            <Card.Body>
                {/* Titulo de la pelicula */}
                <Card.Title>{movie.title}</Card.Title>

                {/* Breve sinopsis */}
                <Card.Text
                    style={{
                        fontSize: '0.9rem',
                        height: '3rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}
                >
                    {movie.synopsis || 'Sin sinopsis disponible'} {/* antes era movie.sinopsis */}
                </Card.Text>

                {/* Boton para ver detalles */}
                <Link to={`/movie/${movie.id}`}>
                    <Button variant='primary' size='sm'>Ver detalles</Button>
                </Link>
            </Card.Body>
        </Card>
    )
}

export default MovieCard;
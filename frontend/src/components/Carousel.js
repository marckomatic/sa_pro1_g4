import { useRef } from 'react'
import MovieCard from './MovieCard'
import Button from 'react-bootstrap/Button'
import '../styles/Carousel.css'

function MovieCarousel({ title, movies }) {
    const carouselRef = useRef(null)

    const scrollLeft = () => {
        carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' })
    }

    const scrollRight = () => {
        carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' })
    }

    return (
        <div className='carousel-container'>
            <h4 style={{ margin: '1rem 0' }}>{title}</h4>
            <div className='carousel-wrapper'>
                <Button variant='secondary' onClick={scrollLeft}>&lt;</Button>
                <div className='carousel' ref={carouselRef}>
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                <Button variant='secondary' onClick={scrollRight}>&gt;</Button>
            </div>
        </div>
    )
}

export default MovieCarousel;
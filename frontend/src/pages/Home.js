import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import NavegadorPrincipal from '../components/Navbar';
import Footer from '../components/Footer';
import MovieCarousel from '../components/Carousel';

function Home() {
  const { profileId, accessToken } = useContext(AuthContext);

  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [popular, setPopular] = useState([]);
  const [recentlyAdded, setRecentlyAdded] = useState([]);
  const [top15, setTop15] = useState([]);

  // funcion para traer datos desde el content service
  const fetchData = async (url, setter) => {
    try {
      const res = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });
      const data = await res.json()
      setter(data)
      console.log(data)
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if(!profileId) return;

    fetchData(`http://localhost:30000/backend/content-service/profiles/${profileId}/recently-viewed?limit=10`, setRecentlyViewed);
    fetchData(`http://localhost:30000/backend/content-service/catalog/popular?plan=FREE`, setPopular);
    fetchData(`http://localhost:30000/backend/content-service/catalog/recent?plan=FREE`, setRecentlyAdded);
    fetchData(`http://localhost:30000/backend/content-service/catalog/top15?plan=FREE`, setTop15)
  }, [profileId, accessToken])

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      <div style={{ flex: 1, padding: '1rem' }}>
        {recentlyViewed.length > 0 && <MovieCarousel title="Vistos recientemente" movies={recentlyViewed} />}
        {popular.length > 0 && <MovieCarousel title="Más populares" movies={popular} />}
        {recentlyAdded.length > 0 && <MovieCarousel title="Recientemente agregados" movies={recentlyAdded} />}
        {top15.length > 0 && <MovieCarousel title="Top 15" movies={top15} />}
      </div>

      <Footer />
    </div>
  );
}

export default Home;
import Banner from './components/Banner'
import Header from './components/header'
import MovieList from './components/MovieList'
import { useEffect, useState } from 'react'
import { MovieProvider } from './context/MovieProvider'


function App() {
  const [movies, setMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [searchResults, setSearchResults] = useState([])

  const onSearch = async (query) => {
    setSearchResults([]);
    try {
      const url = `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=vi&page=1`;
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
        }
      };

      const response = await fetch(url, options);
      const data = await response.json();
      setSearchResults(data.results);
      console.log(data);
    } catch (error) {
      console.error('Error searching movies:', error);
    }
  }

  useEffect(() => {
    const fetchMovie = async () => {
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
        }
      };
      const url1 = 'https://api.themoviedb.org/3/movie/popular?language=vi&page=1';
      const url2 = 'https://api.themoviedb.org/3/movie/top_rated?language=vi&page=1';

      const [resp1, resp2] = await Promise.all([
        fetch(url1, options),
        fetch(url2, options)
      ])


      const data1 = await resp1.json()
      const data2 = await resp2.json()

      console.log(data1);

      setMovies(data1.results)
      setTopRatedMovies(data2.results)
    }

    fetchMovie()
  }, [])
  return (
    <>
      <MovieProvider>
           <div className='bg-black pb-10'>
        <Header onSearch={onSearch} />
        <Banner />
        {searchResults.length > 0
          ? <MovieList title={"Kết quả tìm kiếm"} data={searchResults} />
          : (
            <>
              <MovieList title={"Phim hot"} data={movies} />
              <MovieList title={"Phim đề cử"} data={topRatedMovies} />
            </>
          )

        }
      </div>
      </MovieProvider>
    </>
  )
}

export default App

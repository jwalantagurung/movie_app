import React, { useEffect , useState } from 'react';
import Search from './components/Search.jsx';
import MovieCard from './components/MovieCard.jsx';
import {useDebounce} from 'react-use';
import { updateSearchCount } from './appwrite.js';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

 const API_OPTIONS = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    }
  }

const App = () => { 
  const [deBouncedSearch, setDeboucedSearch ] = useState('');
  const [search, setSearch] = useState('');

  const [ movieList , setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [ isLoading , setIsLoading] = useState(false);

  // Debounce the search input to limit API calls
  useDebounce(
    () => {
      setDeboucedSearch(search)}
      , 500, [search] 
    );

  const fetchMovies = async (query = '') =>{
    setIsLoading(true);
    setErrorMessage('');

    try {
      const endpoint = query  ? 
             `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` 
              :`${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      if (data.response === 'False') {
        setErrorMessage(data.error || 'No movies found.');
        setMovieList([]);
        return;
      }
      setMovieList(data.results );

     if(query && data.results.length > 0){
      await updateSearchCount(query, data.results[0]);
     }

    }catch(error){
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    }
    finally{
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies(deBouncedSearch);
  }, [deBouncedSearch]);

  return (
    <main>
        <div className="pattern bg-[url('./BG-1.png')]"/>
        <div className="wrapper ">
          <header>
          <img src="./hero-img.png" alt="Hero Banner" className='mt-0'/>
            <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without Hassle </h1>
          <Search search= {search} setSearch= {setSearch} />
          </header>

          <section className="allMovies">
            <h2 className='mt-[40px]'>All Movies</h2>

            {isLoading ? (
              <p className='text-white'>Loading movies...</p> ) : errorMessage ? (
              <p className='text-red-500'>{errorMessage}</p> ) : 
              (
                <ul className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6'>
                  {movieList.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </ul>
              ) }       
             </section>

          
        </div>
      
    </main>
  )
}

export default App;

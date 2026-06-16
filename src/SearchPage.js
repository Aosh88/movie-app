import { useState } from 'react'
import MovieCard from './MovieCard'


function SearchPage() {
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])

  async function searchMovies() {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${search}`,
      {
        headers: {
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYWJjZTk1NTEzMjhlMjY3MDgzMTA4YWNiOWM0ZDE5YiIsIm5iZiI6MTc4MTYyMzgyOS4yMTYsInN1YiI6IjZhMzE2YzE1MGIxNTk0NWY4MDBiNWUzOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.e1hi9tjMLAweoAXn2cJVmNO3sCQQ9hcHZSIejrDX0VU'
        }
      }
    )
    const data = await response.json()
    setMovies(data.results)
  }

  return (
    <div>
      <h1>Movie App</h1>
      <input
        placeholder="Search for a movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>
      <p>{search}</p>

      {movies.map((movie) => (
      <MovieCard key={movie.id} movie={movie} />
      ))}

    </div>
  )
}

export default SearchPage

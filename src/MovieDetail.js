import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    async function fetchMovie() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}`,
        {
          headers: {
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYWJjZTk1NTEzMjhlMjY3MDgzMTA4YWNiOWM0ZDE5YiIsIm5iZiI6MTc4MTYyMzgyOS4yMTYsInN1YiI6IjZhMzE2YzE1MGIxNTk0NWY4MDBiNWUzOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.e1hi9tjMLAweoAXn2cJVmNO3sCQQ9hcHZSIejrDX0VU'
          }
        }
      )
      const data = await response.json()
      setMovie(data)
    }

    fetchMovie()
  }, [id])

  if (!movie) {
    return <p>Loading...</p>
  }

  return (
    <div>
      <h2>{movie.title}</h2>
      <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
      <p>{movie.overview}</p>
      <p>Release date: {movie.release_date}</p>
      <p>Rating: {movie.vote_average}</p>
    </div>
  )
}

export default MovieDetail

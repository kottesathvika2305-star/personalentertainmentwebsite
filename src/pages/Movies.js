import { useLocation } from "react-router-dom";
import "./Movies.css";

function Movies() {
  const location = useLocation();
  const selectedLang = location.state?.lang;

  const movies = [
    {
      title: "Inception",
      img: "https://image.tmdb.org/t/p/w500/8hP9D6L8b9d8k7b4t6g.jpg"
    },
    {
      title: "Avengers",
      img: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"
    },
    {
      title: "Interstellar",
      img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    }
  ];

  return (
    <div className="movies-container">
      <h2>Movies in {selectedLang}</h2>

      <div className="movie-grid">
        {movies.map((movie, index) => (
          <div className="movie-card" key={index}>
            <img src={movie.img} alt={movie.title} />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => (
  <div className="card">
    <Link to={`/movie/${movie.id}`}>
      <img src={movie.image} alt={movie.title} />
      <h3>{movie.title}</h3>
    </Link>
  </div>
);

export default MovieCard;
